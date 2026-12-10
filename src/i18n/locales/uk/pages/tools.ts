import { toolsPages } from '../../../../data/pages/tools';
import type { PageCopy } from '../../../content/page-copy';
import { applyPageCopy } from './presentation';

const copies: Record<string, PageCopy> = {
  'tools/faceit-elo-calculator/': {
    title: 'Калькулятор Elo FACEIT: скільки матчів до рівня 10? | RushB',
    description:
      'Безкоштовний калькулятор Elo FACEIT для CS2. Введи Elo й відсоток перемог, щоб дізнатися свій рівень, брак очок і кількість матчів до рівня 10.',
    crumb: 'Калькулятор Elo FACEIT',
    h1: '<span class="accent">Калькулятор Elo</span> FACEIT',
    lead: 'Введи Elo й відсоток перемог. Дізнайся свій рівень, кількість очок до наступного та приблизну кількість матчів до будь-якої мети — аж до рівня 10.',
    faq: [
      [
        'Скільки Elo потрібно для рівня 10 FACEIT?',
        '<p>Рівень 10 починається з 2001 Elo й не має верхньої межі. Рівень 9 — це 1751–2000 Elo.</p>',
      ],
      [
        'Скільки Elo дають за перемогу на FACEIT?',
        '<p>Приблизно 25 у матчі рівних за рейтингом команд. За перемогу над сильнішою командою дають більше, над слабшою — менше. Для поразок діє зворотний принцип.</p>',
      ],
      [
        'Скільки матчів потрібно до рівня 10?',
        '<p>Залежить від відсотка перемог. Від 1200 Elo бракує 801 очка: приблизно 321 матч за 55% перемог або 161 за 60%. Введи власні дані в калькулятор вище.</p>',
      ],
      [
        'Чи впливає K/D на Elo FACEIT?',
        '<p>Лише трохи. Найбільше значення має результат матчу. На рівнях 1–9 FACEIT додає невелике коригування за індивідуальний внесок.</p>',
      ],
      [
        'З якого Elo починають нові гравці FACEIT?',
        '<p>Якщо є Prime й достатньо перемог у Premier, FACEIT перетворює останній рейтинг Premier на Elo. Інакше початкове значення — 1000 Elo.</p>',
      ],
    ],
  },
};

export const translatedTools = toolsPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy)
    throw new Error(`Missing Ukrainian tools translation: ${page.slug}`);
  return applyPageCopy(page, copy);
});
