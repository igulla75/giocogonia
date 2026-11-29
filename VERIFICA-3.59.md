# Verifica della versione 3.59 (29 novembre 2026)

## Che cosa cambia
Solo correzioni: cinque problemi dell'app trovati scrivendo i capitoli 12–14 del libro. Non ci sono giochi nuovi.

1. **Indizi divisi: schede vuote.**
   - Prima: con più persone che indizi (per esempio 6 persone e 3 indizi) qualcuno riceveva una scheda vuota, ma l'avviso diceva «Qualcuno ha un solo indizio».
   - Ora: l'avviso dice quante persone non hanno nessun indizio («3 persone non hanno nessun indizio.») e suggerisce di scegliere meno persone o un enigma più grande.
   - Quando invece nessuno resta a mani vuote, l'avviso di prima («Qualcuno ha un solo indizio») resta com'era.
2. **Debriefing nei copioni dei giochi di squadra.**
   - Prima: «Il debriefing è la parte che produce l'effetto: nelle ricerche (Tannenbaum e Cerasoli, 2013) le squadre che lo fanno in modo strutturato migliorano in media del 20–25%.»
   - Ora: la meta-analisi è descritta per quello che studia, cioè attività di lavoro e di addestramento. Il testo dice anche che per esercizi come questi non ci sono studi del genere.
3. **Quadrati spezzati, presentazione.**
   - Prima: «(Bavelas, anni '50)».
   - Ora: «attribuito allo psicologo Alex Bavelas (descritto in un suo articolo del 1973 e diffuso dal manuale di Pfeiffer e Jones del 1974)».
4. **Decisione per consenso, copione.**
   - Prima: le indicazioni «sono state associate a decisioni di gruppo migliori nello studio classico di Hall e Watson (1970)».
   - Ora: le indicazioni «vengono dalla ricerca sui gruppi degli anni Settanta (per esempio Hall e Watson, 1970). Aiutano a discutere meglio, ma non garantiscono una decisione migliore.»
   - Motivo: non ho potuto leggere i dati originali dello studio, quindi l'app non gli attribuisce più un risultato.
5. **Messaggi cifrati, lezione su Polibio.**
   - Prima: Polibio «descrive una tabella di 5 righe e 5 colonne».
   - Ora: Polibio descrive l'alfabeto diviso in cinque gruppi e le torce (prima il gruppo, poi la lettera); la scacchiera 5 × 5 è lo sviluppo moderno.
   - Fonte: Polibio, Storie, libro X, 45–47.

**Modifiche tecniche:**
- versione 3.59;
- cache v79;
- tutte le modifiche sono applicate dallo script `patch359.py` alla copia della 3.58. Lo script si ferma se un testo da sostituire non si trova esattamente il numero di volte previsto.

## Che cosa ho controllato
- **Indizi divisi** (`t359c.js`): con 6 persone e 3 indizi compaiono «3 indizi, nessuno superfluo.», «3 persone non hanno nessun indizio.» e il consiglio di scegliere meno persone. Nessun errore.
- **Copioni stampati** (`t359d.js`): ho premuto «Stampa» in Quadrati spezzati, Decisione per consenso e Profilo nascosto, bloccando la finestra di stampa, e ho letto il testo della pagina.
  - In tutti e tre c'è il debriefing nuovo e non c'è più la frase «produce l'effetto».
  - In Quadrati spezzati c'è l'articolo del 1973.
  - In Decisione per consenso c'è «non garantiscono una decisione migliore».
- **Quadrati spezzati e Polibio sullo schermo** (`t359a.js`, `t359b.js`): compaiono i testi nuovi; il testo vecchio su Polibio non c'è più.
- **Tutte le pagine** (`t2.js`): 166 pagine aperte, 0 errori (`out_t2_359.txt`).
- **Aggiornamento** (`tup59.js`): un telefono con la 3.58 installata passa alla 3.59. La cache diventa v79, il dizionario resta. Senza connessione si aprono la 3.59, le regole, la dama sullo schermo e il dizionario.

## Che cosa resta incerto
- Lo studio di Hall e Watson (1970) non l'ho letto per intero: per questo il testo nuovo dice solo da dove vengono le indicazioni, senza attribuirgli un risultato.
- L'attribuzione dei Quadrati spezzati a Bavelas è quella delle fonti trovate. Non ho trovato una descrizione del gioco precedente all'articolo del 1973; potrebbe esisterne una.
- Le prove sono fatte con Chrome senza interfaccia, non su un telefono vero.
