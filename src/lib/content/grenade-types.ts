/** Stable snapshot keys and their canonical English labels. */
export const GRENADE_ORDER = ['smoke', 'flash', 'molotov', 'he'] as const;
export type GrenadeType = (typeof GRENADE_ORDER)[number];
export type Side = 'T' | 'CT';

export const grenadeLabels: Record<GrenadeType, [string, string]> = {
  smoke: ['Smoke', 'smokes'],
  flash: ['Flash', 'flashes'],
  molotov: ['Molotov', 'molotovs'],
  he: ['HE grenade', 'HE grenades'],
};
