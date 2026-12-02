---
title: Schermtijdgegevens exporteren op de Mac
description: Schermtijd op de Mac heeft geen exportknop. Neem het rapport over, lees de database met sqlite3 en Volledige schijftoegang of gebruik een app.
question: Hoe exporteer ik Schermtijdgegevens op mijn Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Vanuit Systeeminstellingen kun je Schermtijd niet exporteren.** Het Schermtijd-paneel op de Mac heeft geen optie om gegevens te exporteren, delen of bewaren. Je kunt het rapport handmatig overnemen, de onderliggende database zelf uitlezen met Terminal of een app gebruiken die Schermtijdgegevens leest. Al deze opties bereiken alleen wat Apple nog bewaart: grofweg de laatste vier weken.

## Optie 1: het rapport overnemen uit Systeeminstellingen

1. Kies **Apple-menu > Systeeminstellingen** en klik in de navigatiekolom op **Schermtijd**.
2. Klik op **App- en websiteactiviteit**.
3. Kies een apparaat of **Alle apparaten** in het venstermenu **Apparaat**.
4. Wissel met het datumvenstermenu tussen een dag en een week en ga met de pijlknoppen terug.
5. Gebruik het venstermenu **Toon** onder de grafiek om apps of categorieën weer te geven.
6. Maak een schermafbeelding (**Shift-Command-4** en sleep vervolgens over het venster) of typ de cijfers in een spreadsheet.

De panelen **Meldingen** en **Activeringen** in Schermtijd kun je op dezelfde manier overnemen. Apple legt alle bedieningselementen uit op [App- en websiteactiviteit bekijken in Schermtijd op de Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac).

Dit is prima voor een paar weektotalen. Voor cijfers per app over veel dagen kost het veel tijd.

## Optie 2: de database zelf uitlezen (voor gevorderden)

macOS legt appgebruik vast in systeemdatabases. De bekendste is `knowledgeC.db`, op `~/Library/Application Support/Knowledge/knowledgeC.db`. Het is een SQLite-bestand en macOS bevat het commandoregelprogramma `sqlite3`, waarmee je query's kunt uitvoeren en de uitvoer kunt opslaan.

In grote lijnen:

- Geef Terminal Volledige schijftoegang via **Systeeminstellingen > Privacy en beveiliging > Volledige schijftoegang**. Zonder die toestemming blokkeert macOS de toegang tot het bestand.
- Kopieer de database (en de bestanden ernaast waarvan de naam eindigt op `-wal` en `-shm`) naar een eigen map. Werk alleen met de kopie.
- Voer een query uit die het gebruik per app per dag optelt en de tijdstempels omzet. Die tellen seconden vanaf 1 januari 2001.

De volledige commando's, met een voorbeeldquery, staan op [Schermtijd exporteren als CSV](/screen-time-csv-export/). De tabellen worden uitgelegd op [knowledgeC.db en Schermtijd](/knowledgec-db-screen-time/).

Ken de beperkingen voordat je begint. Apple documenteert deze databases niet. Sinds macOS 13 wordt veel gebruik ook vastgelegd in een nieuwere opslag, Biome (onder `~/Library/Biome`). Daardoor bevat `knowledgeC.db` mogelijk niet alles wat het Schermtijdrapport toont en komen je totalen misschien niet precies overeen met die van Apple. Het formaat kan bij elke macOS-update veranderen. De records beslaan dezelfde korte periode als het rapport.

## Optie 3: een app die Schermtijdgegevens uitleest

Een app met Volledige schijftoegang kan het uitlezen voor je doen, elke dag opslaan en de gegevens later exporteren. Volledige schijftoegang is nodig, omdat dit de enige manier is waarop macOS een app Schermtijdgegevens laat lezen.

## Je iPhone meenemen

De Mac heeft je iPhone-gebruik alleen als **Deel op alle apparaten** zowel op de iPhone (**Instellingen > Schermtijd**) als op de Mac (**Systeeminstellingen > Schermtijd**) aanstaat, met dezelfde Apple Account. Je iPhone verschijnt dan in het venstermenu **Apparaat** en de gebruiksgegevens zijn op de Mac beschikbaar. Zie [exporteren vanaf je iPhone](/export-screen-time-data-iphone/).

## Veelgestelde vragen

### Is het veilig om Terminal Volledige schijftoegang te geven?

Alles wat je in Terminal uitvoert, kan daarmee beveiligde bestanden lezen. Geef die toestemming dus alleen zolang je die nodig hebt en zet haar daarna uit via **Privacy en beveiliging > Volledige schijftoegang**. Een kopie van de database bevragen verandert je Schermtijdgegevens niet.

### Waarom kan ik geen oudere gegevens exporteren?

Omdat ze niet meer bestaan. Apple verwijdert Schermtijdgegevens na ongeveer vier weken, zowel uit het rapport als uit de onderliggende records.

### Kan ik Schermtijd van één app exporteren?

Ja. Bij de databaseroute kun je de query filteren op de bundle-ID van de app. Kies in Systeeminstellingen de app in het venstermenu **Toon** en neem de cijfers over.

## Wat heb je aan Screen Time History?

[Screen Time History](/) is een Mac-app voor macOS 14 of nieuwer die Schermtijdgegevens uitleest met Volledige schijftoegang, vanaf de installatie elke dag bewaart (ook van je iPhone als Deel op alle apparaten aanstaat) en de dagelijkse gebruiksduur per app voor de hele geschiedenis exporteert. Dagen die Apple vóór de installatie al had verwijderd, kan de app niet exporteren.
