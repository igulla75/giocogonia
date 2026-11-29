# Verifica della versione 3.58 (29 novembre 2026)

## Che cosa cambia
- **La dama si gioca sullo schermo.** In Gioca, nella famiglia «Logica e spazio», c'è la voce Dama: la dama italiana a 8×8.
  - Si gioca contro il computer, in cinque livelli: sbaglia spesso, sbaglia ogni tanto, vede 2 mosse, vede 4 mosse, vede 6 mosse.
  - Oppure si gioca in due sullo stesso schermo, scegliendo «Un'altra persona».
- **Come si gioca.**
  - Si tocca una pedina: i pallini mostrano dove può andare.
  - Nelle prese di più pezzi si tocca una casella dopo l'altra; i pezzi già saltati sono segnati con una croce rossa.
  - Quando mangiare è obbligatorio, le pedine che possono farlo sono cerchiate di giallo.
  - Il computer gioca con il nero e risponde da solo.
  - Annulla torna indietro di una mossa tua e una sua.
  - La partita lasciata a metà si riprende anche dopo aver chiuso l'app.
  - «Stampa» stampa la posizione e l'elenco delle mosse.
- **Regole** (Federazione Italiana Dama, come nella dama da stampare):
  - la pedina va solo in avanti e non mangia la dama; mangiare è obbligatorio;
  - fra più prese: quella con più pezzi; a parità deve mangiare la dama; poi quella con più dame; poi quella che incontra prima una dama.
- **Patta (regola scelta per l'app):** la stessa posizione per la terza volta, oppure 40 mosse per parte senza muovere pedine né mangiare.
- **Percorso «Gioca, impara, crea» per la dama.**
  - Contiene le regole, quattro lezioni e il passo «Crea il tuo», che apre la damiera da stampare.
  - In Crea, la dama da stampare ha il pulsante «Gioca sullo schermo».
  - I giochi con un percorso passano da 32 a 33.
- **Scacchi in due sullo stesso schermo.** La presentazione degli scacchi diceva già «oppure a due, sullo stesso schermo», ma quel modo di gioco non esisteva: era un'affermazione falsa dell'app. Ora si sceglie «Un'altra persona». A fine partita compare chi ha vinto, il bianco o il nero.
- **Modifiche tecniche:**
  - cache v78;
  - il motore della dama è nell'elenco dei motori dell'app (`AM.cores.DamaCore`), come quello degli scacchi;
  - i link «gioca» ricevuti per la dama sono controllati (solo livello e seme);
  - tutte le modifiche sono applicate dallo script `patch358.py` alla copia della 3.57.

## Che cosa ho controllato
- **Il motore delle regole contro un secondo programma indipendente.** Ho scritto le regole una seconda volta, in Python (`ref.py`), senza guardare il primo programma. Sulle stesse 4000 posizioni a caso, di cui 1800 con prese, i due programmi hanno dato 0 differenze nell'elenco delle mosse permesse.
- **I livelli sono in ordine.** Il computer ha giocato contro sé stesso (`torneo.js`, 6 partite per incontro):

  | Bianco | Nero | Risultato |
  |---|---|---|
  | livello 4 | livello 0 | il livello 4 vince 5 volte, 1 patta |
  | livello 0 | livello 4 | il livello 4 vince 6 volte |
  | livello 3 | livello 1 | il livello 3 vince 4 volte, 2 patte |

- **Nell'app, con Chrome senza interfaccia:**
  - `t358a.js`: una partita intera contro il computer (finita con la vittoria del nero), poi Annulla e una partita in due; 0 errori.
  - `t358b.js`, presa di due pezzi passo passo (b3×d5×f7): dopo il primo tocco c'è un solo pallino, dopo il secondo il pezzo saltato è segnato.
  - `t358b.js`, regola «a parità deve mangiare la dama»: è cerchiata solo la dama. Toccando la pedina, che potrebbe mangiare anche lei un pezzo, compare l'avviso.
  - `t358b.js`: la partita si riprende dopo aver ricaricato la pagina; le pagine Impara e Crea contengono i collegamenti giusti.
  - `t358c.js`: al livello più forte la risposta più lenta del computer è stata di 176 ms. Ho misurato solo le prime 8 mosse.
  - `t358d.js`, scacchi in due: il «matto dell'imbecille» (f3 e5 g4 Dh4#) dà «Scacco matto: ha vinto il nero». Annulla funziona; tornando a «Il computer» il nero risponde da solo.
  - `t358e.js`, Stampa: 0 errori.
  - `t358f.js`: «Guarda un esempio passo passo» e «Fai l'esercizio» funzionano.
  - `t358g.js`, telefono (390 px, tocco vero): la damiera sta nello schermo, le caselle sono larghe 39 px e la partita funziona.
  - `t358h.js`: una partita in due finisce con «Ha vinto il bianco.».
- **Tutta l'app** (`t2.js`): 166 pagine aperte, cioè le 161 di prima più le 5 della dama, 0 errori. Un primo passaggio aveva trovato un errore: «Stampa» nella dama disegnava una damiera vuota con misure sbagliate. L'ho corretto e il secondo passaggio è pulito.
- **Aggiornamento** (`tup58.js`): un dispositivo con la 3.57 passa alla 3.58 (cache v77 → v78). Senza connessione la dama sullo schermo funziona e il dizionario è disponibile.

## Che cosa resta
- **La regola della patta è dell'app.**
  - La ripetizione per la terza volta è citata dalle fonti generali (Wikipedia).
  - Il conteggio delle 40 mosse viene dal regolamento FID.
  - Il regolamento completo dei tornei FID ha dettagli in più che l'app non applica, come gli arbitri e il tempo.
- **Il computer non conosce le aperture e non ha una «biblioteca» dei finali.** Al livello più forte gioca bene ma non come un campione. È voluto: l'app è un gioco, non un programma da torneo.
- **Le prove sono su Chrome**, per computer e con schermo da telefono simulato. Non ho provato su un telefono vero né su Safari.
- **Il libro.** Il capitolo 11, §11.4, parla degli scacchi «in due sullo stesso schermo»: ora è vero. Il capitolo 10 (10.6 e Laboratorio 40) dice che la dama si stampa; si può aggiungere che ora si gioca anche sullo schermo.
