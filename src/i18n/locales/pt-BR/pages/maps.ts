import { formatList, formatNumber } from '../../../format';
import { mapsPages } from '../../../../data/pages/maps';
import { getMap } from '../../../../data/lineups';
import {
  GRENADE_ORDER,
  type GrenadeType,
} from '../../../../lib/content/lineups';
import { applyPageCopy } from './presentation';
const names: Record<GrenadeType, string> = {
  smoke: 'smokes',
  flash: 'flashes',
  molotov: 'molotovs',
  he: 'granadas HE',
};
const countLineups = (count: number) =>
  `${formatNumber(count, 'pt-BR')} ${count === 1 ? 'lineup' : 'lineups'}`;
export const translatedMaps = mapsPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getMap(slug);
  const types = formatList(
    GRENADE_ORDER.filter((type) =>
      map.lineups.some((row) => row.type === type),
    ).map((type) => names[type]),
    'pt-BR',
  );
  return applyPageCopy(page, {
    title: `${map.label}: smokes e granadas de CS2 — lineups grátis | RushB`,
    description: `${countLineups(map.free)} grátis no ${map.label} com vídeo: ${types} para TR e CT. Veja onde ficar, onde a granada cai e como lançá-la.`,
    crumb: map.label,
    crumbs: [['Granadas', 'lineups/']],
    h1: `${map.label}: <span class="accent">smokes e granadas</span>`,
    lead: `Lineups grátis no ${map.label} para TR e CT: ${types}. Escolha uma posição, veja o vídeo e acerte o lançamento na próxima partida.`,
    statsLabels: [
      'lineups grátis com vídeo',
      'no aplicativo',
      'ambos os lados',
    ],
    faq: [
      [
        `Os lineups de ${map.label} são gratuitos?`,
        `<p>Sim. Todos os vídeos de lineups desta página (${map.free}) são gratuitos. O RushB tem ${countLineups(map.total)} no ${map.label} ao todo. Os demais lineups e os combos estão no aplicativo com RushB Pro.</p>`,
      ],
      [
        `Como treino smokes no ${map.label}?`,
        `<p>Inicie uma partida offline no ${map.label} com granadas infinitas e a câmera de granada. Repita cada lançamento com <code>sv_rethrow_last_grenade</code>. Veja a configuração completa no guia <a href="/pt-br/guides/cs2-practice-commands/">como treinar granadas no CS2</a>.</p>`,
      ],
      [
        `O ${map.label} faz parte da rotação de mapas do CS2?`,
        slug === 'cache'
          ? '<p>Sim. O Cache voltou à rotação Active Duty em 8 de julho de 2026, substituindo o Overpass. É um dos sete mapas do Premier e do cenário profissional.</p>'
          : `<p>Sim. O ${map.label} é um dos sete mapas da rotação Active Duty, usada no Premier e nos Majors.</p>`,
      ],
    ],
  });
});
