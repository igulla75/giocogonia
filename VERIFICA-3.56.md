# Verifica della versione 3.56 (28 novembre 2026)

## Che cosa cambia
Unisci i puntini **si gioca sullo schermo**. Prima si poteva solo creare il foglio e stamparlo.

### Il gioco sullo schermo
- Si toccano i punti in ordine e la linea si disegna da sola.
- Sopra il foglio è sempre scritto quale numero cercare («Ora cerca il 13», «Ora cerca l’8»). Quando il foglio è ingrandito, la scritta resta in alto sullo schermo.
- Il punto giusto si accetta anche se il tocco è un po’ fuori: 26 pixel dello schermo, 42 con «Mani tremanti». Il punto giusto vince anche quando un altro punto è più vicino al dito.
- Se si tocca un altro numero non succede niente: il punto toccato si cerchia di rosso e un messaggio dice quale numero è («Questo è il 6: cerca l’1»).
- Dove c’è la stellina la linea riparte da quel punto. Le parti chiuse si chiudono da sole quando sono finite.
- Comandi: Controlla, Annulla, «Aiuto: una mossa» (unisce il punto dopo e lo cerchia), «Mostra il disegno» / «Riprendi la partita», «Torna all’inizio», Stampa, «Numeri grandi».
- La partita lasciata a metà riprende anche dopo aver ricaricato la pagina.
- Alla fine compare il disegno completo e, sotto, l’immagine da cui è nato. È l’opera d’esempio, oppure la foto scelta su questo dispositivo, solo nella stessa sessione. Un link ricevuto non può mai far comparire immagini da internet.

### In Gioca
- Nuova voce **Unisci i puntini**, nella famiglia Arte e colori, con cinque livelli: circa 30, 60, 120, 250 e fino a 500 puntini.
- Si sceglie l’immagine:
  - una propria immagine, con il tipo (disegno o incisione, foto o dipinto) e che cosa ricavare (linee o sagome);
  - oppure **l’orso di Leonardo**.
- Ai livelli bassi si tengono solo le linee più lunghe: 6, 12, 24, 50 o 100 linee al massimo, secondo il livello.

### L’orso di Leonardo
- La punta d’argento è troppo tenue: la ricerca automatica trovava solo pezzetti sparsi e il bordo del foglio. Ho controllato su cinque livelli: l’orso non si riconosceva.
- Per questo le linee dell’esempio (contorno, zampa alzata, studio di zampa, zampa lontana, tre ciuffi di pelo, bocca, occhio) sono state **ricalcate punto per punto, con l’aiuto dell’IA**, guardando il disegno ingrandito con una griglia di coordinate.
- Il ricalco è stato poi sovrapposto all’originale per controllarlo e ammorbidito con una curva di Catmull-Rom.
- L’app lo dice sotto l’immagine d’esempio.

### In Crea
Nella fase dei puntini ci sono tre pulsanti nuovi:
- «Gioca sullo schermo»;
- «Crea il link da giocare», che compare da solo come negli altri giochi;
- «Usa l’orso di Leonardo», che mette l’orso sotto il foglio, con i puntini sugli angoli.

### Percorso e altre modifiche
- **Percorso «Gioca, impara, crea»** per Unisci i puntini: piccolo corso in quattro lezioni. «Crealo tu» porta in Crea il foglio appena giocato.
- **Corretto un difetto che c’era già:** nel percorso di Colorare con i numeri, «Parti da una partita nuova» non faceva nulla e diceva «Riprova». Ora, per Colorare e Unisci i puntini, apre lo strumento, dove si sceglie l’immagine.
- **Numeri senza sovrapposizioni:** in Crea, nella stampa e nel gioco, ogni numero prova più posizioni intorno al suo punto e prende la prima che non copre un altro numero o un altro punto.
- **Distanze fra i punti:**
  - con più di 120 punti due numeri possono stare più vicini, perché sono scritti più piccoli: 22 unità su 1000, e 18 oltre i 300 (prima sempre 28);
  - con «Numeri grandi» i punti consecutivi stanno ad almeno 44 unità, perché i numeri grandi non si attacchino («45» invece di «4» e «5»).
- **Ricerca delle linee:** guarda solo dentro l’immagine. Il bordo della foto, più scuro del bianco intorno, non diventa più una linea.
- **Link ricevuti:** controllo di forma e di coerenza per i fogli da giocare: da 3 a 500 punti, parti in ordine, avanzamento dentro i limiti.

## Prove (Chrome, con l’app servita come su GitHub Pages)

### Gioca, disegno d’esempio, cinque livelli
| Livello | Puntini | Parti | Tempo di preparazione |
|---|---|---|---|
| Principiante | 26 | 2 | 0,9 s |
| Facile | 55 | 3 | 0,9 s |
| Medio | 120 | 6 | 0,9 s |
| Difficile | 160 | 8 | 1,2 s |
| Esperto | 196 | 9 | 1,2 s |

