import { pluralWord } from '../../../format';
import { tacticMapPages } from '../../../../data/pages/tactic-maps';
import { getTacticMap } from '../../../../data/tactics';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const plays = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'jogada', other: 'jogadas' })}`;

/** Counts and map identities come from the same validated snapshot as EN. */
export const translatedTacticMaps = tacticMapPages.map((page) => {
  const slug = page.slug.split('/')[1]!;
  const map = getTacticMap(slug);
  return applyPageCopy(page, {
    title: `Táticas de ${map.label} no CS2: ${plays(map.total)} TR e CT | RushB`,
    description: `Táticas de ${map.label} do app RushB: ${map.t} do lado TR (execuções, splits e fakes) e ${map.ct} do CT para rounds pistol, eco, forçado e armado.`,
    crumb: map.label,
    crumbs: [['Táticas', 'tactics/']],
    h1: `<span class="accent">Táticas</span> de ${map.label} no CS2`,
    lead: `${plays(map.t)} do lado TR e ${map.ct} do CT em ${map.label}, por lado e tipo de round. Escolha o plano do próximo round — a análise completa está no aplicativo.`,
    statsLabels: ['no aplicativo', 'lado TR', 'lado CT'],
    faq: [
      [
        `Por quais táticas de ${map.label} começar?`,
        `<p>Pelo round que você mais joga. No pistol, escolha uma das jogadas de pistol do seu lado; com o round armado, use um split ou uma execução e aprenda antes as smokes dela nos <a href="${localizedPath(`/lineups/${slug}/`, 'pt-BR')}">lineups gratuitos de ${map.label}</a>.</p>`,
      ],
      [
        `Essas táticas de ${map.label} funcionam na FACEIT e no Premier?`,
        '<p>Sim. As jogadas marcadas como FACEIT foram escolhidas para partidas com jogadores avulsos e funcionam com uma call curta. As outras vêm do jogo em equipe e funcionam melhor quando os cinco conhecem o plano.</p>',
      ],
      [
        `As táticas de ${map.label} são gratuitas?`,
        '<p>Esta lista é gratuita. A análise completa de cada tática — funções dos jogadores, as granadas de cada um, timings e vídeo — está no aplicativo RushB, que você baixa de graça. Parte do conteúdo exige o RushB Pro.</p>',
      ],
    ],
  });
});
