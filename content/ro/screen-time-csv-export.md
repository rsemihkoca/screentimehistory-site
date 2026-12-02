---
title: Cum exporți datele Timp de utilizare în CSV
description: Apple nu oferă export CSV pentru Timp de utilizare. Pe Mac poți folosi sqlite3 și knowledgeC.db; pe iPhone, transcrie valorile din capturi.
question: Cum export datele Timp de utilizare într-un fișier CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Nu direct din Timp de utilizare: Apple nu oferă export CSV sau în alt format.** Pe Mac poți crea singur un CSV interogând baza de date a sistemului `knowledgeC.db` cu instrumentul inclus `sqlite3`, după ce acorzi Terminalului Acces complet la disc. Acoperă doar ultimele aproximativ patru săptămâni, iar valorile pot să nu coincidă exact cu raportul Apple. Fără Mac, singura variantă este să transcrii numerele din capturi într-o foaie de calcul.

## Creează un CSV din knowledgeC.db pe Mac

1. Deschide **meniul Apple > Configurări sistem > Intimitate și securitate > Acces complet la disc**, activează permisiunea pentru **Terminal** (folosește butonul **+** ca să-l adaugi dacă nu apare), apoi închide și redeschide Terminal.
2. Creează un dosar de lucru: `mkdir -p ~/Desktop/screentime-copy`
3. Copiază baza de date și fișierele auxiliare ca să nu lucrezi niciodată pe original: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Verifică dacă se deschide copia: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` ar trebui să afișeze tabele, inclusiv `ZOBJECT` și `ZSOURCE`.
5. Rulează interogarea de mai jos cu ieșire CSV, trimisă într-un fișier de pe desktop.
6. Deschide `screen-time.csv` în Numbers sau Excel.
7. Dezactivează din nou Acces complet la disc pentru Terminal dacă nu mai ai nevoie de el.

Interogarea adună utilizarea pe zi și aplicație. Marcajele temporale din această bază sunt în timpul absolut Mac, adică secunde de la 1 ianuarie 2001, deci adăugarea valorii 978307200 le transformă în timpul Unix obișnuit:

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

`app` este identificatorul pachetului, de exemplu `com.apple.Safari`. `device` separă rândurile provenite de pe dispozitive diferite, când sunt prezente și datele altora. Timpul pe site-uri se află într-un flux separat, `/app/webUsage`, pe care îl poți interoga în același mod.

## Interpretează rezultatul cu atenție

- **Perioada este scurtă.** Baza de date este curățată aproximativ în același ritm ca raportul, deci vei obține circa patru săptămâni. Repetă regulat și păstrează fiecare CSV dacă vrei un istoric mai lung.
- **Poate să nu coincidă cu Timp de utilizare.** Din macOS 13, Apple înregistrează multe date și într-un sistem mai nou, Biome (`~/Library/Biome`), al cărui format nu este documentat. În funcție de versiunea macOS, în `knowledgeC.db` poate lipsi o parte din utilizare, iar sesiunile suprapuse sau foarte scurte sunt numărate diferit față de raportul Apple.
- **Poate înceta să funcționeze.** Apple nu documentează aceste tabele, iar o actualizare le poate redenumi sau goli. Dacă interogarea nu returnează nimic, verifică `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` ca să vezi ce fluxuri stochează versiunea ta.
- **„Operation not permitted”** înseamnă că Terminal încă nu are Acces complet la disc sau că nu l-ai repornit după acordarea permisiunii.

Mai multe despre fișier găsești în [knowledgeC.db și Timp de utilizare](/knowledgec-db-screen-time/).

## Fără Mac: capturi și o evidență manuală

Pe iPhone nu ai un fișier pe care să-l interoghezi. În schimb:

- Deschide **Configurări > Timp de utilizare > Medie zilnică** (în iOS 26 și versiunile anterioare: **Afișați activitatea (aplicații/site‑uri web)**) și fă capturi pentru fiecare vizualizare **Săptămână** sau **Zi** și pentru **lista celor mai utilizate aplicații**.
- Creează o foaie de calcul cu coloane pentru dată, aplicație și minute și introdu valorile. Text live îți permite să copiezi numere direct dintr-o captură.
- Salvează fișierul în format CSV din Numbers (**Fișier > Exportă în > CSV**) sau Foi de calcul Google.

Este migălos pentru date zilnice pe aplicații, dar realist pentru totaluri săptămânale. Poți activa și **Partajare între dispozitive** ca utilizarea iPhone-ului să ajungă pe un Mac, apoi să folosești metoda de mai sus. Vezi [exportarea de pe iPhone](/export-screen-time-data-iphone/).

## Cum te ajută Screen Time History

[Screen Time History](/) este o aplicație pentru Mac care citește aceleași date Timp de utilizare cu Acces complet la disc, deci nu ai nevoie de Terminal sau SQL. Păstrează fiecare zi de la instalare, inclusiv iPhone-ul când Partajare între dispozitive este activată, și exportă timpul zilnic pe aplicații pentru întregul istoric. Nu poate exporta zilele eliminate de Apple înainte de instalare.
