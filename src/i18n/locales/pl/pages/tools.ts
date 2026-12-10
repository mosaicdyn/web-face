import { toolsPages } from '../../../../data/pages/tools';
import { applyPageCopy } from './presentation';

export const translatedTools = toolsPages.map((page) => {
  if (page.slug !== 'tools/faceit-elo-calculator/')
    throw new Error(`Missing Polish tool translation: ${page.slug}`);
  return applyPageCopy(page, {
    title: 'Kalkulator Elo FACEIT: ile meczów do poziomu 10? | RushB',
    description:
      'Bezpłatny kalkulator Elo FACEIT do CS2. Wpisz Elo i odsetek zwycięstw, by sprawdzić swój poziom, brakujące punkty oraz liczbę meczów do poziomu 10.',
    crumb: 'Kalkulator Elo FACEIT',
    h1: '<span class="accent">Kalkulator Elo</span> FACEIT',
    lead: 'Wpisz Elo i odsetek zwycięstw. Sprawdź swój poziom, brakujące punkty i szacunkową liczbę meczów do wybranego celu — aż do poziomu 10.',
    faq: [
      [
        'Ile Elo potrzeba na poziom 10 FACEIT?',
        '<p>Poziom 10 zaczyna się od 2001 Elo i nie ma górnego limitu. Poziom 9 obejmuje 1751–2000 Elo.</p>',
      ],
      [
        'Ile Elo dostaje się za wygraną na FACEIT?',
        '<p>Około 25 przy wyrównanych drużynach. Za pokonanie silniejszego zespołu otrzymasz więcej, a słabszego — mniej. Przy porażkach działa to odwrotnie.</p>',
      ],
      [
        'Ile meczów potrzeba, aby osiągnąć poziom 10?',
        '<p>To zależy od odsetka zwycięstw. Startując z 1200 Elo, potrzebujesz 801 punktów: około 321 meczów przy 55% zwycięstw lub około 161 przy 60%. Wpisz własne dane w kalkulatorze powyżej.</p>',
      ],
      [
        'Czy K/D wpływa na Elo FACEIT?',
        '<p>Tylko nieznacznie. Największe znaczenie ma wynik meczu. Na poziomach 1–9 FACEIT uwzględnia niewielką korektę za indywidualny wpływ na grę.</p>',
      ],
      [
        'Z jakim Elo zaczynają nowi gracze FACEIT?',
        '<p>Jeśli masz status Prime i wystarczająco dużo zwycięstw w Premier, FACEIT przelicza Twój ostatni ranking Premier na Elo. W przeciwnym razie zaczynasz od 1000 Elo.</p>',
      ],
    ],
  });
});
