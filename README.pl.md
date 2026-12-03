<img src="icons/icon.svg" width="72" alt="" align="right">

# 0n0 WorkLog

**Dziennik dnia pracy i tablica Kanban w jednym pliku HTML.**
zero instalacji · zero serwera · zero chmury

[English](README.md) · [Historia zmian](CHANGELOG.pl.md) · [Demo online](https://worklog.0n0.pl/)

![Widok zadań](docs/screenshots/tasks-pl.png)

0n0 WorkLog pomaga nie zgubić wątku w ciągu dnia. Zaczynasz zadanie, wpada coś pilnego,
przełączasz się, wracasz, a na koniec dnia wiesz dokładnie, co, kiedy i dlaczego zostało zrobione.
To jeden plik HTML działający offline w przeglądarce: nic nie trzeba instalować, nie są potrzebne
uprawnienia administratora, konto ani serwer. Dane nie opuszczają Twojego komputera.

> **Wersja beta (0.x).** Wszystko działa, a dane ze starszych wersji są przenoszone automatycznie.
> Interfejs i format danych mogą się jednak jeszcze zmienić przed wersją 1.0.

## Funkcje

**Dziennik pracy**
- Kilka zadań naraz z godzinami **startu, pauzy, wznowienia i zakończenia**. Start zadania może
  automatycznie wstrzymać pozostałe.
- Oś czasu każdego zadania: notatki, **zrzuty ekranu (Ctrl+V)**, zrzut ekranu z kadrowaniem, dowolne pliki.
- **Powiązania zadań**: kontynuacja, skutek, poprawka, wycofanie, powiązane. Można wskazać zadanie
  zakończone wczoraj i zobaczyć cały łańcuch.
- Numer zgłoszenia/zmiany, tagi, „data zmiany”, jeśli jest inna niż czas pracy.
- Edycja zdarzeń po fakcie albo wpis z inną godziną („tak naprawdę zacząłem o 9:05”).
- Przypomnienie o zadaniu, które zostało uruchomione na noc.
- **Raport dnia** z osią czasu, czasem na zadanie (bez podwójnego liczenia nakładania się) i kopiowaniem jako tekst.
- **Kalendarz** – widok tygodnia z blokami czasu na siatce godzin i widok miesiąca z godzinami i zadaniami każdego dnia,
  świętami, urlopami i terminami kart. Pierwszy dzień tygodnia ustawisz w Ustawieniach (domyślnie poniedziałek).
- Szybkie **wyszukiwanie** we wszystkim, bez względu na polskie znaki (`zolw` znajdzie `żółw`).
- **Zadania cykliczne** z regułami jak w iCalendar („ostatnia sobota miesiąca”, „1. dzień roboczy”, co 2 tygodnie w pn i cz…),
  koniec po N razach albo w dniu; zaległe terminy do zatwierdzenia przy uruchomieniu.
- **Urlopy / nieobecności** i **kalendarz świąt** dla 39 krajów – Europa, USA, Kanada, Chiny, Indie, Izrael,
  Japonia, Filipiny, Turcja (wyliczany offline, także kalendarze księżycowe) – zadania cykliczne je uwzględniają,
  raport dnia je oznacza. ⋯ → Kalendarz świąt odpowiada też na pytanie „gdzie w tym dniu jest wolne?”.
- **Notatnik** (Alt+M) – pływające okno o zmiennym rozmiarze na szybką notatkę bez wybierania zadania. Notatki są
  ulotne (znikają po zamknięciu), chyba że zaznaczysz **Zachowaj** – wtedy trafiają do **Szuflady** i zapisują się
  razem z danymi. Notatkę można dopisać do zadania lub karty Kanban, zrobić z niej nowe zadanie albo wyjąć do
  drugiego okna, żeby porównać dwie notatki obok siebie.
- **Szablony zadań** (⋯ → Szablony zadań) – gotowy tytuł, nr zgłoszenia, tagi i lista kroków, wybierane przy tworzeniu zadania.
- **Paleta poleceń** (Ctrl+P) – wpisz kilka liter, żeby przejść do zadania, karty lub notatki albo uruchomić akcję
  (pauza, zakończ, nowe zadanie z szablonu, widoki, ustawienia…).
- **Czekam na…** (⏳ w nagłówku) – sprawy, na które czekasz od innych, przy zadaniach i kartach Kanban, z opcjonalnym
  terminem; jedna lista wszystkiego, po terminie na czerwono, powiadomienie w dniu terminu.
- **Kosz z cofaniem** – usunięte zadania, karty i notatki z szuflady trafiają na 30 dni do ⋯ → Kosz; zaraz po usunięciu
  możesz kliknąć *Cofnij* (albo Ctrl+Z).
- **Powiadomienia** (Ustawienia) – nowe zaplanowane zadania, terminy kart, data zmiany zadania (15 min przed i w chwili)
  i opcjonalne przypomnienie o przerwie, jako powiadomienia systemowe, gdy aplikacja jest otwarta.

**Baza wiedzy** (zakładka 📚)
- Artykuły w drzewie katalogów, z tagami, Markdownem i załącznikami; przeciąganie, szybkie wyszukiwanie.
- Jednym kliknięciem z zadania, notatki na osi czasu, karty Kanban albo rozwiązanego blokera – artykuł linkuje do źródła.
- „Może to już było”: przy tworzeniu zadania aplikacja podpowiada podobne artykuły.
- Import / eksport jako pakiet JSON albo pliki Markdown (ZIP) – format wspólny z przyszłą samodzielną aplikacją
  **Recall** ([kb/FORMAT.md](kb/FORMAT.md)).

**Tablica Kanban**
- 5 stanów, konfigurowalne **etapy** w każdym stanie, przeciąganie kart, archiwum.
- Karty z opisem, terminem, notatkami z historią, linkami i plikami.
- **Blokery i wyzwania**: data pojawienia się i rozwiązania, czas trwania, etap, na którym wystąpiły, opis rozwiązania.
- **Lista oczekiwań / kluczowych punktów** z odhaczaniem i paskiem postępu.
- Karty i zadania z dziennika powiązane w obie strony, czas pracy liczony na kartę.

**Wszędzie**
- **Markdown** w notatkach, opisach, blokerach i listach oczekiwań, z paskiem formatowania
  i skrótami Ctrl+B / Ctrl+I / Ctrl+K. Wbudowany renderer nigdy nie wykonuje HTML-a z treści.
- **Języki**: polski, angielski, niemiecki, włoski, hiszpański, francuski. Wybierane wg języka przeglądarki albo ręcznie;
  wszystkie teksty są w `lang/*.js`.
- **Format daty i godziny** do wyboru: `DD.MM.YYYY` (domyślnie), `DD/MM/YYYY`, `YYYY-MM-DD`, `MM/DD/YYYY`…,
  zegar 24- lub 12-godzinny – własne pole daty z kalendarzem, niezależne od języka przeglądarki.
- **10 motywów kolorystycznych** (⋯ → Motyw kolorystyczny), m.in. Terminal, root#, Synthwave, Amber i Sepia.
- **Bezpiecznie przy kilku oknach i komputerach**: jedna aktywna karta w przeglądarce, blokada folderu (`data.lock`)
  przed drugą przeglądarką / oknem incognito / komputerem, czytelne rozwiązywanie konfliktów i autozapis do folderu.

![Kanban](docs/screenshots/kanban-pl.png)

| Karta z blokerami i listą oczekiwań | Raport dnia |
|---|---|
| ![Karta](docs/screenshots/card-pl.png) | ![Raport dnia](docs/screenshots/day-pl.png) |

| Zadanie cykliczne | Notatnik – zachowana notatka i druga wyjęta do porównania |
|---|---|
| ![Zadanie cykliczne](docs/screenshots/recurring-pl.png) | ![Notatnik](docs/screenshots/notepad-pl.png) |
| **Kalendarz – tydzień** | **Kalendarz – miesiąc** |
| ![Kalendarz tydzień](docs/screenshots/calendar-pl.png) | ![Kalendarz miesiąc](docs/screenshots/calendar-month-pl.png) |

## Szybki start

1. Pobierz ZIP z najnowszym wydaniem (albo **Code → Download ZIP**) i rozpakuj w dowolnym miejscu.
2. Otwórz **`0n0-worklog.html`** w **Microsoft Edge** albo **Google Chrome** (wystarczy dwuklik).
3. Wybierz, gdzie mają być dane (opis niżej). Gotowe.

Folder `lang/` (oraz `icons/` z ikoną karty) musi leżeć obok `0n0-worklog.html`. Plik HTML można przemianować, a folder
przenieść: dane zostają w przeglądarce.

Chcesz najpierw się rozejrzeć? Otwórz **⋯ → Importuj kopię z pliku…** i wybierz `demo/demo-pl.json`.
Import zastępuje bieżący dziennik, więc zrób to na czystym starcie.
Przed każdym importem aplikacja robi kopię bieżących danych (w folderze: `backups/`, w przeciwnym razie pobrany plik).

### Instalacja jako aplikacja

Otwórz **https://worklog.0n0.pl** w Chrome lub Edge i wybierz **⋯ → Zainstaluj jako aplikację…** (albo ikonę
instalacji na końcu paska adresu). WorkLog dostaje własne okno bez paska adresu, ikonę na pasku zadań / w menu Start
i uruchamia się także bez internetu (mały service worker przechowuje pliki aplikacji – nigdy Twoje dane).
Aktualizacje przychodzą same przy następnym uruchomieniu z dostępem do sieci.