L’Esperto si ferma sotto i 500 perché l’orso ricalcato ha poche linee: dove la linea è dritta bastano pochi punti.

### Gioca con immagini proprie (disegnate per la prova)
- Pesce a tratto, Esperto: 154 puntini.
- «Dipinto», Difficile: 84 puntini.
- Gatto con le sagome, Medio: 119 puntini.
- Pesce, Principiante: 25 puntini.
- Ogni immagine si prepara in circa 0,2–0,45 secondi.

### Partita completa (Principiante)
- Tocco sbagliato: rifiutato, con il messaggio giusto.
- Tocco sul punto 1: accettato. Tocco un po’ fuori dal punto 2: accettato.
- Annulla torna indietro di un punto. Aiuto unisce il punto dopo.
- Dopo aver ricaricato la pagina la partita riprende dal punto 12.
- All’ultimo punto compaiono la finestra «Risolto!», il disegno completo e l’immagine dell’opera.

### Telefono (390 × 844, tocchi veri)
- Foglio di 500 punti ricevuto con un link, ingrandito al 300%: ogni tocco viene accettato.
- Ingrandimento e posizione restano fermi dopo ogni tocco, e la scritta «Ora cerca…» resta in alto.
- Aggiornare il foglio di 500 punti richiede 4–6 millisecondi; la pagina ha circa 1070 elementi.
- La pagina non esce di lato.

### Crea, stampa, link
- **Crea:** «Usa l’orso di Leonardo» porta l’orso nella fase dei puntini; «Gioca sullo schermo» apre il gioco con lo stesso foglio.
- **Stampa durante la partita:** foglio con tutti i punti e pagina della soluzione. «Mostra il disegno» e «Riprendi la partita» funzionano.
- **Link rovinati o malevoli, tutti rifiutati con il messaggio di sempre:**
  - un solo punto;
  - parte che comincia oltre l’ultimo punto;
  - avanzamento oltre la fine;
  - testo al posto di un numero.
- **Link con un titolo malevolo** (`<img onerror>`): mostrato come testo, nessun codice eseguito.
- **Link con un indirizzo di un’immagine esterna:** nessuna immagine caricata, 0 richieste esterne.

### Aggiornamento e uso senza connessione
- **Da 3.55 a 3.56:** la cache passa da v75 a v76.
- **Senza connessione:**
  - l’app si apre in 3.56;
  - Unisci i puntini si gioca con l’orso;
  - il dizionario funziona.

### Prove di regressione
| Prova | Risultato |
|---|---|
| t2: tutti i 32 giochi a tutti i livelli (161 pagine) | 0 errori, nessun «NaN» o «undefined» |
| t3: testo malevolo in tutti i giochi con partite già pronte (30) | 0 XSS, 0 richieste esterne, 0 errori |
| t5, t6, t10, t13, t21 | 0 errori |
| t12: navigazione fra lezioni | eseguita, nessun errore segnalato |
| t22: pentamini | 40 prove, 0 rifiuti |
| t25 | 0 rifiuti, 0 errori |
| Prove della 3.55 (modo a linee e a sagome in Crea, salvataggio e ricarica) | 0 errori |

Nota: t3 esclude i giochi che partono da un’immagine (Colorare e ora Unisci i puntini), perché non hanno partite già pronte. Per Unisci i puntini le stesse prove (testi malevoli, immagini esterne) sono state fatte a parte. t3 è stata eseguita prima degli ultimi ritocchi (posizione dei numeri, distanza fra i punti, testi), che riguardano solo Unisci i puntini: le prove di Unisci i puntini e t2, t5–t25 sono state ripetute dopo.

## Che cosa non va ancora o non è stato provato
- **Tastiera e lettori di schermo:** senza mouse o dito si va avanti solo con «Aiuto: una mossa». Non c’è un vero modo di giocare da tastiera, e per chi non vede questo gioco non è adatto.
- **Molti puntini:** oltre i 300, qualche numero resta vicino a un altro. Si legge ingrandendo, ma non è perfetto.
- **«Numeri grandi» acceso in Crea** dà meno punti di quelli chiesti (per l’orso 67 invece di 80), perché i numeri grandi hanno bisogno di più spazio. Spegnendo la casella se ne ottengono di più.
- **L’immagine propria alla fine della partita** si vede solo nella stessa sessione: dopo aver ricaricato la pagina, o in un link, non c’è, per non salvare e non spedire la foto.
- **Non provati:**
  - opere vere scaricate dai musei;
  - telefoni e tablet veri (in particolare Safari su iPhone);
  - lettori di schermo.
