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
    title: 'Como chegar ao nível 10 da FACEIT no CS2 (2026) | RushB',
    description:
      'O caminho até o nível 10 da FACEIT no CS2: Elo necessário, partidas conforme sua taxa de vitória, mudanças da temporada 10 e hábitos para vencer mais rounds.',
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
        'A temporada 10 vai zerar meu nível na FACEIT?',
        '<p>Não completamente. A temporada 10 começa em 9 de dezembro de 2026 com um reajuste parcial: o impacto é maior para quem tem Elo mais alto. Dez partidas de colocação definem seu ponto de partida, e seu nível fica oculto até você concluí-las.</p>',
      ],
      [
        'O nível 10 é a classificação mais alta da FACEIT?',
        '<p>O nível 10 é o nível mais alto e começa em 2001 Elo. Os 1000 melhores jogadores do nível 10 recebem a classificação Challenger.</p>',
      ],
    ],
  },
};
export const translatedGuides = guidesPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy) throw new Error(`pt-BR: missing guide ${page.slug}`);
  return applyPageCopy(page, copy);
});
