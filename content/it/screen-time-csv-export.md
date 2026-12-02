---
title: Come esportare Tempo di utilizzo in CSV
description: Tempo di utilizzo non esporta in CSV. Sul Mac puoi crearlo da knowledgeC.db con sqlite3; sull’iPhone servono schermate e trascrizione dei numeri.
question: Come esporto i dati di Tempo di utilizzo in un file CSV?
updated: 2026-12-01
related: export-screen-time-data-mac, knowledgec-db-screen-time, export-screen-time-data-iphone, keep-screen-time-history-forever, screen-time-by-app
schema: howto
---
**Non direttamente da Tempo di utilizzo di Apple: non esporta in CSV né in altri formati.** Sul Mac puoi creare un CSV interrogando il database di sistema `knowledgeC.db` con lo strumento integrato `sqlite3`, dopo aver concesso a Terminale l’accesso completo al disco. I dati coprono solo le ultime quattro settimane circa e i numeri potrebbero non coincidere esattamente con il resoconto di Apple. Senza un Mac, l’unica strada è trascrivere i numeri delle schermate in un foglio di calcolo.

## Creare un CSV da knowledgeC.db sul Mac

1. Apri **menu Apple > Impostazioni di Sistema > Privacy e Sicurezza > Accesso completo al disco**, attivalo per **Terminale** (usa il pulsante **+** per aggiungerlo se non è nell’elenco), poi chiudi e riapri Terminale.
2. Crea una cartella di lavoro: `mkdir -p ~/Desktop/screentime-copy`
3. Copia il database e i file associati per non toccare mai l’originale in uso: `cp ~/Library/Application\ Support/Knowledge/knowledgeC.db* ~/Desktop/screentime-copy/`
4. Controlla che la copia si apra: `sqlite3 ~/Desktop/screentime-copy/knowledgeC.db ".tables"` dovrebbe elencare tabelle tra cui `ZOBJECT` e `ZSOURCE`.
5. Esegui la query qui sotto con output CSV, salvandolo in un file sulla Scrivania.
6. Apri `screen-time.csv` in Numbers o Excel.
7. Disattiva di nuovo l’accesso completo al disco per Terminale se non ti serve più.

La query somma l’utilizzo per giorno e per app. I timestamp del database usano il tempo assoluto del Mac, in secondi dal 1° gennaio 2001: aggiungere 978307200 li converte nel normale tempo Unix.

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

`app` è l’identificatore bundle, come `com.apple.Safari`. `device` separa le righe di dispositivi diversi quando sono presenti dati di altri dispositivi. Il tempo sui siti web è in uno stream separato, `/app/webUsage`, che puoi interrogare allo stesso modo.

## Leggere i risultati con attenzione

- **L’intervallo è breve.** Il database viene ripulito all’incirca con gli stessi tempi del resoconto, quindi ottieni circa quattro settimane. Ripeti regolarmente l’operazione e conserva ogni CSV se vuoi una cronologia più lunga.
- **I valori potrebbero non coincidere con Tempo di utilizzo.** Da macOS 13 Apple registra molti dati anche in un archivio più recente chiamato Biome (`~/Library/Biome`), dal formato non documentato. A seconda della versione di macOS, in `knowledgeC.db` potrebbe mancare parte dell’utilizzo; inoltre le sessioni sovrapposte o molto brevi vengono contate diversamente dal resoconto Apple.
- **Può smettere di funzionare.** Apple non documenta queste tabelle e un aggiornamento può rinominarle o svuotarle. Se la query non restituisce nulla, esegui `SELECT DISTINCT ZSTREAMNAME FROM ZOBJECT;` per vedere quali stream salva la tua versione.
- **«Operation not permitted»** significa che Terminale non ha ancora l’accesso completo al disco o che non l’hai riavviato dopo averlo concesso.

Per approfondire il file, vedi [knowledgeC.db e Tempo di utilizzo](/knowledgec-db-screen-time/).

## Senza Mac: schermate e registro manuale

Su iPhone non c’è un file interrogabile. Puoi invece:

- Aprire **Impostazioni > Tempo di utilizzo > Media giornaliera** (su iOS 26 e precedenti: **Visualizza attività su app e siti web**) e fare schermate di ogni vista **Settimana** o **Giorno** e dell’elenco delle **app più usate**.
- Creare un foglio di calcolo con colonne per data, app e minuti e trascrivere i valori. Testo attivo permette di copiare i numeri direttamente da una schermata.
- Salvare il file come CSV da Numbers (**File > Esporta come > CSV**) o da Fogli Google.

È un lavoro noioso per i dati giornalieri di ogni app, ma fattibile per i totali settimanali. Puoi anche attivare **Condividi sui dispositivi** per far arrivare l’utilizzo dell’iPhone a un Mac, poi usare il metodo sopra. Vedi [esportare dall’iPhone](/export-screen-time-data-iphone/).

## Quando è utile Screen Time History

[Screen Time History](/) è un’app per Mac che legge gli stessi dati di Tempo di utilizzo con accesso completo al disco: non servono Terminale o SQL. Conserva ogni giorno a partire dall’installazione, include l’iPhone con Condividi sui dispositivi attivo ed esporta il tempo giornaliero per app di tutta la cronologia. Non può esportare i giorni rimossi da Apple prima dell’installazione.
