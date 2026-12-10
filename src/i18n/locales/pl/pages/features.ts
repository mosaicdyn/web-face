import type { PageCopy } from '../../../content/page-copy';
import { featuresPages } from '../../../../data/pages/features';
import { localizedPath } from '../../../routing';
import { applyPageCopy } from './presentation';

const copies: Record<string, PageCopy> = {
  'lineups/': {
    title: 'Granaty w CS2: rzuty dymów, flashów, HE i mołotowów | RushB',
    description:
      'Ponad 2000 rzutów granatów w CS2 w jednej aplikacji. Dymy, flashe, HE i mołotowy na mapy turniejowe, z pozycją, punktem celowania i filmem.',
    crumb: 'Granaty',
    h1: '<span class="accent">Rzuty granatów</span> w CS2 na każdą mapę',
    lead: 'Dymy, flashe, granaty HE i mołotowy. Wybierz mapę, rodzaj granatu i stronę, sprawdź, gdzie stanąć i celować, a potem wykorzystaj rzut w kolejnym meczu.',
    statsLabels: ['rzutów granatów', 'rodzaje granatów', 'obie strony'],
    faq: [
      [
        'Czym jest lineup w CS2?',
        '<p>Lineup to rzut z ustalonego miejsca i na konkretny punkt celowania, dzięki któremu granat za każdym razem ląduje w tym samym miejscu. Poznając kilka rzutów na każdej mapie, możesz rzucać dymy, flashe i mołotowy bez zgadywania.</p>',
      ],
      [
        'Ile rzutów granatów jest w RushB?',
        '<p>Ponad 2000 rzutów dymów, flashów, HE i mołotowów na mapy turniejowe: pojedyncze granaty, zestawy oraz różne warianty rzutu z jednej pozycji.</p>',
      ],
      [
        'Czym różnią się tryby Single i Combo?',
        '<p>Single to jeden rzut: pozycja, punkt celowania, sposób wykonania, zrzuty ekranu i film. Combo łączy granaty do jednego zagrania — na przykład dwa dymy, flash i HE do wejścia na bombsite. Wszystkie rzuty z planu masz wtedy w jednym miejscu.</p>',
      ],
      [
        'Czy potrzebuję binda na rzut z wyskoku?',
        '<p>Nie. Od sierpnia 2024 roku Valve blokuje na swoich serwerach bindy łączące kilka czynności ruchu lub ataku. Rzut z wyskoku jest powtarzalny bez binda: podskocz i wypuść granat w tym samym momencie.</p>',
      ],
      [
        'Czy RushB jest bezpłatne?',
        '<p>RushB pobierzesz bezpłatnie z <a href="https://apps.apple.com/app/id6738445061">App Store</a> i <a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>. Część rzutów i funkcji jest dostępna w subskrypcji RushB Pro.</p>',
      ],
    ],
  },
  'lineups/smokes/': {
    title: 'Rzuty granatów dymnych w CS2 na każdą mapę | RushB',
    description:
      'Naucz się rzucać dymy w CS2: do wejścia i odbicia, one-way oraz błyskawiczne. Pozycja, punkt celowania i film dla każdej mapy turniejowej.',
    crumb: 'Granaty dymne',
    crumbs: [['Granaty', 'lineups/']],
    h1: 'Rzuty <span class="accent">granatów dymnych</span> w CS2',
    lead: 'Dymy do wejścia i odbicia, one-way oraz błyskawiczne rzuty na mapy turniejowe — z dokładną pozycją, punktem celowania i sposobem wykonania.',
    faq: [
      [
        'Czym jest dym one-way?',
        '<p>To dym ustawiony tak, że widzisz przeciwnika — często jego nogi lub sylwetkę — a on nie widzi Ciebie przez chmurę.</p>',
      ],
      [
        'Dlaczego mój dym ląduje w innym miejscu?',
        '<p>Pozycja, punkt celowania lub sposób rzutu są nieco inne. Ćwicz z komendą <code>sv_rethrow_last_grenade</code> i podglądem toru lotu w meczu offline.</p>',
      ],
      [
        'Czy można przestrzelić dym w CS2?',
        '<p>Pociski i granaty HE na chwilę rozpraszają dym, więc nie jest on nieprzeniknioną zasłoną. Łącz go z flashami i odpowiednim momentem działania.</p>',
      ],
    ],
  },
  'lineups/flashes/': {
    title: 'Rzuty flashów i pop flashe w CS2 | RushB',
    description:
      'Rzuty granatów błyskowych na mapy turniejowe CS2: pop flashe, flashe dla siebie, drużyny i do odbicia. Pozycja, punkt celowania i film.',
    crumb: 'Granaty błyskowe',
    crumbs: [['Granaty', 'lineups/']],
    h1: 'Rzuty <span class="accent">granatów błyskowych</span> w CS2',
    lead: 'Pop flashe, flashe dla siebie i dla drużyny. Oślepiaj przeciwnika, a nie kolegów — poznaj pozycję, punkt celowania i sposób wykonania każdego rzutu.',
    faq: [
      [
        'Czym jest pop flash?',
        '<p>To flash przerzucony nad ścianą lub obok niej tak, aby wybuchł zaraz po pojawieniu się na ekranie przeciwnika. Rywal nie ma wtedy czasu się odwrócić.</p>',
      ],
      [
        'Jak nie oślepiać kolegów z drużyny?',
        '<p>Zapowiadaj rzut, wybieraj flashe wybuchające za plecami kolegów i ustalajcie, kto rzuca dla kogo.</p>',
      ],
    ],
  },
  'lineups/he-grenades/': {
    title: 'Rzuty granatów HE w CS2 | RushB',
    description:
      'Rzuty HE w CS2: zadawaj obrażenia obrońcom, dobijaj osłabionych rywali i zatrzymuj szybkie wejścia. Pozycja, punkt celowania i film do każdego rzutu.',
    crumb: 'Granaty HE',
    crumbs: [['Granaty', 'lineups/']],
    h1: 'Rzuty <span class="accent">granatów HE</span> w CS2',
    lead: 'Osłabiaj zgrupowanych obrońców, dobijaj przeciwników i na chwilę rozpraszaj dym. Poznaj rzuty HE na mapy turniejowe.',
    faq: [
      [
        'Czy warto kupować granat HE?',
        '<p>Tak, jeśli wiesz, gdzie go wykorzystać: na typową pozycję obrońcy, osłabionego przeciwnika po wymianie albo wąskie przejście podczas szybkiego wejścia.</p>',
      ],
      [
        'Czy granat HE usuwa dym?',
        '<p>Wybuch na krótko otwiera prześwit w dymie. Wykorzystaj go, by zaskoczyć graczy przechodzących za zasłoną.</p>',
      ],
    ],
  },
  'lineups/molotovs/': {
    title: 'Rzuty mołotowów i granatów zapalających w CS2 | RushB',
    description:
      'Mołotowy w CS2: sprawdzaj kąty, zatrzymuj wejścia i opóźniaj rozbrojenie po podłożeniu bomby. Pozycja, punkt celowania i film dla każdego rzutu.',
    crumb: 'Mołotowy',
    crumbs: [['Granaty', 'lineups/']],
    h1: 'Rzuty <span class="accent">mołotowów</span> w CS2',
    lead: 'Wypędzaj przeciwników z bliskich kątów, zatrzymuj wejścia i opóźniaj rozbrojenie. Poznaj rzuty mołotowów i granatów zapalających na mapy turniejowe.',
    faq: [
      [
        'Czym różni się mołotow od granatu zapalającego?',
        '<p>Terroryści kupują mołotow, a CT granat zapalający. Oba pokrywają obszar ogniem na kilka sekund.</p>',
      ],
      [
        'Czy granat dymny gasi mołotow?',
        '<p>Tak. Dym gasi ogień, więc mołotow rzucony po podłożeniu bomby można skontrować granatem dymnym na bombę.</p>',
      ],
    ],
  },
  'tactics/': {
    title: 'Taktyki i wejścia w CS2 na każdą mapę | RushB',
    description:
      'Ponad 100 taktyk CS2: wejścia, zmyłki i odbicia na rundy z pełnym zakupem, pistoletowe, eco i force. Role graczy i omówienia na filmach.',
    crumb: 'Taktyki',
    h1: '<span class="accent">Taktyki CS2</span> na każdą rundę',
    lead: 'Wejścia na bombsite, zmyłki i odbicia na każdej mapie turniejowej — z rodzajem rundy, rolą każdego gracza i granatami do rzucenia.',
    stats: [
      ['100<span class="accent">+</span>', 'taktyk'],
      ['Pełny zakup · Pistoletówka · Eco · Force', 'rodzaje rund'],
    ],
    faq: [
      [
        'Ile taktyk jest w RushB?',
        '<p>Ponad 100 taktyk na mapy turniejowe: od standardowych wejść po strategie zawodowych zespołów.</p>',
      ],
      [
        'Czy te taktyki sprawdzą się w grze solo?',
        '<p>Taktyki działają najlepiej, gdy gracze znają plan. Grając solo, wybieraj prostsze zagrania lub wyjaśnij plan przez czat głosowy. Dla dwóch lub trzech osób są ustawienia duo i trio.</p>',
      ],
      [
        'Czy są taktyki na eco i pistoletówki?',
        '<p>Tak. Możesz filtrować taktyki według rund z pełnym zakupem, pistoletowych, eco i force.</p>',
      ],
    ],
  },
  'setups/': {
    title: 'Ustawienia solo i duo w CS2: obrona i ogień krzyżowy | RushB',
    description:
      'Ponad 200 ustawień w CS2 dla jednego, dwóch lub trzech graczy. Obrona bombsite’ów, ogień krzyżowy i zgrane granaty na FACEIT i w Premier.',
    crumb: 'Ustawienia',
    h1: 'Ustawienia <span class="accent">solo i duo</span> w CS2',
    lead: 'Grasz sam lub z jednym znajomym? Poznaj pozycje do obrony, ogień krzyżowy i zgrane granaty do prawdziwych meczów FACEIT i Premier.',
    stats: [
      ['200<span class="accent">+</span>', 'ustawień'],
      ['Solo · Duo · Trio', 'dla różnych grup'],
    ],
    faq: [
      [
        'Ile ustawień jest w RushB?',
        '<p>Ponad 200 ustawień solo, duo i trio na mapach turniejowych.</p>',
      ],
      [
        'Czym jest ustawienie duo?',
        '<p>To plan dla dwóch graczy: pozycje tworzące ogień krzyżowy, granaty dla każdego z Was oraz wskazówki, co zrobić po pierwszej eliminacji lub śmierci.</p>',
      ],
      [
        'Czy ustawienia sprawdzą się na FACEIT?',
        '<p>Tak. Powstały z myślą o meczach FACEIT i Premier, w których wielu graczy dołącza samodzielnie lub z jednym czy dwoma znajomymi.</p>',
      ],
    ],
  },
  'ai-coach/': {
    title: 'Trener AI do CS2: zapytaj o taktykę i swoją grę | RushB',
    description:
      'Zapytaj trenera AI RushB o CS2: taktyki, ustawienia, dema i drogę do poziomu 10 FACEIT. Porady dopasowane do Twojego poziomu i roli.',
    crumb: 'Trener AI',
    h1: 'Twój <span class="accent">trener AI</span> do CS2',
    lead: 'Zapytaj o swoją grę w CS2: taktyki, decyzje, ustawienia i dema. Otrzymaj porady dopasowane do swojego poziomu oraz roli.',
    faq: [
      [
        'O co mogę zapytać trenera AI RushB?',
        '<p>O dowolny aspekt CS2: taktyki, pozycje, granaty, ustawienia, dema, własne błędy oraz awans na FACEIT lub w Premier.</p>',
      ],
      [
        'Czy trener AI ogląda moje mecze?',
        '<p>Nie. Opisujesz sytuację lub problem na czacie, a trener odpowiada na podstawie tych informacji.</p>',
      ],
      [
        'Czy trener AI jest bezpłatny?',
        '<p>Aplikację można pobrać bezpłatnie. Dostęp do części funkcji, w tym niektórych funkcji trenera AI, może wymagać RushB Pro.</p>',
      ],
    ],
  },
  'faq/': {
    title: 'RushB — pytania o subskrypcję, funkcje i pomoc',
    description:
      'Odpowiedzi na pytania o RushB: zawartość aplikacji, bezpłatne funkcje, obsługiwane urządzenia, anulowanie subskrypcji i kontakt z pomocą.',
    crumb: 'Pytania i odpowiedzi',
    h1: 'Pytania i <span class="accent">odpowiedzi</span>',
    lead: 'Wszystko o RushB: funkcje, subskrypcje, urządzenia i pomoc. Nie ma tu odpowiedzi na Twoje pytanie? Napisz na support@therushb.com.',
    faq_title: 'Najczęściej zadawane pytania',
    faq: [
      [
        'Czym jest RushB?',
        '<p>RushB to aplikacja wspierająca grę w CS2: ponad 2000 pojedynczych rzutów i zestawów granatów, ponad 100 taktyk, ponad 200 ustawień solo i duo, bindy, komendy konsoli oraz trener AI. Wszystko w jednej aplikacji na iPhone’a i Androida.</p>',
      ],
      [
        'Czy RushB jest bezpłatne?',
        '<p>Tak, aplikację pobierzesz bezpłatnie. Część treści i funkcji jest dostępna w subskrypcji RushB Pro, którą można kupić w aplikacji.</p>',
      ],
      [
        'Na jakich urządzeniach działa RushB?',
        '<p>Na iPhonie (<a href="https://apps.apple.com/app/id6738445061">App Store</a>) i Androidzie (<a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>). Wersja przeglądarkowa jest w przygotowaniu.</p>',
      ],
      [
        'Czy mogę kupić RushB Pro na stronie?',
        '<p>Jeszcze nie. Subskrypcję kupisz w aplikacji przez App Store lub Google Play. Zarządzać nią możesz w odpowiednim sklepie.</p>',
      ],
      [
        'Jak anulować subskrypcję?',
        '<p><strong>iPhone:</strong> Ustawienia → Twoje imię i nazwisko → Subskrypcje → RushB → Anuluj subskrypcję.</p><p><strong>Android:</strong> Google Play → profil → Płatności i subskrypcje → Subskrypcje → RushB → Anuluj.</p><p>Usunięcie aplikacji nie anuluje subskrypcji.</p>',
      ],
      [
        'Czy RushB jest cheatem? Czy grozi mi ban za korzystanie z niego?',
        '<p>Nie. RushB to poradnik: nie działa razem z grą i nie zmienia jej plików. Uczysz się rzutów i taktyk w aplikacji, a następnie wykonujesz je samodzielnie.</p>',
      ],
      [
        'Czy RushB jest powiązane z Valve lub FACEIT?',
        '<p>Nie. RushB to niezależny projekt, niepowiązany z Valve, FACEIT ani innymi wydawcami gier.</p>',
      ],
      [
        'Ile lat trzeba mieć, aby korzystać z RushB?',
        '<p>Co najmniej 13 lat, zgodnie z naszym <a href="/terms.html" lang="en" hreflang="en">regulaminem (po angielsku)</a>.</p>',
      ],
      [
        'Jak skontaktować się z pomocą?',
        `<p>Napisz na <a href="mailto:support@therushb.com">support@therushb.com</a> lub skorzystaj z <a href="${localizedPath('/#contact', 'pl')}">formularza kontaktowego</a>.</p>`,
      ],
    ],
  },
  'about/': {
    title: 'O RushB — aplikacja z poradnikami do CS2',
    description:
      'RushB to niezależna aplikacja Mosaic Dynamics LTD: rzuty granatów, taktyki, ustawienia, bindy i trener AI w drodze do poziomu 10 FACEIT.',
    crumb: 'O RushB',
    h1: 'O <span class="accent">RushB</span>',
    lead: 'Niezależna aplikacja dla graczy CS2, która łączy rzuty granatów, taktyki, ustawienia, bindy i trenera AI w jednym miejscu.',
  },
};

export const translatedFeatures = featuresPages.map((page) => {
  const copy = copies[page.slug];
  if (!copy)
    throw new Error(`Missing Polish feature translation: ${page.slug}`);
  return applyPageCopy(page, copy);
});
