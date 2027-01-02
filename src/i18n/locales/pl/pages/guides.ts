import type { PageCopy } from '../../../content/page-copy';
import { guidesPages } from '../../../../data/pages/guides';
import { applyPageCopy } from './presentation';

const copies: Record<string, PageCopy> = {
  'binds/': {
    title: 'Bindy w CS2: klawisze na granaty i komendy konsoli | RushB',
    description:
      'Bindy CS2 działające w 2026 roku: osobne klawisze na granaty, skok rolką myszy i szybsze rzuty. Sprawdź też, dlaczego bind na jump-throw już nie działa.',
    crumb: 'Bindy',
    h1: '<span class="accent">Bindy CS2</span> i klawisze na granaty',
    lead: 'Bindy działające na serwerach Valve, osobny klawisz dla każdego granatu i podstawy konsoli. Dowiedz się też, dlaczego nie potrzebujesz już binda na jump-throw.',
    faq: [
      [
        'Czy bind na jump-throw nadal działa w CS2?',
        '<p>Nie na serwerach Valve. Od aktualizacji z sierpnia 2024 roku bindy łączące kilka czynności ruchu lub ataku są blokowane, a automatyzowanie kilku działań jednym klawiszem może skończyć się wyrzuceniem z serwera. Valve zapewniło powtarzalny rzut z wyskoku bez binda.</p>',
      ],
      [
        'Jak włączyć konsolę w CS2?',
        '<p>Przejdź do ustawień gry i włącz konsolę deweloperską (~). Następnie naciśnij <code>~</code> podczas gry.</p>',
      ],
      [
        'Czy mogę używać komend treningowych w matchmakingu?',
        '<p>Nie. Komendy wymagające <code>sv_cheats 1</code>, takie jak <code>sv_rethrow_last_grenade</code> czy <code>noclip</code>, działają tylko na własnym serwerze lub w meczu offline.</p>',
      ],
      [
        'Jak przypisać granaty do osobnych klawiszy w CS2?',
        '<p>Użyj komend slotów: <code>slot6</code> to HE, <code>slot7</code> flash, <code>slot8</code> dym, <code>slot9</code> wabik, a <code>slot10</code> mołotow lub granat zapalający. Na przykład <code>bind x "slot8"</code> przypisuje granat dymny do X.</p>',
      ],
      [
        'Gdzie zapisać bindy, żeby nie wpisywać ich za każdym razem?',
        '<p>Dodaj je do pliku autoexec w folderze cfg gry CS2, a w opcjach uruchamiania w Steam wpisz <code>+exec autoexec</code>.</p>',
      ],
    ],
  },
  'guides/': {
    title: 'Poradniki CS2: granaty, bindy i trening | RushB',
    description:
      'Bezpłatne poradniki zespołu RushB do CS2: trening granatów, komendy, bindy i rzuty dymów na mapach turniejowych.',
    crumb: 'Poradniki',
    h1: '<span class="accent">Poradniki</span> do CS2',
    lead: 'Praktyczne materiały zespołu RushB: jak ćwiczyć granaty, z jakich komend i bindów korzystać oraz których rzutów nauczyć się najpierw.',
  },
  'guides/cs2-practice-commands/': {
    title: 'Komendy treningowe CS2: kamera i powtarzanie granatu | RushB',
    description:
      'Komendy treningowe CS2: włącz kamerę granatu, powtórz ostatni rzut, ustaw nieograniczone granaty i usuń dymy. Gotowa konfiguracja do skopiowania i bindy.',
    crumb: 'Trening granatów',
    crumbs: [['Poradniki', 'guides/']],
    h1: 'Jak <span class="accent">ćwiczyć granaty</span> w CS2',
    lead: 'Nieograniczone granaty, kamera pokazująca miejsce upadku i klawisz powtarzający ostatni rzut. Przygotuj trening w dwie minuty — solo lub ze znajomymi.',
    faq: [
      [
        'Jaka komenda daje nieograniczone granaty w CS2?',
        '<p>Wpisz <code>sv_cheats 1</code>, a następnie <code>sv_infinite_ammo 1</code>. Dodaj <code>ammo_grenade_limit_total 5</code>, by nosić wszystkie rodzaje granatów naraz. Działa to na własnym serwerze lub w meczu offline.</p>',
      ],
      [
        'Jak powtórzyć ostatni rzut granatu?',
        '<p>Użyj <code>sv_rethrow_last_grenade</code>. Przypisz ją do klawisza: <code>bind n "sv_rethrow_last_grenade"</code>. Gra odtworzy ten sam rzut z tego samego miejsca, nawet gdy obserwujesz go z innej pozycji.</p>',
      ],
      [
        'Jak natychmiast usunąć dymy?',
        '<p>Po włączeniu <code>sv_cheats 1</code> komenda <code>ent_fire smokegrenade_projectile kill</code> usuwa wszystkie dymy z mapy. <code>ent_remove_all inferno</code> usuwa ogień mołotowów.</p>',
      ],
      [
        'Jak zobaczyć, gdzie wyląduje granat?',
        '<p>Włącz kamerę granatu komendą <code>sv_grenade_trajectory_prac_pipreview 1</code> albo odpowiednim przełącznikiem w trybie Graj → Trening. Małe okno pokaże miejsce upadku już podczas celowania.</p>',
      ],
      [
        'Czy komendy treningowe działają w Premier lub na FACEIT?',
        '<p>Nie. Wymagają <code>sv_cheats 1</code>, które działa tylko na własnym serwerze lub w meczu offline.</p>',
      ],
      [
        'Czy do ćwiczenia rzutów potrzebuję binda na jump-throw?',
        '<p>Nie. Od sierpnia 2024 roku bindy łączące kilka czynności ruchu lub ataku nie działają na serwerach Valve. Rzut z wyskoku jest powtarzalny bez nich: podskocz i wypuść granat w tym samym momencie.</p>',
      ],
    ],
  },
  'guides/faceit-level-10/': {
    title: 'Poziom 10 FACEIT w CS2: ile Elo potrzeba, sezon 10 | RushB',
    description:
      'Poziom 10 FACEIT zaczyna się od 2001 Elo. Sprawdź, ile meczów potrzebujesz, jak działają mecze rozstawiające w sezonie 10 i co pomaga wygrywać rundy.',
    crumb: 'Poziom 10 FACEIT',
    crumbs: [['Poradniki', 'guides/']],
    h1: 'Jak osiągnąć <span class="accent">poziom 10 FACEIT</span>',
    lead: 'Poziom 10 zaczyna się od 2001 Elo. Sprawdź, ile Ci brakuje, ilu meczów potrzebujesz i które nawyki pomagają zwiększyć odsetek zwycięstw.',
    faq: [
      [
        'Ile czasu zajmuje osiągnięcie poziomu 10 FACEIT?',
        '<p>Startując z 1200 Elo, przy 55% zwycięstw potrzebujesz około 321 meczów, a przy 60% — około 161. Przy 52% to około 801 meczów. Decyduje odsetek zwycięstw.</p>',
      ],
      [
        'Czy można zdobyć poziom 10, grając solo?',
        '<p>Tak. Elo zależy od wyniku drużyny, więc gracz solo awansuje, wygrywając rundy dzięki informacjom i granatom, a nie tylko eliminacjom. Gra ze znajomym ułatwia stosowanie ustalonego ognia krzyżowego i wspólnych wejść.</p>',
      ],
      [
        'Czy sezon 10 zresetował mój poziom FACEIT?',
        '<p>Nie całkowicie. Sezon 10 wystartował 9 grudnia 2026 roku od częściowego resetu: wyższe Elo skorygowano mocniej, a punkt startowy ustala 10 meczów rozstawiających. Do ich ukończenia poziom pozostaje ukryty.</p>',
      ],
      [
        'Czy poziom 10 jest najwyższym poziomem FACEIT?',
        '<p>Tak. Zaczyna się od 2001 Elo. 1000 najlepszych graczy na poziomie 10 otrzymuje rangę Challenger.</p>',
      ],
    ],
  },
  'guides/cs2-training-plan/': {
    title: 'Plan treningowy CS2 na 7 dni: jak być lepszym | RushB',
    description:
      'Plan treningowy CS2 na tydzień, 30–40 minut dziennie: granaty, taktyki, aim i analiza dema. Jest wersja na 20 minut i rady na Twój słaby punkt.',
    crumb: 'Plan treningowy',
    crumbs: [['Poradniki', 'guides/']],
    h1: '<span class="accent">Plan treningowy CS2</span> na tydzień',
    lead: 'Jak być lepszym w CS2, nie klepiąc samego aima przez cały wieczór? Ten plan treningowy CS2 dzieli tydzień na granaty, taktyki, aim i Twoje własne błędy, a potem zmienia się razem z Twoim słabym punktem.',
    faq: [
      [
        'Ile trenować CS2 dziennie?',
        '<p>Proponujemy 30–40 minut przed meczami, sześć dni w tygodniu. Jeśli masz tylko 20, skorzystaj z krótszej wersji: mały, ale regularny trening da Ci więcej niż trzy godziny raz w tygodniu.</p>',
      ],
      [
        'Co jest ważniejsze: aim czy granaty?',
        '<p>Potrzebujesz obu, ale zacznij od tego, przez co tracisz więcej rund. Przegrywasz równe pojedynki? Dodaj aima. Giniesz z granatami w ręku albo wbiegasz na bombsite bez dymów? Dodaj <a href="/pl/lineups/">rzuty granatów</a>.</p>',
      ],
      [
        'Od czego ma zacząć początkujący?',
        '<p>Od jednej mapy. Naucz się na niej trzech granatów, rozgrzewaj się 10 minut przed grą, a taktyki zostaw na drugi tydzień. Kolejną mapę dołóż dopiero wtedy, gdy na pierwszej wiesz, dokąd iść.</p>',
      ],
      [
        'Czy można trenować samemu?',
        '<p>Tak. Do granatów, aima, ustawień solo i analizy dema nie potrzebujesz nikogo. Znajomy przyda się do ustawień w duecie i do sprawdzenia flasha z drugiej strony.</p>',
      ],
      [
        'Skąd wiadomo, że plan działa?',
        '<p>Błąd wybrany w niedzielę rzadziej pojawia się na kolejnym demie, a nowe granaty rzucasz bez zastanowienia. Odsetek zwycięstw zmienia się wolniej, więc porównuj go w skali kilku tygodni.</p>',
      ],
    ],
  },
  'guides/cs2-demo-review/': {
    title: 'Analiza demo CS2: jak oglądać i znaleźć błędy | RushB',
    description:
      'Jak oglądać demo CS2 z meczów Valve i FACEIT, jakich komend użyć i jak w 20–30 minut przeanalizować porażkę, żeby znaleźć swoje błędy.',
    crumb: 'Analiza dema',
    crumbs: [['Poradniki', 'guides/']],
    h1: '<span class="accent">Analiza demo CS2</span>: jak znaleźć swoje błędy',
    lead: 'Jak oglądać demo CS2, żeby coś z tego mieć: otwórz plik, w 20–30 minut przejrzyj swoje śmierci i wybierz jedną rzecz do poprawy na ten tydzień.',
    faq: [
      [
        'Jak pobrać demo z CS2?',
        '<p>Mecze Valve: w menu głównym otwórz Watch → Your Matches, wybierz mecz i kliknij Download. FACEIT: wejdź do pokoju meczu, kliknij Watch Demo i rozpakuj plik do folderu <code>game/csgo</code>.</p>',
      ],
      [
        'Dlaczego demo się nie otwiera albo jest niedostępne?',
        '<p>Mecz Valve mógł już zniknąć z listy, bo jest na niej tylko kilka ostatnich. Demo z FACEIT jest dostępne przez 30 dni. Jeśli masz plik, sprawdź, czy jest rozpakowany, czy leży w folderze <code>csgo</code> i czy nazwa po <code>playdemo</code> dokładnie się zgadza.</p>',
      ],
      [
        'Ile dem oglądać w tygodniu?',
        '<p>Na początek wystarczy jedno, ale porządnie przeanalizowane. Masz więcej czasu? Dołóż drugi przegrany mecz, lecz pracuj dalej nad tym samym błędem.</p>',
      ],
      [
        'Czy trener AI w RushB ogląda dema?',
        '<p>Nie. Nie ogląda meczów ani nie czyta plików demo. Opisz rundę słowami: mapa, strona, wynik, zakup, pozycje swoich, co było Ci wiadomo i jaka była Twoja decyzja. Odpowiedź opiera się na tym opisie.</p>',
      ],
      [
        'Lepiej analizować wygraną czy porażkę?',
        '<p>Porażkę z wyrównanym wynikiem. W wygranym meczu łatwo przeoczyć błędy, bo runda i tak się udała. W wysokiej porażce jest ich naraz zbyt dużo.</p>',
      ],
    ],
  },
};

export const translatedGuides = guidesPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy) throw new Error(`Missing Polish guide translation: ${page.slug}`);
  return applyPageCopy(page, copy);
});
