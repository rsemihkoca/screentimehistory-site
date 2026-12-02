---
title: Puwede bang i-export ang Screen Time sa CSV?
description: Walang CSV export ang Screen Time ng Apple. Sa Mac, puwedeng gumawa gamit ang sqlite3 at knowledgeC.db; sa iPhone, screenshot at sariling tala ang paraan.
question: Paano ko i-e-export ang Screen Time data bilang CSV file?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Hindi mula sa Screen Time ng Apple; wala itong CSV o anumang export.** Sa Mac, puwede kang gumawa ng CSV sa pamamagitan ng pag-query sa system database na `knowledgeC.db` gamit ang built-in na `sqlite3`, matapos bigyan ang Terminal ng **Full Disk Access**. Mga huling apat na linggo lang ang sakop nito, at maaaring hindi eksaktong tumugma sa report ng Apple ang mga numero. Kung walang Mac, ang paraan lang ay i-type sa spreadsheet ang mga numero mula sa mga screenshot.

## Gumawa ng CSV mula sa knowledgeC.db sa Mac

1. Buksan ang **Apple menu > System Settings > Privacy & Security > Full Disk Access**, i-on ito para sa **Terminal** (gamitin ang **+** button para idagdag kung wala sa listahan), pagkatapos ay isara at buksan ulit ang Terminal.
2. Gumawa ng working folder: `mkdir -p ~/Desktop/screentime-copy`
3. Kopyahin ang database at mga kasamang file para hindi mo magalaw ang orihinal: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Tiyaking nabuksan ang kopya: dapat maglista ang `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` ng mga table, kasama ang `ZOBJECT` at `ZSOURCE`.
5. I-run ang query sa ibaba na may CSV output, na isusulat sa file sa Desktop mo.
6. Buksan ang `screen-time.csv` sa Numbers o Excel.
7. I-off ulit ang **Full Disk Access** para sa Terminal kung hindi mo na kailangan.

Pinagsasama ng query ang app usage kada araw at kada app. Mac absolute time ang mga timestamp sa database na ito, mga segundo mula Enero 1, 2001, kaya ang pagdagdag ng 978307200 ay ginagawa itong karaniwang Unix time:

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

Ang `app` ay bundle identifier, gaya ng `com.apple.Safari`. Pinaghihiwalay ng `device` ang mga row mula sa iba't ibang device kapag may data mula sa ibang device. Nasa hiwalay na stream na `/app/webUsage` ang oras sa website, na puwede mong i-query sa parehong paraan.

## Basahin nang maingat ang resulta

- **Maikling panahon lang ang sakop.** Halos kasabay ng report nililinis ang database, kaya mga apat na linggo ang makukuha mo. Ulitin nang regular at itago ang bawat CSV kung gusto mo ng mas mahabang history.
- **Maaaring hindi tumugma sa Screen Time.** Mula macOS 13, marami ring usage data ang itinatala ng Apple sa mas bagong storage na Biome (`~/Library/Biome`), na hindi dokumentado ang format. Depende sa macOS version, maaaring may kulang na usage sa `knowledgeC.db`, at iba ang pagbilang sa magkapatong o napakaikling session kumpara sa report ng Apple.
- **Puwedeng tumigil sa paggana.** Hindi dokumentado ng Apple ang mga table na ito, at puwedeng mapalitan ang pangalan o mawalan ng laman sa isang update. Kung walang resulta ang query, tingnan ang `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` para malaman kung anong stream ang itinatago ng bersiyon mo.
- **Ang “Operation not permitted”** ay nangangahulugang wala pang **Full Disk Access** ang Terminal, o hindi mo ito ni-restart pagkatapos bigyan ng pahintulot.

Mas marami pang paliwanag tungkol sa file sa [knowledgeC.db at Screen Time](/knowledgec-db-screen-time/).

## Kung walang Mac: screenshot at sariling tala

Sa iPhone, walang file na puwedeng i-query. Sa halip:

- Buksan ang **Settings > Screen Time > Daily Average** (sa iOS 26 at mas luma: **See All App & Website Activity**), i-screenshot ang bawat **Week** o **Day** view at ang **Most Used** list.
- Gumawa ng spreadsheet na may column para sa petsa, app at minuto, at i-type ang mga value. Sa Live Text, puwede mong kopyahin ang mga numero mula mismo sa screenshot.
- I-save ang file bilang CSV mula sa Numbers (**File > Export To > CSV**) o Google Sheets.

Matrabaho ito para sa daily data kada app, pero praktikal para sa weekly total. Puwede mo ring i-on ang **Share Across Devices** para makarating sa Mac ang usage ng iPhone, at gamitin ang paraan sa itaas. Tingnan ang [pag-export mula sa iPhone](/export-screen-time-data-iphone/).

## Paano nakakatulong ang Screen Time History

Ang [Screen Time History](/) ay Mac app na nagbabasa ng parehong **Screen Time** data gamit ang **Full Disk Access**, kaya hindi mo kailangan ng Terminal o SQL. Itinatago nito ang bawat araw mula nang i-install mo ito, kasama ang iPhone kapag naka-on ang **Share Across Devices**, at naie-export ang daily time kada app para sa buong history. Hindi nito maie-export ang mga araw na inalis na ng Apple bago ang pag-install.
