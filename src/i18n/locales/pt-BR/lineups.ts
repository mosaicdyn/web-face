import type { LineupCopy } from '../../contracts';
import { throwsCount } from '../../vocabulary';

const typeNames = {
  smoke: 'smokes',
  flash: 'flashes',
  molotov: 'molotovs',
  he: 'granadas HE',
};

export const lineupCopy: LineupCopy = {
  sideNames: { T: 'TR', CT: 'CT' },
  cardTitle: (to, from, grenade) =>
    `${to} — ${grenade}${from !== to ? ` de ${from}` : ''}`,
  watch: (index) => (index ? `Ver lançamento ${index}` : 'Ver lançamento'),
  intro: (map, free, t, ct, destinations) =>
    `Granadas no ${map}: ${free} lineups gratuitos do RushB com vídeo — ${t} do lado TR e ${ct} do lado CT. A maioria das granadas cai em ${destinations}. Cada cartão mostra onde se posicionar, onde a granada cai e como lançá-la.`,
  smokeIntro: (map, total, t, ct, tSpots, ctSpots) =>
    `Smokes no ${map}: ${total}, sendo ${t} do lado TR e ${ct} do lado CT. Do lado TR, elas cobrem posições como ${tSpots}; do lado CT, ${ctSpots}.`,
  jump: 'Ir para um grupo',
  sideTitle: (map, side) =>
    `${map} — lineups do lado ${side === 'T' ? 'TR' : 'CT'}`,
  sideLead: (count, side) =>
    `Lançamentos gratuitos do lado ${side === 'T' ? 'TR' : 'CT'}: ${count}. Selecione “Ver lançamento” para assistir à execução completa.`,
  groupTitle: (side, plural) => `${side === 'T' ? 'TR' : 'CT'} — ${plural}`,
  typeMaps: {
    titles: {
      smoke: 'Smokes por mapa',
      flash: 'Flashes por mapa',
      molotov: 'Molotovs por mapa',
      he: 'Granadas HE por mapa',
    },
    lead: 'Lançamentos gratuitos com vídeo. Escolha um mapa e veja onde se posicionar e onde a granada cai.',
    link: (map, type) => `${map}: ${typeNames[type]}`,
  },
  moreTitle: (map) => `Mais lineups de ${map} no RushB`,
  moreLead: (map, total, extra) =>
    `O aplicativo reúne a coleção completa de ${map} (${throwsCount(total, 'pt-BR')}), incluindo ${extra} que não estão nesta página. Você também encontra combos de granadas para uma jogada e filtros de one-ways, smokes instantâneas e retomadas.`,
  practice: {
    title: 'Treine com mais eficiência',
    text: 'Granadas ilimitadas, câmera de granada e uma tecla para repetir o lançamento: configure tudo em dois minutos.',
    more: 'Guia de treino',
  },
  maps: {
    title: 'Outros mapas',
    text: 'Lineups gratuitos com vídeo para os outros mapas competitivos.',
    more: 'Todos os mapas',
  },
  download: {
    title: 'Baixe o RushB',
    text: (map, total) =>
      `Coleção completa de ${map} (${throwsCount(total, 'pt-BR')}), combos e filtros no iPhone e no Android.`,
    more: 'Baixar',
  },
};
