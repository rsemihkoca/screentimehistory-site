---
title: «Geräteübergreifend teilen» funktioniert nicht: Was prüfen?
description: Die Bildschirmzeit synchronisiert nur mit demselben Apple Account und «Geräteübergreifend teilen» auf jedem Gerät. Sind beide korrekt, braucht es oft Zeit.
question: Was hilft, wenn «Geräteübergreifend teilen» nicht funktioniert?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Kontrolliere zuerst den Apple Account und den Schalter auf jedem Gerät.** «Geräteübergreifend teilen» funktioniert nur für Geräte mit demselben Apple Account. Laut Apple musst du die Option zudem auf jedem beteiligten Gerät separat einschalten. Passt beides, kommen die Daten oft einfach verspätet an: Die Synchronisierung läuft über iCloud und kann Stunden im Rückstand sein, besonders bei Geräten im Ruhezustand, ohne Internet oder im Stromsparmodus.

## So prüfst du die Einrichtung auf beiden Geräten

1. Öffne auf dem iPhone **Einstellungen** und tippe oben auf deinen Namen. Notiere die E-Mail-Adresse des Apple Account.
2. Öffne auf dem Mac **Systemeinstellungen** und klicke oben in der Seitenleiste auf deinen Namen. Prüfe, ob es derselbe Apple Account ist.
3. Öffne auf dem iPhone **Einstellungen** > **Bildschirmzeit** > **Bildschirmzeit verwalten** und aktiviere **Geräteübergreifend teilen** (bis iOS 26: unter **Einstellungen** > **Bildschirmzeit** nach unten scrollen).
4. Öffne auf dem Mac **Systemeinstellungen** > **Bildschirmzeit**, scrolle nach unten und aktiviere **Geräteübergreifend teilen**.
5. Prüfe, ob **App- & Websiteaktivität** auf beiden Geräten aktiviert ist.
6. Verbinde beide Geräte mit WLAN, entsperre sie und lass ihnen etwas Zeit.
7. Öffne auf dem Mac **App- & Websiteaktivität** und sieh nach, ob dein iPhone im Einblendmenü **Gerät** steht.

Wiederhole die Schritte 3 und 5 auf jedem iPad, das du einbeziehen möchtest.

## Häufige Stolpersteine bei der Synchronisierung

### Unterschiedliche Apple Accounts

Der häufigste Unterschied: Auf dem Mac ist ein anderer Account angemeldet als auf dem iPhone – ein alter, ein beruflicher oder der eines Familienmitglieds. Die Bildschirmzeit kann sie nicht zusammenfassen. Kindergeräte sind ein eigener Fall: Sie erscheinen bei Eltern über die Familienfreigabe, nicht über «Geräteübergreifend teilen».

### Die Option ist nur auf einem Gerät eingeschaltet

Wenn du ihn auf dem iPhone einschaltest, wird er nicht auch auf dem Mac eingeschaltet. Apples Anleitung sagt ausdrücklich, dass jedes Gerät die Option benötigt.

### Verzögerte Synchronisierung

Es gibt keinen festen Synchronisierungsrhythmus. Ein Mac zeigt vielleicht die iPhone-Nutzung von früher am Tag oder erst heute die gestrige Summe. Steht das iPhone im Einblendmenü **Gerät**, aber mit alten Zahlen, gib ihm Zeit, bevor du etwas änderst. Gesperrte Geräte, Geräte im Ruhezustand oder im Stromsparmodus synchronisieren tendenziell später. Der letzte Punkt stammt aus Community-Berichten, nicht aus Apples Dokumentation.

### Sehr unterschiedliche Softwareversionen

Sehr unterschiedliche iOS- und macOS-Versionen können sich uneinheitlich verhalten. Beide auf aktuelle Versionen zu bringen ist die einfachste Lösung.

### iCloud-Probleme

Hat iCloud selbst auf einem Gerät Probleme – etwa eine ausstehende Anmeldung oder neue Bedingungen, die du in den Einstellungen akzeptieren musst –, kann auch die Bildschirmzeit-Synchronisierung stehen bleiben. Prüfe Hinweise unter deinem Namen in Einstellungen und Systemeinstellungen.

## Wenn die Daten weiterhin nicht ankommen

Diese Schritte werden häufig in Apples Community-Foren empfohlen, sind aber keine offiziellen Anweisungen von Apple:

- Schalte **Geräteübergreifend teilen** auf beiden Geräten aus, starte sie neu und schalte es wieder ein.
- Melde dich auf dem Mac vom Apple Account ab und wieder an. Das kann die Bildschirmzeit auf dem Mac zurücksetzen.
- Schalte als letzten Ausweg die App- & Websiteaktivität aus und wieder ein. Das löscht den Verlauf dieses Geräts. Sichere deshalb vorher Screenshots.

Denk daran: Auch synchronisierte Daten unterliegen Apples Grenze von etwa vier Wochen. «Geräteübergreifend teilen» ist kein Langzeitarchiv. Siehe [Bildschirmzeit-Verlauf auf dem Mac](/mac-screen-time-history/).

## Was Screen Time History dabei übernimmt

[Screen Time History](/) ist für die iPhone-Daten auf «Geräteübergreifend teilen» angewiesen: Die App liest die zum Mac synchronisierte iPhone-Nutzung. Diese Synchronisierung muss also zuerst funktionieren. Sobald sie das tut, bewahrt die App jeden synchronisierten Tag ab der Installation auf, iPhone und Mac nebeneinander, statt ihn nach etwa vier Wochen zu verlieren.
