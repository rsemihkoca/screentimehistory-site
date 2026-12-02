---
title: Czas przed ekranem — opcja Na wszystkich urządzeniach nie działa
description: Opcja Na wszystkich urządzeniach wymaga tego samego konta Apple i włączenia na każdym urządzeniu. Sprawdź konfigurację i opóźnienia synchronizacji.
question: Dlaczego opcja Na wszystkich urządzeniach w Czasie przed ekranem nie działa?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Najpierw sprawdź dwie rzeczy: to samo konto Apple i przełącznik na każdym urządzeniu.** Opcja Na wszystkich urządzeniach łączy tylko urządzenia zalogowane na to samo konto Apple. Apple podaje, że trzeba ją włączyć osobno na każdym urządzeniu, które chcesz uwzględnić. Jeśli oba warunki są spełnione, zwykle chodzi o czas: dane synchronizują się przez iCloud i mogą być opóźnione o godziny, szczególnie gdy urządzenie jest uśpione, offline lub w trybie niskiego zużycia energii.

## Prawidłowa konfiguracja opcji Na wszystkich urządzeniach

1. Na iPhonie otwórz **Ustawienia** i stuknij swoje imię u góry. Sprawdź adres e-mail konta Apple.
2. Na Macu otwórz **Ustawienia systemowe** i kliknij swoje imię u góry paska bocznego. Upewnij się, że to to samo konto Apple.
3. Na iPhonie przejdź do **Ustawienia** > **Czas przed ekranem** > **Zarządzaj czasem przed ekranem** i włącz **Na wszystkich urządzeniach** (w iOS 26 i starszych: przewiń w dół w **Ustawienia** > **Czas przed ekranem**).
4. Na Macu przejdź do **Ustawienia systemowe** > **Czas przed ekranem**, przewiń w dół i włącz **Na wszystkich urządzeniach**.
5. Sprawdź, czy **Aktywność w aplikacjach i witrynach** jest włączona na obu urządzeniach.
6. Podłącz oba urządzenia do Wi-Fi, odblokuj je i zostaw na jakiś czas.
7. Na Macu otwórz **Aktywność w aplikacjach i witrynach** i sprawdź, czy iPhone pojawił się w menu podręcznym **Urządzenie**.

Powtórz kroki 3 i 5 na każdym iPadzie, który chcesz uwzględnić.

## Co najczęściej jest nie tak

### Różne konta Apple

Najczęstsza rozbieżność: Mac używa jednego konta — starego, służbowego lub osoby z rodziny — a iPhone innego. Czas przed ekranem nie może ich połączyć. Urządzenia dziecka to osobny przypadek: rodzic widzi je przez Chmurę rodzinną, nie przez opcję Na wszystkich urządzeniach.

### Przełącznik włączony tylko na jednym urządzeniu

Włączenie na iPhonie nie włącza go na Macu. Instrukcja Apple wyraźnie wymaga tej opcji na każdym urządzeniu.

### Opóźnienie synchronizacji

Nie ma stałego harmonogramu synchronizacji. Mac może pokazywać wcześniejszy wynik iPhone’a z tego samego dnia albo dopiero dzisiaj wczorajszą sumę. Jeśli iPhone jest w menu podręcznym **Urządzenie**, ale liczby są stare, daj mu czas, zanim zmienisz ustawienia. Urządzenia zablokowane, uśpione lub w trybie niskiego zużycia energii zwykle synchronizują się później. Ostatni z tych czynników wynika z relacji społeczności, nie z dokumentacji Apple.

### Duża różnica wersji systemów

Bardzo różne wersje iOS i macOS mogą działać niespójnie. Najprościej zaktualizować oba urządzenia do bieżących wersji.

### Problemy z iCloud

Jeśli samo iCloud ma problem na urządzeniu — oczekuje na zalogowanie lub zaakceptowanie nowych warunków w Ustawieniach — synchronizacja Czasu przed ekranem również może utknąć. Sprawdź komunikaty pod swoim imieniem w Ustawieniach i Ustawieniach systemowych.

## Jeśli nadal nie ma synchronizacji

To częste porady z forów społeczności Apple, a nie oficjalne kroki Apple:

- Wyłącz **Na wszystkich urządzeniach** na obu urządzeniach, uruchom je ponownie, a potem włącz opcję z powrotem.
- Wyloguj się z konta Apple na Macu i zaloguj ponownie. Może to wyzerować Czas przed ekranem na Macu.
- W ostateczności wyłącz i włącz aktywność w aplikacjach i witrynach. Usuwa to historię tego urządzenia, więc najpierw zachowaj zrzuty ekranu.

Pamiętaj, że synchronizowane dane obejmują około czterech tygodni. Na wszystkich urządzeniach nie jest długoterminowym archiwum — zobacz [historię Czasu przed ekranem na Macu](/mac-screen-time-history/).

## W czym pomaga Screen Time History

[Screen Time History](/) korzysta z opcji Na wszystkich urządzeniach, aby uwzględniać iPhone’a: odczytuje jego dane, które trafiły na Maca. Najpierw musi więc działać synchronizacja. Gdy już działa, aplikacja zachowuje każdy zsynchronizowany dzień od instalacji, pokazując iPhone’a i Maca obok siebie, zamiast tracić dane po około czterech tygodniach.
