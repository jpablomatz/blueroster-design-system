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

export interface QuizCopy {
  INDUSTRY_LABEL: Record<Industry, string>;
  PAIN_PHRASE: Record<Pain, string>;
  WHY: Record<Pain, string>;
  LINK_LABEL: Partial<Record<Industry, string>>;
  WHY_OVERRIDE: Partial<Record<Industry, Partial<Record<Pain, string>>>>;
  PATH_FOR: Record<Industry, string>;
  title: string;
  titleOther: string;
  read: string;
  readOther: string;
  primary: string;
  primaryHref: string;
  fallbackHref: string;
}

const EN_COPY: QuizCopy = {
  INDUSTRY_LABEL,
  PAIN_PHRASE,
  WHY,
  LINK_LABEL,
  WHY_OVERRIDE,
  PATH_FOR,
  title: "{who} teams know {phrase}. Here's how Blue Roster handles it.",
  titleOther: "Shift teams know {phrase}. Here's how Blue Roster handles it.",
  read: 'Or read the {label} page first →',
  readOther: 'Or read Active Scheduling first →',
  primary: 'Book a demo',
  primaryHref: '/book-online',
  fallbackHref: '/active-scheduling',
};

export function isSpanishQuiz(): boolean {
  return document.documentElement.lang.toLowerCase().startsWith('es') ||
    location.pathname === '/es' || location.pathname.startsWith('/es/');
}

/**
 * SPECS routing. If the pain or the anchor is missing, link to the page top.
 * That fallback is not a fourth pain.
 */
export function resultHref(industry: Industry, pain: Pain | null, copy: QuizCopy = EN_COPY): string {
  const path = copy.PATH_FOR[industry] || copy.fallbackHref;
  if (!pain || !ANCHOR[pain]) return path;
  return `${path}#${ANCHOR[pain]}`;
}

function read<T extends string>(form: HTMLFormElement, name: string): T | null {
  const picked = form.querySelector<HTMLInputElement>(`input[name="${name}"]:checked`);
  return (picked?.value as T) || null;
}

export function bootQuiz(root: HTMLElement, esCopy?: QuizCopy): void {
  const spanish = isSpanishQuiz();
  const copy = spanish && esCopy ? esCopy : EN_COPY;
  const flags = () => {
    const current = config();
    return spanish ? { ...current, quiz_light_option: false, quiz_light_early_access: false } : current;
  };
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
    const { INDUSTRY_LABEL, PAIN_PHRASE, WHY, LINK_LABEL, WHY_OVERRIDE } = copy;
    const href = resultHref(ind, pain, copy);
    const phrase = pain ? PAIN_PHRASE[pain] : '';
    const who = INDUSTRY_LABEL[ind];
    const title = (ind === 'other' ? copy.titleOther : copy.title)
      .replace('{who}', who)
      .replace('{phrase}', phrase);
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
        (ind === 'other' ? copy.readOther : copy.read.replace('{label}', LINK_LABEL[ind] ?? who)).replace(/ →$/, spanish ? '\u00a0→' : ' →');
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
        primary.href = copy.primaryHref;
        primary.textContent = copy.primary;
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
      destination: lightFlow ? '/light-version' : copy.primaryHref,
    });
    track('quiz_complete', { industry: ind, pain: pain || '', size: '' });
  }

  root.querySelector('[data-result-primary]')?.addEventListener('click', () => {
    const cta = root.querySelector<HTMLAnchorElement>('[data-result-primary]')?.dataset.cta;
    if (cta) trackCta(cta, 'quiz_result');
    if (cta === 'book_demo') track('demo_start', { source_page: spanish ? '/es/start' : '/start' });
  });
  root.querySelector('[data-result-read]')?.addEventListener('click', () => {
    trackCta('read_landing', 'quiz_result');
  });
}
