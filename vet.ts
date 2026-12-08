/**
 * Veterinary Journey data. Only verified facts belong in `vetRecord`.
 *
 * `frameworks` are widely used, publicly documented ideas in veterinary and animal-welfare
 * science. They are shown as general knowledge, never as claims about the owner's own work.
 * Their wording lives in `vet.fw.*` of the i18n dictionaries.
 *
 * `vetRecord` is the owner's personal learning record (coursework, hands-on experience,
 * field observation, interests). It is empty on purpose: nothing has been supplied yet,
 * so nothing is shown. Step 11 (Admin) will edit this from the dashboard.
 */
export type Bilingual = { en: string; bn: string };

export type Framework = {
  id: 'freedoms' | 'domains' | 'onehealth';
  items: string[];
};

export const frameworks: Framework[] = [
  { id: 'freedoms', items: ['hunger', 'discomfort', 'pain', 'behaviour', 'fear'] },
  { id: 'domains', items: ['nutrition', 'environment', 'health', 'behaviour', 'mind'] },
  { id: 'onehealth', items: ['people', 'animals', 'environment'] },
];

export type VetEntryKind = 'coursework' | 'practical' | 'observation' | 'interest';

export type VetEntry = {
  id: string;
  kind: VetEntryKind;
  title: Bilingual;
  note?: Bilingual;
};

export const vetRecord: VetEntry[] = [];
