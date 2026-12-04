# Historia zmian – 0n0 WorkLog

Wersje 0.x to wersje beta: format danych i interfejs mogą się jeszcze zmieniać
(dane ze starszych wersji są przenoszone automatycznie).

## 0.10.7 – 2026-12-04
- **Nowe zadanie „rozpoczęte wcześniej”** – gdy dodajesz zadanie w trakcie albo po pracy: zaznacz „rozpoczęte wcześniej”
  i podaj początek pracy – czas liczy się od tej godziny (zadanie dostaje taki start i datę utworzenia). Opcja
  „już zakończone o” od razu zapisuje zadanie jako wykonane z podanym czasem pracy (bez wstrzymywania innych zadań).
  Podpowiedź pokazuje, ile czasu się naliczy; data w przyszłości i koniec przed początkiem są odrzucane.

## 0.10.6 – 2026-12-03
Baza wiedzy z drzewem katalogów, „Czekam na…”, rozwijany przycisk „Dodaj notatkę ▾”, klikane listy zadań ☐ z zapisem godziny
na osi czasu. (Wersje testowe nosiły numer 0.10.5-nightly.N – 0.10.5 nie było wydane osobno.)

- **Poprawka PWA**: zainstalowana aplikacja z worklog.0n0.pl obejmowała też worklog.0n0.pl/night – otwierała wersję
  testową w swoim oknie i zgłaszała „aktualizację”. Teraz każda wersja jest osobną aplikacją (zakres tylko
  `0n0-worklog.html`). Jeśli okno aplikacji nadal pokazuje wersję night – zamknij je i otwórz ponownie.

### 0.10.5-nightly.5 – 2026-12-03
- **📚 Baza wiedzy** – nowa zakładka: artykuły w **drzewie katalogów** (podkatalogi, przeciąganie katalogów i artykułów,
  zmiana nazwy, usunięcie katalogu przenosi jego zawartość piętro wyżej), tagi, treść w Markdown (także klikane ☐),
  załączniki (przycisk, przeciągnięcie, Ctrl+V), szybkie wyszukiwanie bez polskich znaków, kosz z cofaniem.
- **Do bazy wiedzy prosto z pracy**: przycisk „📚 Do bazy wiedzy” przy zadaniu (opis + notatki + załączniki), przy karcie
  Kanban (opis, rozwiązane blokery, notatki) i przy rozwiązanym blokerze (problem + rozwiązanie), a 📚 przy notatce na osi
  czasu. Artykuł pamięta źródło (link do zadania / karty), a zadanie i karta pokazują „W bazie wiedzy: …”.
- **„Może to już było”** – przy tworzeniu nowego zadania aplikacja podpowiada podobne artykuły z bazy wiedzy.
- **Import / eksport** w formacie wspólnym z przyszłą samodzielną aplikacją **Recall**: pakiet JSON (z załącznikami)
  albo Markdown w ZIP (zwykłe pliki .md w katalogach), cała baza albo tylko bieżący katalog. Import dokłada artykuły –
  nowe dodaje, istniejące aktualizuje tylko nowszą wersją. Opis formatu: `kb/FORMAT.md`, wspólny kod: `kb/kb-core.js`.
- Baza wiedzy w palecie poleceń (Ctrl+P) i zapisywana razem z dziennikiem (`data.json`, klucz `kb`).
- Plik zapisany przez starszą wersję (bez bazy wiedzy i „Czekam na”) nie kasuje tych danych przy wczytaniu – ważne,
  bo worklog.0n0.pl i worklog.0n0.pl/night korzystają z tych samych danych.
- Nagłówek przy węższym oknie robi się kompaktowy (węższe zakładki, sama ikona 📝 notatnika) zamiast łamać się na dwie linie.

