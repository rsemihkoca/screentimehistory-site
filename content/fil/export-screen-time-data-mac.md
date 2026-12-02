---
title: Paano i-export ang Screen Time data sa Mac
description: Walang export button ang Screen Time sa Mac. Kopyahin ang report, basahin ang database gamit ang sqlite3 at Full Disk Access, o gumamit ng app.
question: Paano ko i-e-export ang Screen Time data sa Mac ko?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Hindi kayang mag-export ng Screen Time ang System Settings.** Walang export, share o save option sa **Screen Time** pane ng Mac. Para makuha ang data, puwede mong kopyahin nang mano-mano ang report, basahin mismo ang database gamit ang Terminal, o gumamit ng app na nagbabasa ng **Screen Time** data. Lahat ng paraang ito ay hanggang sa data lang na itinatago pa ng Apple, na mga huling apat na linggo.

## Opsiyon 1: kopyahin ang report sa System Settings

1. Piliin ang **Apple menu > System Settings** at i-click ang **Screen Time** sa sidebar.
2. I-click ang **App & Website Activity**.
3. Pumili ng device, o **All Devices**, sa **Device** pop-up menu.
4. Gamitin ang date pop-up menu para lumipat sa araw o linggo, at ang mga arrow button para bumalik.
5. Gamitin ang **Show** pop-up menu sa ilalim ng chart para ilista ang mga app o kategorya.
6. Kumuha ng screenshot (**Shift-Command-4**, pagkatapos ay i-drag sa ibabaw ng window) o i-type ang mga numero sa spreadsheet.

Ganito rin puwedeng kopyahin ang **Notifications** at **Pickups** pane sa **Screen Time**. Ipinapaliwanag ng pahina ng Apple na [tingnan ang App & Website Activity sa Screen Time sa Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) ang bawat control.

Ayos ito para sa ilang weekly total. Pero mabagal kung detalye kada app para sa maraming araw ang kailangan.

## Opsiyon 2: basahin mismo ang database (advanced)

Itinatala ng macOS ang paggamit ng app sa mga system database. Ang pinakakilala ay `knowledgeC.db` sa `~/Library/Application Support/Knowledge/knowledgeC.db`. SQLite file ito, at kasama sa macOS ang command-line tool na `sqlite3`, kaya puwede mo itong i-query at i-save ang output.

Ang proseso:

- Bigyan ang Terminal ng **Full Disk Access** sa **System Settings > Privacy & Security > Full Disk Access**. Kung wala nito, hindi papayagan ng macOS na basahin ng Terminal ang file.
- Kopyahin ang database (pati ang mga katabing file na nagtatapos sa `-wal` at `-shm`) sa sarili mong folder. Sa kopya lang magtrabaho.
- Mag-run ng query na nagsasama ng oras kada app kada araw at nagko-convert ng mga timestamp, na bilang ng mga segundo mula Enero 1, 2001.

Nasa [Screen Time CSV export](/screen-time-csv-export/) ang buong mga command at sample query. Nasa [knowledgeC.db at Screen Time](/knowledgec-db-screen-time/) ang paliwanag sa mga table.

Alamin muna ang mga limitasyon. Hindi dokumentado ng Apple ang mga database na ito. Mula macOS 13, marami ring usage data ang itinatala sa mas bagong storage na Biome (sa `~/Library/Biome`), kaya maaaring hindi kumpleto sa `knowledgeC.db` ang nasa **Screen Time** report, at maaaring hindi eksaktong tumugma sa Apple ang total mo. Puwedeng magbago ang format sa anumang macOS update, at pareho lang ang maikling panahong sakop ng mga record at ng report.

## Opsiyon 3: app na nagbabasa ng Screen Time data

Kayang gawin ng app na may **Full Disk Access** ang pagbasa para sa iyo, itago ang bawat araw, at i-export ito sa susunod. Kailangan ang **Full Disk Access** dahil ito lang ang paraan para payagan ng macOS ang anumang app na basahin ang **Screen Time** data.

## Pagsama sa iPhone mo

Magkakaroon lang ang Mac ng usage ng iPhone mo kung naka-on ang **Share Across Devices** sa parehong iPhone (**Settings > Screen Time**) at Mac (**System Settings > Screen Time**), gamit ang iisang Apple Account. Lalabas ang iPhone sa **Device** pop-up menu at magiging available sa Mac ang usage nito. Tingnan ang [pag-export mula sa iPhone](/export-screen-time-data-iphone/).

## Mga karaniwang tanong

### Ligtas bang bigyan ang Terminal ng Full Disk Access?

Pinapayagan nitong basahin ng anumang pinapatakbo mo sa Terminal ang mga protektadong file, kaya ibigay lang ito habang kailangan at i-off pagkatapos sa **Privacy & Security > Full Disk Access**. Hindi binabago ng pag-query sa kopya ng database ang **Screen Time** data mo.

### Bakit hindi ko ma-export ang mas lumang data?

Dahil wala na ito. Inaalis ng Apple ang **Screen Time** data pagkalipas ng mga apat na linggo, sa report pati sa mga pinanggagalingang record.

### Puwede bang isang app lang ang i-export ko sa Screen Time?

Oo. Sa database method, puwede mong i-filter ang query gamit ang bundle identifier ng app. Sa **System Settings**, piliin ang app sa **Show** pop-up menu at kopyahin ang mga numero nito.

## Paano nakakatulong ang Screen Time History

Ang [Screen Time History](/) ay Mac app para sa macOS 14 o mas bago na nagbabasa ng **Screen Time** data gamit ang **Full Disk Access**, nagtatago ng bawat araw mula sa pag-install (kasama ang iPhone kapag naka-on ang **Share Across Devices**), at nag-e-export ng daily time kada app para sa buong history. Hindi nito maie-export ang mga araw na binura na ng Apple bago mo ito na-install.
