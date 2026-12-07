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
  toggle.addEventListener('click', () => {
    const open = panel.hasAttribute('hidden');
    panel.toggleAttribute('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || panel.hasAttribute('hidden')) return;
    panel.setAttribute('hidden', '');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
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
  loadTags();
}
