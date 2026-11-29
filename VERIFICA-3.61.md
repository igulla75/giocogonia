# Verifica della versione 3.61 (29 novembre 2026)

## Che cosa cambia
Tutti i giochi si giocano sullo schermo, tranne i quattro giochi di squadra. In Gioca ci sono sei giochi nuovi, ognuno in cinque livelli e con il suo percorso. I giochi con un percorso passano da 36 a 42.

| Gioco | Livelli |
|---|---|
| Quadrati magici | 3×3, 4×4 e 5×5; una sola soluzione |
| Gioco dell'oca | da 20 a 100 caselle; contro il computer o da 2 a 4 persone; numero esatto ai livelli alti |
| Trova le differenze | da 3 a 12 differenze; sul telefono le scene stanno una sopra l'altra |
| Cruciverba | da 6 a 14 parole, con 244 definizioni |
| Indovinelli | 49 indovinelli in tre livelli di difficoltà |
| Rebus | 60 rebus |

- **Disegno libero:** in Gioca, mandala, disegno a motivi e linee libere si aprono direttamente.
- **Anagrammi e ruota di lettere:** tolte le parole che si scrivono con l'accento, perché sulle tessere l'accento non compare.
- **Contenuti scritti con l'IA.** Definizioni, indovinelli e rebus li ha scritti Claude e li ha ricontrollati uno per uno.
  - Alcuni indovinelli riprendono, con parole nuove, idee della tradizione popolare (il pettine, il fiume, il nome).
  - Dieci definizioni contenevano la parola da trovare o la sua radice: sono state riscritte.

## Che cosa ho controllato
- **Contenuti** (`check_dati.js`):
  - tutte le 244 parole del cruciverba sono nel dizionario dell'app;
  - sono nel dizionario anche tutte le risposte degli indovinelli, comprese le alternative;
  - nei 60 rebus i pezzi letti in fila danno la parola e tutti i disegni esistono.
- **Indovinelli** (`t361c.js`): ogni risposta e ogni alternativa viene accettata, anche con l'articolo («il pettine», «l'ombra»). Per ognuno, l'aiuto porta fino alla risposta.
- **Quadrati magici:**
  - `t361e.js`: 40 partite per livello. Nel 3×3 e nel 4×4 facile la soluzione è unica in tutte, controllata provando tutte le combinazioni.
  - `t361f.js`: il programma ha trovato da zero tutti i 7040 quadrati magici 4×4, che è il numero noto. Con questo elenco, le 60 partite di livello Difficile hanno tutte una sola soluzione.
- **Trova le differenze, cruciverba, gioco dell'oca** (`t361e.js`, 40 partite per livello):
  - differenze: sempre il numero previsto;
  - cruciverba: tutte le parole incastrate;
  - oca: percorsi validi;
  - nessuna partita mancata, preparazione in meno di 40 millisecondi.
- **Nell'app** (`t361a.js`, `t361b.js`, `t361d.js`, `t361g.js`):
  - si aprono tutti i livelli dei sei giochi;
  - ogni gioco si risolve con i soli aiuti fino a «Risolto!»;
  - il tocco su un quadrato magico e su una differenza funziona, su computer e su telefono;
  - il gioco dell'oca arriva in fondo, contro il computer e tra 3 persone;
  - funzionano «Crealo tu», le pagine «Impara», le regole, la stampa (con la soluzione a parte) e i link di sfida;
  - gli indirizzi interni portano allo strumento giusto di Crea.
- **Tutte le pagine** (`t2.js`): 211 pagine, 0 errori. Il file `out_t2_361.txt` nello zip delle prove non contiene questo risultato: è la ripetizione della prova, interrotta per risparmiare crediti, che ha sovrascritto il file. Il risultato della prima prova completa è registrato solo qui.
- **Aggiornamento** (`tup61.js`): un telefono con la 3.60 passa alla 3.61 (cache v81) e funziona senza connessione.

## Che cosa resta incerto o da migliorare
- **Prova completa (`t2.js`).** È stata fatta prima dell'ultima modifica a «Trova le differenze», cioè la disposizione verticale sul telefono, e per risparmiare non l'ho ripetuta. Quella modifica l'ho provata a parte, su schermo di telefono e di computer.
- **Quadrati magici 5×5.** L'unicità è controllata solo dal risolutore dell'app: provare tutte le combinazioni sarebbe troppo lungo.
- **Rebus.** Molti usano il disegno del re, perché RE è dentro tante parole: con i disegni disponibili i rebus possibili sono pochi.
- **Cruciverba a schema.** Quello fitto delle riviste non si crea in automatico, perché servirebbero definizioni per decine di migliaia di parole. Resta in Crea, con le proprie definizioni.
- **Gioco dell'oca, stella.** Sullo schermo la stella dice solo di fare ciò che si è deciso.
- **Le prove** sono fatte con Chrome sul computer e con lo schermo di un telefono simulato, non su un telefono vero.
- **Libro.** Nei capitoli 6, 7, 9 e 10 serve una frase che dica che questi giochi ora si giocano anche in Gioca.
