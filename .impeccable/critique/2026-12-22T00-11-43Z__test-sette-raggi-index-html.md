---
target: test/sette-raggi
total_score: 24
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:/home/user/scuolacontattati/test/sette-raggi/index.html"
target_fingerprint: "sha256:c3a3fa3efd6bf221380b31ce726e24ddb59965eca153689922a9842411c7a92d"
target_path: /home/user/scuolacontattati/test/sette-raggi/index.html
timestamp: 2026-12-22T00-11-43Z
slug: test-sette-raggi-index-html
---
Method: dual-agent (A: valutazione di design · B: rilevatore e browser). Pagina: test/sette-raggi, percorsa per intero a 390x844 e 1366x900, con prove a 360x640 e 320, nei due temi. Le segnalazioni P1 e P2 sono state riprodotte o lette nel sorgente prima di scriverle. Solo Chromium: nessun lettore di schermo vero, nessun iPhone.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | Barra piena appena si apre la sezione 3; risultato vecchio dopo una modifica |
| 2 | Match System / Real World | 3 | Lingua adatta agli allievi; la durata non è detta |
| 3 | User Control and Freedom | 3 | Si torna indietro, «Ricomincia» chiede conferma; manca un salto al Test 2 |
| 4 | Consistency and Standards | 2 | Lo stesso cerchio per scelta multipla e singola |
| 5 | Error Prevention | 2 | «Calcola» sempre in basso, fa da «avanti» a metà lettura |
| 6 | Recognition Rather Than Recall | 2 | Chi riapre il link non vede a che punto è |
| 7 | Flexibility and Efficiency | 2 | Nessuna scorciatoia fra Test 1, Test 2 e Dialogo |
| 8 | Aesthetic and Minimalist Design | 3 | Pulita, ma Test 2 e Dialogo sono visibili dall'arrivo |
| 9 | Error Recovery | 2 | «Sezioni viste: 3 su 3. Apri anche le altre»; esito debole a zero spunte |
| 10 | Help and Documentation | 3 | Istruzioni chiare, consegna ripetuta in ogni sezione |
| **Total** | | **24/40** | **Acceptable** |

## Design Specificity Verdict

Specifico nel risultato (fascia nel colore del raggio, motto, sette barre, coppia nel Dialogo), generico nella compilazione, in parte per scelta: i colori direbbero il raggio.
Rilevatore: 2 segnalazioni da riga di comando (Inter, scelta documentata; colore del footer, falso positivo). Nel browser: cream-palette (scelta), cramped-padding (falso, ma indica l'outline nero da tastiera sul risultato), line-length vero su alcuni paragrafi a 16px a 1366.

## Priority Issues

1. [P1] «Calcola» fa da «avanti» e porta all'esito senza leggere. Fisso in basso dalla prima affermazione, mentre il vero «avanti» è in fondo alla sezione. Tre tocchi con 3 spunte danno un esito. Al secondo tocco: «Sezioni viste: 3 su 3. Apri anche le altre prima di calcolare.» (test/test.js, gestore submit: il testo non è ricalcolato dopo pager.show). Fix: nelle sezioni 1 e 2 il pulsante fisso dice «Vai alla sezione 2/3», «Calcola» solo nella 3. /impeccable harden
2. [P1] Il risultato resta vecchio se si cambiano le spunte dopo il calcolo (gestore change: salva e aggiorna solo il conteggio). Resta vecchia anche l'immagine da condividere; ricaricando compare quello nuovo. Fix: ricalcolare, o avvisare e nascondere la condivisione. /impeccable harden
3. [P1] Chi riprende dal link riparte da y=0 con le istruzioni aperte; il Test 2 comincia oltre 10.000px sotto. Il codice chiude le istruzioni a chi ha già risposto ma le cerca dentro il pannello (panel.querySelector('details.test-intro')) e qui stanno fuori. Fix: chiuderle e mettere in alto una riga con il punto a cui si è e un link. /impeccable onboard
4. [P2] Avanzamento: un segmento è pieno appena la sezione si apre; non c'è segno di dove si è nelle 35 affermazioni; durata non detta. Fix: «Sezione 2 di 3 · 12 segnate», riempimento secondo quanto si è scorso, durata misurata su un allievo. /impeccable clarify
5. [P2] Esiti con zero o una spunta: zero dà «—», sette barre vuote e tutti i raggi; una dà un verdetto pieno e «Hai segnato 1 affermazioni». Fix: a zero solo messaggio e ritorno alle affermazioni; correggere il singolare; soglia minima da chiedere ad Anna Carla. /impeccable harden

## Persona Red Flags

- Allievo stanco sul telefono: il pulsante sotto il pollice non è quello che serve; a metà sezione non sa quanto manca; dal risultato 1 «Prosegui» è 4,5 schermate sotto.
- Persona di 65 anni poco pratica: il cerchio fa pensare a una sola risposta; può scorrere oltre «avanti» e finire nel Test 2; il riquadro della consulenza cita un pulsante che compare solo a due esiti pronti.
- Tastiera o lettore di schermo: 35 Tab prima di «avanti»; la sezione corrente non è detta nella barra; riquadro nero alto quasi 4.000px attorno al risultato dopo Invio.

## Minor Observations

Bordo dei cerchi vuoti a circa 2,2:1 (chiaro) e 2,1:1 (scuro), sotto 3:1; scroll-padding e scroll-margin si sommano (test.css:95-102); frecce nei pulsanti di sezione contro la regola del sito; testi dei risultati a 16px su computer invece di 19; a 320px una parola tocca il bordo in .raggi-tre; pulsante «avanti» scorre per circa un secondo.

## Questions to Consider

- Il Dialogo è il traguardo ma ha testi uguali per tutti: Anna Carla vuole scrivere poche righe per raggi uguali e raggi diversi?
- Il Test 2 deve essere visibile prima di aver finito il Test 1?
- Un esito con 2 spunte su 15 merita la stessa fascia di uno con 12?
