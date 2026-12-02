---
title: Come esportare i dati di Tempo di utilizzo su Mac
description: Tempo di utilizzo sul Mac non ha un tasto Esporta. Puoi copiare i dati, leggere il database con sqlite3 e Accesso completo al disco oppure usare un’app.
question: Come esporto i dati di Tempo di utilizzo dal mio Mac?
updated: 2026-12-01
related: screen-time-csv-export, knowledgec-db-screen-time, export-screen-time-data-iphone, mac-screen-time-history, keep-screen-time-history-forever
faq: true
---
**Impostazioni di Sistema non permette di esportare Tempo di utilizzo.** Il pannello del Mac non offre opzioni per esportare, condividere o salvare. Per estrarre i dati puoi copiare il resoconto a mano, leggere il database sottostante con Terminale oppure usare un’app che legge i dati di Tempo di utilizzo. Tutti questi metodi arrivano solo ai dati che Apple conserva ancora, cioè all’incirca alle ultime quattro settimane.

## Opzione 1: copiare il resoconto da Impostazioni di Sistema

1. Scegli **menu Apple > Impostazioni di Sistema** e fai clic su **Tempo di utilizzo** nella barra laterale.
2. Fai clic su **Attività app e siti web**.
3. Scegli un dispositivo o **Tutti i dispositivi** dal menu a comparsa **Dispositivi**.
4. Usa il menu a comparsa della data per passare da un giorno a una settimana e i pulsanti freccia per tornare indietro.
5. Usa il menu a comparsa **Mostra** sotto il grafico per elencare app o categorie.
6. Fai una schermata (**Maiuscole-Comando-4**, poi trascina sulla finestra) oppure trascrivi i numeri in un foglio di calcolo.

Puoi copiare allo stesso modo anche i pannelli **Notifiche** e **Attivazioni schermo**. La pagina Apple [Visualizzare l’attività di app e siti web in Tempo di utilizzo sul Mac](https://support.apple.com/guide/mac-help/view-app-website-activity-settings-screen-mchle37ec855/mac) spiega i singoli controlli.

Va bene per pochi totali settimanali. Per i dati delle singole app su molti giorni diventa lento.

## Opzione 2: leggere il database a mano (per utenti esperti)

macOS registra l’utilizzo delle app in database di sistema. Il più noto è `knowledgeC.db`, in `~/Library/Application Support/Knowledge/knowledgeC.db`. È un file SQLite e macOS include lo strumento da riga di comando `sqlite3`, con cui puoi interrogarlo e salvare i risultati.

In sintesi:

- Concedi a Terminale l’accesso completo al disco in **Impostazioni di Sistema > Privacy e Sicurezza > Accesso completo al disco**. Senza questa autorizzazione macOS impedisce a Terminale di leggere il file.
- Copia il database e i file accanto a esso il cui nome termina con `-wal` e `-shm` in una tua cartella. Lavora soltanto sulla copia.
- Esegui una query che sommi l’utilizzo per app e per giorno, convertendo i timestamp, che contano i secondi dal 1° gennaio 2001.

I comandi completi, con una query di esempio, sono nella guida [esportare Tempo di utilizzo in CSV](/screen-time-csv-export/). Il significato delle tabelle è spiegato in [knowledgeC.db e Tempo di utilizzo](/knowledgec-db-screen-time/).

Prima di iniziare, tieni presenti i limiti. Apple non documenta questi database. Da macOS 13 molti dati di utilizzo vengono registrati anche in un archivio più recente chiamato Biome, sotto `~/Library/Biome`: `knowledgeC.db` potrebbe quindi non contenere tutto ciò che mostra il resoconto e i totali potrebbero non coincidere esattamente con quelli di Apple. Il formato può cambiare con qualsiasi aggiornamento di macOS e i dati coprono lo stesso breve periodo del resoconto.

## Opzione 3: un’app che legge i dati di Tempo di utilizzo

Un’app con accesso completo al disco può leggere i dati al posto tuo, conservare ogni giorno ed esportarli in seguito. Questa autorizzazione è necessaria perché è l’unico modo in cui macOS consente a un’app di leggere i dati di Tempo di utilizzo.

## Includere l’iPhone

Il Mac dispone dei dati dell’iPhone solo se **Condividi sui dispositivi** è attivo sia sull’iPhone (**Impostazioni > Tempo di utilizzo**) sia sul Mac (**Impostazioni di Sistema > Tempo di utilizzo**), con lo stesso Apple Account. L’iPhone compare quindi nel menu a comparsa **Dispositivi** e i suoi dati sono disponibili sul Mac. Vedi [esportare dall’iPhone](/export-screen-time-data-iphone/).

## Domande frequenti

### È sicuro concedere a Terminale l’accesso completo al disco?

Permette a tutto ciò che esegui in Terminale di leggere file protetti. Concedilo solo quando ti serve e disattivalo dopo in **Privacy e Sicurezza > Accesso completo al disco**. Interrogare una copia del database non modifica i dati di Tempo di utilizzo.

### Perché non posso esportare i dati più vecchi?

Perché non esistono più. Apple rimuove i dati di Tempo di utilizzo dopo circa quattro settimane, sia dal resoconto sia dai registri sottostanti.

### Posso esportare Tempo di utilizzo per una sola app?

Sì: con il metodo del database puoi filtrare la query usando l’identificatore bundle dell’app. In Impostazioni di Sistema scegli l’app nel menu a comparsa **Mostra** e copia i suoi numeri.

## Quando è utile Screen Time History

[Screen Time History](/) è un’app per Mac con macOS 14 o successivo che legge i dati di Tempo di utilizzo con accesso completo al disco. Conserva ogni giorno dall’installazione in poi, anche per l’iPhone se Condividi sui dispositivi è attivo, ed esporta il tempo giornaliero per app di tutta la cronologia. Non può esportare i giorni eliminati da Apple prima dell’installazione.
