---
title: Dela mellan enheter i Skärmtid fungerar inte – lösningar
description: Dela mellan enheter kräver samma Apple-konto och aktivering på varje enhet. Kontrollera båda och ge iCloud tid när synkningen av Skärmtid går långsamt.
question: Varför fungerar inte Dela mellan enheter i Skärmtid?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Kontrollera två saker först: samma Apple-konto och att funktionen är på på varje enhet.** Dela mellan enheter slår bara ihop enheter som är inloggade med samma Apple-konto. Apple anger att alternativet måste aktiveras separat på varje enhet som ska ingå. Om båda sakerna stämmer handlar problemet oftast om tid. Användningen synkas via iCloud och kan släpa efter i timmar, särskilt när en enhet sover, är frånkopplad eller använder strömsparläge.

## Ställ in Dela mellan enheter rätt

1. Öppna **Inställningar** på iPhone och tryck på ditt namn högst upp. Notera Apple-kontots e-postadress.
2. På Mac öppnar du **Systeminställningar** och klickar på ditt namn högst upp i sidofältet. Kontrollera att det är samma Apple-konto.
3. På iPhone går du till **Inställningar** > **Skärmtid** > **Hantera Skärmtid** och aktiverar **Dela mellan enheter** (i iOS 26 och tidigare: rulla ned i **Inställningar** > **Skärmtid**).
4. På Mac går du till **Systeminställningar** > **Skärmtid**, rullar ned och aktiverar **Dela mellan enheter**.
5. Kontrollera att **App- och webbplatsaktivitet** är aktiverat på båda enheterna.
6. Anslut båda enheterna till Wi-Fi, lås upp dem och låt dem ligga en stund.
7. På Mac öppnar du **App- och webbplatsaktivitet** och letar efter din iPhone i popupmenyn **Enhet**.

Upprepa steg 3 och 5 på varje iPad som du vill ha med.

## Det här brukar gå fel

### Olika Apple-konton

Den vanligaste skillnaden är att Mac använder ett konto, till exempel ett gammalt konto, ett jobbkonto eller en familjemedlems konto, medan iPhone använder ett annat. Skärmtid kan inte slå ihop dem. Barns enheter är ett separat fall. De visas för föräldern genom Familjedelning, inte Dela mellan enheter.

### Funktionen är bara på på en enhet

Att slå på den på iPhone aktiverar den inte på Mac. Apples guide är tydlig med att varje enhet behöver ha den på.

### Fördröjd synkning

Det finns inget fast synkningsschema. En Mac kan visa din iPhones användning från tidigare på dagen, eller gårdagens summa först i dag. Om iPhone finns i popupmenyn **Enhet** men visar gamla siffror, ge det tid innan du ändrar något. Enheter som är låsta, sover eller använder strömsparläge brukar synka senare. Den sista uppgiften kommer från användare, inte Apples dokumentation.

### Stora skillnader mellan programversionerna

Mycket olika iOS- och macOS-versioner kan fungera ojämnt tillsammans. Att uppdatera båda till aktuella versioner är den enklaste lösningen.

### Problem med iCloud

Om iCloud har problem på en enhet, som en väntande inloggning eller nya villkor att godkänna i Inställningar, kan även synkningen av Skärmtid stanna. Kontrollera meddelanden under ditt namn i Inställningar och Systeminställningar.

## Om synkningen fortfarande inte fungerar

Det här är vanliga förslag i Apples användarforum, inte officiella instruktioner från Apple:

- Stäng av **Dela mellan enheter** på båda enheterna, starta om dem och slå sedan på funktionen igen.
- Logga ut från Apple-kontot på Mac och in igen. Det kan nollställa Skärmtid på datorn.
- Som sista utväg kan du slå av och på App- och webbplatsaktivitet. Det raderar enhetens historik, så spara skärmbilder först.

Kom ihåg att även synkade uppgifter följer Apples gräns på ungefär fyra veckor. Dela mellan enheter är inget långtidsarkiv. Se [skärmtidshistorik på Mac](/mac-screen-time-history/).

## När Screen Time History är till hjälp

[Screen Time History](/) är beroende av Dela mellan enheter för att ta med iPhone. Appen läser de iPhone-uppgifter som har synkats till Mac, så synkningen måste fungera först. När den gör det sparar appen varje synkad dag, med iPhone och Mac sida vid sida, från installationsdagen i stället för att dagarna försvinner efter ungefär fyra veckor.