Przeglądarki nie pozwalają zainstalować pliku otwartego z dysku. Zainstalowana aplikacja (tak jak strona) ma własne
dane, osobne od `0n0-worklog.html` otwieranego z dysku – przenieś je przez *Eksport → Import* albo wskaż w obu
ten sam folder dziennika.

## Gdzie są dane

Wybierasz przy pierwszym uruchomieniu, później w **⋯ → Ustawienia**:

| Tryb | Jak działa | Dla kogo |
|---|---|---|
| **Tylko przeglądarka** | Wszystko w pamięci przeglądarki (IndexedDB), przetrwa zamknięcie. Kopia przez *Eksport*. | Do wypróbowania; Firefox / Safari |
| **Hybrydowo** *(zalecany)* | Pracujesz w przeglądarce, przycisk **Zapisz** i autozapis (domyślnie co 10 min) zapisują wszystko do folderu na dysku. | Codzienna praca |
| **Folder** | Zmiany zapisują się same (domyślnie co 5 min albo natychmiast). Folder jest blokowany (`data.lock`, także w trybie hybrydowym) – druga przeglądarka nie zapisze do niego, dopóki pierwsza go używa. Przy konflikcie widać, co się różni, a odrzucona wersja trafia do `conflicts/`. | Folder synchronizowany przez OneDrive / Dropbox / udział sieciowy |

