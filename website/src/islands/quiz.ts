import { config, track, trackCta } from './analytics';

type Industry = 'logistics' | 'manufacturing' | 'healthcare' | 'fire-departments' | 'other';
type Pain = 'callouts' | 'certifications' | 'overtime';
type PathChoice = 'demo' | 'light';

const INDUSTRY_LABEL: Record<Industry, string> = {
  logistics: 'Logistics',
  manufacturing: 'Manufacturing',
  healthcare: 'Healthcare',
  /* Title label (Hemmingway fire-site-integration-v1, approved by Matz Dec 7). */
  'fire-departments': 'Fire department',
  other: 'Shift',
};

const PAIN_PHRASE: Record<Pain, string> = {
  callouts: 'last-minute call-outs',
  certifications: 'lapsed certifications',
  overtime: 'overtime that runs over budget',
};

const WHY: Record<Pain, string> = {
  callouts:
    'Open shifts go only to people who are certified, available and under OT.',
  certifications: 'Expired licenses never make the schedule. Zero license gaps.',
  overtime: "Blue Roster flags who's already over OT before you make the call.",
};

/** Link label when it differs from the title label (Hemmingway fire-site-integration-v1, approved). */
const LINK_LABEL: Partial<Record<Industry, string>> = { 'fire-departments': 'Fire Departments' };
/** Fire-only why override for certifications (approved copy: no stat, no "licenses"). */
const WHY_OVERRIDE: Partial<Record<Industry, Partial<Record<Pain, string>>>> = {
  'fire-departments': { certifications: 'Lapsed certifications never make the schedule.' },
};

const ANCHOR: Record<Pain, string> = {
  callouts: 'coverage-gaps',
  certifications: 'skills-certifications',
  overtime: 'overtime-costs',
};

const PATH_FOR: Record<Industry, string> = {
  logistics: '/logistics',
  manufacturing: '/manufacturing',
  healthcare: '/healthcare',
  'fire-departments': '/fire-departments',
  other: '/active-scheduling',
};

/**
 * SPECS routing. If the pain or the anchor is missing, link to the page top.
 * That fallback is not a fourth pain.
 */
export function resultHref(industry: Industry, pain: Pain | null): string {
  const path = PATH_FOR[industry] || '/active-scheduling';
  if (!pain || !ANCHOR[pain]) return path;
  return `${path}#${ANCHOR[pain]}`;
}

function read<T extends string>(form: HTMLFormElement, name: string): T | null {
  const picked = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
  return (picked?.value as T) || null;
}

