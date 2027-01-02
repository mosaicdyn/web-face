import type { PageCopy } from '../../../content/page-copy';
import { guidesPages } from '../../../../data/pages/guides';
import { applyPageCopy } from './presentation';
const copies: Record<string, PageCopy> = {
  'binds/': {
    title: 'Binds de CS2: teclas para granadas e comandos de console | RushB',
    description:
      'Binds de CS2 que funcionam em 2026: uma tecla por granada, pulo na roda do mouse e lançamentos mais rápidos. Saiba por que o bind de jump-throw não funciona mais.',
    crumb: 'Binds',
    h1: '<span class="accent">Binds de CS2</span> e teclas para granadas',
    lead: 'Binds que funcionam nos servidores da Valve, uma tecla por granada e o básico do console. Entenda também por que você não precisa mais de um bind de jump-throw.',
    faq: [
      [
        'O bind de jump-throw ainda funciona no CS2?',
        '<p>Não nos servidores da Valve. Desde a atualização de agosto de 2024, binds que combinam mais de uma ação de movimento ou ataque são bloqueados. Automatizar várias ações em uma tecla pode causar sua expulsão do servidor. A Valve tornou o jump-throw consistente sem bind.</p>',
      ],
      [
        'Como habilito o console no CS2?',
        '<p>Vá a Configurações → Jogo → Ativar console de desenvolvedor (~). Depois, pressione <code>~</code> no jogo.</p>',
      ],
      [
        'Posso usar comandos de treino no matchmaking?',
        '<p>Não. Comandos que exigem <code>sv_cheats 1</code>, como <code>sv_rethrow_last_grenade</code> e <code>noclip</code>, só funcionam no seu próprio servidor ou em uma partida offline.</p>',
      ],
      [
        'Como configuro uma tecla para cada granada no CS2?',
        '<p>Use os comandos de slot: <code>slot6</code> seleciona a HE, <code>slot7</code> a flash, <code>slot8</code> a smoke, <code>slot9</code> a granada de distração e <code>slot10</code> a molotov ou incendiária. Por exemplo, <code>bind x "slot8"</code> coloca a smoke na tecla X.</p>',
      ],
      [
        'Onde salvo os binds para não digitá-los toda vez?',
        '<p>Coloque-os em um arquivo autoexec na pasta cfg do CS2 e adicione <code>+exec autoexec</code> às opções de inicialização do jogo no Steam.</p>',
      ],
    ],
  },
  'guides/': {
    title: 'Guias de CS2: granadas, binds e treino | RushB',
    description:
      'Guias gratuitos de CS2 da equipe RushB: treino de granadas, comandos, binds e smokes nos mapas competitivos.',
    crumb: 'Guias',
    h1: '<span class="accent">Guias</span> de CS2',
    lead: 'Guias práticos da equipe RushB: como treinar granadas, quais comandos e binds usar e quais lineups aprender primeiro.',
  },
  'guides/cs2-practice-commands/': {
    title: 'Comandos de treino do CS2: repetir granada e câmera | RushB',
    description:
      'Comandos de CS2 para treinar granadas: repetir a última granada, ativar a câmera, ter granadas infinitas e remover smokes. Configuração pronta para copiar.',
    crumb: 'Treino de granadas',
    crumbs: [['Guias', 'guides/']],
    h1: 'Como <span class="accent">treinar granadas</span> no CS2',
    lead: 'Granadas infinitas, uma câmera que mostra onde cada lançamento cai e uma tecla para repeti-lo. Configure em dois minutos, offline ou com amigos.',
    faq: [
      [
        'Qual é o comando de granadas infinitas no CS2?',
        '<p>Digite <code>sv_cheats 1</code> e depois <code>sv_infinite_ammo 1</code>. Adicione <code>ammo_grenade_limit_total 5</code> para carregar todos os tipos de granada ao mesmo tempo. Isso funciona no seu servidor ou em uma partida offline.</p>',
      ],
      [
        'Como repito meu último lançamento?',
        '<p>Use <code>sv_rethrow_last_grenade</code>. Atribua o comando a uma tecla com <code>bind n "sv_rethrow_last_grenade"</code>. O jogo repete o lançamento da mesma posição, mesmo enquanto você observa de outro lugar.</p>',
      ],
      [
        'Como removo as smokes imediatamente?',
        '<p>Com <code>sv_cheats 1</code> ativo, <code>ent_fire smokegrenade_projectile kill</code> remove todas as smokes do mapa. <code>ent_remove_all inferno</code> remove o fogo das molotovs.</p>',
      ],
      [
        'Como vejo onde a granada vai cair?',
        '<p>Ative a câmera de granada com <code>sv_grenade_trajectory_prac_pipreview 1</code> ou com a opção correspondente em Jogar → Treino. Uma pequena janela mostra o local de queda enquanto você mira.</p>',
      ],
      [
        'Os comandos de treino funcionam no Premier ou na FACEIT?',
        '<p>Não. Eles exigem <code>sv_cheats 1</code>, que só funciona no seu próprio servidor ou em uma partida offline.</p>',
      ],
      [
        'Preciso de um bind de jump-throw para treinar lineups?',
        '<p>Não. Desde agosto de 2024, binds que combinam várias ações de movimento ou ataque não funcionam nos servidores da Valve. O jump-throw é consistente sem eles: pule e solte a granada ao mesmo tempo.</p>',
      ],
    ],
  },
  'guides/faceit-level-10/': {
    title: 'Nível 10 da FACEIT no CS2: quanto Elo e temporada 10 | RushB',
    description:
      'O nível 10 da FACEIT começa em 2001 Elo. Veja quantas partidas faltam com sua taxa de vitória e como funciona a colocação na temporada 10.',
    crumb: 'Nível 10 da FACEIT',
    crumbs: [['Guias', 'guides/']],
    h1: 'Como chegar ao <span class="accent">nível 10 da FACEIT</span>',
    lead: 'O nível 10 começa em 2001 Elo. Veja quanto falta, quantas partidas você precisa jogar e quais hábitos aumentam o número que faz seu Elo subir: a taxa de vitória.',
    faq: [
      [
        'Quanto tempo leva para chegar ao nível 10 da FACEIT?',
        '<p>Partindo de 1200 Elo, são cerca de 321 partidas com 55% de vitórias ou 161 com 60%. Com 52%, são aproximadamente 801. Sua taxa de vitória determina o tempo.</p>',
      ],
      [
        'É possível chegar ao nível 10 jogando solo?',
        '<p>Sim. O Elo acompanha o resultado da equipe, então você sobe ajudando a vencer rounds com informação e granadas, além das eliminações. Jogar com um amigo facilita os setups de fogo cruzado e as execuções.</p>',
      ],
      [
        'A temporada 10 zerou meu nível na FACEIT?',
        '<p>Não completamente. A temporada 10 começou em 9 de dezembro de 2026 com um reset parcial: o impacto foi maior para quem tem Elo mais alto. Dez partidas de colocação definem seu ponto de partida, e seu nível fica oculto até você concluí-las.</p>',
      ],
      [
        'O nível 10 é a classificação mais alta da FACEIT?',
        '<p>O nível 10 é o nível mais alto e começa em 2001 Elo. Os 1000 melhores jogadores do nível 10 recebem a classificação Challenger.</p>',
      ],
    ],
  },
  'guides/cs2-training-plan/': {
    title: 'Rotina de treino CS2: como melhorar no CS2 | RushB',
    description:
      'Rotina de treino de CS2 para a semana, com 30 a 40 minutos por dia: granadas, táticas, mira e demo. Tem versão de 20 minutos e ajuste para seu ponto fraco.',
    crumb: 'Rotina de treino',
    crumbs: [['Guias', 'guides/']],
    h1: '<span class="accent">Rotina de treino de CS2</span> para a semana',
    lead: 'Como melhorar no CS2 sem passar a noite só treinando mira: uma rotina de treino de CS2 que divide a semana entre granadas, táticas, mira e seus próprios erros, e muda conforme seu ponto fraco.',
    faq: [
      [
        'Quanto tempo treinar CS2 por dia?',
        '<p>Nossa sugestão é de 30 a 40 minutos antes das partidas, seis dias por semana. Se você só tem 20, use a versão curta: um treino pequeno e constante rende mais que três horas uma vez por semana.</p>',
      ],
      [
        'O que importa mais: mira ou granadas?',
        '<p>Você precisa das duas, mas comece pelo que mais faz você perder rounds. Perde duelos equilibrados? Mais mira. Morre com granadas na mão ou entra no bombsite sem smoke? Mais <a href="/pt-br/lineups/">lineups</a>.</p>',
      ],
      [
        'Por onde um iniciante deve começar?',
        '<p>Por um mapa. Aprenda três granadas nele, aqueça 10 minutos antes de jogar e deixe as táticas para a segunda semana. Só passe para outro mapa quando já souber para onde ir no primeiro.</p>',
      ],
      [
        'Dá para treinar sozinho?',
        '<p>Dá. Granadas, mira, setups solo e análise de demo não dependem de ninguém. Um amigo ajuda nos setups em dupla e para conferir uma flash do outro lado.</p>',
      ],
      [
        'Como sei que a rotina está funcionando?',
        '<p>O erro escolhido no domingo aparece menos na próxima demo, e as granadas novas saem sem você pensar. A taxa de vitória demora mais, então compare ao longo de várias semanas.</p>',
      ],
    ],
  },
  'guides/cs2-demo-review/': {
    title: 'Como analisar demo de CS2 e achar seus erros | RushB',
    description:
      'Como assistir a demos de CS2 da Valve e da FACEIT, quais comandos usar e como analisar uma derrota em 20 a 30 minutos para achar seus erros.',
    crumb: 'Análise de demo',
    crumbs: [['Guias', 'guides/']],
    h1: 'Como <span class="accent">analisar demo de CS2</span>',
    lead: 'Como assistir a uma demo de CS2 e tirar algo dela: abra o arquivo, reveja suas mortes em 20 a 30 minutos e saia com uma coisa para corrigir nesta semana.',
    faq: [
      [
        'Como baixar uma demo de CS2?',
        '<p>Nas partidas da Valve, abra Watch → Your Matches no menu principal, selecione a partida e clique em Download. Na FACEIT, entre na sala da partida, clique em Watch Demo e extraia o arquivo para a pasta <code>game/csgo</code>.</p>',
      ],
      [
        'Por que a demo não abre ou não está disponível?',
        '<p>A partida da Valve pode ter saído da lista, que guarda só algumas das mais recentes. A demo da FACEIT fica disponível por 30 dias. Se você já tem o arquivo, confira se ele foi extraído, se está na pasta <code>csgo</code> e se o nome depois de <code>playdemo</code> está exato.</p>',
      ],
      [
        'Quantas demos assistir por semana?',
        '<p>Uma bem analisada já basta para começar. Se sobrar tempo, pegue outra derrota, mas continue trabalhando no mesmo erro.</p>',
      ],
      [
        'O Coach IA do RushB assiste a demos?',
        '<p>Não. Ele não assiste às partidas nem lê arquivos de demo. Descreva o round com palavras: mapa, lado, placar, compra, posição dos colegas, o que você sabia e o que fez. A resposta parte dessa descrição.</p>',
      ],
      [
        'É melhor analisar uma vitória ou uma derrota?',
        '<p>Uma derrota com placar apertado. Na vitória, os erros passam batido porque o round deu certo mesmo assim. Em uma goleada, são erros demais de uma vez.</p>',
      ],
    ],
  },
};
export const translatedGuides = guidesPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy) throw new Error(`pt-BR: missing guide ${page.slug}`);
  return applyPageCopy(page, copy);
});
