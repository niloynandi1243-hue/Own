/**
 * Education timeline data. Only verified facts belong here.
 * Optional fields are shown on the page only when filled in, so nothing is invented.
 * Step 11 (Admin) will edit this data from the dashboard.
 */
export type Bilingual = { en: string; bn: string };

export type EducationEntry = {
  id: 'ssc' | 'hsc' | 'dvm';
  inProgress?: boolean;
  institution?: Bilingual;
  period?: Bilingual;
  result?: Bilingual;
};

export const education: EducationEntry[] = [
  { id: 'ssc' },
  { id: 'hsc' },
  { id: 'dvm', inProgress: true },
];
