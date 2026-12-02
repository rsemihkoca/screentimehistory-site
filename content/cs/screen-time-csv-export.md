---
title: Jak exportovat Čas u obrazovky do CSV
description: Čas u obrazovky export do CSV nemá. Na Macu ho vytvoříte dotazem sqlite3 nad knowledgeC.db; na iPhonu zbývají snímky a ruční přepis.
question: Jak exportuji data Času u obrazovky do souboru CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Přímo z Času u obrazovky od Applu ne; nemá export do CSV ani jiný export.** Na Macu si můžete CSV vytvořit sami dotazem nad systémovou databází `knowledgeC.db` vestavěným nástrojem `sqlite3`, pokud Terminálu povolíte úplný přístup k disku. Pokryje jen asi poslední čtyři týdny a čísla se nemusí přesně shodovat s přehledem Applu. Bez Macu zbývá přepisovat údaje ze snímků do tabulky.

## Vytvoření CSV z knowledgeC.db na Macu

1. Otevřete **nabídku Apple > Nastavení systému > Soukromí a zabezpečení > Úplný přístup k disku**, povolte ho pro **Terminál** (pokud chybí, přidejte ho tlačítkem **+**) a Terminál ukončete a znovu otevřete.
2. Vytvořte pracovní složku: `mkdir -p ~/Desktop/screentime-copy`
3. Zkopírujte databázi i doprovodné soubory, abyste se původních dat nedotkli: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Ověřte otevření kopie: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` má vypsat tabulky včetně `ZOBJECT` a `ZSOURCE`.
5. Spusťte níže uvedený dotaz s výstupem CSV do souboru na ploše.
6. Otevřete `screen-time.csv` v Numbers nebo Excelu.
7. Pokud už úplný přístup k disku pro Terminál nepotřebujete, opět ho vypněte.

Dotaz sčítá využívání podle dnů a aplikací. Časové údaje v databázi jsou v absolutním čase Macu, tedy v sekundách od 1. ledna 2001. Přičtení 978307200 je převede na běžný unixový čas:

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

`app` je identifikátor balíčku, například `com.apple.Safari`. `device` rozlišuje řádky z různých zařízení, pokud jsou jejich data přítomná. Čas na webech je v samostatném proudu `/app/webUsage`, na který se můžete dotazovat stejně.

## Na co si dát při čtení výsledku pozor

- **Krátké období.** Databáze se promazává přibližně stejně jako přehled, takže získáte asi čtyři týdny. Pro delší historii dotaz pravidelně opakujte a každý soubor CSV uchovejte.
- **Neshoda s Časem u obrazovky.** Od macOS 13 ukládá Apple velkou část dat také do novějšího úložiště Biome (`~/Library/Biome`) s nezdokumentovaným formátem. Podle verze macOS mohou v `knowledgeC.db` některá data chybět a překrývající se či velmi krátké relace se počítají jinak než v přehledu Applu.
- **Postup může přestat fungovat.** Apple tabulky nedokumentuje a aktualizace je může přejmenovat nebo vyprázdnit. Pokud dotaz nic nevrátí, pomocí `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` zjistěte, které proudy vaše verze ukládá.
- **„Operation not permitted“** znamená, že Terminál ještě nemá úplný přístup k disku nebo jste ho po povolení nerestartovali.

Více o souboru najdete v článku [knowledgeC.db a Čas u obrazovky](/knowledgec-db-screen-time/).

## Bez Macu: snímky a ruční záznamy

Na iPhonu není přístupný soubor, nad kterým byste spustili dotaz. Místo toho:

- Otevřete **Nastavení > Čas u obrazovky > Denní průměr** (v iOS 26 a starších: **Aktivita v aplikacích a na webu**) a vyfoťte každý přehled **Týden** nebo **Den** i seznam **Nejpoužívanější**.
- Vytvořte tabulku se sloupci pro datum, aplikaci a minuty a hodnoty přepište. Živý text umožňuje kopírovat čísla přímo ze snímku.
- Soubor uložte jako CSV z Numbers (**Soubor > Exportovat do > CSV**) nebo Tabulek Google.

Pro denní údaje jednotlivých aplikací je to pracné, ale pro týdenní součty reálné. Můžete také zapnout **Sdílet mezi zařízeními**, aby data iPhonu dorazila do Macu, a pak použít výše uvedený postup. Viz [export z iPhonu](/export-screen-time-data-iphone/).

## S čím pomůže Screen Time History

[Screen Time History](/) je aplikace pro Mac, která s úplným přístupem k disku čte stejná data Času u obrazovky, takže nepotřebujete Terminál ani SQL. Uchovává každý den od instalace, včetně iPhonu při zapnuté volbě Sdílet mezi zařízeními, a exportuje denní časy jednotlivých aplikací za celou historii. Dny odstraněné Applem před instalací exportovat nedokáže.
