---
title: Czy można wyeksportować Czas przed ekranem do CSV?
description: Apple nie oferuje eksportu do CSV. Na Macu utworzysz plik z knowledgeC.db za pomocą sqlite3. Na iPhonie pozostają zrzuty i ręczne zapiski.
question: Jak wyeksportować dane Czasu przed ekranem do pliku CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Nie bezpośrednio z funkcji Apple — nie ma eksportu do CSV ani żadnego innego formatu.** Na Macu możesz utworzyć CSV samodzielnie, odpytując bazę systemową `knowledgeC.db` wbudowanym narzędziem `sqlite3`, po nadaniu Terminalowi pełnego dostępu do dysku. Dane obejmą tylko ostatnie około cztery tygodnie, a liczby mogą nie pokrywać się dokładnie z raportem Apple. Bez Maca pozostaje przepisywanie liczb ze zrzutów do arkusza.

## Utwórz CSV z knowledgeC.db na Macu

1. Otwórz **menu Apple > Ustawienia systemowe > Prywatność i ochrona > Pełny dostęp do dysku**, włącz dostęp dla aplikacji **Terminal** (jeśli go nie ma na liście, dodaj go przyciskiem **+**), a potem zamknij i otwórz Terminal ponownie.
2. Utwórz folder roboczy: `mkdir -p ~/Desktop/screentime-copy`
3. Skopiuj bazę i jej pliki towarzyszące, aby nie pracować na oryginale: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Sprawdź, czy kopia się otwiera: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` powinno wyświetlić tabele, w tym `ZOBJECT` i `ZSOURCE`.
5. Uruchom poniższe zapytanie z wyjściem CSV, zapisując wynik do pliku na biurku.
6. Otwórz `screen-time.csv` w Numbers lub Excelu.
7. Wyłącz pełny dostęp do dysku dla Terminala, jeśli już go nie potrzebujesz.

Zapytanie sumuje użycie według dnia i aplikacji. Znaczniki czasu w bazie to czas bezwzględny Maca, czyli sekundy od 1 stycznia 2001 roku. Dodanie 978307200 zamienia je na standardowy czas uniksowy:

```
sqlite3 -header -csv ~/Desktop/screentime-copy/knowledgeC.db "
SELECT
  date(o.ZSTARTDATE + 978307200, 'unixepoch', 'localtime') AS day,
  o.ZVALUESTRING AS app,
  ROUND(SUM(o.ZENDDATE - o.ZSTARTDATE) / 60.0, 1) AS minutes,
  s.ZDEVICEID AS device
FROM ZOBJECT o
LEFT JOIN ZSOURCE s ON o.ZSOURCE = s.Z_PK
WHERE o.ZSTREAMNAME = '/app/usage'
GROUP BY day, app, device
ORDER BY day, minutes DESC;
" > ~/Desktop/screen-time.csv
```

`app` oznacza identyfikator pakietu, np. `com.apple.Safari`. `device` rozdziela wiersze z różnych urządzeń, jeśli baza zawiera dane innych urządzeń. Czas witryn jest w osobnym strumieniu, `/app/webUsage`, który można odpytać podobnie.

## Ostrożnie interpretuj wynik

- **Krótki okres danych.** Baza jest czyszczona mniej więcej w tym samym tempie co raport, więc otrzymasz około czterech tygodni. Powtarzaj eksport regularnie i zachowuj każdy CSV, jeśli chcesz mieć dłuższą historię.
- **Możliwe różnice względem Czasu przed ekranem.** Od macOS 13 Apple zapisuje też wiele danych w nowszym magazynie Biome (`~/Library/Biome`), którego format nie jest udokumentowany. Zależnie od wersji macOS w `knowledgeC.db` może brakować części aktywności. Nakładające się i bardzo krótkie sesje są też liczone inaczej niż w raporcie Apple.
- **Metoda może przestać działać.** Apple nie dokumentuje tabel, a aktualizacja może je przemianować lub opróżnić. Jeśli zapytanie nic nie zwraca, sprawdź `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;`, aby zobaczyć strumienie przechowywane w Twojej wersji.
- **„Operation not permitted”** oznacza, że Terminal nie ma jeszcze pełnego dostępu do dysku lub nie został ponownie uruchomiony po jego nadaniu.

Więcej informacji o pliku znajdziesz na stronie [knowledgeC.db a Czas przed ekranem](/knowledgec-db-screen-time/).

## Bez Maca: zrzuty ekranu i ręczne zapiski

Na iPhonie nie ma dostępnego pliku, który można odpytać. Zamiast tego:

- Otwórz **Ustawienia > Czas przed ekranem > Średnia dzienna** (w iOS 26 i starszych: **Cała aktywność (aplikacje i witryny)**) i zrób zrzuty każdego widoku **Tydzień** lub **Dzień** oraz listy najczęściej używanych aplikacji.
- Utwórz arkusz z kolumnami: data, aplikacja i minuty. Wpisz wartości. Funkcja Tekst na żywo pozwala kopiować liczby wprost ze zrzutu.
- Zapisz plik jako CSV w Numbers (**Plik > Eksportuj do > CSV**) lub Arkuszach Google.

Przy dziennych danych poszczególnych aplikacji jest to żmudne, ale dla sum tygodniowych wykonalne. Możesz też włączyć **Na wszystkich urządzeniach**, żeby dane iPhone’a trafiły na Maca, a następnie użyć metody powyżej. Zobacz [eksport z iPhone’a](/export-screen-time-data-iphone/).

## W czym pomaga Screen Time History

[Screen Time History](/) to aplikacja na Maca odczytująca te same dane dzięki pełnemu dostępowi do dysku — bez Terminala i SQL. Zachowuje każdy dzień od instalacji, także z iPhone’a po włączeniu opcji Na wszystkich urządzeniach, i eksportuje dzienny czas aplikacji z całej historii. Nie wyeksportuje dni usuniętych przez Apple przed instalacją.