export function bootQuiz(root: HTMLElement): void {
  const flags = () => config();
  const panels = [...root.querySelectorAll<HTMLElement>('[data-panel]')];
  const show = (id: string) => {
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== id;
    });
    const panel = panels.find((item) => item.dataset.panel === id);
    const heading = panel?.querySelector<HTMLElement>('h1, h2');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  };

  let industry: Industry | null = null;
  let pain: Pain | null = null;
  let pathChoice: PathChoice = 'demo';

  const error = (panel: HTMLElement, on: boolean) => {
    const el = panel.querySelector<HTMLElement>('[data-step-error]');
    if (el) el.hidden = !on;
  };

  root.querySelector('[data-quiz-begin]')?.addEventListener('click', () => {
    track('quiz_start', { source: 'quiz_entry' });
    track('quiz_step', { step: 1 });
    show('q1');
  });

  root.querySelectorAll<HTMLButtonElement>('[data-back]').forEach((button) => {
    button.addEventListener('click', () => {
      const dest = button.dataset.back || 'entry';
      show(dest);
    });
  });

  root.querySelectorAll<HTMLAnchorElement>('[data-quiz-skip]').forEach((link) => {
    link.addEventListener('click', () => {
      const step = link.dataset.quizSkip || '';
      track('quiz_skip', { step });
    });
  });

  const bindStep = (panelId: string, field: string, next: (value: string) => void) => {
    const panel = root.querySelector<HTMLElement>(`[data-panel="${panelId}"]`);
    const form = panel?.querySelector('form');
    form?.addEventListener('submit', (event) => {
      event.preventDefault();
      const value = read(form, field);
      if (!value) {
        if (panel) error(panel, true);
        return;
      }
      if (panel) error(panel, false);
      next(value);
    });
  };

  bindStep('q1', 'industry', (value) => {
    industry = value as Industry;
    track('quiz_q1', { industry: value });
    track('quiz_step', { step: 2, answer: value });
    show('q2');
  });

  bindStep('q2', 'pain', (value) => {
    pain = value as Pain;
    track('quiz_q2', { pain: value });
    track('quiz_step', { step: 3, answer: value });
    show('q3');
  });

  let revealed = false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  bindStep('q3', 'path', (value) => {
    const lightOn = flags().quiz_light_option;
    pathChoice = lightOn ? (value as PathChoice) : 'demo';
    track('quiz_q3', { path: pathChoice === 'light' ? 'light' : 'demo' });
    track('quiz_path_select', { path: pathChoice === 'light' ? 'light' : 'demo' });
    if (reduceMotion) {
      finish();
      return;
    }
    show('calculating');
    window.setTimeout(finish, 1500);
  });

  function finish(): void {
    if (revealed) return;
    revealed = true;
    const ind = industry || 'other';
    const href = resultHref(ind, pain);
    const phrase = pain ? PAIN_PHRASE[pain] : '';
    const who = INDUSTRY_LABEL[ind];
    const title =
      ind === 'other'
        ? `Shift teams know ${phrase}. Here's how Blue Roster handles it.`
        : `${who} teams know ${phrase}. Here's how Blue Roster handles it.`;
    const titleEl = root.querySelector('[data-result-title]');
    const whyEl = root.querySelector('[data-result-why]');
    const link = root.querySelector<HTMLAnchorElement>('[data-result-read]');
    const primary = root.querySelector<HTMLAnchorElement>('[data-result-primary]');
    const placeholder = root.querySelector<HTMLElement>('[data-result-placeholder]');
    const osha = root.querySelector<HTMLElement>('[data-result-osha]');
    if (titleEl) titleEl.textContent = title;
    if (whyEl && pain) whyEl.textContent = WHY_OVERRIDE[ind]?.[pain] ?? WHY[pain];
    if (osha) osha.hidden = pain !== 'certifications' || ind === 'fire-departments';
    if (link) {
      link.href = href;
      link.textContent =
        ind === 'other' ? 'Or read Active Scheduling first →' : `Or read the ${LINK_LABEL[ind] ?? who} page first →`;
    }
    const lightFlow = flags().quiz_light_option && flags().quiz_light_early_access && pathChoice === 'light';
    const lightPlaceholder = flags().quiz_light_option && !flags().quiz_light_early_access && pathChoice === 'light';
    if (primary) {
      if (lightFlow) {
        const q = new URLSearchParams({ industry: ind, pain: pain || '' });
        primary.href = `/light-version?${q.toString()}`;
        primary.textContent = 'Get early access';
        primary.dataset.cta = 'early_access';
        primary.dataset.location = 'light_alt';
      } else {
        primary.href = '/book-online';
        primary.textContent = 'Book a demo';
        primary.dataset.cta = 'book_demo';
        primary.dataset.location = 'quiz_result';
      }
    }
    if (placeholder) placeholder.hidden = !lightPlaceholder;
    show('result');
    sessionStorage.setItem(
      'br-quiz',
      JSON.stringify({ industry: ind, pain, path: pathChoice, completed: true }),
    );
    track('quiz_result', {
      industry: ind,
      pain: pain || '',
      path: pathChoice,
      destination: lightFlow ? '/light-version' : '/book-online',
    });
    track('quiz_complete', { industry: ind, pain: pain || '', size: '' });
  }

  root.querySelector('[data-result-primary]')?.addEventListener('click', () => {
    const cta = root.querySelector<HTMLAnchorElement>('[data-result-primary]')?.dataset.cta;
    if (cta) trackCta(cta, 'quiz_result');
    if (cta === 'book_demo') track('demo_start', { source_page: '/start' });
  });
  root.querySelector('[data-result-read]')?.addEventListener('click', () => {
    trackCta('read_landing', 'quiz_result');
  });
}
