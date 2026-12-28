import type { GrenadeType, Side } from '../lib/content/grenade-types';
import type { SetupPosition } from '../lib/content/setups';
import type { TacticRound } from '../lib/content/tactics';

/** English defines structural keys; translated values remain ordinary strings. */
export type InterfaceCopy =
  typeof import('./locales/en/interface').interfaceCopy;
export type NavigationLabel = keyof InterfaceCopy['navigation'];
export type Messages = typeof import('./locales/en/messages').messageCopy;
export type ViewCopy = typeof import('./locales/en/views').viewCopy;
export interface CalculatorFields {
  elo: string;
  wr: string;
  perday: string;
  gain: string;
  loss: string;
}
export interface CalculatorText {
  required(label: string): string;
  integer(label: string): string;
  range(label: string, min: number, max: number): string;
  reached: string;
  balanced(wr: number, threshold: string): string;
  negative(wr: number, threshold: string): string;
  positive(wr: number, net: number, perday: number, days: number): string;
}

export interface LineupCopy {
  sideNames: Record<Side, string>;
  cardTitle(to: string, from: string, grenade: string): string;
  watch(index?: number): string;
  intro(
    map: string,
    free: number,
    t: number,
    ct: number,
    destinations: string,
  ): string;
  smokeIntro(
    map: string,
    total: number,
    t: number,
    ct: number,
    tSpots: string,
    ctSpots: string,
  ): string;
  jump: string;
  sideTitle(map: string, side: Side): string;
  sideLead(count: number, side: Side, name: string): string;
  groupTitle(side: Side, plural: string): string;
  typeMaps: {
    titles: Record<GrenadeType, string>;
    lead: string;
    link(map: string, type: GrenadeType): string;
  };
  moreTitle(map: string, extra: number): string;
  moreLead(map: string, total: number, extra: number): string;
  practice: { title: string; text: string; more: string };
  maps: { title: string; text: string; more: string };
  download: {
    title: string;
    text(map: string, total: number): string;
    more: string;
  };
}

export interface TacticCopy {
  rounds: Record<TacticRound, string>;
  intro(map: string, total: number, t: number, ct: number): string;
  jump: string;
  sideLabel(side: Side): string;
  sideTitle(map: string, side: Side): string;
  sideLead(map: string, count: number, side: Side): string;
  moreTitle(map: string): string;
  moreLead(map: string, total: number): string;
  lineups: { title(map: string): string; text: string; more: string };
  setups: { title: string; text: string; more: string };
  download: { title: string; text(map: string): string; more: string };
  hubTitle: string;
  hubLead: string;
  hubCard: {
    title(map: string): string;
    text(total: number, t: number, ct: number): string;
    more: string;
  };
}

export interface SetupCopy {
  positions: Record<SetupPosition, string>;
  intro(map: string, total: number, ct: number, t: number, duo: number): string;
  jump: string;
  groupTitle(side: Side, position: string): string;
  sideTitle(map: string, side: Side): string;
  sideLead(count: number, side: Side): string;
  solo: string;
  player(spot: string): string;
  duoTitle(map: string): string;
  duoLead: string;
  duoJump: string;
  sideLabel(side: Side): string;
  watch: string;
  moreTitle(map: string): string;
  moreLead(map: string, total: number): string;
  lineups: { title(map: string): string; text: string; more: string };
  tactics: { title(map: string): string; text: string; more: string };
  download: { title: string; text(map: string): string; more: string };
  hubTitle: string;
  hubLead: string;
  hubCard: {
    title(map: string): string;
    text(total: number, ct: number, t: number, duo: number): string;
    more: string;
  };
}

type TileCopy = { title: string; text: string; more: string; kicker?: string };
export interface SectionsCopy {
  grenades: { slug: string; kicker: string; title: string; text: string }[];
  open: string;
  landingSpots: {
    title: string;
    lead: string;
    map: string;
    sides: Record<Side, string>;
    link(map: string): string;
  };
  updates: {
    intro: string;
    jump: string;
    heading: string;
    matters: string;
    source: string;
    tiles: TileCopy[];
  };
  jumpThrow: { heading: string; beforeCode: string; afterCode: string };
}

export type DecorationWord = 'features' | 'numbers' | 'contact' | 'webapp';
import type { HeroScreenshotFile } from '../data/screenshot-assets';
export interface MediaCopy {
  heroAlts: Record<HeroScreenshotFile, string>;
  words: Record<DecorationWord, string>;
}
export type TechniqueKey =
  | 'Standing'
  | 'Crouching'
  | 'Running'
  | 'Walking'
  | 'One step'
  | 'Walk step'
  | 'left click'
  | 'right click'
  | 'both buttons'
  | 'jump';
export type LineupTag =
  | 'Fake'
  | 'Insta smoke'
  | 'One-way'
  | 'Pop flash'
  | 'Retake'
  | 'Reveal HE';
export interface VocabularyCopy {
  diagnosticName: string;
  grenades: Record<GrenadeType, readonly [string, string]>;
  titleWords: Record<GrenadeType, string>;
  incendiaryLabel?: string;
  incendiaryTitle: string;
  techniques: Record<TechniqueKey, string>;
  tags: Record<LineupTag, string>;
  formatThrows(count: number): string;
}
