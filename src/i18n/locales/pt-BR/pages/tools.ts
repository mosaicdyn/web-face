import { toolsPages } from '../../../../data/pages/tools';
import { applyPageCopy } from './presentation';
export const translatedTools = toolsPages.map((page) => {
  if (page.slug !== 'tools/faceit-elo-calculator/')
    throw new Error(`pt-BR: missing tool ${page.slug}`);
  return applyPageCopy(page, {
    title: 'Calculadora de Elo FACEIT: partidas até o nível 10 | RushB',
    description:
      'Calculadora gratuita de Elo FACEIT para CS2: informe seu Elo e sua taxa de vitória para ver seu nível, os pontos que faltam e as partidas até o nível 10.',
    crumb: 'Calculadora de Elo FACEIT',
    h1: '<span class="accent">Calculadora de Elo</span> FACEIT',
    lead: 'Informe seu Elo e sua taxa de vitória para ver seu nível, os pontos até o próximo e uma estimativa de partidas até a meta escolhida, inclusive o nível 10.',
    faq: [
      [
        'Qual é o Elo do nível 10 da FACEIT?',
        '<p>O nível 10 começa em 2001 Elo e não tem limite superior. O nível 9 vai de 1751 a 2000 Elo.</p>',
      ],
      [
        'Quanto Elo ganho por vitória na FACEIT?',
        '<p>Cerca de 25 em uma partida entre equipes equilibradas. Você ganha mais ao vencer uma equipe mais forte e menos ao vencer uma mais fraca. Nas derrotas, ocorre o inverso.</p>',
      ],
      [
        'Quantas partidas são necessárias para chegar ao nível 10?',
        '<p>Depende da sua taxa de vitória. Partindo de 1200 Elo, faltam 801 pontos: cerca de 321 partidas com 55% de vitórias ou 161 com 60%. Use seus próprios números na calculadora acima.</p>',
      ],
      [
        'O K/D afeta o Elo da FACEIT?',
        '<p>Pouco. O resultado da partida tem o maior peso. Nos níveis 1 a 9, a FACEIT faz um pequeno ajuste pelo impacto individual.</p>',
      ],
      [
        'Com quanto Elo começa um jogador novo na FACEIT?',
        '<p>Se você tem Prime e vitórias suficientes no Premier, a FACEIT converte sua classificação mais recente do Premier em Elo. Caso contrário, você começa com 1000 Elo.</p>',
      ],
    ],
  });
});
