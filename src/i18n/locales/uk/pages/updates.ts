import { formatDate } from '../../../format';
import { updatesPages } from '../../../../data/pages/updates';
import { updates } from '../../../../data/updates';
import { applyPageCopy } from './presentation';

const latestDate = formatDate(updates[0]!.date, 'uk');

export const translatedUpdates = updatesPages.map((page) => {
  if (page.slug !== 'updates/')
    throw new Error(`Missing Ukrainian update-page translation: ${page.slug}`);
  return applyPageCopy(page, {
    title: 'Оновлення CS2: останні 50 патчів та описи змін | RushB',
    description:
      'Останні оновлення Counter-Strike 2 зрозумілою мовою: зміни карт, гранат і механік, їхній вплив на гру та посилання на офіційні описи Valve.',
    crumb: 'Оновлення CS2',
    h1: '<span class="accent">Оновлення CS2</span> та описи змін',
    lead: 'Останні 50 оновлень Counter-Strike 2 від Valve: що змінилося й як це впливає на твою гру. Від найновіших, із посиланнями на офіційні описи.',
    statsLabels: ['останніх оновлень', 'стосуються гранат', 'змінюють карти'],
    faq: [
      [
        'Коли було останнє оновлення CS2?',
        `<p>Найновіше оновлення в цій добірці датоване ${latestDate.replace(/\.$/, '')}. Нові записи додаємо на початок сторінки.</p>`,
      ],
      [
        'Які карти входять до Active Duty в CS2?',
        '<p>Від початку п’ятого сезону Premier 8 липня 2026 року: Ancient, Anubis, Cache, Dust II, Inferno, Mirage та Nuke. У цьому оновленні Cache замінила Overpass.</p>',
      ],
      [
        'Чи може оновлення CS2 змінити мої розкидки?',
        '<p>Так. Зміни колізій, геометрії чи висоти гравця можуть вплинути на місце падіння гранати. У 2026 році Valve попереджала про можливі зміни кидків зі схилів після впровадження нової системи анімацій. Колізії гранат на Cache також неодноразово змінювалися. Після великого оновлення карти перевіряй розкидки на тренуванні.</p>',
      ],
      [
        'Де читати офіційні описи оновлень CS2?',
        '<p>Valve публікує кожне оновлення в новинах Counter-Strike 2 у Steam. Кожен запис на цій сторінці містить посилання на офіційне оголошення.</p>',
      ],
    ],
  });
});
