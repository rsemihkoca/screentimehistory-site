---
title: Jak exportovat data Času u obrazovky na Macu
description: Čas u obrazovky na Macu nemá export. Údaje můžete opsat, načíst přes sqlite3 s úplným přístupem k disku nebo použít specializovanou aplikaci.
question: Jak exportuji data Času u obrazovky na Macu?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Z Nastavení systému Čas u obrazovky nevyexportujete.** Panel Času u obrazovky na Macu nemá volbu pro export, sdílení ani uložení. Data můžete získat ručním opsáním přehledu, načtením podkladové databáze v Terminálu nebo aplikací, která data Času u obrazovky čte. Všechny možnosti dosáhnou jen na to, co Apple ještě uchovává, tedy zhruba na poslední čtyři týdny.

## Možnost 1: zkopírování přehledu z Nastavení systému

1. Vyberte **nabídku Apple > Nastavení systému** a na bočním panelu klikněte na **Čas u obrazovky**.
2. Klikněte na **Aktivita v aplikacích a na webových stránkách**.
3. V místní nabídce **Zařízení** vyberte konkrétní zařízení nebo **Všechna zařízení**.
4. V místní nabídce data přepínejte mezi dnem a týdnem, šipkami se vracejte do minulosti.
5. V místní nabídce **Zobrazit** pod grafem vyberte aplikace nebo kategorie.
6. Pořiďte snímek obrazovky (**Shift-Command-4**, pak tažením označte okno) nebo čísla přepište do tabulky.

Stejně můžete zkopírovat panely **Oznámení** a **Zvednutí**. Jednotlivé ovládací prvky vysvětluje Apple na stránce [Zobrazení aktivity v aplikacích a na webových stránkách v Času u obrazovky na Macu](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac).

Na pár týdenních součtů to stačí. Pro údaje o jednotlivých aplikacích za mnoho dní je to zdlouhavé.

## Možnost 2: vlastní načtení databáze (pro pokročilé)

macOS zaznamenává využívání aplikací v systémových databázích, z nichž nejznámější je `knowledgeC.db` v `~/Library/Application Support/Knowledge/knowledgeC.db`. Jde o soubor SQLite a macOS obsahuje nástroj příkazového řádku `sqlite3`, takže můžete spustit dotaz a uložit jeho výstup.

Základní postup:

- Povolte Terminálu úplný přístup k disku v **Nastavení systému > Soukromí a zabezpečení > Úplný přístup k disku**. Bez něj macOS čtení souboru zablokuje.
- Databázi i sousední soubory s příponami `-wal` a `-shm` zkopírujte do vlastní složky. Pracujte jen s kopií.
- Spusťte dotaz, který sečte čas podle aplikací a dnů, a převeďte časové údaje počítané v sekundách od 1. ledna 2001.

Úplné příkazy včetně ukázkového dotazu najdete v článku [export Času u obrazovky do CSV](/screen-time-csv-export/). Význam tabulek vysvětluje [knowledgeC.db a Čas u obrazovky](/knowledgec-db-screen-time/).

Než začnete, počítejte s omezeními. Apple tyto databáze nedokumentuje. Od macOS 13 se velká část dat ukládá také do novějšího úložiště Biome (v `~/Library/Biome`). `knowledgeC.db` tak nemusí obsahovat vše, co vidíte v přehledu Času u obrazovky, a součty se mohou lišit. Formát se může změnit s každou aktualizací macOS a záznamy pokrývají stejně krátké období jako přehled.

## Možnost 3: aplikace, která čte data Času u obrazovky

Aplikace s úplným přístupem k disku může data načíst za vás, ukládat každý den a později je exportovat. Úplný přístup k disku je nutný, protože je to jediný způsob, jak macOS aplikacím dovolí číst data Času u obrazovky.

## Jak zahrnout iPhone

Mac má údaje o používání iPhonu jen při zapnuté volbě **Sdílet mezi zařízeními** na iPhonu (**Nastavení > Čas u obrazovky**) i Macu (**Nastavení systému > Čas u obrazovky**) a se stejným účtem Apple. Pak se iPhone objeví v místní nabídce **Zařízení** a jeho údaje jsou na Macu dostupné. Viz [export z iPhonu](/export-screen-time-data-iphone/).

## Časté otázky

### Je bezpečné povolit Terminálu úplný přístup k disku?

Cokoli v Terminálu spustíte, pak může číst chráněné soubory. Povolte ho proto jen po potřebnou dobu a potom ho vypněte v **Soukromí a zabezpečení > Úplný přístup k disku**. Dotazování nad kopií databáze vaše data Času u obrazovky nemění.

### Proč nemohu exportovat starší data?

Protože už neexistují. Apple přibližně po čtyřech týdnech odstraňuje data Času u obrazovky z přehledu i podkladových záznamů.

### Mohu exportovat Čas u obrazovky jen pro jednu aplikaci?

Ano, v databázovém dotazu můžete filtrovat podle identifikátoru balíčku aplikace. V Nastavení systému vyberte aplikaci v místní nabídce **Zobrazit** a opište její údaje.

## S čím pomůže Screen Time History

[Screen Time History](/) je aplikace pro macOS 14 a novější, která s úplným přístupem k disku čte data Času u obrazovky, uchovává každý den od instalace (včetně iPhonu při zapnuté volbě Sdílet mezi zařízeními) a exportuje denní časy jednotlivých aplikací za celou historii. Dny smazané Applem před instalací exportovat nedokáže.
