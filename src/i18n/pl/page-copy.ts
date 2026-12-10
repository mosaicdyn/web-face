import type { ContentPage } from '../../data/pages/types';

/** Translation owns presentation; route IDs, media, dates and counts stay with the source page. */
export interface PageCopy {
  title: string;
  description: string;
  crumb: string;
  h1: string;
  lead: string;
  crumbs?: [string, string][];
  statsLabels?: string[];
  stats?: [string, string][];
  faq?: [string, string][];
  faq_title?: string;
}

const screenshotAlts: Record<string, string> = {
  'screen-nades-single.webp':
    'Aplikacja RushB: pojedyncze rzuty granatów na radarze mapy',
  'screen-nades-combo.webp':
    'Aplikacja RushB: zestawy granatów na radarze Mirage',
  'screen-lineup-single.webp':
    'Aplikacja RushB: rzut granatu dymnego na B ze sposobem wykonania i zrzutami ekranu',
  'screen-lineup-combo.webp':
    'Aplikacja RushB: zestaw dymów i flasha do wejścia na bombsite B',
  'screen-nade-filters.webp':
    'Aplikacja RushB: filtry rzutów do odbicia, błyskawicznych dymów i dymów one-way',
  'screen-tactics-list.webp':
    'Aplikacja RushB: taktyki na Mirage z filtrami rund z pełnym zakupem, pistoletowych, eco i force',
  'screen-triple.webp':
    'Aplikacja RushB: wejścia w trójkę na bombsite A, środek i bombsite B',
  'screen-solo-page.webp':
    'Aplikacja RushB: ustawienie 200 IQ Pistol z opisem i filmem',
  'screen-solo.webp':
    'Aplikacja RushB: ustawienia solo na bombsite A, środek i bombsite B',
  'screen-duo.webp':
    'Aplikacja RushB: ustawienia w duecie na bombsite A, środek i bombsite B',
  'screen-ai-coach.webp':
    'Aplikacja RushB: rozmowa z trenerem AI i przykładowe pytania',
  'screen-binds.webp':
    'Aplikacja RushB: sekcja bindów z komendami do skopiowania',
};

export function applyPolishCopy(
  page: ContentPage,
  copy: PageCopy,
): ContentPage {
  if (
    page.stats &&
    !copy.stats &&
    copy.statsLabels?.length !== page.stats.length
  )
    throw new Error(
      `Polish page ${page.slug}: missing translated statistic labels`,
    );
  if (page.crumbs?.length !== copy.crumbs?.length)
    throw new Error(`Polish page ${page.slug}: breadcrumb identity mismatch`);
  if ((page.faq?.length ?? 0) !== (copy.faq?.length ?? 0))
    throw new Error(`Polish page ${page.slug}: incomplete FAQ translation`);
  return {
    ...page,
    title: copy.title,
    description: copy.description,
    crumb: copy.crumb,
    h1: copy.h1,
    lead: copy.lead,
    crumbs: copy.crumbs,
    stats:
      copy.stats ??
      page.stats?.map(
        ([value], index) =>
          [value, copy.statsLabels![index]!] as [string, string],
      ),
    screens: page.screens?.map(([file]) => {
      const alt = screenshotAlts[file];
      if (!alt)
        throw new Error(`Polish page ${page.slug}: missing alt for ${file}`);
      return [file, alt] as [string, string];
    }),
    faq: copy.faq,
    faq_title: copy.faq_title ?? 'Pytania i odpowiedzi',
  };
}