### 0.10.5-nightly.4 – 2026-12-03
- **⏳ Czekam na…** – sprawy, na które czekasz (np. „Kowalski – akceptacja okna migracji”), przy zadaniu i przy karcie
  Kanban: od kogo, na co, opcjonalny termin. Wiersz pokazuje, od kiedy czekasz i ile zostało do terminu (po terminie –
  na czerwono). **✓ Otrzymane** odkłada sprawę do zwiniętej listy „Otrzymane”, skąd można ją przywrócić.
  Dodanie, otrzymanie i przywrócenie zostawiają wpis na osi czasu zadania / w historii karty.
- Przycisk **⏳ n** w nagłówku (czerwony, gdy coś jest po terminie) i ⋯ → Czekam na… – jedna lista ze wszystkich zadań i kart,
  pogrupowana: po terminie / dziś / z terminem / bez terminu; odhaczanie, zmiana terminu i przejście do zadania lub karty.
- Znaczek ⏳ n na liście zadań i na kartach Kanban, wyszukiwanie także po „od kogo / na co”, powiadomienie w dniu
  terminu i po terminie (gdy powiadomienia są włączone), pozycja w palecie poleceń (Ctrl+P).

### 0.10.5-nightly.3 – 2026-12-03
- **Przycisk „Dodaj notatkę ▾”** zamiast zmieniającego się napisu „Pauza z notatką” z nightly.2: domyślnie dodaje
  samą notatkę, a strzałka ▾ rozwija **Dodaj i wstrzymaj** (gdy zadanie trwa), **Dodaj i wznów** / **Dodaj i rozpocznij**
  (gdy jest wstrzymane / jeszcze nie rozpoczęte) oraz **Dodaj i zakończ**. Przycisk „❚❚ Pauza” u góry wygląda jak dawniej.
  Skrót **Ctrl+Shift+Enter** = notatka + pauza, a przy wstrzymanym zadaniu notatka + wznowienie.
- **Odhaczenie punktu z godziną (przebieg zmiany / runbook)**: kliknięcie ☐ w opisie zadania zapisuje na osi czasu
  „✓ Odhaczono: backup bazy” z godziną, a odznaczenie – „☐ Odznaczono: …”. W opisie karty Kanban wpis trafia do historii
  karty. Pomyłkę (odwrotne kliknięcie w ciągu 2 minut) aplikacja po prostu wycofuje, bez dodatkowego wpisu.

### 0.10.5-nightly.2 – 2026-12-03
- **„Pauza z notatką”**: gdy w polu notatki jest wpisany tekst albo załącznik, przycisk „❚❚ Pauza” zmienia się
  w „❚❚ Pauza z notatką” – widać od razu, że notatka zapisze się razem z pauzą (tak działało już wcześniej, ale nie było
  tego widać). Nowy skrót **Ctrl+Shift+Enter** – dodaje notatkę i od razu wstrzymuje zadanie (gdy zadanie nie trwa,
  dodaje samą notatkę).

### 0.10.5-nightly.1 – 2026-12-03
- **Listy zadań `- [ ]` można odhaczać kliknięciem.** Kwadracik ☐ w sformatowanym tekście (opis zadania, opis karty,
  notatki na osi czasu, notatki kart, raport dnia) zmienia się po kliknięciu w ☑ i z powrotem – zmiana od razu
  zapisuje się w treści (`- [ ]` ↔ `- [x]`), bez otwierania edytora. Działa też z klawiatury (Tab, potem Spacja lub Enter).

## 0.10.4 – 2026-12-01
Poprawka: szkic pola notatki i „inna godzina zdarzenia” są osobne dla każdego zadania.

### 0.10.4-nightly.1 – 2026-12-01
- **Poprawka: pole notatki pod osią czasu jest teraz osobne dla każdego zadania.** Wpisany tekst, wklejone zrzuty
  i opcja „inna godzina zdarzenia” zostawały po przełączeniu na inne zadanie – przez co notatka albo Start/Pauza mogły
  trafić do złego zadania lub z nieaktualną godziną. Każde zadanie ma teraz własny szkic (także po przeładowaniu);
  po powrocie do zadania szkic wraca. Szkic ze starszych wersji trafia do zadania, które było wybrane.
