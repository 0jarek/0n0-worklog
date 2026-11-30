# Historia zmian – 0n0 WorkLog

Wersje 0.x to wersje beta: format danych i interfejs mogą się jeszcze zmieniać
(dane ze starszych wersji są przenoszone automatycznie).

## 0.8.0 – 2026-11-30
- **Zadania cykliczne** (menu ⋯ → Zadania cykliczne albo „Powtarzaj…” przy zadaniu): szablon z tytułem
  (zmienne `{date}` `{day}` `{month}` `{year}` `{week}`), numerem zgłoszenia, tagami, kartą Kanban i opisem/checklistą.
  Reguła jak w iCalendar (RRULE): co N dni / tygodni (wybrane dni tygodnia) / miesięcy / lat; w miesiącu: dzień N,
  „3. środa”, „ostatnia sobota”, ostatni dzień, N-ty lub ostatni dzień roboczy. Koniec: nigdy, po N wystąpieniach
  albo w dniu. Opcjonalna godzina pojawienia się. Podgląd najbliższych terminów na żywo.
- W dniu terminu zadanie pojawia się samo jako zwykłe „do zrobienia” (nie startuje). Terminy, które minęły przy
  zamkniętej aplikacji, są przy uruchomieniu pokazane na liście – zaznaczasz, które utworzyć (z datą z planu),
  a które pominąć. Na liście zadań 🔁 z datą terminu (czerwona, gdy zaległy).
- **Urlopy i nieobecności** (urlop, L4, inna) – menu ⋯ albo „Urlop…” w raporcie dnia. W te dni zadania cykliczne
  nie powstają, chyba że szablon mówi „przesuń na pierwszy dzień po” albo „utwórz mimo to (ignoruj urlop)”.
  Raport dnia oznacza takie dni; praca wykonana w urlopie liczy się normalnie.
- **Kalendarz świąt** dla 39 krajów – 31 europejskich oraz USA, Kanada, Chiny, Indie, Izrael, Japonia, Filipiny
  i Turcja – wyliczany offline (święta ruchome i prawosławne, kalendarz chiński, hebrajski i islamski, dni zastępcze,
  weekend piątek–sobota w Izraelu). Kraj wybierany w Ustawieniach; święta są dniami wolnymi dla zadań cyklicznych i są pomijane przez
  „dzień roboczy”. Menu ⋯ → Kalendarz świąt: lista na rok dla kraju i „gdzie jest dzień wolny?” dla dowolnej daty.
- Wersja z oznaczeniem **beta** przy logo; menu ⋯ → **O programie** z wersją, linkiem do GitHuba i historią zmian.
- Poprawka: długa nazwa karty Kanban nie rozpycha już pola wyboru poza okno.
- Format pliku danych w wersji 4 (dochodzą `recurring`, `absences`, `settings`); starsze pliki wczytują się jak dotąd.

## 0.7.0 – 2026-11-30
- **Format daty i godziny** w Ustawieniach: data `DD.MM.YYYY` (domyślnie), `DD/MM/YYYY`, `DD-MM-YYYY`,
  `YYYY-MM-DD`, `MM/DD/YYYY`; godzina 24-godzinna (domyślnie) lub 12-godzinna (AM/PM). Dotyczy całego interfejsu.
- Własne pole daty i godziny z kalendarzem zamiast natywnego pola przeglądarki (którego format zależał
  od języka przeglądarki, np. MM/DD/YYYY z AM/PM): datę wpisuje się w wybranym formacie albo wybiera
  z kalendarza (Alt+↓); przyciski Teraz/Dziś, Wyczyść, OK.

## 0.6.2 – 2026-11-29
- Przygotowanie do publikacji na GitHubie: README (EN/PL) ze zrzutami ekranu, licencja MIT,
  przykładowe dane `demo/demo-en.json` i `demo/demo-pl.json`, `index.html` dla GitHub Pages.
- Raport dnia: nazwa miesiąca w nagłówku małą literą („Niedziela, 29 listopada 2026”).

## 0.6.1 – 2026-11-29
- Hasło przeniesione pod logo `0n0/worklog_` – krótsze („zero instalacji · serwera · chmury”), dopasowane
  automatycznie do szerokości logo w każdym motywie i języku; pasek górny nie zmienia wysokości.

