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
- Szybkie **wyszukiwanie** we wszystkim, bez względu na polskie znaki (`zolw` znajdzie `żółw`).
- **Zadania cykliczne** z regułami jak w iCalendar („ostatnia sobota miesiąca”, „1. dzień roboczy”, co 2 tygodnie w pn i cz…),
  koniec po N razach albo w dniu; zaległe terminy do zatwierdzenia przy uruchomieniu.
- **Urlopy / nieobecności** i **kalendarz świąt** dla 39 krajów – Europa, USA, Kanada, Chiny, Indie, Izrael, Japonia, Filipiny, Turcja (wyliczany offline) – zadania cykliczne je uwzględniają,
  raport dnia je oznacza.

**Tablica Kanban**
- 5 stanów, konfigurowalne **etapy** w każdym stanie, przeciąganie kart, archiwum.
- Karty z opisem, terminem, notatkami z historią, linkami i plikami.
- **Blokery i wyzwania**: data pojawienia się i rozwiązania, czas trwania, etap, na którym wystąpiły, opis rozwiązania.
- **Lista oczekiwań / kluczowych punktów** z odhaczaniem i paskiem postępu.
- Karty i zadania z dziennika powiązane w obie strony, czas pracy liczony na kartę.

**Wszędzie**
- **Markdown** w notatkach, opisach, blokerach i listach oczekiwań, z paskiem formatowania
  i skrótami Ctrl+B / Ctrl+I / Ctrl+K. Wbudowany renderer nigdy nie wykonuje HTML-a z treści.
- **Języki**: polski, angielski, niemiecki. Wybierane wg języka przeglądarki albo ręcznie;
  wszystkie teksty są w `lang/*.js`.
- **10 motywów kolorystycznych**, m.in. Terminal, root#, Synthwave, Amber i Sepia.

![Kanban](docs/screenshots/kanban-pl.png)

| Karta z blokerami i listą oczekiwań | Raport dnia |
|---|---|
| ![Karta](docs/screenshots/card-pl.png) | ![Raport dnia](docs/screenshots/day-pl.png) |

## Szybki start

1. Pobierz ZIP z najnowszym wydaniem (albo **Code → Download ZIP**) i rozpakuj w dowolnym miejscu.
2. Otwórz **`0n0-worklog.html`** w **Microsoft Edge** albo **Google Chrome** (wystarczy dwuklik).
3. Wybierz, gdzie mają być dane (opis niżej). Gotowe.

Folder `lang/` musi leżeć obok `0n0-worklog.html`. Plik HTML można przemianować, a folder
przenieść: dane zostają w przeglądarce.

Chcesz najpierw się rozejrzeć? Otwórz **⋯ → Importuj kopię z pliku…** i wybierz `demo/demo-pl.json`.
Import zastępuje bieżący dziennik, więc zrób to na czystym starcie.

## Gdzie są dane

Wybierasz przy pierwszym uruchomieniu, później w **⋯ → Ustawienia**:

| Tryb | Jak działa | Dla kogo |
|---|---|---|
| **Tylko przeglądarka** | Wszystko w pamięci przeglądarki (IndexedDB), przetrwa zamknięcie. Kopia przez *Eksport*. | Do wypróbowania; Firefox / Safari |
| **Hybrydowo** *(zalecany)* | Pracujesz w przeglądarce, przycisk **Zapisz** zapisuje wszystko do folderu na dysku. | Codzienna praca |
| **Folder** | Każda zmiana zapisuje się sama. Jeśli inny komputer zapisał nowszą wersję, aplikacja zapyta, którą zostawić. | Folder synchronizowany przez OneDrive / Dropbox / udział sieciowy |

Folder dziennika to zwykłe pliki, które można archiwizować albo synchronizować:

```
moj-dziennik/
├── dane.json            # zadania, karty, ustawienia tablicy
├── dane.poprzednie.json # poprzednia wersja (kopia o jeden krok wstecz)
├── zrzuty/2026-11/      # zrzuty ekranu
└── pliki/2026-11/       # inne załączniki
```

## Przeglądarki

| Przeglądarka | Obsługa |
|---|---|
| Edge, Chrome, Opera, Vivaldi (desktop) | Pełna, łącznie z zapisem do folderu (File System Access API) |
| Firefox, Safari | Tryb *Tylko przeglądarka* z eksportem/importem do pliku `.json` |

Dane są przechowywane osobno w każdej przeglądarce. Edge i Chrome ich nie współdzielą.

## Prywatność

Aplikacja **nie wykonuje żadnych połączeń sieciowych**: bez analityki, CDN-ów i czcionek z internetu.
Cały kod to `0n0-worklog.html` + `lang/*.js`, więc możesz go przeczytać.

## Skróty klawiszowe

| Klawisz | Działanie |
|---|---|
| `Alt+N` | Nowe zadanie |
| `/` | Szukaj |
| `Ctrl+V` | Wklej zrzut ekranu do notatki |
| `Ctrl+Enter` | Dodaj notatkę |
| `Ctrl+S` | Zapisz do folderu |
| `Ctrl+B` / `Ctrl+I` / `Ctrl+K` | Pogrubienie / kursywa / link |

## Nowy język

1. Skopiuj `lang/en.js` np. jako `lang/fr.js` i zmień `WORKLOG_LANG.en` na `WORKLOG_LANG.fr`.
2. Przetłumacz wartości. Klucze i `{zmienne}` zostaw bez zmian.
3. Dodaj `<script src="lang/fr.js"></script>` obok pozostałych plików językowych w `0n0-worklog.html`.

## Rozwój

Nie ma budowania ani zależności: edytujesz HTML / JS i odświeżasz stronę.
Kod to zwykły JavaScript w pliku `0n0-worklog.html`.

## Jak powstała

0n0 WorkLog powstał z pomocą AI (Claude Code). Pomysł, wymagania, decyzje projektowe
i testy: [@0jarek](https://github.com/0jarek). Znalazłeś błąd? [Zgłoś go](../../issues).

## Licencja

[MIT](LICENSE) © [0jarek](https://github.com/0jarek)
