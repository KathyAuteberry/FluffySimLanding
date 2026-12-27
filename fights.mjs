// How far each mechanic is, in the order of `fights.<id>.mechanics` in text/*.mjs.
// Copied from FluffySim's docs/user-guide/SUPPORTED-ENCOUNTERS.md (4.2.0).
// One letter per strategy: v verified, p playable, a alpha, - not there yet. A trailing L: has a Learn Mode.
export const fights = [
  { id: 'fru', strategies: ['elemental', 'mana'], state: 'vv vv vv vv avL avL av avL avL av av av' },
  { id: 'dmu', strategies: ['elemental', 'mana'], state: 'avL avL avL -vL vvL -pL -pL -pL -aL -a -a -a -a -a -a' },
  { id: 'top', strategies: ['elemental', 'mana'], state: 'v-L v-L v-L v-L v-L v-L v-L v-L a-L a-L a-L -- -- -- a- -- --' },
  { id: 'dsr', strategies: ['elemental', 'mana'], state: 'v- v- v- v- v- v- v-L v-L v-L v- v- v- v- v- v- v- v- v- v- v- v- v- a-' },
  { id: 'tea', strategies: ['elemental', 'mana'], state: 'av av av av av av avL av av av av av' },
  { id: 'uwu', strategies: ['elemental', 'mana'], state: 'a- a- a- a- a- a- a- a- a- a- a-' },
  { id: 'ucob', strategies: ['elemental', 'mana'], state: 'a- a- a- a-L a-L a- a- a- a- a- a- a- a- a-L a-' },
];
