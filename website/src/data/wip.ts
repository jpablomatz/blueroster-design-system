/** Routes that render the work-in-progress placeholder. Not indexed. */
export const wipPages: Record<string, string> = {
  industries: 'Industries',
  privacy: 'Privacy',
  terms: 'Terms',
  cookies: 'Cookies',
  accessibility: 'Accessibility',
  security: 'Security',
  help: 'Help',
  careers: 'Careers',
  blog: 'Blog',
  'help/categories/administrator-features': 'Administrator features',
  'help/categories/employee-tool': 'Employee tool',
  'help/categories/getting-started': 'Getting started',
  'help/tags/access': 'Help · access',
  'help/tags/assignments': 'Help · assignments',
  'help/tags/faq': 'Help · FAQ',
  'help/tags/fixes': 'Help · fixes',
  'help/tags/help': 'Help · help',
  'help/tags/permissons': 'Help · permissions',
  'help/tags/security': 'Help · security',
  'help/tags/staffing': 'Help · staffing',
  'help/tags/support': 'Help · support',
  'post/complete-administrator-manual': 'Administrator manual',
  'post/frequently-asked-questions-faq': 'Help FAQ',
  'post/gantt-views': 'Gantt views',
  'post/give-feedback': 'Give feedback',
  'post/introduction-to-the-administrator-application': 'Administrator application',
  'post/mastering-catalogs': 'Catalogs',
  'post/quick-start-on-mobile': 'Quick start on mobile',
  'post/roles-permissions': 'Roles and permissions',
  'post/schedule-catalogs': 'Schedule catalogs',
  'post/schedules': 'Schedules',
  'post/training-module-the-action-center': 'Action Center',
  'post/user-guide-blue-roster-digital-agenda-management-tool': 'User guide',
  'post/workload': 'Workload',
  'service-page/intro-to-blue-roster-software': 'Intro to Blue Roster',
};

export function wipHref(name: string): string {
  const slug = Object.entries(wipPages).find(([, label]) => label === name)?.[0];
  return slug ? `/${slug}` : `/wip?page=${encodeURIComponent(name)}`;
}
