---
title: Jak wyeksportować dane Czasu przed ekranem na Macu?
description: Czas przed ekranem na Macu nie ma eksportu. Skopiuj raport ręcznie, odczytaj bazę przez sqlite3 z pełnym dostępem do dysku albo użyj aplikacji.
question: Jak wyeksportować dane Czasu przed ekranem na Macu?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Ustawienia systemowe nie eksportują Czasu przed ekranem.** Panel na Macu nie ma opcji eksportowania, udostępniania ani zapisywania. Możesz ręcznie skopiować raport, samodzielnie odczytać bazę w Terminalu albo skorzystać z aplikacji, która odczytuje dane Czasu przed ekranem. Każdy z tych sposobów sięga tylko do danych zachowanych przez Apple, czyli mniej więcej ostatnich czterech tygodni.

## Opcja 1: skopiuj raport z Ustawień systemowych

1. Wybierz **menu Apple > Ustawienia systemowe** i kliknij w **Czas przed ekranem** na pasku bocznym.
2. Kliknij w **Aktywność w aplikacjach i witrynach**.
3. W menu podręcznym **Urządzenie** wybierz urządzenie lub **Wszystkie urządzenia**.
4. W menu daty przełączaj widok dnia i tygodnia, a przyciskami ze strzałkami cofaj się w czasie.
5. Użyj menu podręcznego **Pokaż** pod wykresem, aby wyświetlić aplikacje lub kategorie.
6. Zrób zrzut ekranu (**Shift-Command-4**, a następnie przeciągnij po oknie) albo przepisz liczby do arkusza.

Tak samo możesz skopiować panele **Powiadomienia** i **Aktywacje ekranu**. Strona Apple [Wyświetlanie aktywności aplikacji i witryn w Czasie przed ekranem na Macu](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) opisuje poszczególne elementy sterujące.

To wystarczy do zapisania kilku sum tygodniowych. Przy danych poszczególnych aplikacji z wielu dni robi się czasochłonne.

## Opcja 2: samodzielnie odczytaj bazę danych (dla zaawansowanych)

macOS zapisuje użycie aplikacji w bazach systemowych. Najbardziej znaną jest `knowledgeC.db` w `~/Library/Application Support/Knowledge/knowledgeC.db`. To plik SQLite, a macOS zawiera narzędzie wiersza poleceń `sqlite3`, więc możesz wykonać zapytanie i zapisać wynik.

W skrócie:

- Nadaj Terminalowi pełny dostęp do dysku w **Ustawienia systemowe > Prywatność i ochrona > Pełny dostęp do dysku**. Bez tego macOS blokuje odczyt pliku.
- Skopiuj bazę oraz sąsiadujące z nią pliki o nazwach zakończonych na `-wal` i `-shm` do własnego folderu. Pracuj wyłącznie na kopii.
- Wykonaj zapytanie sumujące czas według aplikacji i dnia. Przelicz znaczniki czasu, które liczą sekundy od 1 stycznia 2001 roku.

Pełne polecenia z przykładowym zapytaniem znajdziesz na stronie [eksport Czasu przed ekranem do CSV](/screen-time-csv-export/). Znaczenie tabel opisuje strona [knowledgeC.db a Czas przed ekranem](/knowledgec-db-screen-time/).

Zanim zaczniesz, poznaj ograniczenia. Apple nie dokumentuje tych baz. Od macOS 13 wiele danych o użyciu trafia też do nowszego magazynu Biome (w `~/Library/Biome`), więc `knowledgeC.db` może nie zawierać wszystkiego, co widać w raporcie. Twoje sumy mogą nie pokrywać się dokładnie z wynikami Apple. Format może zmienić się po dowolnej aktualizacji macOS, a rekordy obejmują ten sam krótki okres co raport.

## Opcja 3: aplikacja odczytująca dane Czasu przed ekranem

Aplikacja z pełnym dostępem do dysku może odczytywać dane za Ciebie, zachowywać kolejne dni i później je eksportować. To uprawnienie jest wymagane, bo tylko w ten sposób macOS pozwala aplikacjom odczytywać dane Czasu przed ekranem.

## Uwzględnienie iPhone’a

Mac ma dane iPhone’a tylko wtedy, gdy opcja **Na wszystkich urządzeniach** jest włączona na iPhonie (**Ustawienia > Czas przed ekranem**) i Macu (**Ustawienia systemowe > Czas przed ekranem**), przy tym samym koncie Apple. Wtedy iPhone pojawia się w menu podręcznym **Urządzenie**, a jego statystyki są dostępne na Macu. Zobacz [eksport z iPhone’a](/export-screen-time-data-iphone/).

## Częste pytania

### Czy nadanie Terminalowi pełnego dostępu do dysku jest bezpieczne?

Pozwala odczytywać chronione pliki wszystkiemu, co uruchomisz w Terminalu. Nadaj więc to uprawnienie tylko na czas pracy, a potem wyłącz je w **Prywatność i ochrona > Pełny dostęp do dysku**. Odczytywanie kopii bazy nie zmienia danych Czasu przed ekranem.

### Dlaczego nie mogę wyeksportować starszych danych?

Bo już nie istnieją. Apple usuwa dane po około czterech tygodniach — zarówno z raportu, jak i z bazowych rekordów.

### Czy mogę wyeksportować dane tylko jednej aplikacji?

Tak. Przy odczycie bazy możesz filtrować zapytanie według identyfikatora pakietu aplikacji. W Ustawieniach systemowych wybierz aplikację w menu **Pokaż** i skopiuj jej wyniki.

## W czym pomaga Screen Time History

[Screen Time History](/) to aplikacja na Maca z macOS 14 lub nowszym. Dzięki pełnemu dostępowi do dysku odczytuje Czas przed ekranem, zachowuje każdy dzień od instalacji (również z iPhone’a po włączeniu opcji Na wszystkich urządzeniach) i eksportuje dzienny czas poszczególnych aplikacji z całej historii. Nie wyeksportuje dni usuniętych przez Apple przed instalacją.
