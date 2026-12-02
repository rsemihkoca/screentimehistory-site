---
title: Kun je Schermtijd exporteren als CSV?
description: Schermtijd heeft geen CSV-export. Op de Mac kun je met sqlite3 gegevens uit knowledgeC.db halen. Gebruik op de iPhone schermafbeeldingen en een logboek.
question: Hoe exporteer ik Schermtijdgegevens naar een CSV-bestand?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Niet vanuit Schermtijd van Apple; dat heeft geen CSV-export of andere exportfunctie.** Op een Mac kun je zelf een CSV maken door de systeemdatabase `knowledgeC.db` te bevragen met het ingebouwde programma `sqlite3`, nadat je Terminal Volledige schijftoegang hebt gegeven. Dat levert alleen de laatste vier weken of daaromtrent op en de cijfers komen mogelijk niet precies overeen met het rapport van Apple. Zonder Mac kun je alleen de cijfers uit schermafbeeldingen in een spreadsheet overtypen.

## Een CSV maken uit knowledgeC.db op de Mac

1. Open **Apple-menu > Systeeminstellingen > Privacy en beveiliging > Volledige schijftoegang**, zet de toegang aan voor **Terminal** (voeg het met de knop **+** toe als het niet in de lijst staat) en sluit Terminal af en open het opnieuw.
2. Maak een werkmap: `mkdir -p ~/Desktop/screentime-copy`
3. Kopieer de database en de bijbehorende bestanden, zodat je het origineel nooit aanraakt: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Controleer of je de kopie kunt openen: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` hoort tabellen te tonen, waaronder `ZOBJECT` en `ZSOURCE`.
5. Voer de onderstaande query uit met CSV-uitvoer en schrijf die naar een bestand op je bureaublad.
6. Open `screen-time.csv` in Numbers of Excel.
7. Zet Volledige schijftoegang voor Terminal weer uit als je die niet meer nodig hebt.

De query telt appgebruik per dag en per app op. De tijdstempels in deze database gebruiken Mac absolute time: seconden sinds 1 januari 2001. Door er 978307200 bij op te tellen, zet je ze om naar gewone Unix-tijd:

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

`app` is de bundle-ID, zoals `com.apple.Safari`. `device` scheidt rijen van verschillende apparaten als er ook gegevens van andere apparaten aanwezig zijn. Websitegebruik staat in een aparte stream, `/app/webUsage`, die je op dezelfde manier kunt bevragen.

## Bekijk het resultaat kritisch

- **Het is een korte periode.** De database wordt volgens ongeveer hetzelfde schema als het rapport opgeschoond, dus je krijgt grofweg vier weken. Herhaal dit regelmatig en bewaar elke CSV als je een langere geschiedenis wilt.
- **De cijfers kunnen afwijken van Schermtijd.** Sinds macOS 13 legt Apple veel gebruik ook vast in een nieuwere opslag, Biome (`~/Library/Biome`), waarvan het formaat niet gedocumenteerd is. Afhankelijk van je macOS-versie kan er gebruik ontbreken in `knowledgeC.db`. Ook worden overlappende of heel korte sessies anders geteld dan in het Apple-rapport.
- **Het kan ophouden te werken.** Apple documenteert deze tabellen niet. Een update kan ze hernoemen of leegmaken. Levert de query niets op? Controleer dan met `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` welke streams jouw versie opslaat.
- **'Operation not permitted'** betekent dat Terminal nog geen Volledige schijftoegang heeft of dat je Terminal niet opnieuw hebt gestart na het verlenen van toestemming.

Meer achtergrond over het bestand vind je op [knowledgeC.db en Schermtijd](/knowledgec-db-screen-time/).

## Zonder Mac: schermafbeeldingen en een handmatig logboek

Op de iPhone is er geen bestand dat je kunt bevragen. Doe in plaats daarvan het volgende:

- Open **Instellingen > Schermtijd > Gemiddelde per dag** (in iOS 26 en ouder: **Bekijk alle app- en websiteactiviteit**) en maak schermafbeeldingen van elke **Week**- of **Dag**-weergave en van **Meest gebruikt**.
- Maak een spreadsheet met kolommen voor datum, app en minuten en typ de waarden over. Met Livetekst kun je cijfers rechtstreeks uit een schermafbeelding kopiëren.
- Bewaar het bestand als CSV vanuit Numbers (**Archief > Exporteer naar > CSV**) of Google Spreadsheets.

Voor dagelijkse gegevens per app is dit omslachtig, maar voor weektotalen is het haalbaar. Je kunt ook **Deel op alle apparaten** aanzetten, zodat je iPhone-gebruik naar een Mac wordt gesynchroniseerd, en dan de bovenstaande methode gebruiken. Zie [exporteren vanaf je iPhone](/export-screen-time-data-iphone/).

## Wat heb je aan Screen Time History?

[Screen Time History](/) is een Mac-app die dezelfde Schermtijdgegevens uitleest met Volledige schijftoegang. Je hebt dus geen Terminal of SQL nodig. De app bewaart vanaf de installatie elke dag, ook van je iPhone als Deel op alle apparaten aanstaat, en exporteert de dagelijkse gebruiksduur per app voor de hele geschiedenis. Dagen die Apple vóór de installatie al heeft verwijderd, kan de app niet exporteren.
