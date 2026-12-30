
import { config, track } from './analytics';

const KEY = 'br-pending-submit';
const EXPIRY = 7 * 24 * 60 * 60 * 1000;
const LOCK_TTL = 60 * 1000;
const BACKOFF = [30_000, 60_000, 120_000, 300_000, 600_000, 1_800_000];

export type FormKind = 'demo' | 'contact';

export interface Submission {
  id: string;
  kind: FormKind;
  endpoint: string;
  payload: Record<string, string>;
  created_at: string;
  industry: string;
  source_page: string;
}

interface Pending extends Submission {
  attempts: number;
  next_attempt_at: number;
  in_flight: number | null;
  lock_owner: string | null;
}

const owner = uniqueIdFallback();
const confirmed = new Set<string>();
let timer: number | undefined;

function uniqueIdFallback(): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2) + '-' + Math.random().toString(36).slice(2);
}

export function uniqueId(): string {
  return uniqueIdFallback();
}

function readAll(): Record<string, Pending> {
  const raw = localStorage.getItem(KEY);
  if (!raw) return {};
  const data = JSON.parse(raw) as unknown;
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid pending submissions');
  return data as Record<string, Pending>;
}

function writeAll(data: Record<string, Pending>): void {
  if (Object.keys(data).length === 0) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, JSON.stringify(data));
}

function expired(entry: Pending): boolean {
  const created = Date.parse(entry.created_at);
  return !Number.isFinite(created) || Date.now() - created >= EXPIRY;
}

export async function deliver(endpoint: string, payload: Record<string, string>): Promise<void> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...payload }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error('Form submission failed');
    const result = (await response.json()) as { success?: boolean | string } | null;
    if (!result || (result.success !== true && result.success !== 'true')) throw new Error('Form submission failed');
  } finally {
    window.clearTimeout(timeout);
  }
}

function deleteConfirmed(): void {
  if (!confirmed.size) return;
  const data = readAll();
  let changed = false;
  for (const id of confirmed) {
    if (data[id]) {
      delete data[id];
      changed = true;
    }
  }
  if (changed) writeAll(data);
}

function prune(): Record<string, Pending> {
  deleteConfirmed();
  const data = readAll();
  let changed = false;
  for (const [id, entry] of Object.entries(data)) {
    if (!entry || expired(entry)) {
      delete data[id];
      changed = true;
    }
  }
  if (changed) writeAll(data);
  return data;
}

export function savePending(submission: Submission): boolean {
  try {
    const data = prune();
    data[submission.id] = {
      ...submission,
      attempts: 0,
      next_attempt_at: Date.now() + BACKOFF[0]!,
      in_flight: null,
      lock_owner: null,
    };
    writeAll(data);
    const saved = readAll()[submission.id];
    if (!saved || saved.id !== submission.id) return false;
    schedule();
    return true;
  } catch {
    return false;
  }
}

function locked(entry: Pending): boolean {
  return typeof entry.in_flight === 'number' && Date.now() - entry.in_flight < LOCK_TTL;
}

async function remove(id: string): Promise<void> {
  const data = readAll();
  if (data[id]) {
    delete data[id];
    writeAll(data);
  }
}

async function sendOne(id: string, immediate: boolean): Promise<void> {
  if (confirmed.has(id)) return;
  let entry: Pending | undefined;
  try {
    const data = prune();
    const current = data[id];
    if (!current) return;
    if (expired(current)) {
      await remove(id);
      return;
    }
    if (locked(current)) return;
    if (!immediate && current.next_attempt_at > Date.now()) return;
    // Only retry to the endpoint currently configured for this form.
    if (current.endpoint !== config().endpoints[current.kind]) return;
    current.in_flight = Date.now();
    current.lock_owner = owner + ':' + uniqueId();
    writeAll(data);
    entry = { ...current };
    const check = readAll()[id];
    if (!check || check.lock_owner !== entry.lock_owner) return;
  } catch {
    return;
  }

  try {
    await deliver(entry.endpoint, { ...entry.payload, _submission_id: entry.id });
  } catch {
    try {
      const data = readAll();
      const current = data[id];
      if (current && current.lock_owner === entry.lock_owner) {
        if (expired(current)) {
          delete data[id];
        } else {
          current.attempts += 1;
          current.next_attempt_at = Date.now() + BACKOFF[Math.min(current.attempts, BACKOFF.length - 1)]!;
          current.in_flight = null;
          current.lock_owner = null;
        }
        writeAll(data);
      }
    } catch {
      /* The stored lock expires automatically. */
    }
    return;
  }

  confirmed.add(id);
  try {
    await remove(id);
  } catch {
    /* Keep the id in memory and retry deletion on the next check. */
  }
  try {
    if (entry.kind === 'demo') {
      track('demo_booked', {
        industry: entry.industry,
        demo_length: 45,
        source_page: entry.source_page,
        buffered: true,
      });
    } else {
      track('contact_submit', { industry: entry.industry, placeholder: 'false', buffered: true });
    }
  } catch {
    /* Analytics must not affect a successful submission. */
  }
}

const active = new Set<string>();

export async function retryPending(immediate = false): Promise<void> {
  try {
    const data = prune();
    const ids = Object.keys(data);
    await Promise.all(ids.map(async (id) => {
      if (active.has(id) || confirmed.has(id)) return;
      active.add(id);
      try {
        if (navigator.locks) {
          await navigator.locks.request('br-pending-submit:' + id, { ifAvailable: true }, async (lock) => {
            if (lock) await sendOne(id, immediate);
          });
        } else {
          await sendOne(id, immediate);
        }
      } finally {
        active.delete(id);
      }
    }));
  } catch {
    /* Storage may be unavailable. */
  } finally {
    schedule();
  }
}

function schedule(): void {
  window.clearTimeout(timer);
  timer = undefined;
  try {
    const data = readAll();
    let next = Infinity;
    for (const entry of Object.values(data)) {
      if (!entry) continue;
      const due = locked(entry) ? Math.max(entry.next_attempt_at, (entry.in_flight || 0) + LOCK_TTL) : entry.next_attempt_at;
      next = Math.min(next, due, Date.parse(entry.created_at) + EXPIRY);
    }
    if (Number.isFinite(next)) {
      timer = window.setTimeout(() => { void retryPending(false); }, Math.max(1000, Math.min(next - Date.now(), 2_147_000_000)));
    }
  } catch {
    /* Storage may be unavailable. */
  }
}

let booted = false;
export function bootPendingSubmissions(): void {
  if (booted) return;
  booted = true;
  window.addEventListener('online', () => { void retryPending(true); });
  window.addEventListener('storage', (event) => {
    if (event.key === KEY || event.key === null) schedule();
  });
  void retryPending(true);
}
