---
title: Går det att exportera Skärmtid till CSV?
description: Apples Skärmtid saknar CSV-export. På Mac kan du skapa en CSV med sqlite3 från knowledgeC.db. På iPhone får du använda skärmbilder och egna anteckningar.
question: Hur exporterar jag skärmtidsdata till en CSV-fil?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Inte från Apples Skärmtid. Där finns varken CSV-export eller någon annan export.** På Mac kan du skapa en CSV själv genom att läsa systemdatabasen `knowledgeC.db` med det inbyggda verktyget `sqlite3`, efter att du gett Terminal full skivtillgång. Det omfattar bara de senaste ungefär fyra veckorna, och siffrorna kanske inte stämmer exakt med Apples rapport. Utan Mac är enda alternativet att skriva in siffror från skärmbilder i ett kalkylblad.

## Skapa en CSV från knowledgeC.db på Mac

1. Öppna **Apple-menyn > Systeminställningar > Integritet och säkerhet > Full skivtillgång**. Aktivera det för **Terminal**. Använd knappen **+** för att lägga till Terminal om appen saknas i listan. Avsluta och öppna sedan Terminal igen.
2. Skapa en arbetsmapp: `mkdir -p ~/Desktop/screentime-copy`
3. Kopiera databasen och dess tillhörande filer så att du aldrig rör originalet som används av systemet: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Kontrollera att kopian går att öppna: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` ska lista tabeller, bland annat `ZOBJECT` och `ZSOURCE`.
5. Kör frågan nedan med CSV-utdata och spara resultatet i en fil på skrivbordet.
6. Öppna `screen-time.csv` i Numbers eller Excel.
7. Stäng av full skivtillgång för Terminal igen om du inte behöver behörigheten längre.

Frågan summerar appanvändning per dag och app. Tidsstämplarna i databasen anges i Mac absolute time, sekunder sedan den 1 januari 2001. Genom att lägga till 978307200 får du vanlig Unix-tid:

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

`app` är paketidentifieraren, till exempel `com.apple.Safari`. `device` skiljer rader från olika enheter åt när andra enheters data finns med. Webbplatstid ligger i en separat ström, `/app/webUsage`, som du kan läsa på samma sätt.

## Tolka resultatet försiktigt

- **Perioden är kort.** Databasen rensas i ungefär samma takt som rapporten, så du får cirka fyra veckor. Kör frågan regelbundet och behåll varje CSV om du vill ha längre historik.
- **Det kanske inte stämmer med Skärmtid.** Sedan macOS 13 registrerar Apple mycket användningsdata även i ett nyare datalager som heter Biome (`~/Library/Biome`), vars format är odokumenterat. Beroende på din macOS-version kan viss användning saknas i `knowledgeC.db`, och överlappande eller mycket korta sessioner räknas annorlunda än i Apples rapport.
- **Det kan sluta fungera.** Apple dokumenterar inte tabellerna, och en uppdatering kan byta namn på eller tömma dem. Om frågan inte ger något resultat kan du köra `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` för att se vilka strömmar din version lagrar.
- **”Operation not permitted”** betyder att Terminal ännu inte har full skivtillgång, eller att du inte startade om Terminal efter att behörigheten gavs.

Mer bakgrund om filen finns i [knowledgeC.db och Skärmtid](/knowledgec-db-screen-time/).

## Utan Mac: skärmbilder och egna anteckningar

På iPhone finns ingen fil att läsa med en databasfråga. Gör i stället så här:

- Öppna **Inställningar > Skärmtid > Dagligt genomsnitt** (i iOS 26 och tidigare: **Visa all app- och webbplatsaktivitet**). Ta skärmbilder av varje **Vecka** eller **Dag** och listan **Mest använda**.
- Skapa ett kalkylblad med kolumner för datum, app och minuter och skriv in värdena. Med Livetext kan du kopiera siffror direkt från en skärmbild.
- Spara filen som CSV från Numbers (**Arkiv > Exportera till > CSV**) eller Google Kalkylark.

Det är tidskrävande för dagliga uppgifter per app, men rimligt för veckosummor. Du kan också aktivera **Dela mellan enheter** så att din iPhones användning når en Mac och sedan använda metoden ovan. Se [exportera från iPhone](/export-screen-time-data-iphone/).

## När Screen Time History är till hjälp

[Screen Time History](/) är en Mac-app som läser samma skärmtidsdata med full skivtillgång, så du slipper Terminal och SQL. Den sparar varje dag från installationen, inklusive iPhone när Dela mellan enheter är aktiverat, och exporterar daglig tid per app för hela historiken. Den kan inte exportera dagar som Apple raderade före installationen.