- „Inna godzina zdarzenia” jest teraz wyjaśniona: po zaznaczeniu pole notatki dostaje bursztynową ramkę, a pod nim
  pojawia się „Następna akcja (notatka, Start/Wznów, Pauza, Zakończ) zostanie zapisana z godziną 09:05, a nie teraz”.
  Po wykonaniu akcji opcja sama się wyłącza, jak dotąd.

## 0.10.3 – 2026-12-01
Kosz z cofaniem, powiadomienia, kalendarz tygodniowy i miesięczny, paleta poleceń, szablony zadań i automatyczne kopie w folderze.

### 0.10.3-nightly.1 – 2026-11-30 · kosz, powiadomienia, kalendarz, paleta poleceń, szablony, automatyczne kopie
- **Kosz z cofaniem**: usunięcie zadania, karty Kanban albo notatki z szuflady nie pyta już o potwierdzenie – element
  trafia na 30 dni do ⋯ → **Kosz**, a na dole pojawia się pasek **Cofnij** (także **Ctrl+Z** poza polami tekstowymi).
  Przywrócona karta wraca powiązana ze swoimi zadaniami. Załączniki są usuwane dopiero przy opróżnieniu kosza
  (i tylko jeśli nic innego ich nie używa).
- **Powiadomienia** (Ustawienia → Powiadomienia, per urządzenie): nowe zaplanowane zadania (i zaległe do zatwierdzenia),
  termin karty dziś / po terminie, data zmiany zadania 15 minut przed i w chwili, opcjonalne przypomnienie o przerwie
  po 1–3 h ciągłej pracy. Każde powiadomienie pokazuje się raz; kliknięcie otwiera zadanie lub kartę. Przycisk
  *Wyślij próbne* pozwala sprawdzić, czy działają.
- Zakładka **Kalendarz**: widok **tygodnia** (bloki czasu na siatce godzin, równoległe zadania obok siebie, linia „teraz”,
  święta, urlopy i terminy kart w nagłówku dnia) i **miesiąca** (godziny każdego dnia, najważniejsze zadania, suma
  miesiąca). Kliknięcie bloku otwiera zadanie, kliknięcie dnia – raport dnia.
- **Pierwszy dzień tygodnia** w Ustawieniach (domyślnie poniedziałek, albo niedziela / sobota) – dla kalendarza
  i wyboru daty.
- **Paleta poleceń** (**Ctrl+P**): przejście do dowolnego zadania, karty lub notatki z szuflady albo akcja – pauza /
  zakończ / wznów, nowe zadanie (także z szablonu), notatnik, widoki, nowa karta, ustawienia, eksport…
- **Szablony zadań** (⋯ → Szablony zadań): tytuł (z {date} itp.), nr zgłoszenia, tagi i opis / lista kroków; wybór
  w oknie nowego zadania, w palecie albo zapis bieżącego zadania jako szablonu (odhaczone punkty wracają do [ ]).
- **Automatyczne kopie** w folderze dziennika: przy pierwszym zapisie każdego dnia i miesiąca poprzedni `data.json`
  trafia do `backups/daily/` (14 ostatnich) i `backups/monthly/` (12 ostatnich).
- Nagłówek: nazwa trwającego zadania skraca się, zamiast spychać menu do drugiej linii.

### Dokumentacja (po 0.10.1)
- Pomoc (⋯ → Pomoc) opisuje Notatnik; README: zrzut Notatnika, skrót Alt+M, wszystkie zrzuty zrobione od nowa.

## 0.10.1 – 2026-11-30
**Notatnik** z ulotnymi notatkami i Szufladą na zachowane. Zawiera też wszystko z 0.10.0 (instalacja jako aplikacja,
nowa ikona, Content-Security-Policy, kopia przed importem, bezpieczne linki i załączniki) – 0.10.0 zostało tego samego
dnia zastąpione tym wydaniem.

