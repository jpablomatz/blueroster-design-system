import { captureAttribution, config, hasGlobalPrivacyControl, loadTags, track, trackCta } from './analytics';
import { bootPendingSubmissions, deliver, savePending, uniqueId, type Submission } from './pending-submit';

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
  const settings = document.querySelector<HTMLButtonElement>('[data-cookie-settings]');
  let reopened = false;

  const close = () => {
    banner.hidden = true;
    if (reopened) settings?.focus();
    reopened = false;
  };

  if (hasGlobalPrivacyControl()) {
    localStorage.setItem('br-consent', 'denied');
    banner.hidden = true;
  } else if (localStorage.getItem('br-consent')) {
    banner.hidden = true;
    loadTags();
  } else {
    banner.hidden = false;
  }

  banner.querySelector('[data-consent-accept]')?.addEventListener('click', () => {
    // Global Privacy Control takes precedence over accepting analytics.
    if (hasGlobalPrivacyControl()) {
      localStorage.setItem('br-consent', 'denied');
    } else {
      localStorage.setItem('br-consent', 'granted');
      loadTags();
    }
    close();
  });
  banner.querySelector('[data-consent-reject]')?.addEventListener('click', () => {
    localStorage.setItem('br-consent', 'denied');
    close();
  });
  settings?.addEventListener('click', () => {
    reopened = true;
    banner.hidden = false;
    banner.focus();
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
  document.querySelectorAll<HTMLVideoElement>('video[data-video-id]').forEach((player) => {
    player.addEventListener('play', () => {
      track('video_play', { video_id: player.dataset.videoId || '' });
    }, { once: true });
  });
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function contactForm(): void {
  document.querySelectorAll<HTMLFormElement>('[data-form="contact"], [data-form="demo"]').forEach((form) => {
    const kind = form.dataset.form === 'demo' ? 'demo' : 'contact';
    const industry = form.querySelector<HTMLSelectElement>('[name="industry"]');
    if (kind === 'demo' && industry) {
      try {
        const quiz = JSON.parse(sessionStorage.getItem('br-quiz') || '{}') as { industry?: string };
        const labels: Record<string, string> = {
          logistics: 'Logistics',
          manufacturing: 'Manufacturing',
          healthcare: 'Healthcare',
          'fire-departments': 'Fire Departments',
          other: 'Other',
        };
        const label = quiz.industry ? labels[quiz.industry] : undefined;
        if (label && Array.from(industry.options).some((o) => o.value === label)) industry.value = label;
      } catch {
        /* The questionnaire is optional. */
      }
    }

    let pending = false;
    const privacyConsent = form.querySelector<HTMLInputElement>('[name="consent"]');
    const clearConsentError = () => {
      if (!privacyConsent) return;
      privacyConsent.removeAttribute('aria-invalid');
      const slot = form.querySelector<HTMLElement>('[data-error-for="consent"]');
      if (slot) slot.hidden = true;
    };
    privacyConsent?.addEventListener('change', () => {
      if (privacyConsent.checked) clearConsentError();
      const time = form.querySelector<HTMLInputElement>('[name="consent_timestamp"]');
      if (time) time.value = privacyConsent.checked ? new Date().toISOString() : '';
    });
    form.addEventListener('reset', () => {
      clearConsentError();
      const time = form.querySelector<HTMLInputElement>('[name="consent_timestamp"]');
      if (time) time.value = '';
    });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (pending) return;
      const name = form.querySelector<HTMLInputElement>('[name="name"]');
      const email = form.querySelector<HTMLInputElement>('[name="email"]');
      let invalid = false;
      const setError = (input: HTMLInputElement | null, message: string) => {
        if (!input) return;
        const slot = form.querySelector<HTMLElement>('[data-error-for="' + input.name + '"]');
        const bad = message.length > 0;
        input.setAttribute('aria-invalid', String(bad));
        if (slot) {
          slot.hidden = !bad;
          slot.textContent = message;
        }
        if (bad) invalid = true;
      };
      const spanish = document.documentElement.lang === 'es-MX';
      const consentBox = form.querySelector<HTMLInputElement>('[name="consent"]');
      const consentTime = form.querySelector<HTMLInputElement>('[name="consent_timestamp"]');
      setError(name, name && name.value.trim() ? '' : spanish ? 'Escribe tu nombre.' : 'Please enter your name.');
      setError(email, email && isEmail(email.value.trim()) ? '' : spanish ? 'Escribe un correo de trabajo válido.' : 'Please enter a valid work email.');
      setError(consentBox, consentBox?.checked ? '' : spanish ? 'Acepta el tratamiento de tus datos antes de enviar esta solicitud.' : 'Please agree to the processing of your details before sending this request.');
      const fail = form.querySelector<HTMLElement>('[data-form-fail]');
      const ok = form.querySelector<HTMLElement>('[data-form-success]');
      if (fail) fail.hidden = true;
      if (ok) ok.hidden = true;
      const buffered = form.querySelector<HTMLElement>('[data-form-buffered]');
      if (buffered) buffered.hidden = true;
      if (invalid || !consentBox?.checked) {
        form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
        return;
      }

      const honey = form.querySelector<HTMLInputElement>('[name="_honey"]');
      if (honey?.value) return;

      const endpoint = config().endpoints[kind];
      if (!endpoint) {
        if (fail) fail.hidden = false;
        return;
      }

      captureAttribution();
      if (consentTime) consentTime.value = new Date().toISOString();
      const payload: Record<string, string> = {};
      new FormData(form).forEach((value, key) => {
        if (typeof value === 'string') payload[key] = value;
      });
      const selectedIndustry = industry?.value || '';
      const id = uniqueId();
      payload._submission_id = id;
      const submission: Submission = {
        id,
        kind,
        endpoint,
        payload,
        created_at: new Date().toISOString(),
        industry: selectedIndustry,
        source_page: location.pathname,
      };
      const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      pending = true;
      if (button) button.disabled = true;
      form.setAttribute('aria-busy', 'true');
      try {
        try {
          await deliver(endpoint, payload);
        } catch {
          if (savePending(submission)) {
            if (buffered) buffered.hidden = false;
            form.reset();
            try { captureAttribution(); } catch { /* The submission is already saved. */ }
          } else if (fail) {
            fail.hidden = false;
          }
          return;
        }

        if (ok) ok.hidden = false;
        form.reset();
        captureAttribution();
        try {
          if (kind === 'demo') {
            track('demo_booked', { industry: selectedIndustry, demo_length: 45, source_page: location.pathname });
          } else {
            track('contact_submit', { industry: selectedIndustry, placeholder: 'false' });
          }
        } catch {
          /* Analytics must not affect a successful submission. */
        }
      } finally {
        pending = false;
        if (button) button.disabled = false;
        form.removeAttribute('aria-busy');
      }
    });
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
  bootPendingSubmissions();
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
