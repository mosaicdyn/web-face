import { createPageTranslator } from '../../../content/page-copy';

const screenshotAlts = {
  'screen-nades-single.webp':
    'Aplicativo RushB: lineups individuais no radar do mapa; interface em inglês',
  'screen-nades-combo.webp':
    'Aplicativo RushB: combos de granadas no radar do Mirage; interface em inglês',
  'screen-lineup-single.webp':
    'Aplicativo RushB: smoke no bombsite B com técnica de lançamento e capturas de tela; interface em inglês',
  'screen-lineup-combo.webp':
    'Aplicativo RushB: combo de smokes e flash para entrar no bombsite B; interface em inglês',
  'screen-nade-filters.webp':
    'Aplicativo RushB: filtros de retakes, insta smokes e smokes one-way; interface em inglês',
  'screen-tactics-list.webp':
    'Aplicativo RushB: táticas no Mirage com filtros de rounds armados, pistol, eco e forçado; interface em inglês',
  'screen-triple.webp':
    'Aplicativo RushB: execuções em trio no bombsite A, meio e bombsite B; interface em inglês',
  'screen-solo-page.webp':
    'Aplicativo RushB: setup 200 IQ Pistol com descrição e vídeo; interface em inglês',
  'screen-solo.webp':
    'Aplicativo RushB: setups solo no bombsite A, meio e bombsite B; interface em inglês',
  'screen-duo.webp':
    'Aplicativo RushB: setups em dupla no bombsite A, meio e bombsite B; interface em inglês',
  'screen-ai-coach.webp':
    'Aplicativo RushB: conversa com o Coach IA e exemplos de perguntas; interface em inglês',
  'screen-binds.webp':
    'Aplicativo RushB: seção de binds com comandos para copiar; interface em inglês',
};

export const applyPageCopy = createPageTranslator('pt-BR', {
  screenshotAlts,
  faqTitle: 'Perguntas e respostas',
});
