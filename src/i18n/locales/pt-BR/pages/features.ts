import type { PageCopy } from '../../../content/page-copy';
import { featuresPages } from '../../../../data/pages/features';
import { applyPageCopy } from './presentation';

const copies: Record<string, PageCopy> = {
  'lineups/': {
    title: 'Granadas no CS2: lineups de smoke, flash, HE e molotov | RushB',
    description:
      'Mais de 2000 lineups de granadas no CS2 em um aplicativo. Smoke, flash, HE e molotov em cada mapa competitivo, com posição, mira, técnica e vídeo.',
    crumb: 'Granadas',
    h1: '<span class="accent">Granadas e lineups</span> de CS2 para cada mapa',
    lead: 'Smokes, flashes, HEs e molotovs: escolha o mapa, a granada e o lado, veja exatamente onde ficar e mirar e acerte o lançamento na próxima partida.',
    statsLabels: ['lineups', 'tipos de granada', 'ambos os lados'],
    faq: [
      [
        'O que é um lineup no CS2?',
        '<p>É uma posição e um ponto de mira definidos para que a granada caia sempre no mesmo lugar. Aprender alguns lineups por mapa permite acertar smokes, flashes e molotovs sem depender de tentativa e erro.</p>',
      ],
      [
        'Quantos lineups há no RushB?',
        '<p>Mais de 2000 lineups de smoke, flash, HE e molotov nos mapas competitivos: granadas individuais, combos e diferentes lançamentos da mesma posição.</p>',
      ],
      [
        'Qual é a diferença entre Single e Combo?',
        '<p>Single mostra um lineup: posição, ponto de mira, técnica, capturas de tela e vídeo de uma granada. Combo reúne as granadas de uma jogada, como duas smokes, uma flash e uma HE para entrar no bombsite, para que você veja tudo no mesmo lugar.</p>',
      ],
      [
        'Preciso de um bind de jump-throw?',
        '<p>Não. Desde agosto de 2024, a Valve bloqueia binds que combinam várias ações de movimento ou ataque em seus servidores. O jump-throw é consistente sem bind: pule e solte a granada ao mesmo tempo.</p>',
      ],
      [
        'O RushB é grátis?',
        '<p>Você pode baixar o RushB gratuitamente na <a href="https://apps.apple.com/app/id6738445061">App Store</a> e no <a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>. Alguns lineups e recursos fazem parte da assinatura RushB Pro.</p>',
      ],
    ],
  },
  'lineups/smokes/': {
    title: 'Lineups de smoke no CS2 para cada mapa | RushB',
    description:
      'Aprenda smokes de execução, one-way, instantâneas e de retake nos mapas competitivos do CS2, com posição, ponto de mira e vídeo.',
    crumb: 'Smokes',
    crumbs: [['Granadas', 'lineups/']],
    h1: 'Lineups de <span class="accent">smoke</span> no CS2',
    lead: 'Smokes de execução, one-way, instantâneas e de retake nos mapas competitivos, com posição exata, ponto de mira e técnica de lançamento.',
    faq: [
      [
        'O que é uma smoke one-way?',
        '<p>É uma smoke posicionada para que você veja o adversário, geralmente as pernas ou parte do corpo, enquanto ele não consegue ver você através da fumaça.</p>',
      ],
      [
        'Por que minha smoke não cai no mesmo lugar?',
        '<p>Sua posição, mira ou técnica está um pouco diferente. Treine com <code>sv_rethrow_last_grenade</code> e a visualização da trajetória em uma partida offline.</p>',
      ],
      [
        'É possível atirar através das smokes no CS2?',
        '<p>Tiros e granadas HE abrem a fumaça por um instante, então ela não é uma barreira perfeita. Combine smokes com flashes e um bom timing.</p>',
      ],
    ],
  },
  'lineups/flashes/': {
    title: 'Lineups de flash e pop flashes no CS2 | RushB',
    description:
      'Flashes para cada mapa competitivo do CS2: pop flashes, flashes para si, para a equipe e para retakes, com posição, mira e vídeo.',
    crumb: 'Flashes',
    crumbs: [['Granadas', 'lineups/']],
    h1: 'Lineups de <span class="accent">flash</span> no CS2',
    lead: 'Pop flashes e flashes para você ou sua equipe que cegam o adversário, sem atrapalhar seus companheiros. Veja a posição, a mira e a técnica de cada lançamento.',
    faq: [
      [
        'O que é uma pop flash?',
        '<p>É uma flash lançada por cima ou ao redor de uma parede para explodir assim que aparece na tela do adversário, sem dar tempo de virar o rosto.</p>',
      ],
      [
        'Como evitar cegar meus companheiros?',
        '<p>Avise antes de lançar, use flashes que explodem atrás dos seus companheiros e combinem quem vai fazer a flash para quem.</p>',
      ],
    ],
  },
  'lineups/he-grenades/': {
    title: 'Lineups de granadas HE no CS2 | RushB',
    description:
      'Lineups de HE no CS2 para somar dano em posições de defesa, finalizar adversários com pouca vida e parar rushes. Posição, mira e vídeo de cada lançamento.',
    crumb: 'Granadas HE',
    crumbs: [['Granadas', 'lineups/']],
    h1: 'Lineups de <span class="accent">granadas HE</span> no CS2',
    lead: 'Cause dano em defensores agrupados, finalize adversários com pouca vida e abra a fumaça por um instante. Conheça lineups de HE nos mapas competitivos.',
    faq: [
      [
        'Vale a pena comprar uma HE?',
        '<p>Sim, quando há um alvo: uma posição comum de defesa, um adversário com pouca vida depois de uma troca ou uma passagem estreita durante um rush.</p>',
      ],
      [
        'A HE remove a smoke?',
        '<p>A explosão abre um espaço na fumaça por pouco tempo. Aproveite para surpreender quem está atravessando atrás dela.</p>',
      ],
    ],
  },
  'lineups/molotovs/': {
    title: 'Lineups de molotov e incendiária no CS2 | RushB',
    description:
      'Molotovs e incendiárias no CS2 para limpar cantos, parar avanços e impedir o desarme após o plant. Posição, mira e vídeo de cada lançamento.',
    crumb: 'Molotovs',
    crumbs: [['Granadas', 'lineups/']],
    h1: 'Lineups de <span class="accent">molotov</span> no CS2',
    lead: 'Tire adversários dos cantos, pare avanços e atrase o desarme com lineups de molotov e incendiária nos mapas competitivos.',
    faq: [
      [
        'Qual é a diferença entre molotov e incendiária?',
        '<p>Os terroristas compram a molotov e os CTs compram a granada incendiária. Ambas cobrem uma área com fogo por alguns segundos.</p>',
      ],
      [
        'Uma smoke apaga a molotov?',
        '<p>Sim. A smoke apaga o fogo, então uma molotov de pós-plant pode ser neutralizada com uma smoke sobre a bomba.</p>',
      ],
    ],
  },
  'tactics/': {
    title: 'Táticas e execuções de CS2 para cada mapa | RushB',
    description:
      'Mais de 100 táticas de CS2: entradas, fakes, execuções e retakes para rounds armados, pistol, eco e forçado, com funções e análises em vídeo.',
    crumb: 'Táticas',
    h1: '<span class="accent">Táticas de CS2</span> para cada round',
    lead: 'Entradas, fakes, execuções e retakes em cada mapa competitivo, com o tipo de round, a função de cada jogador e as granadas que ele deve lançar.',
    stats: [
      ['100<span class="accent">+</span>', 'táticas'],
      ['Armado · Pistol · Eco · Forçado', 'tipos de round'],
    ],
    faq: [
      [
        'Quantas táticas há no RushB?',
        '<p>Mais de 100 táticas nos mapas competitivos, desde execuções básicas até estratégias de equipes profissionais.</p>',
      ],
      [
        'As táticas funcionam jogando solo?',
        '<p>Elas funcionam melhor quando todos conhecem o plano. Se estiver solo, escolha as mais simples ou explique a jogada no chat de voz. Para dois ou três jogadores, veja os setups em dupla e em trio.</p>',
      ],
      [
        'Há táticas para ecos e pistols?',
        '<p>Sim. Você pode filtrar por rounds armados, pistol, eco e forçado.</p>',
      ],
    ],
  },
  'setups/': {
    title: 'Setups solo e em dupla no CS2: defesa e fogo cruzado | RushB',
    description:
      'Mais de 200 setups de CS2 para um, dois ou três jogadores: posições de defesa, fogo cruzado e granadas coordenadas na FACEIT e no Premier.',
    crumb: 'Setups',
    h1: 'Setups de CS2 <span class="accent">solo e em dupla</span>',
    lead: 'Joga sozinho ou com um amigo? Aprenda posições de defesa, fogo cruzado e granadas coordenadas para partidas reais na FACEIT e no Premier.',
    stats: [
      ['200<span class="accent">+</span>', 'setups'],
      ['Solo · Dupla · Trio', 'para cada grupo'],
    ],
    faq: [
      [
        'Quantos setups há no RushB?',
        '<p>Mais de 200 setups solo, em dupla e em trio nos mapas competitivos.</p>',
      ],
      [
        'O que é um setup em dupla?',
        '<p>É um plano para dois jogadores: posições que criam fogo cruzado, as granadas de cada um e o que fazer depois da primeira eliminação ou morte.</p>',
      ],
      [
        'Os setups funcionam na FACEIT?',
        '<p>Sim. Foram feitos para partidas reais na FACEIT e no Premier, em que muitos jogadores entram sozinhos ou com um ou dois amigos.</p>',
      ],
    ],
  },
  'ai-coach/': {
    title: 'Coach IA de CS2: tire dúvidas sobre táticas e seu jogo | RushB',
    description:
      'Pergunte ao Coach IA do RushB sobre CS2: táticas, setups, configurações, demos e o caminho até o nível 10 da FACEIT. Dicas para seu nível e sua função.',
    crumb: 'Coach IA',
    h1: 'Seu <span class="accent">Coach IA</span> de CS2',
    lead: 'Tire dúvidas sobre CS2 e seu jogo: táticas, decisões, configurações e demos. Receba orientações para seu nível e sua função.',
    faq: [
      [
        'O que posso perguntar ao Coach IA do RushB?',
        '<p>Qualquer coisa sobre CS2: táticas, posições, granadas, configurações, demos, seus erros e como subir na FACEIT ou no Premier.</p>',
      ],
      [
        'O Coach IA assiste às minhas partidas?',
        '<p>Não. Você descreve a situação ou o problema no chat, e o coach responde com base nessas informações.</p>',
      ],
      [
        'O Coach IA é grátis?',
        '<p>O aplicativo é gratuito para baixar. Alguns recursos, incluindo partes do Coach IA, podem exigir RushB Pro.</p>',
      ],
    ],
  },
  'faq/': {
    title: 'Perguntas sobre o RushB: assinatura, recursos e suporte',
    description:
      'Tire dúvidas sobre o RushB: conteúdo do aplicativo, recursos gratuitos, dispositivos compatíveis, cancelamento da assinatura e contato com o suporte.',
    crumb: 'Perguntas frequentes',
    h1: 'Perguntas e <span class="accent">respostas</span>',
    lead: 'Tudo sobre o RushB: recursos, assinaturas, dispositivos e suporte. Não encontrou a resposta? Escreva para support@therushb.com.',
    faq_title: 'Perguntas frequentes',
    faq: [
      [
        'O que é o RushB?',
        '<p>O RushB é um aplicativo para ajudar você no CS2: mais de 2000 lineups individuais e combos de granadas, mais de 100 táticas, mais de 200 setups solo e em dupla, binds, comandos de console e um Coach IA. Tudo em um aplicativo para iPhone e Android.</p>',
      ],
      [
        'O RushB é grátis?',
        '<p>Sim, o RushB é gratuito para baixar. Parte do conteúdo e dos recursos faz parte da assinatura RushB Pro, disponível no aplicativo.</p>',
      ],
      [
        'Em quais dispositivos o RushB funciona?',
        '<p>No iPhone (<a href="https://apps.apple.com/app/id6738445061">App Store</a>) e no Android (<a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>). A versão web está em desenvolvimento.</p>',
      ],
      [
        'Posso comprar o RushB Pro pelo site?',
        '<p>Ainda não. As assinaturas são compradas e gerenciadas no aplicativo pela App Store ou pelo Google Play.</p>',
      ],
      [
        'Como cancelo minha assinatura?',
        '<p><strong>iPhone:</strong> Ajustes → seu nome → Assinaturas → RushB → Cancelar assinatura.</p><p><strong>Android:</strong> Google Play → seu perfil → Pagamentos e assinaturas → Assinaturas → RushB → Cancelar.</p><p>Excluir o aplicativo não cancela a assinatura.</p>',
      ],
      [
        'O RushB é um cheat? Posso ser banido por usá-lo?',
        '<p>Não. O RushB é um guia: não roda junto com o jogo nem altera seus arquivos. Você aprende os lineups e as táticas no aplicativo e os executa por conta própria.</p>',
      ],
      [
        'O RushB tem ligação com a Valve ou a FACEIT?',
        '<p>Não. O RushB é um projeto independente, sem ligação com a Valve, a FACEIT ou outras publicadoras de jogos.</p>',
      ],
      [
        'Qual é a idade mínima para usar o RushB?',
        '<p>Você precisa ter pelo menos 13 anos, conforme nossos <a href="/terms.html" lang="en" hreflang="en">Termos de Uso (em inglês)</a>.</p>',
      ],
      [
        'Como entro em contato com o suporte?',
        '<p>Escreva para <a href="mailto:support@therushb.com">support@therushb.com</a> ou use o <a href="/pt-br/#contact">formulário de contato</a>.</p>',
      ],
    ],
  },
  'about/': {
    title: 'Sobre o RushB — aplicativo com guias de CS2',
    description:
      'RushB é um aplicativo independente da Mosaic Dynamics LTD com lineups, táticas, setups, binds e Coach IA para ajudar você a chegar ao nível 10 da FACEIT.',
    crumb: 'Sobre',
    h1: 'Sobre o <span class="accent">RushB</span>',
    lead: 'Um aplicativo independente para jogadores de CS2 que reúne lineups, táticas, setups, binds e um Coach IA no mesmo lugar.',
  },
};
export const translatedFeatures = featuresPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy) throw new Error(`pt-BR: missing feature ${page.slug}`);
  return applyPageCopy(page, copy);
});
