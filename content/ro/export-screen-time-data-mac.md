---
title: Cum exporți datele din Timp de utilizare pe Mac
description: Pe Mac, Timp de utilizare nu are export. Copiază raportul, citește baza de date cu sqlite3 și Acces complet la disc sau folosește o aplicație.
question: Cum export datele din Timp de utilizare pe Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Configurări sistem nu poate exporta datele Timp de utilizare.** Panoul Timp de utilizare de pe Mac nu oferă export, partajare sau salvare. Poți copia manual raportul, poți citi baza de date din spatele lui prin Terminal sau poți folosi o aplicație care citește aceste date. Toate variantele ajung doar la ce mai păstrează Apple: aproximativ ultimele patru săptămâni.

## Opțiunea 1: copiază raportul din Configurări sistem

1. Alege **meniul Apple > Configurări sistem** și fă clic pe **Timp de utilizare** în bara laterală.
2. Fă clic pe **Activitate aplicații și site‑uri web**.
3. Alege un dispozitiv sau **Toate dispozitivele** din meniul pop-up **Dispozitiv**.
4. Folosește meniul pop-up pentru dată ca să treci de la zi la săptămână și săgețile ca să mergi înapoi.
5. Din meniul pop-up **Afișați** de sub grafic, afișează aplicațiile sau categoriile.
6. Fă o captură de ecran (**Shift-Command-4**, apoi trage peste fereastră) sau transcrie valorile într-o foaie de calcul.

Poți copia la fel și panourile **Notificări** și **Accesări** din Timp de utilizare. Pagina Apple [Vizualizarea activității aplicațiilor și site-urilor web în Timp de utilizare pe Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) explică fiecare control.

Metoda este potrivită pentru câteva totaluri săptămânale. Pentru valori pe aplicații de-a lungul multor zile devine lentă.

## Opțiunea 2: citește singur baza de date (avansat)

macOS înregistrează utilizarea aplicațiilor în baze de date ale sistemului, cea mai cunoscută fiind `knowledgeC.db`, la `~/Library/Application Support/Knowledge/knowledgeC.db`. Este un fișier SQLite, iar macOS include instrumentul de linie de comandă `sqlite3`, cu care poți face interogări și salva rezultatele.

Pe scurt:

- Acordă Terminalului acces în **Configurări sistem > Intimitate și securitate > Acces complet la disc**. Fără el, macOS împiedică Terminal să citească fișierul.
- Copiază baza de date și fișierele alăturate ale căror nume se termină în `-wal` și `-shm` într-un dosar propriu. Lucrează doar pe copie.
- Rulează o interogare care adună utilizarea pe aplicație și zi și convertește marcajele temporale, măsurate în secunde de la 1 ianuarie 2001.

Comenzile complete, inclusiv un exemplu de interogare, se află în [exportul CSV al datelor Timp de utilizare](/screen-time-csv-export/). Semnificația tabelelor este explicată în [knowledgeC.db și Timp de utilizare](/knowledgec-db-screen-time/).

Ține cont de limite înainte să începi. Apple nu documentează aceste baze de date. Din macOS 13, multe date de utilizare sunt înregistrate și într-un sistem mai nou, numit Biome, sub `~/Library/Biome`. Prin urmare, `knowledgeC.db` poate să nu conțină tot ce apare în raport, iar totalurile tale pot diferi de cele Apple. Formatul se poate schimba la orice actualizare macOS, iar înregistrările acoperă aceeași perioadă scurtă ca raportul.

## Opțiunea 3: o aplicație care citește datele Timp de utilizare

O aplicație cu Acces complet la disc poate citi datele în locul tău, poate stoca fiecare zi și le poate exporta ulterior. Acces complet la disc este necesar, fiind singura cale prin care macOS permite unei aplicații să citească datele Timp de utilizare.

## Cum incluzi iPhone-ul

Mac-ul are datele de utilizare ale iPhone-ului doar dacă **Partajare între dispozitive** este activată atât pe iPhone (**Configurări > Timp de utilizare**), cât și pe Mac (**Configurări sistem > Timp de utilizare**), cu același cont Apple. Atunci iPhone-ul apare în meniul pop-up **Dispozitiv**, iar utilizarea lui este disponibilă pe Mac. Vezi [exportarea de pe iPhone](/export-screen-time-data-iphone/).

## Întrebări frecvente

### Este sigur să acord Terminalului Acces complet la disc?

Permisiunea permite oricărui program rulat în Terminal să citească fișiere protejate. Acord-o doar cât ai nevoie de ea și dezactiveaz-o apoi în **Intimitate și securitate > Acces complet la disc**. Interogarea unei copii a bazei de date nu modifică datele Timp de utilizare.

### De ce nu pot exporta date mai vechi?

Pentru că nu mai există. Apple elimină datele Timp de utilizare după aproximativ patru săptămâni, atât din raport, cât și din înregistrările pe care se bazează.

### Pot exporta datele pentru o singură aplicație?

Da. Dacă folosești baza de date, poți filtra interogarea după identificatorul pachetului aplicației. În Configurări sistem, alege aplicația din meniul pop-up **Afișați** și copiază valorile ei.

## Cum te ajută Screen Time History

[Screen Time History](/) este o aplicație pentru macOS 14 sau o versiune ulterioară. Citește datele Timp de utilizare cu Acces complet la disc, păstrează fiecare zi de la instalare, inclusiv datele iPhone-ului când Partajare între dispozitive este activată, și exportă timpul zilnic pe aplicații pentru întregul istoric. Nu poate exporta zilele șterse de Apple înainte să o instalezi.
