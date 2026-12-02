---
title: Condividi sui dispositivi di Tempo di utilizzo non funziona: soluzioni
description: Condividi sui dispositivi richiede lo stesso Apple Account e l’opzione attiva su ogni dispositivo. Controlla entrambi e lascia tempo alla sincronizzazione.
question: Perché Condividi sui dispositivi di Tempo di utilizzo non funziona?
updated: 2026-12-01
related: screen-time-on-mac, screen-time-not-updating, screen-time-not-showing, mac-screen-time-history, screen-time-wrong
schema: howto
---
**Controlla prima due cose: stesso Apple Account e opzione attiva su ogni dispositivo.** Condividi sui dispositivi combina solo i dispositivi collegati allo stesso Apple Account. Apple specifica che l’opzione va attivata separatamente su ciascun dispositivo da includere. Se è tutto corretto, di solito è questione di tempo: l’utilizzo si sincronizza tramite iCloud e può ritardare di ore, soprattutto se un dispositivo è in stop, offline o in Risparmio energetico.

## Configurare correttamente Condividi sui dispositivi

1. Su iPhone apri **Impostazioni** e tocca il tuo nome in alto. Annota l’email dell’Apple Account.
2. Sul Mac apri **Impostazioni di Sistema** e fai clic sul tuo nome in alto nella barra laterale. Verifica che sia lo stesso Apple Account.
3. Su iPhone vai in **Impostazioni** > **Tempo di utilizzo** > **Gestisci il tempo di utilizzo** e attiva **Condividi sui dispositivi** (su iOS 26 e precedenti: scorri in basso in **Impostazioni** > **Tempo di utilizzo**).
4. Sul Mac vai in **Impostazioni di Sistema** > **Tempo di utilizzo**, scorri in basso e attiva **Condividi sui dispositivi**.
5. Assicurati che **Attività app e siti web** sia attivo su entrambi i dispositivi.
6. Connettili entrambi al Wi-Fi, sbloccali e lasciali così per un po’.
7. Sul Mac apri **Attività app e siti web** e cerca l’iPhone nel menu a comparsa **Dispositivi**.

Ripeti i passaggi 3 e 5 su ogni iPad che vuoi includere.

## Cosa va storto di solito

### Apple Account diversi

L’incongruenza più comune è il Mac con un account — vecchio, di lavoro o di un familiare — e l’iPhone con un altro. Tempo di utilizzo non può combinarli. I dispositivi dei minori sono un caso separato: compaiono per il genitore tramite In famiglia, non tramite Condividi sui dispositivi.

### L’opzione è attiva su un solo dispositivo

Attivarla su iPhone non la attiva sul Mac. La guida Apple dice esplicitamente che serve su ogni dispositivo.

### Ritardo di sincronizzazione

Non c’è una cadenza fissa. Il Mac potrebbe mostrare l’utilizzo dell’iPhone di qualche ora prima o il totale di ieri soltanto oggi. Se l’iPhone compare nel menu a comparsa **Dispositivi** ma ha numeri vecchi, aspetta prima di cambiare qualcosa. I dispositivi bloccati, in stop o in Risparmio energetico tendono a sincronizzarsi più tardi; quest’ultimo punto proviene da segnalazioni della comunità, non dalla documentazione Apple.

### Versioni software molto distanti

Versioni di iOS e macOS molto diverse possono comportarsi in modo incoerente. Aggiornare entrambi alle versioni attuali è la soluzione più semplice.

### Problemi di iCloud

Se iCloud ha problemi su un dispositivo — una richiesta di accesso in sospeso o nuove condizioni da accettare in Impostazioni — anche la sincronizzazione di Tempo di utilizzo può fermarsi. Controlla gli avvisi sotto il tuo nome in Impostazioni e Impostazioni di Sistema.

## Se continua a non sincronizzarsi

Questi sono suggerimenti frequenti nei forum della comunità Apple, non passaggi ufficiali di Apple:

- Disattiva **Condividi sui dispositivi** su entrambi, riavviali e riattivalo.
- Esci dall’Apple Account sul Mac e accedi di nuovo. Questo può azzerare Tempo di utilizzo sul Mac.
- Come ultimo tentativo, disattiva e riattiva Attività app e siti web. Elimina la cronologia di quel dispositivo: salva prima le schermate.

Ricorda che i dati sincronizzati seguono l’intervallo di circa quattro settimane di Apple. Condividi sui dispositivi non è un archivio a lungo termine: vedi [cronologia di Tempo di utilizzo sul Mac](/mac-screen-time-history/).

## Quando è utile Screen Time History

[Screen Time History](/) dipende da Condividi sui dispositivi per includere l’iPhone: legge i dati che si sono sincronizzati con il Mac, quindi questa sincronizzazione deve prima funzionare. Da quel momento l’app conserva ogni giorno sincronizzato a partire dall’installazione, con iPhone e Mac affiancati, anziché perderlo dopo circa quattro settimane.
