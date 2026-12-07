export interface Feature {
  title: string;
  body: string;
  id?: string;
  /** Bold brand-blue supporting line on Manufacturing and Logistics certification cards. Not a figure. */
  oshaLine?: string;
}

export interface Industry {
  slug: 'manufacturing' | 'logistics' | 'healthcare';
  title: string;
  meta: string;
  eyebrow: string;
  h1: string;
  sub: string;
  image: string;
  imageAlt: string;
  ticker: string[];
  problemEyebrow: string;
  problemH2: string;
  problemBody: string;
  painH2: string;
  pains: { title: string; body: string; id?: string; stat?: { value: string; label: string } }[];
  /** Cards for "Where it breaks down" as drawn in the industry's own Figma frame. When set, replaces the stat card + pains. */
  problemCards?: { value?: string; title: string; body: string; id?: string }[];
  howH2: string;
  howSub: string;
  steps: { title: string; body: string }[];
  featuresEyebrow: string;
  featuresH2: string;
  featuresSub: string;
  features: Feature[];
  closingH2: string;
  closingBody: string;
  pose: string;
}

const osha = 'OSHA certifications checked before every assignment.';

export const industries: Industry[] = [
  {
    slug: 'manufacturing',
    title: 'Manufacturing Shift Scheduling Software | Blue Roster',
    meta: 'Stop filling shifts by text. Blue Roster assigns certified operators to open shifts before the line feels the gap.',
    eyebrow: 'Blue Roster for Manufacturing',
    h1: 'Your line stopped. Your scheduler is still texting.',
    sub: 'Blue Roster fills open shifts automatically — with the right certified person, before your line feels the gap.',
    image: '/assets/img/hero-manufacturing.webp',
    imageAlt: 'Manufacturing plant floor with workers and robotic arms.',
    ticker: [
      'CNC Operators',
      'Line Supervisors',
      'Shift Coverage',
      'OT Rules Engine',
      'Certification Tracking',
      'Demand Scheduling',
      'Production Lines',
    ],
    problemEyebrow: 'The real cost of reactive scheduling',
    problemH2: 'Manual scheduling is costing you more than you realize.',
    problemBody:
      "Manual scheduling isn't just inefficient — in manufacturing, it's a safety risk, a compliance liability, and a direct hit to output.",
    painH2: 'Three ways reactive scheduling hurts your operation.',
    problemCards: [
      { value: '4.5 h', title: 'Saved every week', body: 'That time belongs on the production floor.' },
      {
        id: 'overtime-costs',
        title: 'Overtime costs out of control',
        body: 'Without demand-driven scheduling, overtime is reactive and unevenly distributed — leading to cost overruns and team resentment. Rules-based OT assignment fixes this automatically.',
      },
      {
        id: 'coverage-gaps',
        title: 'Last-minute shifts — with the wrong person',
        body: 'When a certified operator calls in sick, who do you call? Blue Roster already knows — and sends the OT opportunity to the right person instantly, before the line feels it.',
      },
    ],
    pains: [
      {
        id: 'overtime-costs',
        title: 'Supervisor time back on the floor',
                body: 'Manually filling gaps, chasing certifications, and coordinating overtime calls takes time that belongs on the production floor.',
      },
      {
        title: 'Overtime costs out of control',
        body: 'Without demand-driven scheduling, overtime is reactive and unevenly distributed. Rules-based assignment is how Blue Roster approaches it.',
      },
      {
        id: 'coverage-gaps',
        title: 'Last-minute shifts',
        body: 'When a certified operator calls in sick, Blue Roster looks for someone certified, available, and under overtime — before the line feels it.',
      },
    ],
    howH2: 'From gap to covered in under 5 minutes.',
    howSub: "Blue Roster's Active Scheduling engine handles the process — certifications, availability, and overtime — every time.",
    steps: [
      {
        title: 'Gap detected',
        body: 'A certified operator calls in sick. Blue Roster identifies the gap and the certification requirements for that position.',
      },
      {
        title: 'Right person notified',
        body: 'The rules engine finds qualified, available operators ordered by your rules. The opportunity goes out without a group text.',
      },
      {
        title: 'Shift covered. Line keeps moving.',
        body: 'The operator accepts in the browser. Certifications are validated. The schedule updates.',
      },
    ],
    featuresEyebrow: 'Built for manufacturing operations',
    featuresH2: 'Every feature your operation actually needs.',
    featuresSub: "From daily shift coverage to workforce planning — for operations that can't afford surprises.",
    features: [
      {
        id: 'skills-certifications',
        title: 'Skills & OSHA certification tracking',
        oshaLine: osha,
        body: 'Know who holds which certifications and when they expire. Every shift is validated against those requirements.',
      },
      {
        title: 'Demand-driven scheduling',
        body: 'Build schedules from production requirements. Match headcount to lines, seasons, and shift patterns without a spreadsheet as the system of record.',
      },
      {
        title: 'Automated call-out',
        body: 'When a gap opens, Blue Roster identifies eligible operators by your rules and sends the opportunity.',
      },
      {
        title: 'Real-time coverage',
        body: 'See coverage across lines, crews, and shifts. Spot a thin position before it becomes a production problem.',
      },
      {
        title: 'Rules-based shift swapping',
        body: 'Operators swap shifts in the browser. The system checks certifications, overtime, and availability.',
      },
      {
        title: 'Works in the browser',
        body: 'No download required — it runs in any browser, phone included. Team members manage availability, accept overtime, and swap shifts from the phone they already have.',
      },
    ],
    closingH2: 'Ready to stop managing shifts by text message?',
    closingBody:
      'See how Blue Roster keeps your lines covered.',
    pose: 'bust-hard-hat',
  },
  {
    slug: 'logistics',
    title: 'Warehouse & Logistics Shift Scheduling | Blue Roster',
    meta: 'Peak season staffing without the group text. Blue Roster fills certified warehouse shifts in under 5 minutes.',
    eyebrow: 'Blue Roster for Logistics',
    h1: "Peak season hits hard when your schedule isn't ready.",
    sub: 'Blue Roster keeps the DC staffed for peak season and daily surges — with people certified for the equipment.',
    image: '/assets/img/hero-logistics.webp',
    imageAlt: 'Warehouse floor used on the logistics page in the live site asset library.',
    ticker: [
      'Forklift Operators',
      'Dock Supervisors',
      'Shift Coverage',
      'Surge Staffing',
      'Certification Tracking',
      'Q4 Planning',
      'Distribution Centers',
    ],
    problemEyebrow: 'The real cost of surge blindness',
    problemH2: 'When volume spikes, you need staff in minutes — not hours.',
    problemBody:
      "In logistics, demand doesn't wait for Monday morning planning. Blue Roster keeps your DC staffed through peak season, holiday surges, and the days in between.",
    painH2: 'Three ways your scheduling is costing you during peak.',
    pains: [
      {
        id: 'coverage-gaps',
        title: 'Volume shows up before the roster does',
        body: 'Peak spikes can arrive with little notice. Blue Roster offers the shift to people who are certified, available, and under overtime.',
      },
      {
        title: 'Equipment and the people certified to run it',
        body: 'Staffing under pressure is how uncertified operators end up on equipment. Blue Roster enforces forklift and reach-truck certifications on the assignment.',
      },
      {
        id: 'overtime-costs',
        title: 'Overtime that follows the rules',
                body: 'Unpredictable scheduling and uneven overtime are hard on a warehouse crew. Blue Roster offers overtime by your rules.',
      },
    ],
    howH2: 'From gap to covered in under 5 minutes.',
    howSub: 'The same three checks — certified, available, under overtime — applied to the dock, the aisle, and the surge.',
    steps: [
      {
        title: 'The surge or the call-out opens a gap',
        body: 'Inbound volume jumps, or someone calls out. Blue Roster sees the open roles and the certifications they require.',
      },
      {
        title: 'Certified people hear first',
        body: 'Eligible operators get the opportunity in the browser, ordered by your rules. No group text down the crew.',
      },
      {
        title: 'The floor updates',
        body: 'They accept. Certifications are checked again. The coverage view updates before the trailers stack up.',
      },
    ],
    featuresEyebrow: 'Built for logistics operations',
    featuresH2: 'Every tool you need to run your DC at full capacity.',
    featuresSub: 'From daily coverage to peak planning.',
    features: [
      {
        title: 'Demand-driven surge scheduling',
        body: 'Connect volume to the schedule. Adjust staffing from inbound volume, order velocity, and seasonal patterns before the gap is on the floor.',
      },
      {
        id: 'skills-certifications',
        title: 'Equipment certification enforcement',
        oshaLine: osha,
        body: 'Track forklift, reach truck, pallet jack, and OSHA certifications. Every assignment is validated. No one is put on equipment they are not certified to operate.',
      },
      {
        title: 'Real-time DC coverage',
        body: 'See staffing across zones, docks, and shifts. Spot a thin area before it becomes a bottleneck.',
      },
      {
        title: 'Automated call-out',
        body: 'When a gap opens, eligible certified operators get the overtime opportunity, ordered by your rules.',
      },
      {
        title: 'A roster that can absorb turnover',
        body: 'New hires pick up roles, certifications, and shifts without a side spreadsheet.',
      },
      {
        title: 'Works in the browser',
        body: 'No download required — it runs in any browser, phone included. Workers accept overtime, swap shifts, and view the schedule on their phone.',
      },
    ],
    closingH2: 'Ready to staff any surge in minutes, not hours?',
    closingBody:
      'See how Blue Roster keeps your DC staffed through peak season and daily surges.',
    pose: 'bust-plain',
  },
  {
    slug: 'healthcare',
    title: 'Healthcare Staff Scheduling Software | Blue Roster',
    meta: 'Credential-checked coverage on every shift. Blue Roster fills gaps with people who hold the license the unit requires.',
    eyebrow: 'Blue Roster for Healthcare',
    h1: "A coverage gap isn't just costly. It's dangerous.",
    sub: 'Blue Roster assigns credentialed staff to every shift — so the unit is covered and the license is current.',
    image: '/assets/img/hero-healthcare.webp',
    imageAlt: 'Hospital floor, from the live site asset library.',
    ticker: [
      'RN Licenses',
      'BLS / ACLS',
      'Unit Coverage',
      'Call-outs',
      'Credential Tracking',
      '24/7 Coverage',
    ],
    problemEyebrow: 'Where a gap becomes a risk',
    problemH2: 'In healthcare, a scheduling gap is more than an HR problem.',
    problemBody:
      'A call-out on a unit is a coverage problem and a credential problem at the same time. Blue Roster checks both before the shift is offered.',
    painH2: 'Three risks hiding in your scheduling process.',
    pains: [
      {
        id: 'coverage-gaps',
        title: 'The shift starts short',
        body: 'Someone calls out and the charge nurse starts texting. Blue Roster already has the list of people who are credentialed, available, and under overtime.',
      },
      {
        title: 'A license lapses quietly',
        body: 'RN licenses, BLS, ACLS, and unit credentials expire on their own calendar. If the schedule cannot see that, it keeps offering the shift.',
      },
      {
        id: 'overtime-costs',
        title: 'Overtime lands on whoever picks up',
                body: 'The person who answers is not always the person who should take the hours. Blue Roster flags who is already over overtime before you make the call.',
      },
    ],
    howH2: 'From gap to covered in under 5 minutes.',
    howSub: 'Credential, availability, overtime. Then the offer.',
    steps: [
      {
        title: 'Gap or credential alert',
        body: 'A nurse calls in, or a license is approaching expiry. Blue Roster opens the fill with the credentials that unit requires.',
      },
      {
        title: 'Credentialed match',
        body: 'Available staff with the right credentials are ordered by your overtime rules. No manual license check in a binder.',
      },
      {
        title: 'Coverage confirmed',
        body: 'They accept in the browser. Credentials are checked again. The schedule and the record update together.',
      },
    ],
    featuresEyebrow: 'Built for healthcare operations',
    featuresH2: 'Every feature your team needs to stay covered and compliant.',
    featuresSub: 'Credential tracking and coverage visibility for facilities where the assignment matters.',
    features: [
      {
        id: 'skills-certifications',
        title: 'License and credential tracking',
        body: 'Track RN licenses, CNA, BLS, ACLS, and specialty certifications. Expired credentials are blocked from the assignment.',
      },
      {
        title: 'Absence alerts',
        body: 'When someone calls in, the system identifies the gap and who is credentialed to cover it.',
      },
      {
        title: 'Rules for the unit',
        body: 'Credential requirements by unit and overtime limits are checked on the assignment.',
      },
      {
        title: 'Coverage you can see',
        body: 'Credential status, coverage, and open gaps across units and shifts, in one view.',
      },
      {
        title: 'Swaps that keep the credential',
        body: 'Staff swap shifts with colleagues who hold the credentials that shift requires.',
      },
      {
        title: 'Works in the browser',
        body: 'No download required — it runs in any browser, phone included.',
      },
    ],
    closingH2: 'Ready to make every shift covered?',
    closingBody:
      'See how Blue Roster keeps every shift covered and every required credential checked.',
    pose: 'face-calm',
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((item) => item.slug === slug);
}