## 0.6.0 – 2026-11-29
- **Motywy kolorystyczne** (Ustawienia, podgląd na żywo): Domyślny (wg systemu), Domyślny jasny, Domyślny ciemny,
  Terminal, root#, Synthwave, Blue Console, Amber, Arctic, Sepia. Motywy terminalowe mają czcionkę konsoli,
  poświatę i delikatne linie ekranu CRT. Kolory zdefiniowane zmiennymi CSS – nowy motyw to jeden blok.

## 0.5.1 – 2026-11-29
- Nowa nazwa: **0n0 WorkLog** (od domeny 0n0.pl), plik `0n0-worklog.html`, logo `0n0/worklog_`.
  Dane z poprzednich wersji przechodzą automatycznie.

## 0.5.0 – 2026-11-29
- **Markdown** w notatkach na osi czasu, opisach zadań i kart, notatkach kart, blokerach, liście oczekiwań
  i raporcie dnia: pogrubienie, kursywa, przekreślenie, kod i bloki kodu, nagłówki, listy (zagnieżdżone,
  numerowane, listy zadań `- [ ]`), cytaty, linki `[tekst](adres)`, linie poziome, proste tabele.
- Pasek formatowania nad polami tekstowymi oraz skróty Ctrl+B / Ctrl+I / Ctrl+K.
- Opisy zadań i kart wyświetlane sformatowane – kliknięcie przełącza w edycję.
- Wyniki wyszukiwania podświetlane także w sformatowanym tekście.
- Własny renderer bez zewnętrznych bibliotek (działa offline); HTML wpisany w treść nigdy nie jest wykonywany.

## 0.4.0 – 2026-11-29
- Nowa nazwa: **WorkLog Zero** (zero instalacji · zero serwera · zero chmury), plik `WorkLogZero.html`.
- **Wersje językowe**: polski, angielski, niemiecki. Wszystkie teksty w osobnych plikach `lang/*.js`.
  Język wybierany automatycznie wg przeglądarki albo ręcznie w Ustawieniach.
- **Tryby przechowywania** wybierane przy pierwszym uruchomieniu (i w Ustawieniach):
  tylko przeglądarka / hybrydowo (zapis do folderu przyciskiem) / folder (autozapis każdej zmiany,
  wykrywanie nowszej wersji w folderze i konfliktów między komputerami).
- Przycisk „Wybierz folder…” przy pierwszym zapisie – można wskazać nowy albo istniejący folder z dziennikiem.
- Kanban: **blokery i wyzwania** (data pojawienia się i rozwiązania – edytowalne, czas trwania,
  etap, na którym wystąpił, opis rozwiązania, historia na karcie), filtr „tylko z blokerami”.
- Kanban: **lista oczekiwań / kluczowych punktów** z odhaczaniem i paskiem postępu.
- W zadaniu: liczba otwartych blokerów przy powiązanej karcie.
- Przypomnienie o kopii zapasowej w trybie „tylko przeglądarka”.

## 0.3.0 – 2026-11-29
- Tablica **Kanban** (5 stanów, etapy w każdym stanie, przeciąganie kart, archiwum).
- Karty: opis, termin, notatki z historią zmian, linki, pliki, powiązane zadania z dziennika z podglądem.
- Powiązanie zadań z kartami w obie strony; zmiana etapu karty z poziomu zadania.
- Do notatek można dołączać **dowolne pliki**, nie tylko obrazy; adresy w treści stają się linkami.

## 0.2.0 – 2026-11-29
- Aplikacja jako jeden plik HTML (bez PowerShella i bez serwera), dane w przeglądarce + zapis do folderu.
- Zadania: start / pauza / wznowienie / zakończenie z godzinami, kilka zadań naraz (autopauza),
  powiązania (kontynuacja, skutek, poprawka, wycofanie), łańcuch zadań, data zmiany, nr zgłoszenia.
- Notatki ze zrzutami (Ctrl+V, plik, zrzut ekranu z kadrowaniem), edycja zdarzeń, „inna godzina zdarzenia”.
- Raport dnia z osią czasu i kopiowaniem jako tekst; wyszukiwarka bez polskich znaków.

## 0.1.0 – 2026-11-29
- Pierwsza wersja: dziennik działań w PowerShell (WinForms) + przeglądarka HTML (folder `v1/`).
