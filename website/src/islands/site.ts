import { captureAttribution, config, loadTags, track, trackCta } from './analytics';

function headerShadow(): void {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  const apply = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  apply();
  window.addEventListener('scroll', apply, { passive: true });
}

function mobileNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = document.querySelector<HTMLElement>('[data-nav-panel]');
  if (!toggle || !panel) return;
  const icon = toggle.querySelector<HTMLElement>('.material-icons-outlined');
  /** One place for open/close: panel, aria, icon and the body scroll lock (html.nav-open). */
  const set = (open: boolean) => {
    panel.toggleAttribute('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
    document.documentElement.classList.toggle('nav-open', open);
    if (icon) icon.textContent = open ? 'close' : 'menu';
  };
  toggle.addEventListener('click', () => set(panel.hasAttribute('hidden')));
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hasAttribute('hidden')) return;
    set(false);
    toggle.focus();
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', (e) => { if (e.matches) set(false); });
}

/** Header dropdowns (desktop + mobile nav): button[aria-expanded] + panel[hidden]. Esc closes, outside click closes. */
function disclosures(): void {
  const groups = Array.from(document.querySelectorAll<HTMLElement>('[data-disclosure]'));
  const parts = groups
    .map((group) => {
      const button = group.querySelector<HTMLButtonElement>('button[aria-controls]');
      const panel = button ? document.getElementById(button.getAttribute('aria-controls') || '') : null;
      return button && panel ? { group, button, panel } : null;
    })
    .filter((p): p is { group: HTMLElement; button: HTMLButtonElement; panel: HTMLElement } => Boolean(p));
  const set = (p: (typeof parts)[number], open: boolean) => {
    p.button.setAttribute('aria-expanded', String(open));
    p.panel.hidden = !open;
    p.group.classList.toggle('is-open', open);
  };
  parts.forEach((p) => {
    p.button.addEventListener('click', () => {
      const open = p.button.getAttribute('aria-expanded') !== 'true';
      parts.forEach((o) => { if (o !== p && o.group.parentElement === p.group.parentElement) set(o, false); });
      set(p, open);
    });
    p.group.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && p.button.getAttribute('aria-expanded') === 'true') {
        event.stopPropagation();
        set(p, false);
        p.button.focus();
      }
    });
    p.group.addEventListener('focusout', (event) => {
      const next = event.relatedTarget as Node | null;
      if (next && !p.group.contains(next) && p.group.closest('.nav-main')) set(p, false);
    });
  });
  document.addEventListener('click', (event) => {
    const target = event.target as Node;
    parts.forEach((p) => { if (!p.group.contains(target) && p.group.closest('.nav-main')) set(p, false); });
  });
}

function consent(): void {
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  if (!banner) return;
  const { gtmId, linkedInPartnerId } = config();
  const empty = !gtmId && !linkedInPartnerId;
  banner.hidden = false;
  const note = banner.querySelector('[data-consent-empty]');
  if (note) note.toggleAttribute('hidden', !empty);
  if (localStorage.getItem('br-consent')) {
    banner.hidden = true;
    loadTags();
    return;
  }
  banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => {
    localStorage.setItem('br-consent', 'granted');
    banner.hidden = true;
    loadTags();
  });
  banner.querySelector('[data-consent-reject]')?.addEventListener('click', () => {
    localStorage.setItem('br-consent', 'denied');
    banner.hidden = true;
  });
}

function ctas(): void {
  document.addEventListener('click', (event) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cta]');
    if (!target) return;
    trackCta(target.dataset.cta || '', target.dataset.location || '');
    if (target.dataset.quizStart) {
      track('quiz_start', { source: target.dataset.quizStart });
    }
    if (target.dataset.cta === 'book_demo') {
      track('demo_start', { source_page: location.pathname });
    }
  });
}

function faqs(): void {
  document.querySelectorAll<HTMLDetailsElement>('[data-faq]').forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      track('faq_expand', { question_id: item.dataset.faq || '' });
    });
  });
}

function scrollDepth(): void {
  const marks = new Set<number>();
  const onScroll = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    const ratio = window.scrollY / max;
    for (const mark of [50, 90]) {
      if (ratio >= mark / 100 && !marks.has(mark)) {
        marks.add(mark);
        track('scroll_depth', { percent: mark });
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

function video(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-video]');
  if (!button) return;
  button.addEventListener('click', () => {
    const id = button.dataset.video || 'home-cut';
    track('video_play', { video_id: id });
    button.disabled = true;
    const note = document.createElement('p');
    note.className = 'todo';
    note.textContent = 'PLACEHOLDER · Video file is not in this handoff. video_complete is not fired.';
    button.after(note);
  });
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function contactForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-form="contact"]');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.querySelector<HTMLInputElement>('[name="name"]');
    const email = form.querySelector<HTMLInputElement>('[name="email"]');
    let invalid = false;
    const setError = (input: HTMLInputElement | null, message: string) => {
      if (!input) return;
      const slot = form.querySelector<HTMLElement>(`[data-error-for="${input.name}"]`);
      const bad = message.length > 0;
      input.setAttribute('aria-invalid', String(bad));
      if (slot) {
        slot.hidden = !bad;
        slot.textContent = message;
      }
      if (bad) invalid = true;
    };
    setError(name, name && name.value.trim() ? '' : 'Please enter your name.');
    setError(email, email && isEmail(email.value.trim()) ? '' : 'Please enter a valid work email.');
    const fail = document.querySelector<HTMLElement>('[data-form-fail]');
    const ok = document.querySelector<HTMLElement>('[data-form-success]');
    if (invalid) {
      if (fail) fail.hidden = true;
      if (ok) ok.hidden = true;
      return;
    }
    const endpoint = config().endpoints.contact;
    track('contact_submit', {
      industry: form.querySelector<HTMLSelectElement>('[name="industry"]')?.value || '',
      placeholder: endpoint ? 'false' : 'true',
    });
    if (!endpoint) {
      if (ok) ok.hidden = true;
      if (fail) fail.hidden = false;
      return;
    }
    // Endpoint is a placeholder string until the team sets FORM_ENDPOINTS.contact.
    if (ok) ok.hidden = false;
  });
}

function waitlistForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-form="waitlist"]');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = form.querySelector<HTMLInputElement>('[name="email"]');
    const slot = form.querySelector<HTMLElement>('[data-error-for="email"]');
    const valid = !!email && isEmail(email.value.trim());
    if (email) email.setAttribute('aria-invalid', String(!valid));
    if (slot) {
      slot.hidden = valid;
      slot.textContent = valid ? '' : 'Use your work email so we can reach the right team.';
    }
    if (!valid || !email) return;
    const params = new URLSearchParams(location.search);
    track('light_waitlist_submit', {
      industry: params.get('industry') || '',
      pain: params.get('pain') || '',
    });
    trackCta('early_access', 'light_alt');
    const success = document.querySelector<HTMLElement>('[data-waitlist-success]');
    if (success) success.hidden = false;
    form.hidden = true;
  });
}

/** Book a demo: interactive PREVIEW only. No scheduler connected; nothing is sent or stored. */
function demoForm(): void {
  const form = document.querySelector<HTMLFormElement>('[data-form="demo"]');
  if (!form) return;
  const calendar = form.querySelector<HTMLElement>('[data-calendar]');
  const times = form.querySelector<HTMLElement>('[data-times]');
  const confirm = document.querySelector<HTMLElement>('[data-demo-confirm]');
  let day = '';
  let time = '';

  // Real dates: the current week from Sunday, through today + 13. Past days are disabled.
  if (calendar) {
    calendar.querySelectorAll('button, .calendar-pad').forEach((el) => el.remove());
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const first = new Date(today);
    first.setDate(today.getDate() - today.getDay());
    const last = new Date(today);
    last.setDate(today.getDate() + 13);
    const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    for (const d = new Date(first); d <= last; d.setDate(d.getDate() + 1)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(d.getDate());
      const label = fmt.format(d);
      button.setAttribute('aria-label', label);
      button.dataset.day = label;
      if (d < today) {
        button.disabled = true;
      } else {
        button.setAttribute('aria-pressed', 'false');
      }
      calendar.append(button);
    }
  }

  const slot = (name: string) => form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
  const showError = (name: string, message: string) => {
    const el = slot(name);
    if (!el) return;
    el.hidden = !message;
    el.textContent = message;
  };
  const pick = (group: HTMLElement | null, attr: 'day' | 'time', onPick: (v: string) => void) => {
    group?.addEventListener('click', (event) => {
      const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('button');
      if (!button || button.disabled || !group.contains(button)) return;
      group.querySelectorAll<HTMLButtonElement>('button[aria-pressed]').forEach((b) => {
        const on = b === button;
        b.classList.toggle('is-selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
      onPick(button.dataset[attr] || button.textContent || '');
      showError(attr, '');
    });
  };
  form.querySelectorAll<HTMLInputElement>('[name="name"], [name="email"]').forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      input.setAttribute('aria-invalid', 'false');
      showError(input.name, '');
    });
  });
  pick(calendar, 'day', (v) => { day = v; });
  pick(times, 'time', (v) => { time = v; });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.querySelector<HTMLInputElement>('[name="name"]');
    const email = form.querySelector<HTMLInputElement>('[name="email"]');
    let invalid = false;
    const setError = (input: HTMLInputElement | null, message: string) => {
      if (!input) return;
      input.setAttribute('aria-invalid', String(message.length > 0));
      showError(input.name, message);
      if (message) invalid = true;
    };
    showError('day', day ? '' : 'Please pick a day.');
    showError('time', time ? '' : 'Please pick a time.');
    if (!day || !time) invalid = true;
    setError(name, name && name.value.trim() ? '' : 'Please enter your name.');
    setError(email, email && isEmail(email.value.trim()) ? '' : 'Please enter a valid work email.');
    if (invalid) {
      form.querySelector<HTMLElement>('.mkt-error:not([hidden])')?.scrollIntoView({ block: 'center' });
      return;
    }
    // PLACEHOLDER · No scheduler chosen yet (WIP-MISSING "Book a demo (scheduler)"). demo_booked is NOT fired.
    track('demo_preview_submit', { placeholder: 'true' });
    const summary = document.querySelector<HTMLElement>('[data-demo-summary]');
    if (summary) summary.textContent = `You picked ${day} at ${time}.`;
    form.hidden = true;
    if (confirm) {
      confirm.hidden = false;
      confirm.focus();
    }
  });

  document.querySelector('[data-demo-reset]')?.addEventListener('click', () => {
    if (confirm) confirm.hidden = true;
    form.hidden = false;
    form.querySelector<HTMLButtonElement>('[data-calendar] button:not(:disabled)')?.focus();
  });
}

export function bootSite(): void {
  captureAttribution();
  headerShadow();
  mobileNav();
  disclosures();
  consent();
  ctas();
  faqs();
  scrollDepth();
  video();
  contactForm();
  waitlistForm();
  demoForm();
  loadTags();
}
