---
title: Screen Time History per Mac: cosa fa e come configurarla
description: Screen Time History conserva la cronologia oltre le quattro settimane di Apple, anche per iPhone con Condividi sui dispositivi. Si configura in pochi minuti.
question: Esiste un’app per Mac che conserva la cronologia di Tempo di utilizzo?
updated: 2026-12-01
related: keep-screen-time-history-forever, screen-time-history-vs-apple-screen-time, mac-screen-time-history, share-across-devices-not-working, export-screen-time-data-mac
schema: howto
faq: true
---
**Sì: Screen Time History è un’app per Mac che salva ogni giorno di Tempo di utilizzo, evitando che vada perso dopo il limite di circa quattro settimane di Apple.** Legge gli stessi dati già registrati dal Mac e, con Condividi sui dispositivi attivo, include anche l’iPhone. Richiede macOS 14 o successivo e l’accesso completo al disco. Conserva la cronologia dal giorno dell’installazione: non può recuperare i giorni già eliminati da Apple.

## Come configurarla

1. Scarica l’app dalla [pagina di download](/) e apri il DMG.
2. Trascina **Screen Time History** nella cartella **Applicazioni**, poi aprila da lì.
3. Apri **menu Apple** > **Impostazioni di Sistema** > **Privacy e Sicurezza** > **Accesso completo al disco**.
4. Attiva l’interruttore accanto a **Screen Time History**. Se non compare, fai clic sul pulsante di aggiunta (+) e sceglila da Applicazioni. Riapri l’app se viene richiesto.
5. Sull’iPhone apri **Impostazioni** > **Tempo di utilizzo** > **Gestisci il tempo di utilizzo** e attiva **Condividi sui dispositivi** (su iOS 26 e precedenti si trova direttamente in **Impostazioni** > **Tempo di utilizzo**).
6. Sul Mac apri **Impostazioni di Sistema** > **Tempo di utilizzo** e attiva anche lì **Condividi sui dispositivi**. Entrambi devono usare lo stesso Apple Account.

L’app è autenticata da Apple e si aggiorna automaticamente. Se i dati dell’iPhone non compaiono subito, lascia a iCloud il tempo di sincronizzarli oppure vedi [Condividi sui dispositivi non funziona](/share-across-devices-not-working/).

## Cosa mostra

- **Totali e medie giornaliere** per qualsiasi giorno, settimana, mese o anno, con la variazione rispetto al periodo precedente.
- **Categorie** e **app più usate** per giorno o per periodo.
- **Una mappa di calore per fascia oraria**, con totali per notte, mattina, pomeriggio e sera.
- **Attivazioni schermo** e **prima app usata dopo ogni attivazione**.
- **iPhone e Mac affiancati**, per capire da quale dispositivo proviene il tempo.
- **Esportazione** del tempo giornaliero per app di tutta la cronologia salvata.

## Perché serve l’accesso completo al disco

macOS salva Tempo di utilizzo in database di sistema protetti. L’accesso completo al disco è l’unico modo in cui macOS consente a un’app di leggerli. L’app usa questa autorizzazione per leggere i dati di Tempo di utilizzo; non serve un account.

## Privacy

Non ci sono account né analisi di utilizzo. La cronologia salvata viene copiata nel tuo iCloud, nella cartella dell’app, e nulla viene inviato a chi la sviluppa.

## I limiti, senza giri di parole

- **La cronologia inizia il giorno dell’installazione.** I giorni che Apple aveva già eliminato non possono essere recuperati, né da questa app né da altri. Prima la installi, più dati conservi.
- **Serve un Mac.** Funziona su Mac con macOS 14 o successivo. Un’app per iPhone arriverà presto sull’App Store.
- **I dati dell’iPhone dipendono dalla sincronizzazione Apple.** Senza Condividi sui dispositivi attivo su entrambi e lo stesso Apple Account, viene incluso solo l’utilizzo del Mac. I ritardi nella sincronizzazione Apple ritardano anche i dati dell’iPhone nell’app.
- **Mostra ciò che registra Apple.** Se Tempo di utilizzo sbaglia un conteggio, l’app mostra lo stesso numero. Vedi [perché Tempo di utilizzo può sbagliare](/screen-time-wrong/).
- **Non blocca le app.** Non offre Limiti di tempo né Orari di ‘Tempo di utilizzo’ (Pausa di utilizzo e Limitazioni app su iOS 26 e precedenti), né controlli parentali. Continua a usare Tempo di utilizzo di Apple per queste funzioni: l’app lo affianca. Per il confronto diretto, vedi [Screen Time History e Tempo di utilizzo di Apple a confronto](/screen-time-history-vs-apple-screen-time/).

## Domande frequenti

### Funziona senza Mac?

No. Funziona sul Mac e legge i dati di Tempo di utilizzo da lì. Quelli dell’iPhone arrivano tramite Condividi sui dispositivi. Un’app per iPhone arriverà presto.

### Modifica le impostazioni di Tempo di utilizzo?

No. Legge i dati; non blocca né limita le app e non sostituisce i controlli Apple. Tempo di utilizzo di Apple continua a funzionare come prima.

### Cosa succede se reinstallo macOS o passo a un nuovo Mac?

La cronologia salvata viene copiata nel tuo iCloud, nella cartella dell’app: non è quindi conservata soltanto sul disco di un Mac.

## Quando è utile Screen Time History

Questa pagina riguarda proprio [Screen Time History](/). In breve: installala il prima possibile, attiva Condividi sui dispositivi su iPhone e Mac e da quel momento ogni giornata di Tempo di utilizzo viene conservata per viste mensili e annuali, confronti ed esportazioni, senza dipendere dall’intervallo di quattro settimane di Apple.
