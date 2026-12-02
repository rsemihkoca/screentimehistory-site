---
title: Exportera skärmtidsdata på Mac
description: Skärmtid på Mac saknar exportknapp. Kopiera rapporten själv, läs systemdatabasen med sqlite3 och Full skivtillgång eller använd en app som gör det.
question: Hur exporterar jag skärmtidsdata på min Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Det går inte att exportera Skärmtid från Systeminställningar.** Panelen Skärmtid på Mac har inget alternativ för att exportera, dela eller spara. För att få ut uppgifterna kan du kopiera rapporten själv, läsa den bakomliggande databasen med Terminal eller använda en app som läser skärmtidsdata. Alla alternativen når bara det Apple fortfarande sparar, ungefär de senaste fyra veckorna.

## Alternativ 1: kopiera rapporten från Systeminställningar

1. Välj **Apple-menyn > Systeminställningar** och klicka på **Skärmtid** i sidofältet.
2. Klicka på **App- och webbplatsaktivitet**.
3. Välj en enhet eller **Alla enheter** i popupmenyn **Enhet**.
4. Växla mellan dag och vecka i datumpopupmenyn och gå bakåt med pilknapparna.
5. Använd popupmenyn **Visa** under diagrammet för att lista appar eller kategorier.
6. Ta en skärmbild (**skift-kommando-4** och dra sedan över fönstret) eller skriv in siffrorna i ett kalkylblad.

Panelerna **Notiser** och **Väckningar** i Skärmtid kan kopieras på samma sätt. Apples sida [Visa app- och webbplatsaktivitet i Skärmtid på datorn](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) förklarar reglagen.

Det här fungerar bra för några få veckosummor. För siffror per app över många dagar tar det lång tid.

## Alternativ 2: läs databasen själv (avancerat)

macOS registrerar appanvändning i systemdatabaser. Den mest kända är `knowledgeC.db` i `~/Library/Application Support/Knowledge/knowledgeC.db`. Det är en SQLite-fil, och kommandoradsverktyget `sqlite3` ingår i macOS, så du kan ställa frågor mot databasen och spara resultatet.

I stora drag:

- Ge Terminal full skivtillgång i **Systeminställningar > Integritet och säkerhet > Full skivtillgång**. Utan den behörigheten hindrar macOS Terminal från att läsa filen.
- Kopiera databasen och filerna bredvid vars namn slutar med `-wal` och `-shm` till en egen mapp. Arbeta bara med kopian.
- Kör en fråga som summerar användningen per app och dag och omvandla tidsstämplarna, som räknar sekunder från den 1 januari 2001.

Alla kommandon och en exempelfråga finns i [exportera Skärmtid till CSV](/screen-time-csv-export/). Vad tabellerna betyder förklaras i [knowledgeC.db och Skärmtid](/knowledgec-db-screen-time/).

Känn till begränsningarna innan du börjar. Apple dokumenterar inte databaserna. Sedan macOS 13 registreras mycket användningsdata också i ett nyare datalager som heter Biome, under `~/Library/Biome`. Därför innehåller `knowledgeC.db` kanske inte allt som visas i skärmtidsrapporten, och dina summor kanske inte stämmer exakt med Apples. Formatet kan ändras vid varje macOS-uppdatering, och posterna omfattar samma korta period som rapporten.

## Alternativ 3: en app som läser skärmtidsdata

En app med full skivtillgång kan läsa uppgifterna åt dig, spara varje dag och exportera dem senare. Full skivtillgång krävs eftersom det är det enda sättet macOS låter en app läsa skärmtidsdata.

## Få med din iPhone

Mac har bara tillgång till din iPhones användning om **Dela mellan enheter** är aktiverat på både iPhone (**Inställningar > Skärmtid**) och Mac (**Systeminställningar > Skärmtid**), med samma Apple-konto. Då visas iPhone i popupmenyn **Enhet** och uppgifterna blir tillgängliga på datorn. Se [exportera från iPhone](/export-screen-time-data-iphone/).

## Vanliga frågor

### Är det säkert att ge Terminal full skivtillgång?

Det låter allt du kör i Terminal läsa skyddade filer. Ge därför bara behörigheten medan du behöver den och stäng av den efteråt under **Integritet och säkerhet > Full skivtillgång**. Att läsa en kopia av databasen med frågor ändrar inte dina skärmtidsdata.

### Varför kan jag inte exportera äldre data?

För att de inte längre finns. Apple tar bort skärmtidsdata efter ungefär fyra veckor, både från rapporten och från de bakomliggande posterna.

### Kan jag exportera Skärmtid för bara en app?

Ja. Om du använder databasen kan du filtrera frågan på appens paketidentifierare. I Systeminställningar väljer du appen i popupmenyn **Visa** och kopierar dess siffror.

## När Screen Time History är till hjälp

[Screen Time History](/) är en Mac-app för macOS 14 eller senare som läser skärmtidsdata med full skivtillgång, sparar varje dag från installationen och exporterar daglig tid per app för hela historiken. iPhone ingår när Dela mellan enheter är aktiverat. Appen kan inte exportera dagar som Apple raderade innan du installerade den.