### 0.10.1-nightly.1 – 2026-11-30 · Notatnik
- **Notatnik** (przycisk 📝 w nagłówku, **Alt+M**): pływające okno, które można przesuwać i zmieniać jego rozmiar –
  na szybką notatkę bez wybierania zadania. Tytuł opcjonalny, kilka notatek jako zakładki, pozycja i rozmiar zapamiętane.
- Każda notatka jest **ulotna**: żyje w tej karcie przeglądarki (przetrwa przeładowanie), dopóki jej nie zamkniesz –
  nigdy nie trafia do folderu dziennika. Zaznacz **📌 Zachowaj**, a trafi do **Szuflady** (⋯ → Szuflada): zachowane
  notatki zapisują się razem z danymi (`notes` w `data.json`), można je przeszukiwać i otworzyć ponownie.
- Z notatki: **➜ Zadanie** (dopisana na osi czasu zadania), **➜ Karta** (dopisana do karty Kanban), **✚** (nowe
  zadanie z tytułem i treścią notatki), **⧉** wyjęcie do drugiego okna, żeby porównać dwie notatki obok siebie, ↩ powrót.
- Esc zwija notatnik, Alt+M przywraca go z kursorem w tekście.

## 0.10.0 – 2026-11-30 (zastąpione przez 0.10.1)
Instalacja jako aplikacja, nowa ikona i runda wzmocnienia bezpieczeństwa (po zewnętrznym przeglądzie kodu).
Najważniejsze: **instalacja jako aplikacja** z uruchamianiem bez internetu · **nowa ikona** · **Content-Security-Policy**
(brak połączeń na zewnątrz) · **kopia przed importem** · **bezpieczne linki do plików / udziałów sieciowych**
(kopiowane, nie otwierane) · **bezpieczne otwieranie załączników** · sprawdzanie importowanych danych.
Szczegóły według wersji testowych poniżej.

### 0.9.9-nightly.3 – 2026-11-30 · wzmocnienie bezpieczeństwa, część 2 + instalacja jako aplikacja
- **Instalacja jako aplikacja** (⋯ → *Zainstaluj jako aplikację…*): ze strony https://worklog.0n0.pl w Chrome / Edge
  WorkLog dostaje własne okno, ikonę na pasku zadań i uruchamia się bez internetu (`manifest.webmanifest` + `sw.js`,
  który przechowuje tylko pliki aplikacji; najpierw sieć, więc aktualizacje przychodzą przy kolejnym starcie online).
  Ponowne uruchomienie przełącza do otwartego już okna. Dla pliku otwartego z dysku pozycja menu wyjaśnia,
  jak zainstalować ze strony.
- **Nowa ikona i favicon**: stoper, którego pierścień dzieli się na sesje pracy (praca · pauza · bieżąca) z ptaszkiem,
  na kafelku podzielonym na dwie połowy – pracę i życie.
- **Content-Security-Policy**: strona nie może się nigdzie łączyć (`connect-src 'none'`), ładować obrazów z zewnątrz,
  wysyłać formularzy ani osadzać wtyczek – nawet wstrzyknięta treść nie wyśle danych na zewnątrz. Załączniki (PDF,
  tekst, obrazy) dalej otwierają się w karcie.
- **Kopia przed importem**: zanim import zastąpi dane, bieżące dane są zapisywane – przy podłączonym folderze do
  `backups/before-import-RRRR-MM-DD_GGMMSS.json` (z osadzonymi niezapisanymi załącznikami), w przeciwnym razie jako
  pobrany plik ze wszystkimi załącznikami. To samo przy wczytaniu innego folderu, gdy są niezapisane zmiany.
  Niepoprawny plik jest odrzucany, zanim cokolwiek zostanie zmienione.

### 0.9.9-nightly.2 – 2026-11-30
- Poprawka: link `file://` z błędnym kodowaniem procentowym (np. `%ZZ`) nie psuje już wyświetlania notatki –
  ścieżka zostaje taka, jak ją wpisano (zgłoszone w zewnętrznym przeglądzie kodu).

