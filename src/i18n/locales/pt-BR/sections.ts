import type { SectionsCopy } from '../../contracts';

export const sectionCopy: SectionsCopy = {
  open: 'Ver',
  grenades: [
    {
      slug: 'smokes',
      kicker: 'Smoke',
      title: 'Lineups de smoke',
      text: 'Bloqueie a visão em passagens estreitas, corte rotações e conquiste bombsites com one-ways, smokes de entrada e de retomada.',
    },
    {
      slug: 'flashes',
      kicker: 'Flashbang',
      title: 'Lineups de flash',
      text: 'Pop flashes para entrar, flashes para os companheiros e lançamentos seguros que não cegam você.',
    },
    {
      slug: 'he-grenades',
      kicker: 'Granada HE',
      title: 'Lineups de HE',
      text: 'Cause dano a defensores agrupados, finalize adversários com pouca vida e abra uma smoke por um instante com uma HE bem calculada.',
    },
    {
      slug: 'molotovs',
      kicker: 'Molotov / incendiária',
      title: 'Lineups de molotov',
      text: 'Limpe cantos próximos, segure avanços e atrase o desarme com molotovs e incendiárias lançadas de posições seguras.',
    },
  ],
  landingSpots: {
    title: 'Onde jogar granadas em cada mapa',
    lead: 'Os pontos que mais recebem granadas nos nossos lineups gratuitos, começando pelo mais comum. Abra um mapa para ver onde se posicionar em cada lançamento.',
    map: 'Mapa',
    sides: { T: 'Lado TR', CT: 'Lado CT' },
    link: (map) => `Lineups de ${map}`,
  },
  updates: {
    intro:
      'A Valve lança atualizações de Counter-Strike 2 a cada uma ou duas semanas. Aqui estão as 50 últimas, da mais recente à mais antiga, explicadas de forma simples: o que mudou e, nas alterações de mapas, granadas ou mecânicas, como isso afeta sua partida. Cada entrada inclui o link para as notas oficiais da Valve no Steam.',
    jump: 'Ir para um mês',
    heading: 'Revise seus lineups após as atualizações',
    matters: 'O que muda para você:',
    source: 'Notas oficiais no Steam (em inglês)',
    tiles: [
      {
        kicker: 'Granadas',
        title: 'Lineups gratuitos por mapa',
        text: 'Smokes, flashes, molotovs e granadas HE com vídeo nos sete mapas competitivos.',
        more: 'Ver',
      },
      {
        kicker: 'Treino',
        title: 'Como treinar granadas',
        text: 'Teste um lineup após uma atualização em dois minutos: granadas ilimitadas, câmera de granada e repetição do lançamento.',
        more: 'Ler',
      },
      {
        kicker: 'Binds',
        title: 'Binds que ainda funcionam no CS2',
        text: 'Binds de granadas, pulo na roda do mouse e por que o bind de jumpthrow deixou de funcionar.',
        more: 'Ler',
      },
    ],
  },
  jumpThrow: {
    heading: 'Sobre binds de jumpthrow.',
    beforeCode:
      'Desde a atualização de agosto de 2024, binds que combinam mais de uma ação de movimento ou ataque, como jumpthrow ou null binds, não funcionam nos servidores da Valve. O jumpthrow é consistente sem bind: pule e solte a granada ao mesmo tempo. Um bind de uma única ação, como',
    afterCode: ', continua funcionando.',
  },
};
