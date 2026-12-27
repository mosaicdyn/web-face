import type { ContentPage } from '../../../../data/pages/types';
import { setupMapPages } from '../../../../data/pages/setup-maps';
import { getSetupMap } from '../../../../data/setups';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

/** Counts and map identities come from the same validated snapshot as EN. */
export function translateSetupMap(
  page: ContentPage,
  map: ReturnType<typeof getSetupMap>,
) {
  const { slug } = map;
  const hasDuo = map.freeDuo.length > 0;
  return applyPageCopy(page, {
    title: `Setups de ${map.label} no CS2: posições solo CT e TR | RushB`,
    description: `Setups solo de ${map.label} do app RushB: ${map.ct} para CT e ${map.t} para TR, por posição (A, mid e B)${hasDuo ? ', e setups gratuitos em dupla com vídeo' : ''}.`,
    crumb: map.label,
    crumbs: [['Setups', 'setups/']],
    h1: `<span class="accent">Setups</span> de ${map.label} no CS2`,
    lead: `Setups para jogar sozinho em ${map.label}: ${map.ct} de CT e ${map.t} de TR, por posição.${hasDuo ? ' E também setups gratuitos em dupla com vídeo.' : ''}`,
    statsLabels: ['solo no aplicativo', 'lado CT', 'lado TR'],
    faq: [
      [
        `Por qual setup de ${map.label} começar?`,
        `<p>Pela posição em que você mais joga. No CT, escolha um setup para o seu lugar; no TR, aprenda um jeito de tomar o mid e um para o bombsite que você costuma atacar. Depois, some as smokes e flashes dos <a href="${localizedPath(`/lineups/${slug}/`, 'pt-BR')}">lineups gratuitos de ${map.label}</a>.</p>`,
      ],
      [
        `Estes setups de ${map.label} funcionam na fila solo?`,
        '<p>Sim. Um setup solo é um plano para um jogador: dá para jogar sem time completo, e uma call curta para os colegas o deixa mais forte. Não repita o mesmo setup em todo round, ou o adversário vai esperar por ele.</p>',
      ],
      [
        `Os setups de ${map.label} são gratuitos?`,
        `<p>Esta lista é gratuita${hasDuo ? ', e os setups em dupla desta página têm vídeo grátis' : ''}. A análise completa de cada setup solo — as granadas necessárias, a forma de lançar e o vídeo — está no aplicativo RushB, que você baixa de graça. Parte do conteúdo exige o RushB Pro.</p>`,
      ],
    ],
  });
}

export const translatedSetupMaps = setupMapPages.map((page) =>
  translateSetupMap(page, getSetupMap(page.slug.split('/')[1]!)),
);
