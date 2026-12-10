import { formatDate } from '../../../format';
import { updatesPages } from '../../../../data/pages/updates';
import { updates, getUpdates } from '../../../../data/updates';
import { applyPageCopy } from './presentation';
const latestDate = formatDate(updates[0]!.date, 'pt-BR');
const latestTitle = getUpdates('pt-BR')[0]!
  .title.replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#x27;');
export const translatedUpdates = updatesPages.map((page) => {
  if (page.slug !== 'updates/')
    throw new Error(`pt-BR: missing update page ${page.slug}`);
  return applyPageCopy(page, {
    title: 'Atualizações e notas de atualização de CS2: as últimas 50 | RushB',
    description:
      'Atualizações recentes de Counter-Strike 2 em linguagem simples: mudanças em mapas, granadas e jogabilidade, seu impacto nas partidas e links para as notas da Valve.',
    crumb: 'Atualizações de CS2',
    h1: '<span class="accent">Atualizações de CS2</span> e notas de atualização',
    lead: 'As últimas 50 atualizações de Counter-Strike 2 da Valve em linguagem simples: o que mudou e como isso afeta seu jogo. Da mais recente à mais antiga, com links para as notas oficiais.',
    statsLabels: ['últimas atualizações', 'afetam granadas', 'alteram mapas'],
    faq: [
      [
        'Quando foi a última atualização de CS2?',
        `<p>A atualização mais recente desta lista é de ${latestDate}: ${latestTitle}. Adicionamos as novas no topo da página.</p>`,
      ],
      [
        'Quais mapas estão na rotação Active Duty do CS2?',
        '<p>Desde o início da quinta temporada do Premier, em 8 de julho de 2026: Ancient, Anubis, Cache, Dust II, Inferno, Mirage e Nuke. Nessa atualização, o Cache substituiu o Overpass.</p>',
      ],
      [
        'Uma atualização de CS2 pode mudar meus lineups?',
        '<p>Sim. Mudanças de colisão, geometria ou altura do jogador podem alterar onde a granada cai. Em 2026, a Valve alertou que o novo sistema de animação poderia afetar lançamentos feitos em declives. A colisão das granadas no Cache também mudou várias vezes. Confira os lineups no treino após uma grande atualização de mapa.</p>',
      ],
      [
        'Onde leio as notas oficiais de atualização do CS2?',
        '<p>A Valve publica todas as atualizações nas notícias de Counter-Strike 2 no Steam. Cada entrada desta página inclui um link para a publicação oficial.</p>',
      ],
    ],
  });
});