Folder dziennika to zwykłe pliki, które można archiwizować albo synchronizować:

```
moj-dziennik/
├── data.json            # zadania, karty, tablica, zadania cykliczne, urlopy, zachowane notatki, szablony, kosz
├── data.previous.json   # poprzednia wersja (kopia o jeden krok wstecz)
├── data.lock            # blokada: kto teraz używa folderu
├── conflicts/           # kopie wersji odrzuconych przy konflikcie (do importu)
├── backups/             # dane sprzed importu (do importu)
│   ├── daily/           #   automatyczne kopie dzienne, ostatnie 14 dni
│   └── monthly/         #   automatyczne kopie miesięczne, ostatnie 12 miesięcy
├── screenshots/2026-11/ # zrzuty ekranu
└── files/2026-11/       # inne załączniki
```

W jednej przeglądarce aplikacja pracuje tylko w jednej karcie – druga karta pokazuje „Używaj tutaj”. Foldery z wersji
sprzed 0.9.3 (`dane.json`, `zrzuty/`…) są przy pierwszym dostępie przerabiane automatycznie na nowe nazwy;
ta konwersja działa do wersji 0.11.x.

## Przeglądarki

| Przeglądarka | Obsługa |
|---|---|
| Edge, Chrome, Opera, Vivaldi (desktop) | Pełna, łącznie z zapisem do folderu (File System Access API) |
| Firefox, Safari | Tryb *Tylko przeglądarka* z eksportem/importem do pliku `.json` |

