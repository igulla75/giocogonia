# Giocogonia – Dove nascono i giochi

(Fino alla versione 3.52 l'app si chiamava AttivaMente.)

App web gratuita che accompagna il libro e il corso. Funziona su telefono, tablet e computer, si può installare come un'icona e lavora anche senza connessione. Nessun account, nessun dato inviato: tutto resta sul dispositivo (dalla 3.34 anche i caratteri sono dentro la pagina, senza richieste a servizi esterni).

## Che cosa contiene questa cartella (versione 3.61)
- `index.html` – l'app completa (versione 3.61, 29 novembre 2026)
- `sw.js` – funzionamento senza connessione (cache giocogonia-v81; dizionario in una cache separata)
- `VERIFICA-3.61.md` – il collaudo di questa versione (quelli delle versioni 3.52–3.60 sono negli zip delle prove)
- `manifest.webmanifest`, `icon.svg` – installazione come app
- `dizionario/` – parole italiane per i giochi di parole, con la licenza

Nota del 24 novembre 2026: la 3.52 parte dalla copia della 3.51 pubblicata su claude.ai il 19 novembre. Il dizionario è identico a quella copia (impronte SHA-256 controllate); `index.html` è quella copia con le sole correzioni della 3.52, applicate dallo script `patch352.py` (nello zip delle prove). `sw.js` è stato riscritto seguendo le note di lavoro della 3.44–3.51, perché il file originale della 3.51 non è stato ritrovato. I sorgenti separati (src/, tools/, tests/) e i file VERIFICA-3.30…3.51 non sono stati ritrovati.

## Versione 3.61 (29 novembre 2026)
**Tutti i giochi si giocano sullo schermo, tranne quelli di squadra** (che sono fatti per un gruppo nella stessa stanza). In Gioca ci sono sei giochi nuovi, ognuno in cinque livelli e con il suo percorso «Gioca, impara, crea» (i giochi con un percorso sono ora 42):
- **Quadrati magici** (Numeri): dal 3×3 al 5×5, con una sola soluzione. Le somme di righe, colonne e diagonali si vedono a lato. L’aiuto completa una riga che ha una sola casella vuota e spiega la sottrazione.
- **Gioco dell’oca** (Numeri): il percorso numerato con le caselle speciali, da 20 a 100 caselle, contro il computer o da 2 a 4 persone sullo stesso schermo. Ai livelli alti serve il numero esatto per arrivare.
- **Trova le differenze** (Memoria e attenzione): da 3 a 12 differenze, da toccare in una delle due scene. Sul telefono le scene stanno una sopra l’altra.
- **Cruciverba** (Parole): da 6 a 14 parole incrociate, con 244 definizioni scritte per l’app.
- **Indovinelli** (Parole): 49 indovinelli in tre livelli di difficoltà. Alcuni accettano più risposte (buca o buco).
- **Rebus** (Parole): 60 rebus fatti con i disegni dell’app e con lettere.
- **Disegno libero**: mandala, disegno a motivi e linee libere si aprono anche dalla pagina Gioca.
- Definizioni, indovinelli e rebus sono stati scritti con l’IA (Claude) e controllati uno per uno; un programma controlla che tutte le parole siano nel dizionario dell’app.
- Anagrammi e ruota di lettere: tolte le parole che si scrivono con l’accento (PERCHÉ, GIÀ, CIÒ…), perché sulle tessere l’accento non compare.
- Il cruciverba a schema delle riviste (ogni casella in due parole) non si crea in automatico: servirebbero definizioni per decine di migliaia di parole. Resta in Crea, con le proprie definizioni.
- Verifica in `VERIFICA-3.61.md`.

## Versione 3.60 (29 novembre 2026)
Primo passo per rendere giocabili sullo schermo tutti i giochi (tranne quelli di squadra). Tre giochi nuovi in Gioca, ognuno in cinque livelli e con il suo percorso «Gioca, impara, crea» (i giochi con un percorso sono ora 36):
- **Binario** (famiglia Numeri): dal 4×4 con le forme all’8×8. Ogni partita ha una sola soluzione. Ai primi quattro livelli si risolve con le tre regole semplici; all’Esperto servono ragionamenti più lunghi. «Aiuto: una mossa» corregge un errore oppure scrive una casella e spiega quale regola la decide.
- **Anagrammi** (famiglia Parole): 5 o 6 parole molto comuni, da 4 a 10 lettere, scelte fra quelle che con le stesse lettere non formano nessun’altra parola del dizionario dell’app. Ai primi due livelli c’è la prima lettera. L’aiuto scrive una lettera alla volta.
- **Ruota di lettere** (famiglia Parole): si toccano le lettere della ruota per formare le parole; vanno trovate tutte le parole «molto comuni» del dizionario, più la parola lunga con la stella. Le altre parole vere valgono come parole in più.
- Corretto: l’aiuto di un binario creato in Crea e giocato con un link usava le regole del sudoku.
- Verifica in `VERIFICA-3.60.md`.

## Versione 3.59 (29 novembre 2026)
Correzioni trovate scrivendo i capitoli 12–14 del libro:
- **Indizi divisi:** se le persone sono più degli indizi, qualcuno resterebbe con la scheda vuota. Prima l’avviso diceva «Qualcuno ha un solo indizio»; ora dice quante persone non hanno nessun indizio.
- **Debriefing dei giochi di squadra:** il copione diceva che il debriefing «produce l’effetto» con un miglioramento del 20–25 %. Lo studio citato (Tannenbaum e Cerasoli, 2013) riguarda attività di lavoro e di addestramento: ora il testo lo dice, e dice che per esercizi come questi non ci sono studi del genere.
- **Quadrati spezzati:** «Bavelas, anni ’50» diventa: attribuito ad Alex Bavelas, descritto in un suo articolo del 1973 e diffuso dal manuale di Pfeiffer e Jones del 1974.
- **Decisione per consenso:** lo studio di Hall e Watson (1970) è citato come origine delle indicazioni, senza attribuirgli un risultato che non abbiamo potuto verificare.
- **Messaggi cifrati, lezione su Polibio:** Polibio descrive cinque gruppi di lettere e le torce; la tabella 5 × 5 è lo sviluppo moderno.
- Verifica in `VERIFICA-3.59.md`.

## Versione 3.58 (29 novembre 2026)
- **La dama si gioca sullo schermo.** In Gioca c’è la voce Dama, nella famiglia Logica e spazio: la dama italiana contro il computer, in cinque livelli (dal computer che sbaglia spesso a quello che vede 6 mosse in avanti), oppure in due sullo stesso schermo. Si tocca una pedina e i pallini mostrano dove può andare; nelle prese di più pezzi si tocca una casella dopo l’altra. Le regole sono quelle della Federazione Italiana Dama, comprese le quattro precedenze nella presa; le pedine che devono mangiare sono cerchiate. Patta (regola dell’app): stessa posizione per la terza volta, oppure 40 mosse per parte senza muovere pedine né mangiare.
- In Crea, nella Dama da stampare, il pulsante «Gioca sullo schermo». Nuovo percorso «Gioca, impara, crea» per la dama: i giochi con un percorso sono ora 33.
- **Scacchi in due sullo stesso schermo.** La presentazione degli scacchi lo diceva già, ma il gioco a due non c’era: ora si sceglie «Un’altra persona».
- Verifica in `VERIFICA-3.58.md`.

## Versione 3.57 (29 novembre 2026)
- **Dama da stampare, 8×8:** la damiera usciva con la casella in basso a destra chiara. Per la dama italiana la Federazione Italiana Dama vuole la casella in basso a destra scura: ora è così, e il foglio delle regole lo dice nella prima regola. La damiera 10×10 della dama internazionale era già giusta e non cambia.
- Verifica in `VERIFICA-3.57.md`.

## Versione 3.56 (28 novembre 2026)
- **Unisci i puntini si gioca sullo schermo.** Si toccano i punti in ordine e la linea si disegna da sola; sopra il foglio è sempre scritto quale numero cercare (anche con il foglio ingrandito). Se si tocca il numero sbagliato l’app lo dice e non succede niente; dove c’è la stellina la linea riparte. Ci sono «Aiuto: una mossa», Annulla, «Mostra il disegno», la stampa; la partita lasciata a metà riprende. Alla fine compare il disegno completo e, accanto, l’immagine da cui è nato (l’opera d’esempio o la foto scelta sul dispositivo).
- **In Gioca** c’è la nuova voce Unisci i puntini, nella famiglia Arte e colori, in cinque livelli (da circa 30 a 500 puntini). Si sceglie l’immagine: un’opera scaricata da un museo, una propria foto, oppure l’orso di Leonardo. Per l’orso le linee sono state ricalcate punto per punto dal disegno originale, con l’aiuto dell’IA, perché la punta d’argento è troppo tenue per ricavarle in automatico.
- **In Crea**, nella fase dei puntini: «Gioca sullo schermo» prova subito il foglio; «Crea il link da giocare» lo manda a qualcuno; «Usa l’orso di Leonardo» mette l’esempio sotto il foglio.
- Nuovo percorso «Gioca, impara, crea» per Unisci i puntini, con un piccolo corso in quattro lezioni. I giochi con un percorso sono ora 32.
- Corretto: nel percorso di Colorare con i numeri il pulsante «Parti da una partita nuova» non faceva nulla (diceva «Riprova»); ora apre lo strumento, dove si sceglie l’immagine.
- Con molti puntini (oltre 120) due numeri possono stare un po’ più vicini, perché sono scritti più piccoli; con «Numeri grandi» i punti restano più distanziati.
- Verifica in `VERIFICA-3.56.md`.

## Versione 3.55 (28 novembre 2026)
- **Unisci i puntini: figura automatica da un'immagine.** Con una foto, un disegno o un'opera d'arte libera da diritti messa sotto il foglio, il pulsante «Ricava il contorno dall'immagine» lavora in due modi:
  - **«Le linee del disegno, punti sugli angoli»** (nuovo, consigliato per disegni, incisioni e opere): segue le linee dell'immagine e mette i puntini dove la linea cambia direzione, come nei libri di unisci i puntini; dove la linea è dritta ne bastano pochi. Si sceglie il tipo di immagine (disegno o incisione; foto o dipinto) e il dettaglio;
  - **«Il contorno delle sagome»**: segue i bordi delle parti scure (o chiare, con la casella apposita).
  Tre livelli di dettaglio, un cursore per spostare il confine fra chiaro e scuro. L'app propone quanti puntini usare e, nel modo a linee, toglie i punti che finirebbero troppo vicini a un altro numero. La casella «Punti sugli angoli» si può accendere e spegnere anche per le figure disegnate a mano. Tutto avviene sul dispositivo.
- «Controlla» non segnala più come «troppo vicini» il primo e l'ultimo punto di una parte chiusa: sono uniti da una linea.
- Nello strumento ci sono i passi per prendere un'opera dai musei con raccolte libere (gli stessi di Colorare con i numeri).
- Fino a 500 puntini (prima 300), con numeri più piccoli oltre i 300; i file e i link ricevuti accettano i nuovi limiti.
- Verifica in `VERIFICA-3.55.md`.

## Versione 3.54 (28 novembre 2026)
- **Italiano:** nel Percorso dei numeri la regola 4 usava il condizionale dopo «se» («se il dado ti porterebbe…»): ora è «se il dado ti portasse oltre l'ultima casella, ti fermeresti sull'ultima». Stesso errore corretto nell'aiuto del Sudoku («toglie un simbolo solo se la soluzione resta unica»).
- **Più chiara la regola 5 del Percorso dei numeri:** se il computer arriva prima ha vinto lui, ma chi gioca continua fino in fondo. Il gioco funzionava già così; è cambiata solo la spiegazione.
- **Pagina Crea:** le etichette verdi e arancioni sugli studi possono andare a capo. Prima, con un testo lungo (per esempio nel Percorso dei numeri), uscivano dal bordo della scheda; a 1024 pixel di larghezza succedeva in 8 schede.
- Verifica in `VERIFICA-3.54.md`.

## Versione 3.53 (24 novembre 2026)
- **Nuovo nome: Giocogonia.** Il nome unisce *gioco* e *-gonia* (dal greco, «nascita, origine», come in cosmogonia): il posto dove nascono i giochi. Il vecchio nome risultava già registrato come marchio da altri, anche per giochi, software e formazione.
- I lavori salvati restano: l'archivio interno nel browser non cambia nome. I file e i link esportati con AttivaMente si aprono ancora.
- Il vecchio indirizzo porta da solo al nuovo, conservando i giochi ricevuti con un link (cartella `vecchio-indirizzo`, vedi sotto).
- Corretto: in Unisci i puntini e Pentamini un foglio svuotato, esportato e reimportato, veniva rifiutato.
- Verifica in `VERIFICA-3.53.md`.

## Versione 3.52 (24 novembre 2026)
- **Privacy:** un file o un link ricevuto non può più far scaricare immagini da internet (prima poteva, per esempio con le foto del Memory). Restano ammesse solo le foto incluse nel file.
- **Telefono:** intestazione molto più bassa (da 248 a 115 px) con il menu su una riga che scorre; caselle di spunta e cursori più grandi; avviso nei livelli molto fitti (Hexadoku, Esperto di Mahjong, Crucipixel, Labirinto e altri).
- **Correzioni:** la finestra «Come si gioca» si chiude cambiando pagina (anche con il tasto Indietro); Copia con la griglia rifiuta i link rovinati invece di disegnare linee sbagliate; i testi lunghissimi vanno a capo; l'app parte anche se la memoria del browser è rovinata; lo schermo intero, dove non è disponibile, lo dice.
- Verifica in `VERIFICA-3.52.md`.

## Versioni dalla 3.30 alla 3.51 (riassunto)
- **3.51 (19 novembre)** – Avventura a dadi: controllo completo delle storie scritte in Crea; il gioco si ferma se sullo schermo dovesse comparire «NaN» o «undefined». Corretti lavori veri rifiutati per errore in circa 12 giochi; Crittografato, Condividi, Percorso dei numeri e «Indizi minimi» dell'Hexadoku resi più solidi.
- **3.50 (18 novembre)** – Schema dei dati per ogni gioco (tipi e campi obbligatori) per i file e i link ricevuti; titolo e dedica solo testo. Corretti i link di Domino, Kim, Sequenze e Blocchi di Corsi creati in Crea.
- **3.49 (18 novembre)** – Controllo di coerenza fra i campi dei giochi ricevuti (per esempio il Percorso dei numeri da 5 a 100 caselle).
- **3.48 (18 novembre)** – Limiti per ogni gioco e campo nei file e nei link ricevuti: niente più blocchi con numeri assurdi.
- **3.47 (17 novembre)** – Prova d'uso all'importazione e avviso in caso di errore imprevisto.
- **3.46 (17 novembre)** – Passi di installazione su iPhone e iPad aggiornati a iOS 26.
- **3.45 (17 novembre)** – File incompleti o rovinati: l'app li rifiuta oppure li apre senza bloccarsi.
- **3.44 (17 novembre)** – Filtro unico per file, testi, link e partite ricevuti; «Cancella tutto da questo dispositivo» e guida per i dispositivi condivisi; dizionario salvato all'installazione; percorso dei numeri adatto al telefono; aiuti che spiegano il perché.
- **3.43 (17 novembre)** – «Sfide: meno indizi possibile»; guida «Plusdotazione e doppia eccezionalità».
- **3.42 (17 novembre)** – Tombola dei numeri e Domino dei numeri; «Un minuto per respirare»; guida «Usare AttivaMente con un gruppo»; tolta la vendita su Amazon da «Crea un libretto».
- **3.41 (17 novembre)** – Percorso dei numeri; «Aiuto: una mossa» in 10 giochi; profili Lettura facile e Attenzione; guida «DSA, ADHD, BES e altri bisogni».
- **3.37–3.40 (15–16 novembre)** – Per ogni gioco un esempio completo passo passo e un esercizio («Fai l'esercizio»); figure descritte per i lettori di schermo; aree di tocco più grandi.
- **3.34–3.36 (14 novembre)** – Caratteri dentro la pagina; «Inventa un gioco» e «Cambia le regole»; regole in più per sudoku, Futoshiki, Suguru e Dama.
- **3.31–3.33 (14 novembre)** – «Installa l'app»; esporta e importa partite; «Sfida qualcuno»; Memory a turno; Codici segreti (Messaggi cifrati, Codice Morse); Avventura a dadi.
- **3.30 (9 novembre)** – Il service worker italiano non tocca la futura versione inglese in /en.

## Versione 3.29 (9 novembre 2026)
- **Disegno con la griglia, come nel Rinascimento.** Il modello da copiare ora è l'opera vera, divisa in quadretti, e non più un disegno a contorni ricavato dall'immagine. Si può stampare in bianco e nero, con più contrasto. Accanto c'è la griglia vuota, anche più grande su un foglio a parte, per ingrandire il disegno. I quadretti in larghezza vanno da 3 a 12.
- **Il disegno d'esempio** è un orso di Leonardo da Vinci, del 1482–85 circa: The Metropolitan Museum of Art, n. 1975.1.369, pubblico dominio.
- **Consigli su quali immagini scegliere** (disegni e incisioni, un soggetto solo, fondo chiaro), con le parole da cercare nei musei.
- **Un piccolo corso** nel percorso di Copia con la griglia: il «velo» di Alberti, la quadrettatura, quali immagini scegliere, come si copia passo passo, perché funziona.
- In Gioca, la copia delle figure a punti ha un pulsante che porta al disegno con la griglia.
- Verifica in `VERIFICA-3.29.md` (nei sorgenti).

## Versione 3.28 (9 novembre 2026)
- **Aggiornamenti visibili subito.** Prima, dopo una pubblicazione, il telefono o il computer potevano continuare a mostrare la versione vecchia, salvata per funzionare senza connessione. Ora l'app chiede sempre prima la pagina alla rete e usa la copia salvata solo senza connessione. Chi aveva una versione precedente vede la nuova dopo averla aperta due o tre volte, oppure subito ricaricando la pagina senza cache (Ctrl+Maiusc+R sul computer).
- **I disegni creati dall'app non tornano più.** Le bozze e le partite lasciate a metà nelle versioni prima della 3.26, con i paesaggi, i mandala e gli altri disegni creati dall'app, non si riaprono più da sole in Colorare con i numeri e in Copia con la griglia: si parte dall'opera d'esempio o dalla scelta dell'immagine. I lavori salvati apposta in «I miei lavori» restano.
- Verifica in `VERIFICA-3.28.md` (nei sorgenti).

## Versione 3.27 (9 novembre 2026)
- **Nuovo gioco: La lista da ricordare.** Si leggono alcune parole, tutte insieme oppure una alla volta, e poi si ritrovano in mezzo ad altre. Ci sono cinque livelli, da 5 a 15 parole. Dal livello Facile c'è una piccola pausa prima di rispondere. Nei livelli alti le parole per confondere sono dello stesso tipo, per esempio «pera» se nella lista c'era «mela».
  - Il gioco suggerisce un trucco per ricordare: raggruppare le parole per tipo, oppure inventare una piccola storia che le colleghi.
  - In Crea si scrivono parole proprie, come i nomi dei nipoti o la lista della spesa. Si stampano il foglio da leggere, il foglio da cerchiare e la pagina per chi conduce, oppure si manda il gioco come link.
  - È il quinto gioco della famiglia Memoria e attenzione ed è l'unico sulla memoria delle parole: gli altri quattro usano figure, colori e posizioni.
- Verifica in `VERIFICA-3.27.md` (nei sorgenti).

## Versione 3.26 (8 novembre 2026)
- **Colorare con i numeri solo da opere d'arte e foto**, in sei livelli: da circa 100 zone a migliaia di zone, fino a 200 colori. Già al livello Principiante il dipinto si riconosce. C'è un'opera d'esempio (Albert Bierstadt, 1863, Metropolitan Museum, pubblico dominio) e l'originale si vede accanto al disegno. Anche «Disegno con la griglia» parte solo da un'opera o da una foto. Verifica in `VERIFICA-3.26.md`.

## Versione 3.25 (8 novembre 2026)
- **Livello Maestro** in Colorare con i numeri, fino a 200 colori. Verifica in `VERIFICA-3.25.md`.

## Versione 3.24 (8 novembre 2026)
- **Disegni da colorare molto più belli e ricchi.** Ogni disegno ora nasce come un piccolo dipinto, ogni volta nuovo, con sfumature, luci e ombre, poi viene diviso in zone. Ai livelli alti ci sono molti più particolari e colori: fino a 30 colori e, all’Esperto, di solito da 150 a 350 zone.
- **Le tue foto e le opere d’arte** si trasformano con lo stesso metodo, a una risoluzione più alta e con i colori ravvivati: si riconoscono molto meglio.
- **Mostra il disegno finito / Riprendi la partita:** nel gioco sullo schermo il disegno colorato compare al posto della partita, e un tocco riporta ai numeri senza perdere le zone già colorate.
- Verifica in `VERIFICA-3.24.md` (nei sorgenti).

## Versione 3.23 (8 novembre 2026)
- Frase sui diritti delle opere dei musei resa più precisa, come chiesto dalla verifica indipendente. Verifica in `VERIFICA-3.23.md` (nei sorgenti).

## Versione 3.22 (8 novembre 2026)
- **Colorare un’opera d’arte, passo passo**: al posto delle pagine sulle licenze ci sono i link diretti alle raccolte di opere libere di tre musei (Metropolitan di New York, Art Institute of Chicago, Cleveland Museum of Art) e i passi da seguire: scegli l’opera, scaricala, aprila con il nuovo pulsante «Scegli l’immagine», colorala. Lo trovi in Crea (Colorare con i numeri e Copia con la griglia), nella pagina Arte e benessere e nella guida; dalla pagina Inizia e dalla pagina Arte un pulsante porta subito lì.
- Quando l’immagine è pronta, l’app dice quante zone e quanti colori ha e che cosa fare dopo.
- Verifica in `VERIFICA-3.22.md` (nei sorgenti).

## Versione 3.21 (8 novembre 2026)
- Corretto il collegamento alla National Gallery of Art di Washington (nuovo indirizzo della pagina ufficiale) e resa più prudente la frase sui musei nella pagina Arte e benessere. Verifica in `VERIFICA-3.21.md` (nei sorgenti).

## Versione 3.20 (8 novembre 2026)
- **Immagini libere da colorare**: un elenco di musei e archivi che offrono immagini di opere antiche senza diritti (Metropolitan Museum, Art Institute of Chicago, Cleveland, National Gallery di Washington, Paris Musées, Biodiversity Heritage Library), con consigli su quali immagini vengono meglio. Lo trovi in Crea, nella guida e nella pagina Arte e benessere.
- In Colorare con i numeri: **«Colora sullo schermo»** apre subito il gioco con il tuo disegno (anche da una tua immagine), e la stampa può essere **senza numeri**, per colorare a scelta libera.
- Verifica in `VERIFICA-3.20.md` (nei sorgenti).

## Versione 3.19 (8 novembre 2026)
- Guida e corsi: ultime precisazioni sui diritti delle immagini (uso personale; libretti venduti o regalati). Verifica in `VERIFICA-3.19.md` (nei sorgenti).

## Versione 3.18 (8 novembre 2026)
- Guida: indicazioni più precise sui diritti delle immagini, per l'uso personale e per i libretti (venduti o anche regalati). Verifica in `VERIFICA-3.18.md` (nei sorgenti).

## Versione 3.17 (8 novembre 2026)
- **Nuovo gioco: Copia con la griglia.** Figure a punti da ricopiare (al livello Esperto allo specchio), che si giocano anche sullo schermo; e il disegno con la griglia, il metodo classico dei disegnatori, per copiare e ingrandire un disegno o una tua immagine quadretto per quadretto.
- **Immagini e opere d'arte**: nella guida, che cosa si può fare con le immagini scaricate e con i dipinti antichi, dove trovarne di libere anche per la vendita, e le regole particolari per le opere dei musei pubblici italiani.
- Verifica documentata in `VERIFICA-3.17.md` (nei sorgenti).

## Versione 3.16 (8 novembre 2026)
- **Nuovo gioco: Colorare con i numeri.** Disegni sempre nuovi (mandala, vetrate, paesaggi, fiori, geometrie) divisi in zone con il numero del colore, in cinque livelli. Tre modi di colorare: con i numeri, con i colori scelti da te, oppure libero. Si colora sullo schermo o sul foglio stampato, con la legenda che dà il nome di ogni colore.
- **Dalla tua foto**: nella parte Crea una tua fotografia diventa un disegno da colorare. Tutto avviene nel tuo dispositivo e la foto non viene inviata a nessuno.
- **Nuova pagina «Arte e benessere»**: che cosa dicono davvero gli studi sul colorare e sull'arteterapia, con i loro limiti; piccole lezioni sui colori (cerchio dei colori e armonie), esercizi, consigli per chi accompagna e sui materiali.
- In Crea c'è la nuova famiglia «Arte e benessere».
- Verifica documentata in `VERIFICA-3.16.md` (nei sorgenti).

## Versione 3.15 (7 novembre 2026)
- Ultimi ritocchi dopo la verifica di ChatGPT sulla 3.14: le eccezioni del filtro delle parole sono un elenco di parole esatte; nel libro anche una tabella lunghissima si divide sulle pagine dopo.
- Verifica documentata in `VERIFICA-3.15.md` (nei sorgenti).

## Versione 3.14 (7 novembre 2026)
- Correzioni dopo la verifica di ChatGPT sulla 3.13: il filtro delle parole non esclude più parole innocue (come SCEMPIO o CAZZUOLA) e una parola esclusa non può più formarsi per incrocio; nel libro anche un elenco lunghissimo si divide sulle pagine dopo.
- Le etichette sugli studi ora dicono che tipo di studi esiste: **Studi controllati**, **Studi preliminari**, **Per analogia**. Toccandole si legge che cosa vogliono dire (anche nella pagina Crea).
- Verifica documentata in `VERIFICA-3.14.md` (nei sorgenti).

## Versione 3.13 (7 novembre 2026)
- **Collaudo con sette persone simulate** (dal matematico alla signora di 78 anni) e con il rapporto di ChatGPT: corretti tutti i problemi gravi e quasi tutti i medi.
- **Telefono e tablet**: griglia e tasti dei numeri si vedono insieme, in verticale e in orizzontale; lo schermo intero comprende i comandi.
- **La partita lasciata a metà riprende** anche dopo aver ricaricato la pagina.
- **Dizionario ripulito** da pezzi di parole e da parole delicate; nessuna parola ripetuta nello stesso schema.
- **Libro**: nessuna pagina tagliata (i giochi lunghi continuano sulla pagina dopo), indice con i numeri di pagina.
- Livelli più distinti in Sudoku, Kakuro e Problemi di matto; esempi delle regole corretti; Tangram e Pentamini con la tastiera; "Con calma" senza conti alla rovescia.
- Verifica documentata in `VERIFICA-3.13.md` (nei sorgenti).

## Versione 3.12 (7 novembre 2026)
- **Gioca, impara, crea**: per ognuno dei giochi un percorso in quattro tappe (gioca, impara le regole, come si costruisce, crea il tuo). Si crea partendo da una struttura pronta: la partita appena giocata o una nuova. Pulsante **Crealo tu** in ogni partita.
- **22 piccoli corsi** su come si costruisce ogni gioco, con esempi e figure.
- **Esporta e condividi**: un riquadro in ogni strumento spiega tutti i modi di portare fuori un gioco.
- **Crea un libro** con i giochi che hai creato tu, con le pagine da ritagliare e la pagina del copyright; avvisi per Amazon KDP. Nella guida: come creare, regalare e vendere un libretto, con le regole di KDP verificate.
- **Enigmi celebri**: dieci enigmi famosi risolti e spiegati, e sette problemi ancora aperti, con piccoli laboratori.
- **Telefono**: menu compatto, pulsanti più grandi, ingrandimento in un solo pulsante, pulsanti inattivi più leggibili.
- Verifica documentata in `VERIFICA-3.12.md` (nei sorgenti).

## Versione 3.11 (4 novembre 2026)
- **Crittografato**: corretta la causa dei rari casi in cui la partita non si creava (schemi troppo difficili da riempire, pochi tentativi, troppo poche lettere date). Ora ogni livello si crea in meno di 4 secondi, con la soluzione unica verificata.
- **Parole a incastro** molto più veloci ai livelli alti (al massimo circa 4 secondi). **Hexadoku**: niente più partite mancanti con alcuni semi; Esperto più rapido.
- **Web Worker** finalmente attivo (un controllo sbagliato lo escludeva sempre): durante i calcoli lunghi la pagina resta utilizzabile. Se il browser non permette il Worker, si calcola nella pagina, che può fermarsi per qualche secondo.
- **Stampa** da Gioca corretta per "Che cosa manca?", Labirinto, Tangram e Problemi di matto; "Mostra la soluzione" funziona anche in questi giochi.
- Verifica completa documentata in `VERIFICA-3.11.md` (nei sorgenti), con nuove prove indipendenti dell'unicità anche per crittografato e parole a incastro.

## Versione 3.10 (4 novembre 2026)
- **Tutte le partite sono nuove**: eliminate le raccolte pronte. Suguru (nuovo generatore che costruisce insieme regioni e numeri: un 10×10 in meno di un secondo), parole a incastro 11×11 e 13×13, problemi di matto in 1, 2 e 3 (nuovo generatore con ricerca del matto più veloce) ed Hexadoku si creano ogni volta da zero, con la soluzione unica verificata.
- **Web Worker**: le partite di Gioca, le griglie di Crea (Futoshiki, Suguru, Numbrix, Hexadoku) e i giochi di "Crea un libro" si preparano in un processo separato e mostrano l'attesa. Se il browser non lo permette, si calcola come prima. (Correzione: per un errore il Worker entrava in funzione solo dalla 3.11.)
- **Demenza e difficoltà cognitive**: nuova sezione nella guida (che cosa dicono gli studi, con le fonti Cochrane; consigli pratici) e nuovo profilo di accessibilità **Con calma** (tutto grande, contrasto alto, niente animazioni, niente tempo, solo i livelli Principiante e Facile). Nuove impostazioni: "Non mostrare il tempo" e "Solo i livelli facili".

## Versione 3.9 (4 novembre 2026)
- **Accessibilità da tastiera e con il lettore di schermo** in tutti i giochi con caselle, tessere o carte: frecce per spostarsi, annuncio della posizione e del contenuto, Invio per scegliere, numeri e lettere da tastiera; labirinto con le frecce.
- **Finestre accessibili** (istruzioni, vittoria, promozione negli scacchi): il Tab resta dentro, Esc chiude, il cursore torna dove era.
- Hexadoku più veloce (in seguito, nella 3.10, generato sempre da zero).
- Gli script di costruzione funzionano in qualsiasi cartella; istruzioni per eseguire i test in `tests/LEGGIMI-test.md`.

## Versione 3.8 (4 novembre 2026)
- **Quattro nuovi rompicapi, in Crea e in Gioca**: Futoshiki (con i segni maggiore/minore), Suguru (le regioni si possono disegnare a mano), Numbrix (il percorso si può disegnare a mano), Hexadoku 16×16. Soluzione unica sempre verificata; pulsante "Indizi minimi".
- **Scacchi**: partita contro il computer in 5 livelli (motore verificato con i conteggi di riferimento "perft"), problemi di matto in 1, 2 e 3 con prima mossa unica verificata, mini-corso di 11 lezioni con esercizi, strumento per comporre e stampare problemi di matto.
- **Linee libere**: disegno meditativo in cinque fasi ispirato alla neurografica (nome descrittivo: "neurografica" è un marchio registrato), con riempimento delle zone a un tocco. Nessuno studio controllato: lo diciamo apertamente.
- **Crea un libro**: scegli giochi, quantità e livelli; l'app li crea, li verifica e li impagina (frontespizio, introduzione, indice, un gioco per pagina, numeri di pagina, soluzioni) nei formati A4, 8,5×11 e 6×9 pollici per Amazon KDP.
- **Memory a terne** (tre carte uguali), anche nel livello Esperto di Gioca.
- Gioca ora ha 22 giochi divisi in famiglie (Numeri, Parole, Logica e spazio, Memoria e attenzione).
- Corretto: la stampa di un sudoku condiviso con un link si bloccava.

## Versione 3.7 (4 novembre 2026)
- **Parole a incastro** (nuovo, Crea e Gioca): schema senza definizioni con l'elenco delle parole; l'app verifica che la soluzione sia una sola e sceglie le parole di partenza. In Gioca da 5×5 a 13×13 (i 13×13 da una raccolta di schemi verificati).
- **Labirinto in Gioca**: da 8×8 a 35×35, con corridoi lunghi ai livelli alti.
- **Tangram in Gioca**: sagome generate all'infinito, pezzi che si agganciano, tangram doppio da 14 pezzi. In Crea: tangram doppio e "Proponi una figura".
- **Pentamini** (nuovo, Crea e Gioca): disegni una forma e l'app trova i pezzi e conta le soluzioni; in Gioca rettangoli da 3 a 12 pezzi, fino al 3×20 (solo 2 soluzioni).
- **Nuova famiglia Memoria e attenzione** in Crea: Memory, Che cosa manca?, Sequenze e Blocchi di Corsi con materiali da stampare per chi conduce.
- Dizionario più pulito nei giochi generati: niente troncamenti (VIEN, SCAL) né sigle.

## Versione 3.6 (3 novembre 2026)
- **Mahjong a livelli**: nuove disposizioni (Croce 72, Fortezza 128, Grande muraglia 288), forme nuove generate all'infinito (da 36 a 288 tessere), doppio mazzo, quattro difficoltà di distribuzione (Rilassata, Normale, Con trappole, Diabolica) misurate simulando molte partite: con la Diabolica chi gioca a caso vince circa 1 volta su 10, con la Rilassata circa 2 su 3. Ai livelli alti suggerimenti e rimescolate sono limitati.
- **Tre nuovi giochi di memoria** in Gioca, 5 livelli ciascuno: Che cosa manca? (gioco di Kim), Sequenze (colori con forme, adatte anche al daltonismo), Blocchi di Corsi (memoria dello spazio, con livello all'indietro).

## Versione 3.5 (3 novembre 2026)
- **Enigma logico molto più ricco**: fino a 6 persone e 5 caratteristiche, livello Esperto con indizi nuovi ("A oppure B, ma non tutte e due", "non abita accanto", "tra X e Y c'è esattamente una casa", confronti numerici come "ha 20 anni più di"); ogni tema ha una caratteristica numerica (età, orario). Unicità della soluzione verificata da un risolutore a vincoli. In Gioca il livello Esperto è un 6×4 con indizi sottili e numeri.
- **Profilo nascosto** (nuovo, famiglia Squadra): scenari sempre nuovi in 5 ambientazioni (responsabile, casa, fornitore, gita, progetto), da 3 a 6 partecipanti, 3 livelli. Ognuno ha informazioni che gli altri non hanno; l'app verifica che ogni scheda da sola porti alla scelta sbagliata e che con tutte le informazioni vinca un'altra opzione. Copione con soluzione, punteggi e debriefing (Stasser e Titus, 1985).
- **Decisione per consenso**: 8 situazioni pronte; ogni volta 8 elementi scelti su 12, per varianti sempre diverse.

## Versione 3.4 (3 novembre 2026)
- Nuova sezione **Gioca**: partite sempre nuove e verificate in 5 livelli (Principiante, Facile, Medio, Difficile, Esperto) per sudoku, Kakuro, Ponti, enigma logico, Mahjong, crucipixel, memory, crucipuzzle e crittografato; giochi del giorno uguali per tutti; statistiche (partite vinte, tempo migliore, giorni di fila) solo sul dispositivo.

## Versione 3.3 (3 novembre 2026)
- "Come si gioca" in tutti i 25 giochi: regole in parole semplici, esempio risolto passo passo con immagini (sudoku, binario, Kakuro, Ponti, enigma logico, crucipixel, crittografato, quadrati magici, Mahjong, crucipuzzle, rebus), "Come si crea"; lettura ad alta voce. Nei giochi ricevuti con un link si apre da sola la prima volta.

## Versione 3.2 (2 novembre 2026)
- Raccolta di 28 disegni a colori originali (senza diritti), usata da memory e trova le differenze
- Memory rifatto: disegni, parole, numeri o foto proprie; coppie uguali, disegno e nome, cifra e quantità, operazione e risultato, coppie libere; riempimento automatico; link a siti di foto gratuite; si gioca anche sullo schermo
- Trova le differenze rifatto: scena composta con la raccolta di disegni o con una propria foto; nella copia si tolgono, aggiungono, spostano, ingrandiscono, specchiano o ricolorano gli elementi, e sulle foto si può coprire una zona
- Unisci i puntini rifatto: prima la figura (a mano libera, a linee dritte o ricalcando una foto), poi l'app distribuisce da 8 a 300 puntini lungo il contorno, tenendo gli spigoli; numeri posizionati fuori dalla figura; stellina dove si alza la matita
- Disegno a motivi: galleria di 22 motivi in tre passaggi, ricalco a matita leggera nei riquadri (anche in stampa), strumenti linea dritta, cerchio e punto

## Versione 3.1 (2 novembre 2026)
- Ingrandimento del foglio in tutti i giochi (fino al 400%), con il tasto Sposta per scorrere con il dito e lo Schermo intero
- Labirinti: nuova casella "Evidenzia le celle ancora chiuse", aggiornata mentre lavori

## Versione 3.0 (1° novembre 2026) – versione completa
Venticinque strumenti. Novità rispetto alla 2.1:
- **Come si usa**: guida completa dentro l'app (creare, salvare, stampare e fare un PDF, condividere, installare sul telefono, accessibilità, che cosa dicono gli studi, giochi di squadra, privacy, domande frequenti)
- **Ponti (Hashi)**: disegni isole e ponti, l'app scrive i numeri e verifica la soluzione unica; schemi proposti fino a 13×13; si gioca anche sullo schermo
- **Cruciverba crittografato**: numeri al posto delle lettere, dal proprio cruciverba a schema o da uno nuovo creato con il dizionario; lettere date scelte al minimo con soluzione unica verificata; si gioca anche sullo schermo

## Versione 2.1 (1° novembre 2026)
**Condividi da giocare**: in sudoku, Mahjong, cruciverba a schema e libero, crucipuzzle, enigma logico, Kakuro, crucipixel e anagrammi c'è il pulsante "Crea il link da giocare". Il gioco viaggia dentro il link (compresso): chi lo apre lo trova pronto, senza installare niente e senza account, e può risolverlo sullo schermo (con Controlla, Annulla, soluzione su richiesta, stampa). I progressi restano salvati sul suo dispositivo. Il link si può copiare, inviare o trasformare in QR code (generato dentro l'app, anche senza connessione; libreria qrcode-generator di Kazuhiko Arase, licenza MIT).

**Difficoltà più alta**: sudoku livello Esperto (schemi minimi, spesso oltre le tecniche di base), crucipixel fino a 30×30, crucipuzzle fino a 20×20.

## Versione 2.0 (1° novembre 2026)
Ventitré strumenti. Novità rispetto alla 1.0:

**Dizionario italiano integrato** (oltre 180.000 parole comuni più 520.000 forme flesse e rare, cartella `dizionario/`, caricato solo quando serve e poi disponibile anche senza connessione)
- Cruciverba a schema: schema classico con caselle nere simmetriche (5×5 fino a 15×15), parole proposte per ogni riga, completamento automatico delle caselle vuote, definizioni scritte da te, controllo delle parole
- Anagrammi: il dizionario scopre gli anagrammi doppi (ROSA/ORSA) e propone parole adatte
- Ruota di lettere: tutte le parole nascoste nelle lettere di una parola lunga

**Nuovi giochi**
- Mahjong solitario: 4 disposizioni (tra cui la Tartaruga da 144 tessere), costruzione della propria disposizione strato per strato, partite sempre risolvibili, suggerimenti, rimescolo, tessere facili (numeri e colori grandi), 144 tessere da stampare e ritagliare
- Enigma logico: indizi generati con soluzione unica e nessun indizio superfluo, tre temi modificabili, griglia di ragionamento
- Kakuro: forma disegnata da te, numeri e somme trovati dall'app con soluzione unica verificata

**Sudoku avanzato**: varianti diagonale e irregolare, livello stimato in base alle tecniche necessarie (candidato unico, posto unico, incroci, coppie, X-wing), aiuto simmetrico a togliere i simboli fino al livello scelto, gioco sullo schermo con note a matita

**Squadra e team building** (copione per chi conduce, tempi, debriefing strutturato in tre fasi)
- Indizi divisi: l'enigma logico diviso tra 2–6 persone; ogni indizio è indispensabile
- Quadrati spezzati: pezzi sempre nuovi, risolvibilità e trappole verificate, buste A–E da stampare in scala reale
- Decisione per consenso: schede individuali e di gruppo, calcolo dell'accordo e della sinergia

Il dizionario proviene dalle «Liste di parole italiane» di Francesco Napoletano (https://github.com/napolux/paroleitaliane, licenza MIT): vedi `dizionario/LICENZA.txt`.

## Versione 1.0 (1° novembre 2026)
Sedici strumenti, uno per ogni gioco del corso. In ognuno: Controlla, Annulla e Ripeti, istruzioni passo passo (anche lette ad alta voce), titolo e dedica, salvataggio, stampa con la soluzione su una pagina a parte.

**Disegno e spazio**
- Labirinti: griglie da 5×5 a 40×40, controllo di strada, vicoli ciechi, zone chiuse e anelli, suggerimenti
- Mandala: simmetria da 4 a 32 spicchi, specchio, linee ammorbidite
- Disegno meditativo a motivi: 1, 4 o 9 riquadri, linee guida a matita, raccolta di 6 motivi in tre passaggi
- Trova le differenze: disegni la scena, l'app la copia, tu cambi i particolari; soluzione cerchiata
- Unisci i puntini: numerazione automatica, controllo dei punti troppo vicini, numeri grandi
- Tangram: sette pezzi da spostare, ruotare e capovolgere; stampa della sagoma e dei pezzi da ritagliare
- Memory: carte con parole, disegni o foto proprie; stampa fronte e retro

**Parole**
- Cruciverba: le tue parole e definizioni, incastro automatico, numerazione, caselle nere facoltative
- Rebus: pezzi con lettere e 16 disegni semplici, controllo della lettura
- Crucipuzzle: griglie da 8×8 a 15×15, diagonali e parole al contrario facoltative, frase chiave
- Anagrammi e indovinelli: foglio pulito, risposte a parte

**Numeri e logica**
- Sudoku e binario: 4×4, 6×6, 9×9 (binario 4, 6, 8); numeri o forme colorate; controllo della soluzione unica e del livello
- Crucipixel: da 5×5 a 20×20, numeri a margine automatici, controllo che il disegno si ritrovi ragionando
- Quadrati magici: metodo passo passo (lati 3, 4, 5, 7), modo libero, varianti che restano magiche
- Percorso numerato: da 10 a 100 caselle, caselle speciali, controllo dei giri senza fine, dado e pedine da ritagliare
- Dama da stampare: 8×8 e 10×10, stile a contrasto forte o blu e giallo, pedine riconoscibili senza colori

**Sempre**
- I miei lavori: salvataggio, duplica, elimina, esporta e importa (anche come testo)
- Accessibilità: profili pronti, testo grande, contrasto alto, modalità mani tremanti, nessuna animazione, lettura ad alta voce
- Funziona senza connessione dopo la prima apertura; nessun dato lascia il dispositivo

## Come pubblicarla su GitHub Pages
Attenzione: se si rinomina il repository `attivamente`, GitHub **non** reindirizza il vecchio indirizzo della pagina, e i QR e i link già diffusi smetterebbero di funzionare. Per questo:
1. **Crea un nuovo repository pubblico** chiamato `giocogonia` e carica tutti i file di questa cartella, compresa la cartella `dizionario` (index.html, sw.js, manifest.webmanifest, icon.svg, LEGGIMI.md, VERIFICA-3.61.md, dizionario/).
2. In Settings → Pages scegli "Deploy from a branch", ramo `main`, cartella `/ (root)`, e salva. Dopo un paio di minuti l'app è online a `https://NOMEUTENTE.github.io/giocogonia/`.
3. **Nel vecchio repository `attivamente`** cancella i file dell'app e carica solo i due file della cartella `vecchio-indirizzo` (index.html e sw.js). Chi apre il vecchio indirizzo, o un vecchio link di gioco, viene portato alla nuova app; le copie salvate della vecchia app vengono cancellate dai dispositivi, quelle di Giocogonia no.
4. Crea il nuovo QR code dall'indirizzo `https://NOMEUTENTE.github.io/giocogonia/`.