### 0.9.9-nightly.1 – 2026-11-30 · wzmocnienie bezpieczeństwa, część 1
- **Linki do plików i udziałów sieciowych** (`\\serwer\udział`, `C:\…`, `file://`) nie są już otwierane – kliknięcie
  kopiuje ścieżkę do schowka („wklej w Eksploratorze”). Otwarcie takiego linku mogło skłonić Windows do połączenia
  z obcym serwerem i ujawnienia skrótu hasła (NTLM). Linki www (http/https/mailto) działają jak dotąd.
- Linki na kartach Kanban przechodzą przez ten sam bezpieczny mechanizm (adres `javascript:` z importu nie stanie się linkiem).
- **Załączniki**: w karcie przeglądarki otwierają się tylko PDF, zwykły tekst i obrazy rastrowe (PNG, JPEG, GIF, WebP,
  BMP, AVIF); wszystko inne – także SVG i HTML, które mogą zawierać skrypty – jest pobierane.
- **Importowane dane**: ścieżki załączników są akceptowane tylko jako `screenshots/RRRR-MM/…` lub `files/RRRR-MM/…`
  (inne dostają nową, bezpieczną ścieżkę); wpisy nieobecności są sprawdzane; brakujący klucz tłumaczenia pochodzący
  z danych jest zawsze pokazywany jako zwykły tekst (naprawia wstrzyknięcie HTML przez rodzaj nieobecności).

## 0.9.8 – 2026-11-30
- **Poprawka: zmiana języka tłumaczy teraz tablicę Kanban i wpisy systemowe.** Domyślne nazwy kolumn i etapów są
  zapisywane jako neutralne identyfikatory (`@col3`, `@s3.1`) i wyświetlane w bieżącym języku; własne nazwy zostają
  takie, jak je wpisano. Istniejące dane są przerabiane automatycznie (nazwy zgodne z domyślnymi w którymkolwiek z 6 języków).
- Wpisy systemowe – historia karty („Utworzono w stanie…”, „Stan: A → B”, blokery), etap zapisany przy blokerze
  i automatyczne notatki na osi czasu („Automatyczna pauza…”, zapomniana pauza, początek nieobecności) – są zapisywane
  jako klucz tekstu + dane i wyświetlane w bieżącym języku; starsze wpisy też są rozpoznawane i tłumaczone.
- Nowe zrzuty ekranu z podłączonym folderem (bez paska „wybierz folder”).

## 0.9.7 – 2026-11-30
- Motywy kolorystyczne przeniesione z Ustawień do osobnej pozycji menu (⋯ → **Motyw kolorystyczny…**, podgląd na żywo,
  Anuluj/Esc przywraca poprzedni) – okno Ustawień jest krótsze i czytelniejsze.

## 0.9.6 – 2026-11-30
- **Autozapis do folderu w obu trybach, z ustawianym interwałem**: tryb „Folder” domyślnie co **5 minut**
  (do wyboru: natychmiast ~2 s, 1–30 min), tryb hybrydowy domyślnie co **10 minut** (do wyboru: wyłączony, 1–30 min).
  Interwał liczy się od pierwszej niezapisanej zmiany, więc ciągła praca go nie odsuwa. Przycisk pokazuje
  „Autozapis o 14:25”. Dodatkowo zapis przy przejściu do innej karty lub programu (zmiany starsze niż minuta).
  Ustawienie jest w pliku dziennika (`data.json` → `settings.autosave`), więc jedzie z folderem na każde urządzenie.
  Autozapis nigdy nie nadpisuje po cichu: zajęty folder albo nowsza wersja w folderze wstrzymują go i pokazują baner.

