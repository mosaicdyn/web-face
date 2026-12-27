import type { SetupCopy } from '../../contracts';
import { pluralWord } from '../../format';

const sideName = (side: 'T' | 'CT') => (side === 'T' ? 'TR' : 'CT');
const soloSetups = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'setup', other: 'setups' })} solo`;
const freeDuo = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'setup gratuito', other: 'setups gratuitos' })} em dupla`;
const ways = (count: number) =>
  `${count} ${pluralWord('pt-BR', count, { one: 'jeito', other: 'jeitos' })}`;

export const setupCopy: SetupCopy = {
  positions: { A: 'bombsite A', Mid: 'mid', B: 'bombsite B' },
  intro: (map, total, ct, t, duo) =>
    `O RushB tem ${soloSetups(total)} de ${map}: ${ct} para o CT e ${t} para o lado TR. Cada cartão mostra para que serve o setup e, no CT, de qual posição ele é jogado.${duo > 0 ? ` Mais abaixo há ${freeDuo(duo)} com vídeo.` : ''} As granadas, a forma de lançar e o vídeo de cada setup solo estão no aplicativo.`,
  jump: 'Ir para uma posição',
  groupTitle: (side, position) => `Setups ${sideName(side)}: ${position}`,
  sideTitle: (map, side) => `${map} — setups de ${sideName(side)}`,
  sideLead: (count, side) =>
    side === 'CT'
      ? `${ways(count)} de segurar sua posição, pegar informação cedo ou brigar pelo mid.`
      : `${ways(count)} de ganhar espaço, buscar a entry ou apoiar uma execução sozinho.`,
  solo: 'Solo',
  player: (spot) => `posição ${spot}`,
  duoTitle: (map) => `Setups gratuitos em dupla de ${map}`,
  duoLead: 'Dois jogadores, um plano. Veja o vídeo e teste com um amigo.',
  duoJump: 'Em dupla, grátis',
  sideLabel: (side) => `Lado ${sideName(side)}`,
  watch: 'Ver vídeo',
  moreTitle: (map) => `Jogue estes setups de ${map}`,
  moreLead: (map, total) =>
    `O aplicativo detalha os ${soloSetups(total)} de ${map}: quais granadas você precisa, de onde lançar e um vídeo de cada um.`,
  lineups: {
    title: (map) => `Lineups de ${map}`,
    text: 'Smokes, flashes e molotovs para as mesmas posições — grátis, com vídeo.',
    more: 'Ver lineups',
  },
  tactics: {
    title: (map) => `Táticas de ${map}`,
    text: 'Tem time completo? Execuções, splits e fakes para cinco jogadores.',
    more: 'Ver táticas',
  },
  download: {
    title: 'Baixe o RushB',
    text: (map) =>
      `Todos os setups de ${map} com granadas e vídeo no iPhone e no Android.`,
    more: 'Baixar',
  },
  hubTitle: 'Setups por mapa',
  hubLead: 'Todos os setups solo de um mapa em uma página, por lado e posição.',
  hubCard: {
    title: (map) => `Setups de ${map}`,
    text: (total, ct, t, duo) =>
      `${soloSetups(total)}: ${ct} para CT e ${t} para TR.${duo > 0 ? ` E mais ${freeDuo(duo)} com vídeo.` : ''}`,
    more: 'Abrir',
  },
};
