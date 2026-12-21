import type { TacticCopy } from '../../contracts';
import { pluralWord } from '../../format';

const sideName = (side: 'T' | 'CT') => (side === 'T' ? 'TR' : 'CT');
const tactics = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'tática', other: 'táticas' })}`;
const plays = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'jogada', other: 'jogadas' })}`;

export const tacticCopy: TacticCopy = {
  rounds: { pistol: 'Pistol', eco: 'Eco', force: 'Forçado', buy: 'Armado' },
  intro: (map, total, t, ct) =>
    `O RushB tem ${tactics(total)} de ${map}: ${t} para o lado TR e ${ct} para o CT. Cada cartão mostra o tipo de round para o qual a jogada foi feita, a marcação FACEIT quando houver e a ideia em uma frase. Funções, granadas, timings e vídeo de cada tática estão no aplicativo.`,
  jump: 'Ir para TR ou CT',
  sideLabel: (side) => `Táticas ${sideName(side)}`,
  sideTitle: (map, side) => `${map} — táticas do lado ${sideName(side)}`,
  sideLead: (_map, count, side) =>
    side === 'T'
      ? `${plays(count)} de ataque: execuções, splits e fakes.`
      : `${plays(count)} de defesa: stacks, avanços agressivos e retakes.`,
  moreTitle: (map) => `Jogue estas táticas de ${map} com o seu time`,
  moreLead: (map, total) =>
    `O aplicativo detalha as ${tactics(total)} de ${map}: quem vai para onde, quais granadas cada jogador lança, os timings e um vídeo do round.`,
  lineups: {
    title: (map) => `Lineups de ${map}`,
    text: 'Aprenda as smokes e flashes em que estas táticas se apoiam — grátis, com vídeo.',
    more: 'Ver lineups',
  },
  setups: {
    title: 'Setups solo e em dupla',
    text: 'Jogando sem time completo? Posições e granadas para um ou dois jogadores.',
    more: 'Setups',
  },
  download: {
    title: 'Baixe o RushB',
    text: (map) =>
      `Todas as táticas de ${map} com funções, granadas e vídeo no iPhone e no Android.`,
    more: 'Baixar',
  },
  hubTitle: 'Táticas por mapa',
  hubLead:
    'Todas as táticas de um mapa em uma página, por lado e tipo de round.',
  hubCard: {
    title: (map) => `Táticas de ${map}`,
    text: (total, t, ct) => `${plays(total)}: ${t} para TR e ${ct} para CT.`,
    more: 'Abrir',
  },
};
