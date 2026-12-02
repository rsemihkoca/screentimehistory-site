---
title: Partajare între dispozitive nu funcționează în Timp de utilizare?
description: Folosește același cont Apple și activează Partajare între dispozitive pe fiecare dispozitiv. Dacă datele tot întârzie, verifică sincronizarea iCloud.
question: De ce nu funcționează Partajare între dispozitive în Timp de utilizare?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Verifică mai întâi două lucruri: același cont Apple și opțiunea activată pe fiecare dispozitiv.** Partajare între dispozitive combină doar dispozitive conectate la același cont Apple, iar Apple spune că opțiunea trebuie activată separat pe fiecare dispozitiv pe care vrei să-l incluzi. Dacă ambele condiții sunt îndeplinite, problema este de obicei întârzierea: utilizarea se sincronizează prin iCloud și poate ajunge cu ore mai târziu, mai ales când un dispozitiv este adormit, offline sau în modul Consum redus.

## Configurează corect Partajare între dispozitive

1. Pe iPhone, deschide **Configurări** și apasă numele tău din partea de sus. Notează adresa de e-mail a contului Apple.
2. Pe Mac, deschide **Configurări sistem** și fă clic pe numele tău din partea de sus a barei laterale. Confirmă că este același cont Apple.
3. Pe iPhone, mergi la **Configurări** > **Timp de utilizare** > **Gestionați timpul de utilizare** și activează **Partajare între dispozitive** (în iOS 26 și versiunile anterioare: derulează în jos în **Configurări** > **Timp de utilizare**).
4. Pe Mac, mergi la **Configurări sistem** > **Timp de utilizare**, derulează în jos și activează **Partajare între dispozitive**.
5. Asigură-te că **Activitate aplicații și site‑uri web** este activată pe ambele dispozitive.
6. Conectează ambele dispozitive la Wi-Fi, deblochează-le și lasă-le puțin timp.
7. Pe Mac, deschide **Activitate aplicații și site‑uri web** și caută iPhone-ul în meniul pop-up **Dispozitiv**.

Repetă pașii 3 și 5 pe orice iPad pe care vrei să-l incluzi.

## Ce nu merge de obicei

### Conturi Apple diferite

Cea mai frecventă nepotrivire: Mac-ul este conectat la un cont vechi, de serviciu sau al unui membru al familiei, iar iPhone-ul la altul. Timp de utilizare nu le poate combina. Dispozitivele copiilor sunt un caz separat: apar pentru părinte prin Partajare familială, nu prin Partajare între dispozitive.

### Opțiunea este activată pe un singur dispozitiv

Dacă o activezi pe iPhone, nu se activează și pe Mac. Ghidul Apple spune explicit că fiecare dispozitiv are nevoie de ea.

### Întârzierea sincronizării

Nu există un program fix de sincronizare. Un Mac poate arăta utilizarea iPhone-ului de mai devreme din zi sau poate primi abia astăzi totalul de ieri. Dacă iPhone-ul apare în meniul pop-up **Dispozitiv**, dar cu valori vechi, așteaptă înainte să schimbi ceva. Dispozitivele blocate, adormite sau în modul Consum redus tind să se sincronizeze mai târziu; ultimul punct vine din relatări ale comunității, nu din documentația Apple.

### Versiuni software foarte diferite

Versiunile iOS și macOS foarte îndepărtate pot funcționa inconsecvent împreună. Actualizarea ambelor la versiuni curente este cea mai simplă soluție.

### Probleme iCloud

Dacă iCloud are probleme pe un dispozitiv, de exemplu o solicitare de conectare în așteptare sau condiții noi de acceptat în Configurări, sincronizarea Timp de utilizare se poate bloca odată cu el. Verifică alertele de sub numele tău în Configurări și Configurări sistem.

## Dacă tot nu se sincronizează

Acestea sunt sugestii frecvente din forumurile comunității Apple, nu pași oficiali Apple:

- Dezactivează **Partajare între dispozitive** pe ambele dispozitive, repornește-le, apoi reactiveaz-o.
- Ieși din contul Apple pe Mac și conectează-te din nou. Asta poate reseta Timp de utilizare pe Mac.
- Ca ultimă soluție, dezactivează și reactivează activitatea aplicațiilor și site-urilor web. Șterge istoricul dispozitivului, deci salvează mai întâi capturi.

Ține cont că datele sincronizate respectă intervalul Apple de aproximativ patru săptămâni. Partajare între dispozitive nu este o arhivă pe termen lung; vezi [istoricul Timp de utilizare pe Mac](/mac-screen-time-history/).

## Cum te ajută Screen Time History

[Screen Time History](/) se bazează pe Partajare între dispozitive ca să includă iPhone-ul: citește utilizarea iPhone-ului sincronizată cu Mac-ul, deci sincronizarea trebuie să funcționeze mai întâi. După aceea, aplicația păstrează fiecare zi sincronizată de la instalare, cu iPhone-ul și Mac-ul alături, în loc să o piardă după aproximativ patru săptămâni.