Dane są przechowywane osobno w każdej przeglądarce (i w każdym profilu). Edge i Chrome ich nie współdzielą,
a okno prywatne / incognito startuje z pustą pamięcią – jeśli wskażesz w nim ten sam folder, ostrzeże Cię blokada folderu.

## Prywatność

Aplikacja **nie wykonuje żadnych połączeń sieciowych**: bez analityki, CDN-ów i czcionek z internetu.
Cały kod to `0n0-worklog.html` + `lang/*.js`, więc możesz go przeczytać. Polityka Content-Security-Policy
w stronie blokuje wszelkie połączenia na zewnątrz, więc nawet treść, która próbowałaby przemycić skrypt, nie wyśle
nigdzie Twoich danych. Zainstalowana aplikacja korzysta dodatkowo z `sw.js` i `manifest.webmanifest`, które
przechowują wyłącznie pliki samej aplikacji.

## Skróty klawiszowe

| Klawisz | Działanie |
|---|---|
| `Alt+N` | Nowe zadanie |
| `Alt+M` | Notatnik (otwórz / wróć do niego); `Esc` w środku go zwija |
| `Ctrl+P` | Paleta poleceń |
| `Ctrl+Z` | Cofnij ostatnie usunięcie (poza polami tekstowymi) |
| `/` | Szukaj |
| `Ctrl+V` | Wklej zrzut ekranu do notatki |
| `Ctrl+Enter` | Dodaj notatkę |
| `Ctrl+Shift+Enter` | Dodaj notatkę i wstrzymaj zadanie (albo wznów, gdy jest wstrzymane) |
| `Ctrl+S` | Zapisz do folderu |
| `Ctrl+B` / `Ctrl+I` / `Ctrl+K` | Pogrubienie / kursywa / link |

## Motywy

| Terminal | Synthwave |
|---|---|
| ![Terminal](docs/screenshots/theme-terminal.png) | ![Synthwave](docs/screenshots/theme-synthwave.png) |
| **Domyślny ciemny** | **Sepia** |
| ![Ciemny](docs/screenshots/theme-dark.png) | ![Sepia](docs/screenshots/theme-sepia.png) |

Każdy motyw to jeden blok zmiennych CSS w `0n0-worklog.html` (`[data-theme="…"]`), więc łatwo dodać własny.

## Nowy język

Dostępne: polski, angielski, niemiecki, włoski, hiszpański, francuski.

1. Skopiuj `lang/en.js` np. jako `lang/pt.js` i zmień `WORKLOG_LANG.en` na `WORKLOG_LANG.pt` (oraz `_name`, `_locale`).
2. Przetłumacz wartości. Klucze i `{zmienne}` zostaw bez zmian (`|` oddziela formy liczby mnogiej / dni tygodnia).
3. Dodaj `<script src="lang/pt.js"></script>` obok pozostałych plików językowych w `0n0-worklog.html`.
4. Dopisz `'lang/pt.js'` do listy `FILES` w `sw.js`, żeby zainstalowana aplikacja miała go offline.

## Rozwój

Nie ma budowania ani zależności: edytujesz HTML / JS i odświeżasz stronę.
Kod to zwykły JavaScript w pliku `0n0-worklog.html`.

## Jak powstała

0n0 WorkLog powstał z pomocą AI (Claude Code). Pomysł, wymagania, decyzje projektowe
i testy: [@0jarek](https://github.com/0jarek). Znalazłeś błąd? [Zgłoś go](../../issues).

## Licencja

[MIT](LICENSE) © [0jarek](https://github.com/0jarek)
