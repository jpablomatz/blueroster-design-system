/** Visible figures have no citable source yet. */
export const STAT_NOTE = 'Illustrative figures';

export function hasStat(text: string): boolean {
  return /under five minutes|under 5 minutes|4\.5|78%|100% osha|zero license gaps|544|68 shifts|18 minutes|22 hours/i.test(text);
}