## 0.9.4 – 2026-11-30
- **Tryb hybrydowy łączy się z folderem już na starcie**, a nie dopiero przy pierwszym zapisie. Gdy przeglądarka
  znów potrzebuje zgody (przy plikach otwieranych z dysku pyta po każdym uruchomieniu), pojawia się baner
  „Połącz z folderem”; połączenie od razu zajmuje folder (`data.lock`) albo pokazuje, że jest używany w innym oknie /
  incognito / na innym urządzeniu, i wczytuje nowszą wersję zapisaną gdzie indziej (albo pyta, gdy są lokalne zmiany).
  Gdy zgoda już jest, dzieje się to samo. Wcześniej okno incognito mogło zająć folder, zanim zwykłe okno się z nim połączyło.

## 0.9.3 – 2026-11-30
- **Angielskie nazwy plików w folderze dziennika** (aplikacja ma sześć języków, więc folder powinien być neutralny):
  `data.json`, `data.previous.json`, `data.lock`, `screenshots/`, `files/`, `conflicts/` (wcześniej: `dane.json`,
  `dane.poprzednie.json`, `dane.lock`, `zrzuty/`, `pliki/`, `konflikty/`). Istniejący folder jest przerabiany automatycznie
  przy pierwszym dostępie – pliki są przenoszone, ścieżki załączników przepisane, nic więcej się nie zmienia (bez fałszywego konfliktu).
  **Zaktualizuj aplikację na każdym urządzeniu, które używa folderu** – starsze wersje nie znajdą `data.json`.
  Stare nazwy są obsługiwane do wersji 0.11.x; **od 0.12 nie będą już przerabiane.**
- Pole `format` w pliku danych to teraz `0n0-worklog` (starsze pliki i kopie `dziennik-zadan` nadal się wczytują).

## 0.9.2 – 2026-11-30
- Nowe języki interfejsu: **włoski**, **hiszpański**, **francuski** (wszystkie ~600 tekstów; wybierane wg języka
  przeglądarki albo w Ustawieniach). Przy tych językach kalendarz świąt domyślnie ustawia się na Włochy / Hiszpanię / Francję.

## 0.9.1 – 2026-11-30
- Blokada folderu działa też w trybie **Hybrydowym** (nie tylko „Folder”): gdy aplikacja ma dostęp do folderu,
  trzyma `dane.lock`, a inna sesja – np. **okno prywatne / incognito** albo inny profil przeglądarki, które nie
  współdzielą niczego ze zwykłymi oknami – nie zapisze do niego bez świadomego przejęcia.
- Wybór lub wczytanie folderu, który jest używany, najpierw pyta („Folder jest już używany”), zamiast go otworzyć.
- Komunikaty rozpoznają sesję z tej samej przeglądarki (ta sama nazwa urządzenia) i mówią „w innym oknie lub
  profilu tej przeglądarki (np. incognito)”.

## 0.9.0 – 2026-11-30
- **Jedna aktywna karta**: w tej samej przeglądarce aplikacja pracuje tylko w jednej karcie; druga pokazuje
  „WorkLog jest otwarty w innej karcie” z przyciskiem **Używaj tutaj** – stara karta zapisuje zmiany i ustępuje.
- **Blokada folderu** w trybie „Folder” (`dane.lock`, odświeżana co minutę, porzucona po 3 minutach):
  druga przeglądarka/komputer nie zapisuje do używanego folderu – pokazuje, kto go używa i od kiedy,
  trzyma zmiany lokalnie i synchronizuje, gdy folder się zwolni. „Przejmij…” na wypadek zawieszonej przeglądarki.
  Tryb hybrydowy ostrzega przed zapisem do folderu zablokowanego przez kogoś innego.
- **Czytelniejsze konflikty**: kto i kiedy zapisał folder, które zadania/karty są nowsze po każdej stronie;
  decyzja należy do Ciebie, a odrzucona wersja zostaje jako `konflikty/dane-…json` (do zaimportowania).
- **Nazwa urządzenia** w Ustawieniach (domyślnie np. „Chrome · Windows”), widoczna w komunikatach blokady
  i konfliktu; `dane.json` zapisuje `savedBy`.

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
