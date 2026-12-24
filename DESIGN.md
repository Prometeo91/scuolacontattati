---
name: Scuola ContattaTi
description: Scuola di Consapevolezza ed Alchimia a Bari — sito istituzionale
colors:
  bg: "#0d0b1a"
  gold: "#c9973a"
  gold-light: "#e8c97a"
  text: "#e8e0f0"
  text-muted: "#c4b8d0"
  text-reading: "#dcd5e6"
  surface: "rgba(255,255,255,0.04)"
  surface-hover: "rgba(255,255,255,0.07)"
  border: "rgba(201,151,58,0.18)"
  border-hover: "rgba(201,151,58,0.4)"
  band: "rgba(201,151,58,0.05)"
  oro: "#c49847"
  oro-nota: "#332105"
  oro-segno: "#c9973a"
  campo: "rgba(201,151,58,0.6)"
  on-gold: "#1a1000"
  tag-olistica: "#b49fe0"
  tag-coaching: "#7de0a0"
  ok-text: "#7de0a0"
  ko-text: "#e8a0a0"
typography:
  display:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "clamp(54px, 15.5vw, 92px)"
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  page-title:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "clamp(min(38px, 10.6vw), 5.2vw, 54px)"
    fontWeight: 500
    lineHeight: 1.06
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "clamp(32px, 5vw, 42px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "0"
  title:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "0"
  body:
    fontFamily: "'Inter', 'Inter-fallback', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "'Inter', 'Inter-fallback', system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    letterSpacing: "0"
  button:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.01em"
rounded:
  xs: "4px"
  sm: "6px"
  md: "10px"
  lg: "14px"
  lg-inner: "8px"
  pill: "999px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.bg}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.gold-light}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 2rem"
  card:
    backgroundColor: "rgba(255,255,255,0.018)"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "1.85rem"
  badge:
    backgroundColor: "rgba(201,151,58,0.12)"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: "3px 11px"
---

# Design System: Scuola ContattaTi

## Overview

**Creative North Star: "L'Alchimia Sobria"**

La Scuola ContattaTi insegna crescita interiore e Alchimia a Bari. Il sito
deve suonare caldo, profondo e professionale allo stesso tempo: parla a
persone che cercano qualcosa di serio, e che dalla grafica capiscono subito
se stanno guardando una scuola o un corso di spiritualità da vendere.

L'atmosfera la costruiscono palette, tipografia e spaziature. Il linguaggio
visivo nasce dai mockup del gioco L'Officina Sotterranea, declinati in chiave
istituzionale: fondo notturno (di pergamena nel tema chiaro), oro come unico
accento, un serif rinascimentale per i titoli. Dove il gioco può permettersi effetti, il sito resta fermo.

Anti-reference confermata: l'estetica corporate/startup, il viola-e-oro della
spiritualità commerciale, i simboli esoterici sparsi come decorazione.

**Key Characteristics:**
- Tema scuro (Officina) di default dal 24 dicembre 2026; il tema chiaro
  (Pergamena) resta di pari dignità e si sceglie dal pulsante in barra
- Un solo accento cromatico: l'oro, in due livelli
- Titoli serif, corpo sans: due famiglie in tutto
- Profondità per stratificazione e filetti, non per ombre
- Movimento breve e solo in risposta a un gesto (vedi «Motion»)

## Colors

Un accento unico su pergamena o su fondo notturno. L'oro porta gerarchia, stato e brand;
tutto il resto è neutro. Ogni colore esiste come coppia scuro/chiaro in
variabili CSS: nessun colore va scritto a mano in una regola singola.

### Primary — Oro

- **Oro Fucina** (`#c9973a`, `--gold`): bordi attivi, icone, frecce, segni
  d'elenco, fondo della CTA piena nel tema scuro.
- **Oro Chiaro** (`#e8c97a`, `--gold-light`): testo di ciò che si tocca (link,
  «Leggi tutto», domande delle FAQ, pulsanti fantasma).

Nel tema chiaro la coppia si scurisce per superare il contrasto AA su fondo
avorio: `--gold: #816018`, `--gold-light: #7d5b1c`, più `--gold-deep: #6b4f18`
per i casi ad alto contrasto. Il tema chiaro ha quindi **tre** livelli d'oro,
lo scuro due.

### Oro pieno

Dal 22 dicembre 2026 (`/impeccable colorize`, variante A scelta da Fabio su
mockup). Scurito quanto basta per leggersi come testo, l'oro del tema chiaro
sembra marrone: l'oro vero si vede solo come **fondo**, con l'inchiostro sopra.
È lo stesso della spirale.

- `--oro` (= `--s0`: `#c49847` scuro, `#e0bb69` chiaro): il fondo. Ci si scrive
  in `--s-ink`; righe secondarie in `--oro-nota` (`#332105` / `#473009`). Nel
  chiaro lo prende anche la barra in alto, finché si vede la prima schermata.
- `--oro-segno` (`#c9973a` / `#a47927`): segni grandi, da 24px in su, e bordi
  dell'oro pieno (numeri delle 4 chiavi, lettere dell'indice degli argomenti).
  Nel chiaro sta fra 3 e 4:1, quindi non va bene per un testo.

**Dove si usa: ciò che è attuale.** La prossima lezione nel calendario (o quella
di oggi: `.adesso`, una riga sola per anno, la mette `app.js`), il numero degli
anni in corso (`.pm-year.corso .pm-num`), l'etichetta «Prossima lezione» nella
prima schermata scura, la lingua attiva. Nel tema chiaro è in oro pieno **tutta
la prima schermata**. Accanto c'è sempre anche la parola («Prossima», «In
corso»): il colore non è l'unico segno. Non si usa per decorare.

**Nelle altre pagine** (23 dicembre 2026, `/impeccable colorize`, approvato da Fabio sul
confronto prima/dopo). Nei test la risposta scelta è attuale, quindi in Pergamena è in oro
pieno: `--scelto` per il numero o la casella, `--scelta` (`#ead097`) per la scheda intera
delle frasi da spuntare. In Officina restano `--gold` e il suo velo. L'oro sulla scheda
stacca solo 1,5:1, quindi il numero scelto ha anche un bordo da 2px in `--gold` e la cifra
a 600: non toglierli. La scena dell'Enneatipo (`.oro`) usa `--scelto`. La 404 in Pergamena
è tutta in oro pieno, come la prima schermata della home. Le variabili `--scelto` e
`--scelta` stanno solo in `test/test.css`.

Sopra un'area in oro pieno l'oro scuro dei link si confonde col fondo: si
cambiano le variabili sul contenitore (vedi `[data-theme="light"] .hero` e
`.event-row.adesso`), non le singole regole.

### Neutral — Testi

- **Inchiostro Chiaro** (`#e8e0f0`, `--text`): testo primario, titoli.
- **Inchiostro Attenuato** (`#c4b8d0`, `--text-muted`): didascalie, metadati.
- **Inchiostro da Lettura** (`#dcd5e6`, `--text-reading`): paragrafi lunghi,
  un soffio sotto `--text` per non abbagliare sul fondo scuro.

Tema chiaro: `--text: #2a1f08`, `--text-muted: #5a4a3a`,
`--text-reading: #3a2c14`. Sono inchiostri caldi, non grigi freddi.

### Neutral — Superfici

- **Notte** (`#0d0b1a`, `--bg`): fondo pagina del tema scuro.
- **Pergamena** (`--bg-1: #f8f2e6`, `--bg-2: #f1e5c9`, `--bg: #f5f0e8`):
  fondo del tema chiaro, costruito come gradiente avorio caldo.
- **Velo** (`rgba(255,255,255,0.04)`, `--surface`): fondo di pulsanti e
  campi, una trasparenza e non un colore pieno.
- **Card** (`--card`): fondo di tutte le card (conduttori, eventi, contributo,
  FAQ, contatti, lezioni, libro). Nel tema scuro è uguale al Velo; in Pergamena
  è avorio pieno (`rgba(255,253,247,0.92)`). Fino al dicembre 2026 metà delle
  card usava `--surface` e in chiaro risultava grigio-beige accanto a quelle
  avorio.
- **Filetto** (`rgba(201,151,58,0.18)`, `--border`): bordo di default, oro a
  bassissima opacità. Hover: `rgba(201,151,58,0.4)`.
- **Bordo dei campi** (`--campo`: `rgba(201,151,58,0.6)` / `#a47927`): i campi del
  modulo e le caselle da 1 a 5 dei test, a 1px. Un campo si riconosce dal bordo,
  quindi serve almeno 3:1: col Filetto era a 1,5:1 in Pergamena e 1,3:1 in Officina.
- **Fascia** (`--band`): fondo a piena larghezza che scandisce il ritmo
  verticale. Nel tema scuro è una velatura (`rgba(201,151,58,0.05)`), nel
  chiaro un secondo tono pieno di pergamena (`#f3e5c5`). Dal 22 dicembre 2026
  l'alternanza è la stessa nei due temi, una sì e una no: Insegnamenti, Eventi,
  Libro, Contatti e, quando c'è, il seminario.

### Foto vere al posto degli emblemi

Fino al novembre 2026 la home aveva una ventina di emblemi generati
(incisioni in oro su carta blu notte): erano tutti dello stesso stile e
occupavano il posto delle persone. Sono stati tolti dalle 4 chiavi, dai due
pilastri di `#insegnamenti`, dalla mappa del percorso e dalla copertina del
video; in «Chi siamo» ci sono due foto di lezione. Nel dicembre 2026 sono
usciti anche il confronto fra Scuola e Percorso Individuale e i tre emblemi
delle pagine del libro. Resta un'incisione scura sola, la carrozza di
Gurdjieff: nel tema chiaro ha una cornice più definita e un'ombra che
la stacca dal fondo. **Non aggiungere nuove illustrazioni generate**: dove
serve un'immagine si usa una foto della Scuola.

### L'icona del sito

Scheda del browser, Google e schermata del telefono. Ha i colori del logo, non
quelli della pagina, perché serve a riconoscere la Scuola dove la pagina non
c'è. Nelle misure piccole il triangolo che scende è prugna `#c9559a`, quello che
sale blu `#6567d6`: sono le tinte del logo schiarite, per staccarsi sia dalle
schede scure sia da quelle bianche. Niente bordi; stella di raggio 32 e yin-yang
di raggio 16 su un disegno di 64, così i lati cadono sul bordo dei pixel.
**Non entrano nella palette del sito.** Stanno in `scripts/icone.js`, che
disegna tutti i file. Quanti dettagli entrano dipende dalla misura:

| misura | disegno |
|---|---|
| 16px | tinte piene, yin-yang senza puntini |
| oltre i 20px | con i puntini |
| da 180px | colori veri del logo, sfumature, filo rosa e bordo chiaro |
| iPhone | come sopra, su `--bg` di Officina fino ai bordi; stella a 0,92 |
| Android | come iPhone, con la stella a 0,64: alcuni telefoni mostrano solo i due terzi centrali |

### Testo selezionato

Un velo d'oro (`--gold-rgb` a 0,4) nei due temi, in tutte le pagine tranne i giochi.
Sull'oro pieno non si vedrebbe: lì è un velo bianco con il testo in `--s-ink`, e chi
aggiunge un riquadro in oro pieno lo mette nell'elenco in `style.css`. Nella scena di
un test e nella 404 i due colori della pagina si scambiano.

### Le eccezioni all'oro

Fuori dalla famiglia oro vivono poche tinte, e solo per distinguere
categorie dove l'oro non può portare la distinzione perché è già il colore
di tutto il resto: i tag di competenza dei conduttori.

- **Viola** (`--tag-olistica`: `#b49fe0` scuro, `#4a3a66` chiaro): formazione
  olistica e counseling. È anche il colore di `.badge-purple`.
- **Verde** (`--tag-coaching`: `#7de0a0` scuro, `#1f6b3a` chiaro): coaching e
  PNL. È anche il colore di `.badge-green`.

I valori del tema chiaro sono scuriti apposta: le versioni del tema scuro su
fondo pergamena scendevano a 1.28:1 e 1.78:1.

Il titolo e il sottotitolo sulla copertina del video hanno colori che non
cambiano col tema (`--on-photo` e bianco all'85%): sotto c'è una foto scura
anche in Pergamena.

Il verde di WhatsApp (`#25d366`) sul pulsante sticky non rientra qui: è un
colore di marca di terze parti, non una scelta di palette.

### Testo sopra un fondo oro

`--on-gold` (`#1a1000` scuro, `#f8f2e6` chiaro) è il colore del testo e dei
glifi quando il fondo è `--gold`: skip-link, il triangolo del play. Sopra `--oro` si usa invece `--s-ink`, uguale nei due temi. **La coppia si inverte rispetto a
tutte le altre**, perché nel tema chiaro l'oro è scuro.

### Named Rules

**La regola della coppia.** Ogni colore esiste in due varianti, scura e
chiara, entrambe definite come variabile CSS. Un colore scritto a mano dentro
una regola è un bug: al cambio tema resta indietro.

**Le trasparenze dell'oro passano dai canali.** Una tinta o un bordo d'oro
semitrasparente si scrive `rgba(var(--gold-rgb), 0.12)`, mai
`rgba(201,151,58,0.12)`. `--gold-rgb` vale `201,151,58` nel tema scuro e
`184,138,46` in Pergamena: un oro medio e non `--gold`, perché l'oro scuro a
bassa opacità su pergamena diventa color fango. Lo stesso per
`--gold-light-rgb`.

**Le tinte di base.** I colori che non cambiano col tema (bianco e nero delle
ombre, i veli sul cielo e sulla copertina del video, i bruni delle ombre e
dei bordi di Pergamena, il verde di WhatsApp, la tinta rossa del conto alla
rovescia) stanno in fondo a `:root`, quasi tutti come canali RGB:
`rgba(var(--umber-rgb), 0.07)`, `rgba(var(--bronze-rgb), 0.3)`. Quelli che
servono solo alle regole del tema chiaro (`--gold-ink`, `--bg-3`,
`--input-text`, `--tag-studio-text`) stanno in fondo al blocco
`[data-theme="light"]`. Da dicembre 2026 in `style.css` nessun colore è
scritto a mano fuori da questi due blocchi: un colore nuovo si aggiunge lì,
nella coppia scuro/chiaro se deve cambiare col tema. Lo stesso vale per i
fogli di stile propri dei test (`test/test.css`), dei giochi
(`giochi/styles.css`) e dei cinque giochi d'avventura
(`il-cammino-alchimista/rpg.css`), ognuno con le sue variabili in cima.

**L'oro nel testo vuol dire che si tocca.** Link, «Leggi tutto», domande,
pulsanti. Titoli di scheda, ruoli, prezzi, citazioni, date, etichette e occhielli
sono in `--text` o `--text-muted`. Prima del 22 dicembre 2026 su 112 testi in oro
della home 48 non si toccavano. Fanno eccezione i segni grandi (`--oro-segno`), i
titoli sulle tavole blu notte del libro e i tag di competenza dei conduttori, dove il
colore è la categoria. Dal 23 dicembre 2026 la regola vale anche nei test, nella
privacy e nella 404: «Istruzioni generali» e gli altri enneatipi sono in oro perché si
aprono, i titoli dei Raggi e dei Temperamenti nei risultati hanno il colore dell'esito, e
restano in oro i glifi degli Elementi e i numeri romani della privacy, che sono segni.
Nei giochi i titoli in oro sono rimasti.

**La regola dell'oro unico.** L'oro è l'unica famiglia d'accento. Un secondo
colore va introdotto solo se porta un'informazione che l'oro non può portare.
Le eccezioni in essere sono il viola e il verde dei tag di competenza,
descritti sopra: non se ne aggiungono altre senza deciderlo qui prima.

**Niente bianco puro.** `#ffffff` non è un fondo ammesso nel tema chiaro.

## Typography

**Display Font:** EB Garamond (fallback `EBGaramond-fallback`, Georgia, serif)
**Body Font:** Inter (fallback `Inter-fallback`, system-ui, sans-serif)

**Character:** il Garamond porta il carattere iniziatico e storico, l'Inter
tiene il corpo neutro e leggibile. Due famiglie in tutto, nessun peso oltre
il 600.

Entrambe sono self-hosted in `fonts/` come woff2 con `unicode-range` per
sottoinsieme, e hanno un fallback con metriche corrette (`size-adjust`,
`ascent-override`) per limitare il layout shift durante il caricamento. Le
misure del Garamond sono state rifatte il 24 dicembre 2026: 97% per il tondo e
90% per il corsivo, che nel Times è più largo (il 116% di prima faceva le righe
larghe un quinto più del vero). Bloccando i file dei caratteri, i titoli e la
citazione di «Chi siamo» tengono la stessa altezza. Le stesse dichiarazioni sono
in `test/test.css`, nelle due privacy e nella 404. Chi le misura in un container
Linux usa `local('Liberation Serif')`: `local('Times New Roman')` lì non c'è.
Dal 22 dicembre 2026 c'è anche il corsivo dell'Inter (400): prima il browser
inclinava da sé il tondo in ogni `<em>`. Il 700 e il 300 non sono dichiarati:
`strong` e `b` sono a 600.

**A parità di pixel il Garamond si legge più piccolo.** La sua «x» è alta 0,40
del corpo, quella dell'Inter 0,55: un Garamond a 20px occupa quanto un Inter a
15. Prima di dicembre 2026 le domande delle FAQ (Garamond 20) sembravano più
piccole delle risposte (Inter 19). Ne seguono due regole: un titolo in Garamond
sta almeno 4px sopra il testo Inter che introduce, e **nessun Garamond scende
sotto i 18px** (sotto quella misura si usa l'Inter).

### Hierarchy

- **Display** (Garamond 600, `clamp(54px, 15.5vw, 92px)`, lh 0.98, ls -0.01em):
  `h1` dell'hero, il nome della Scuola su due righe e in un solo colore.
  Uno per pagina.

I ruoli del Garamond sono variabili in cima a `style.css` (`--fs-*`; `--t-` è
già dei tempi delle animazioni). `test/test.css` ha le stesse, privacy e 404
gli stessi valori scritti a mano. Una classe nuova prende un ruolo, non un numero.

| variabile | fino a 899px | da 900px | dove |
|---|---|---|---|
| `--fs-pagina` | 34–47 | 47–54 | **Titolo di pagina** (500, lh 1.06, ls -0.005em): l'`h1` di Ispirazioni, Giochi, Argomenti, Enneagramma, test e privacy. Fino al 24 dicembre 2026 era grande quanto i titoli delle sezioni sotto (42) o aveva misure proprie. A 320px scende a 34 perché «dell'Enneagramma:» ci stia. Il libro ha la sua, 40–58 |
| `--fs-sezione` | 32–42 | 42 | **Headline** (500, lh 1.15): `.section-title` |
| `--fs-scheda`, `--fs-scheda-lunga` | 34–46, 28–38 | 46, 38 | titolo di una lezione a tutto schermo (600, lh 1.06–1.1); la seconda misura è per i titoli oltre 58 caratteri. Solo in `scheda-lezione.js` |
| `--fs-blocco` | 26–29 | 29–30 | **Titolo di blocco** (500, lh 1.2): `.blocco-titolo`, gruppi delle FAQ, «Incontri passati», nome dei conduttori, i due titoli di «Chi siamo» |
| `--fs-titolo` | 22 | 24 | **Title** (500, lh 1.25): `.card-title`, pilastri, domande delle FAQ (sul telefono `--fs-voce`, perché a 22px andavano a capo anche le più corte) |
| `--fs-voce` | 20 | 21 | **Voce d'elenco** (500): anni e lezioni del calendario, righe dei test, giochi, spirale |
| `--fs-frase` | 25–31 | 32 | **Frase in evidenza** (corsivo 400, lh 1.3): una per sezione, a tutta colonna. «Chi siamo», la montagna di `enneagramma/`, le frasi grandi del libro |
| `--fs-citazione` | 20 | 22 | **Citazione** (corsivo 400, lh 1.45–1.5): frasi delle lezioni, libro. La firma sotto è in Inter. Fa eccezione l'oracolo, dove il corpo si adatta alla lunghezza (18–34 sul telefono, 28–40 su desktop) perché la scheda resti della stessa altezza |
| `--fs-pulsante` | 18 | 18 | testo dei pulsanti |
| `--fs-chiosa` | 18 | 18 | righe brevi in Garamond: è il minimo |
| `--fs-stretto` | 16 | 17 | **Inter**, testo da leggere in mezza colonna: le due schede di «Chi siamo», pilastri, biografie, leggi e punti del libro, Karma e Dharma |
| `--fs-nota` | 14 | 15 | **Inter**, note, didascalie, ruoli, firme delle citazioni. Non la barra, il footer, le pastiglie e i pulsanti |

- **Il corpo segue la larghezza della riga** (24 dicembre 2026). A tutta colonna,
  da 900px, i paragrafi sono a 19px; in mezza colonna 19px lasciavano circa 40
  caratteri per riga, e lì si usa `--fs-stretto` (circa 48).
- **I pesi**: i titoli in Garamond sono a 500 in tutte le pagine. Il 600 resta al
  nome della Scuola, ai pulsanti, ai titoli sull'oro pieno e alla scena dei test.
- **La firma di una citazione** è una sola (tranne nel libro da sfogliare): Inter tondo 400, `--fs-nota`,
  `--text-muted`, senza trattino davanti. I titoli delle opere dentro la firma
  restano in corsivo.
- **I segni d'elenco stanno fuori dal testo**: la seconda riga comincia sotto la
  prima parola, non sotto il segno (`.pillar-list`, `.lesson-topics`).
- **La punteggiatura** è quella tipografica: apostrofo ’ (mai '), virgolette
  «» in italiano con “” per quelle interne, “” in inglese con ‘’ per quelle
  interne. Vale anche per `lezioni.js` e `data/*.js`; l'oracolo mette da sé i
  segni della lingua (`frase` in `oracolo.js`). Restano con l'apostrofo dritto i
  testi dei quindici giochi.

- **Un blocco dentro una sezione ha un titolo, non un occhiello.** Fino al
  dicembre 2026 erano occhielli da 14px, più piccoli dei titoli che
  contenevano, e `#insegnamenti` si leggeva come un blocco solo lungo sei
  schermate. Lo stesso valeva per le pagine Libro e Ispirazioni.
- **A capo**: i titoli hanno `text-wrap: balance`, i testi `pretty`. Dove una
  coppia non va divisa («3° piano», «A alla Z») si mette `&nbsp;`; email e nomi
  tecnici della privacy vanno a capo interi, non al trattino.
- **Body** (Inter 400, 16px, lh 1.7): testo corrente. I sottotitoli di
  sezione (`.section-sub`) vanno a 17px; la misura è la colonna intera
  (`--measure: var(--col)`, scelta di Fabio: vedi il commento in
  `style.css`).
- **Misure minime** (novembre 2026): testo da leggere ad almeno 16px, note
  e didascalie ad almeno 14px, etichette di competenza, badge e contatori a
  13px. Sotto restano solo i segni grafici. I
  testi lunghi sono in Inter, non in Garamond: sono le condizioni che aiutano
  anche chi è dislessico.
- **Da 900px di larghezza** i paragrafi lunghi a tutta colonna (`.body-text`, `.card-body`,
  `.faq-answer`, `.section-sub`…) sono a 19px con interlinea 1,7 e i titoli
  salgono con loro (tabella sopra): con la colonna a 900px le righe erano di
  80-100 caratteri, ora la media è 72-75.
- **Label** (Inter 500, 14px, minuscolo, senza spaziatura):
  `.section-eyebrow`, i gruppi della mappa del percorso (`.pm-group`), le
  etichette dei campi, i mesi degli eventi. **Niente maiuscolo spaziato**:
  fino al novembre 2026 queste etichette erano a 11px in maiuscolo con
  `letter-spacing` largo, ed erano fra le cose che facevano sembrare la
  pagina generata. In `style.css` non c'è più nessun `text-transform:
  uppercase`.

### La scala in pixel

Fuori dai ruoli `--fs-*` restano questi valori fissi in `style.css`, contati il
22 dicembre 2026: prima di aggiungerne uno nuovo si usa un ruolo, o il gradino
più vicino.

| px | dove |
|---|---|
| 46 | nome della Scuola sugli schermi bassi |
| 32 | numero del giorno, conto alla rovescia, comandi del lightbox |
| 25–29 | data della prossima lezione, anno aperto nella spirale, simboli dei pilastri e dell'oracolo |
| 22–24 | frase della prima schermata, giorno degli eventi, nome dei conduttori accanto alla foto piccola |
| 20 | logo, frase della prima schermata sul telefono, simboli dei comandi |
| 18–19 | paragrafi lunghi da 900px in su (19), prima schermata sui telefoni bassi (18) |
| 17 | sottotitoli di sezione, `.body-text`, `--fs-stretto` da 900px |
| 16 | ruolo **Body** |
| 15 | voci di menu, pulsanti piccoli, `--fs-nota` da 900px |
| 14 | ruolo **Label**, didascalie, note |
| 13 | tag di competenza, badge, durata del video, contatori |
| 12 | triangolini di «Leggi tutto» |
| 8–11 | segni d'elenco e ornamenti, non testo |

### Misura di lettura

`--measure: var(--col)`: **il testo riempie la colonna**, non si stringe.

È una scelta presa contro la regola tipografica corrente, che vorrebbe 65-75
caratteri per riga. Su questa pagina una misura più stretta lascia la metà
destra vuota e il testo appoggiato a sinistra, e non è l'effetto voluto: la
colonna a 900px è già la misura del sito. È stato provato a 49ch e scartato.

Se un giorno si volesse stringere, si cambia solo `--measure`. Ma attenzione
al numero: `1ch` è la larghezza dello **zero**, che in Inter vale 10,7px,
mentre il glifo medio dell'italiano corrente è 7,8. Un `ch` vale circa 1,37
caratteri reali, quindi `58ch` non fa 58 caratteri ma 79. Misurare i
caratteri sul testo renderizzato, non fidarsi dell'unità.

### Con le lettere allargate

Chi è dislessico spesso legge con lettere, parole e righe più distanti: lo fanno
i browser, le estensioni e i lettori immersivi (misure di riferimento, WCAG
1.4.12: interlinea 1,5, lettere 0,12em, parole 0,16em, 2em sotto i paragrafi).
Dal 24 dicembre 2026 da 320px in su niente esce dallo schermo o viene tagliato.
Le regole che lo permettono entrano in funzione solo quando il testo non ci sta,
quindi con le lettere normali non si vedono:

- un titolo lungo può spezzare l'ultima parola (`overflow-wrap: break-word`);
- una riga che sta insieme per scelta ha un punto in cui andare a capo
  (`flex-wrap: wrap` nella divisione dell'Enneagramma);
- nei risultati dei test il punteggio scende sotto il nome quando accanto non c'è
  posto per la parola più lunga (`.temp-more-nome`). Succede anche con le lettere
  normali sui telefoni stretti: prima il «+» usciva dal riquadro;
- una tabella scorre da sola dentro `.tabella`, e la pagina resta ferma;
- la scheda delle citazioni si alza quanto serve alla più lunga, una misura sola
  per tutte (`allarga` in `oracolo.js`);
- la tendina «Test» si sposta a sinistra se uscirebbe a destra (`app.js`);
- sul telefono il nome nella barra va su due righe e la barra si alza; nella prima
  schermata la colonna di sinistra si allarga quanto «ContattaTi».

Chi scrive `white-space: nowrap` o un'altezza fissa prova la pagina così, a 320px.

### Font features

I file in `fonts/` non contengono `onum`, `dlig` né `ss01`: chiederli non ha
effetto (erano nel CSS fino al dicembre 2026, senza che cambiasse niente). Le cifre tabellari
(`font-variant-numeric: tabular-nums`) si usano dove i numeri si incolonnano o
cambiano sul posto: badge, mesi degli eventi, contatore dell'oracolo.

### Named Rules

**La regola dell'occhiello.** `.section-eyebrow` è il piccolo testo in
minuscolo sopra un titolo di sezione (dorato fino al 22 dicembre 2026), allineato al titolo, con un
filetto sfumato solo a destra (quello a sinistra lo faceva rientrare di 48px).
Fa parte del sistema, ma si mette solo quando aggiunge un'informazione che
il titolo non dà («Programma didattico», «Ciclo base · 3 anni»): quelli che
ripetevano il titolo con altre parole («La nostra visione» sopra «Chi
siamo», «Le guide», «La Scuola in azione») sono stati tolti nel novembre
2026, e a dicembre «La pubblicazione», «Domande frequenti», «Siamo qui» e
«Riflessioni». Vale anche per il sottotitolo (`.section-sub`): se ripete il
titolo non si mette, e l'aria sotto il titolo la dà la regola
`.section-title + :is(…)` in `style.css`. Non si usa come titolo: un blocco che
ne contiene altri ha `.blocco-titolo`.

## Layout

Colonna singola centrata. `section` ha `max-width: 900px`, `margin: 0 auto` e
padding `clamp(3rem, 7vw, 5rem) 2rem`: la misura di lettura resta stretta e
il respiro verticale cresce con la viewport.

Il ritmo verticale è dato dall'alternanza tra sezioni normali e sezioni con
la fascia `--band` a piena larghezza (una sì e una no, nei due temi: chi
aggiunge una sezione rimette in fila l'alternanza). I tre filetti con il rombo
al centro (`.epigraphic-rule`) che separavano solo alcune sezioni sono stati
tolti nel dicembre 2026: il cambio di tono basta.

I breakpoint in uso sono **1024px** (navigazione), **768px** e **700px**
e **640px** (griglie a due colonne che collassano a una) e **480px** (card che
passano da riga a colonna). Non c'è un sistema di griglia astratto: ogni
sezione dichiara la propria `grid-template-columns` e il proprio collasso.

### La barra in alto

Rifatta il 23 dicembre 2026 (`/impeccable`, approvata da Fabio sulla proposta).
Tutte le regole stanno in un blocco solo di `style.css`, «LA BARRA IN ALTO», con
misure e colori in variabili `--barra-*`; il comportamento è nel blocco con lo
stesso nome in `app.js`. La barra è uguale nelle dodici pagine che la portano.

**Colore.** Nel tema chiaro, finché si vede la prima schermata della home, la
barra è dello stesso oro pieno (classe `sulla-prima`); poi diventa pergamena.
Nello scuro è sempre del colore della pagina. Il fondo è pieno, senza
trasparenza né sfocatura. Le voci sono in `--barra-nota`, quella della sezione
che si sta leggendo in `--barra-testo`: niente oro nel testo, perché qui tutto
si tocca.

**Il filo.** Una riga da 3px sul bordo inferiore dice due cose insieme: la voce
della sezione in cui ci si trova e quanto se n'è letta. Arriva fino a quella
voce e avanza sotto di essa mentre si scorre; dopo l'ultima sezione del menu
prosegue fino al bordo destro, che raggiunge in fondo alla pagina. Ha
sostituito la riga di avanzamento in cima allo schermo e la sottolineatura
della voce. Sul telefono, dove le voci non si vedono, è l'avanzamento nella
pagina; nelle altre pagine sul computer non c'è, e nella pagina del libro
resta ferma una riga sotto «Libro».

**La stella** accanto al nome è un disegno (SVG), in `--oro-segno`; sulla prima
schermata del tema chiaro è in inchiostro. È la stessa anche nei test e nella
privacy, che hanno una barra loro: fino al 24 dicembre 2026 lì era il carattere ✶,
diverso da un telefono all'altro.

**Assetti**, misurati sull'italiano, che ha le voci più lunghe:

| Larghezza | Assetto | Altezza |
|---|---|---|
| da 1380px | una riga, 24px fra le voci | 64px |
| 1250–1379px | una riga, 16px fra le voci | 64px |
| 1024–1249px | due righe: nome e strumenti sopra, voci sotto | 101px |
| fino a 1023px | nome e pulsante «Menu» | 60px, 52px col telefono in orizzontale |

A 1250px fra «Test» e «Portale Allievi» restano 23px: chi aggiunge una voce, o
ne allunga una, rimisura a 1250, 1380 e 1024 e sposta le soglie.
Le voci sono alte quanto la barra e comprendono metà dello spazio che le
separa: la più corta è larga 45px.

**Sul telefono** il menu scende sopra la pagina, senza spostarla. Le voci sono
in Garamond a 21px, la sezione in cui ci si trova porta scritto «sei qui»,
Portale, lingua e tema stanno in fondo. Tutto il menu è alto 608px con la
barra; se lo schermo è più basso scorre al suo interno. Lo chiudono il
pulsante, Esc, un tocco fuori e la scelta di una voce.

### Le distanze

Tre livelli, dal più largo al più stretto (dicembre 2026):

1. **Fra due sezioni**: `clamp(3rem, 7vw, 5rem)` sopra e sotto ognuna, senza
   eccezioni (`.section-band` aveva 5rem fissi anche sul telefono).
2. **Fra due blocchi della stessa sezione**: `--blocco`,
   `clamp(3rem, 5vw, 4rem)`. Lo usano `.blocco-titolo`, gli Eventi, i gruppi
   delle FAQ e i tre blocchi di «Chi siamo». Un blocco nuovo usa questa
   variabile, non un valore suo: prima andavano da 24 a 48px senza criterio.
3. **Dentro un blocco**: 1–1.75rem, scritti sul posto. Per questi una scala in
   variabili non c'è ancora.

Sopra un titolo c'è sempre più aria che sotto. «Leggi tutto» sta vicino al testo
che continua (da 4 a 16px): la sua area di tocco è alta 44px e porta già dell'aria con sé.

Dal 24 dicembre 2026 le stesse distanze valgono nelle sottopagine
(`/impeccable layout`):

- la distanza fra la barra e il primo testo è quella fra due sezioni anche in
  `giochi/`, nei test e nella privacy, che avevano valori loro;
- in `giochi/` le due serie sono su due colonne (`.giochi-grid-lg`): con tre
  restavano una scheda sola nell'ultima riga e le descrizioni su tre righe;
- in `ispirazioni/` il conto delle citazioni («1 / 150») sta sotto il suo
  pulsante, non sopra il titolo del quaderno;
- nella privacy, da 900px, i numeri romani stanno fuori dal margine e i titoli
  partono dal bordo del testo; l'indice si legge dall'alto in basso, una colonna alla volta;
- nei test con la scala da 1 a 5, da 760px, la domanda sta a sinistra e la scala
  a destra (260px), come il Sì/No della Mappa: le pagine dei Quattro Elementi e
  del Temperamento sono più corte di circa un quinto. Sul telefono il Sì/No riempie la scheda;
- la barra col conteggio in fondo ai test è alta 90px da 360px in su: il conteggio
  va a capo nella sua metà e il pulsante gli resta accanto.

**Le lettere dell'indice degli argomenti** (`.arg-lettere`) restano ferme sotto la
barra mentre si scorre l'elenco, che sul telefono è lungo più di 80 schermate. Fino a
899px sono una riga che si trascina di lato, con caselle da 44px; da 900px le 26
lettere stanno tutte in vista. La lettera in cui ci si trova è in oro pieno
(`aria-current`, la mette `segna` in `argomenti.js`). Da 900px il fondo della riga
c'è solo quando sotto passa l'elenco. Su un telefono in orizzontale la riga non è
ferma: con la barra coprirebbe quasi un terzo dello schermo.

**Tutto parte dal bordo dei titoli**, anche sul telefono: la scheda di Eleonora
e l'anteprima del libro erano le sole centrate, ora hanno foto e nome in testa
come i conduttori. Sotto i 480px la data degli eventi va sopra il titolo; dai
481 in su sta in una colonna fissa di 4.5rem. Restano centrate la card
dell'oracolo, le foto con didascalia e il footer.

## Elevation & Depth

Il sistema è sostanzialmente piatto. La profondità arriva da tre cose, in
quest'ordine: la trasparenza delle superfici sul fondo, il doppio filetto
delle card e un'ombra appena percettibile.

### Shadow Vocabulary

- **Ombra di card** (`--card-shadow`): `0 1px 2px rgba(0,0,0,0.25)` sul tema
  scuro. Nel tema chiaro diventa a due livelli —
  `0 1px 3px rgba(80,60,30,0.10), 0 4px 18px rgba(80,60,30,0.07)` — perché su
  fondo avorio serve più lavoro per staccare la superficie.
- **Ombra hover della card**: nel tema scuro `0 6px 20px` nero al 28% più
  `0 2px 8px` nero al 30%. Compare solo con il mouse.

### Named Rules

**Piatto a riposo.** Le superfici non hanno rilievo finché non le si tocca.
Nessun glow diffuso, nessuna ombra ambientale decorativa.

## Shapes

Scala dei raggi in variabili, con un ruolo dichiarato per ogni passo:

- `--radius-xs: 4px` — marcature e badge quadrati
- `--radius-sm: 6px` — pulsanti e controlli
- `--radius-md: 10px` — campi ed emblemi
- `--radius-lg: 14px` — card e riquadri media
- `--radius-lg-inner: 8px` — il filetto interno delle card (`lg` meno l'inset di 6px)
- `--radius-pill: 999px` — solo i tag di stato

I bordi sono sottili per scelta: `0.5px` sulle card e sui badge, `1px` sui
pulsanti ghost. Su schermi a 2x e 3x il mezzo pixel si vede, su 1x si perde;
è un compromesso accettato a favore della leggerezza.

## Components

### Card (`.glass-card`)

Il componente portante. Fondo `--card` nel tema chiaro e bianco all'1,8% nello
scuro, bordo `0.5px`
in `--border`, raggio `lg`, padding `1.85rem`. Il tratto distintivo è il
**doppio filetto**: uno pseudo-elemento `::before` con `inset: 6px`, raggio
`lg-inner` e bordo `0.5px rgba(201,151,58,0.12)`. In hover si rinforzano
entrambi i bordi e l'ombra.

### Pulsanti

- **`.btn-primary`**: fondo `--btn-bg`, testo `--btn-ink`, Garamond 600 18px,
  lh 1.4, `letter-spacing: 0.01em`, raggio `sm`, padding `0.8rem 2rem`. Hover:
  `--btn-bg-hover`. Nel tema scuro è oro; nel chiaro è inchiostro (`--text`), che
  si stacca sia dalla pergamena sia dall'oro pieno: prima era marrone. Le stesse
  variabili valgono per «Invia messaggio» e, nei loro fogli di stile, per i
  pulsanti dei test e della privacy.
- **Allineamento**: i pulsanti a fine sezione e quelli che allungano un elenco
  (`.sezione-pagina`, `.gallery-toggle`) stanno a sinistra, sul
  bordo dei titoli. Resta centrato «Un'altra ispirazione», che è il comando
  della card dell'oracolo, centrata anche lei.
- **`.btn-ghost`**: trasparente, bordo `1px --border-hover`, testo
  `--gold-light`, Garamond 500. Hover: velo `rgba(201,151,58,0.08)` e bordo
  `--gold`. `.gallery-toggle` («Mostra tutte le foto») ha lo stesso aspetto, in più
  la freccia: fino al 24 dicembre 2026 aveva un bordo più forte e col mouse si
  riempiva d'oro.
- **`.cookie-btn`** («Rifiuta» e «Accetto» del banner dei cookie): in contorno
  tutti e due, bordo `1px --campo`, Inter 500 15px. Devono restare uguali per
  misura e colore, perché rifiutare sia facile quanto accettare.

### Badge (`.badge`)

13px, peso 500, senza spaziatura, raggio `pill`, padding `3px 11px`.
Quattro varianti: `.badge-gold` (fondo oro al 12%), `.badge-muted` («Svolta»,
date da definire), `.badge-purple` e `.badge-green` (gli stessi colori dei tag
di competenza). Oggi il sito usa le prime due.

### Link

Oro, sottolineatura solo in hover.

### Aree di tocco

**Ogni comando isolato è alto almeno 44px** — anni della mappa del calendario, `summary`
di «Leggi tutto», pulsanti di galleria e oracolo, «Menu», nome della Scuola nella barra, icone
social, voci del menu del footer, bottoni del banner cookie, chiusura della
lightbox. Dove l'altezza cresce si toglie la spaziatura che la circondava
(il menu del footer ha azzerato il gap tra le righe), così la pagina non si allunga.

Due eccezioni, deliberate:

- **I link dentro una frase** (email e telefono nel footer, «Leggi
  l'informativa completa» nel banner cookie) restano alti quanto la riga:
  allargarli spezzerebbe il testo. È l'eccezione prevista da WCAG 2.5.8.
- **Il selettore di lingua** è 40×32 per metà: a 44 il tondo dorato dell'IT
  attivo diventa un cerchio e perde la forma allungata. Nei giochi, dal
  dicembre 2026, il disegno è lo stesso ma l'area che si tocca arriva a 44px
  (`.lang-pill button::after` in `giochi/styles.css`).

### Pulsanti fissi

Sul telefono (fino a 768px), dal basso: WhatsApp, Condividi e «torna su»,
che compare solo dopo uno schermo di scroll. Dal tablet in su WhatsApp è
nascosto e restano gli altri due. La colonna sul telefono è alta 180px e
sporge di 32px sulla colonna di testo (il margine della pagina è 32px, i
pulsanti stanno a 12px dal bordo).
All'apertura della home WhatsApp e Condividi non ci sono: compaiono quando il
pulsante pieno della prima schermata e i link sotto sono usciti dallo schermo
(scelta di Fabio su mockup, 22 dicembre 2026). Da lì in poi restano sempre
visibili: per qualche giorno, nell'ottobre 2026, uscivano a destra mentre si
scorreva verso il basso, e Fabio ha chiesto di tenerli fermi.
Chi vuole aggiungere un pulsante fisso sul telefono deve toglierne un altro.
Il Condividi c'è anche nel footer, come quarta icona della fila social: i
due pulsanti hanno la classe `.js-share` e ognuno mostra il proprio toast.
Quello del pulsante fisso sta alla sua sinistra: sopra c'è «torna su», che lo
copriva a metà. «Torna su» nascosto ha `visibility: hidden`, così da tastiera non
ci si ferma. Col mouse il fondo resta pieno, perché sotto passa la pagina.

### Schermi bassi

La prima schermata è stata rifatta nel novembre 2026: il nome della Scuola
in grande a sinistra, sotto il motto («Γνῶθι σεαυτόν. Conosci te stesso.») e
la frase di presentazione (`.hero-lead`); accanto, la prossima lezione
(`#hero-prossima`) senza riquadro, sotto un filetto. Nel tema chiaro il fondo è in
oro pieno (vedi «Oro pieno»), nello scuro resta il cielo. Tutto allineato a
sinistra, sulla stessa colonna del testo delle sezioni. Prima era una colonna
centrata di sei elementi, col nome in due colori.

Il pulsante pieno è uno solo, «Puoi iniziare da questa lezione: scrivici».
«Scopri il percorso» e «Contattaci» (`.hero-ctas`) sono link finché la
prossima lezione è in vista, e tornano pulsanti quando non ce n'è una in
programma. **Il pulsante pieno deve stare nella prima schermata**:

- **Da 900px di larghezza**: due colonne, presentazione a sinistra e prossima
  lezione a destra, allineate in basso. Il logo è a 128px, il doppio che sotto i
  900 (64, e 44 sul telefono): si legge la scritta dentro la stella.
- **Sotto i 900px**: una colonna, la prossima lezione sotto la presentazione.
- **Telefono in verticale fino a 700px d'altezza** (375×667, 360×640): via il
  logo, titolo a 46px, caratteri e spazi più stretti.
- **Telefono in orizzontale** (altezza fino a 500px): due colonne, senza logo.
- I pulsanti fissi WhatsApp e Condividi, sul telefono, compaiono solo quando
  `#hp-partecipa` e `.hero-ctas` sono usciti dallo schermo (guardando solo i
  link, a 360×640, 360×740 e 393×727 coprivano la fine di «scrivici»); il banner dei cookie sta in alto, sotto la
  barra, per non coprirli alla prima visita, e sotto il menu aperto
  (`z-index: 95`), altrimenti ne copriva le prime voci.

**Finita la lezione** (dalle 13:30 a mezzanotte, classe `.finita` su
`#hero-prossima`) il riquadro tiene quella di oggi: titolo al posto della data,
«5° anno, lezione 2 di 3», le lezioni dell'anno su un tratto di spirale
(`.hp-tappe`) e il pulsante pieno «Rileggi i 19 temi». I punti sono pieni per le
lezioni fatte e vuoti per le prossime, quello di oggi ha l'anello; il colore è
`--text` nel chiaro e `--oro` nello scuro. Il disegno è fermo. Fino a quattro lezioni
la data sta su una riga, da cinque in su il mese va sotto il giorno. Va misurato
anche con un titolo di tre righe («Il Cambiamento — Superare le resistenze
attraverso l'Enneagramma»): col telefono in orizzontale scende per questo a 26px.

**La data presa** (`.presa` sul link «Aggiungi al calendario»): al tocco il link
diventa il foglio di quel giorno (`.hc-foglio`, 34×36px) con due righe accanto,
dentro gli stessi 44px, così sotto non si sposta niente. Il foglio ha il colore
del link. Nel riquadro di ringraziamento la colonna è più stretta e la seconda
riga può andare a capo.

Ogni modifica alla hero va rimisurata a 360×640, 375×667, 390×844, 844×390,
768×1024, 1024×768 e 1440×900: a tutte queste misure il pulsante pieno è
dentro la prima schermata (novembre 2026).

**Il menu del telefono scorre al suo interno** quando è più alto dello schermo
(608px chiuso «Test», 836 aperto): altrimenti le ultime voci (Portale, lingua,
tema) non si raggiungerebbero.

**Tacca dell'iPhone**: il viewport è `viewport-fit=cover`, quindi il `body`
ha `padding-left/right: env(safe-area-inset-*)`. Chromium non simula la
tacca: va verificato su un iPhone vero, girato in orizzontale.

### Esito dell'invio del form

`.form-feedback` ha una coppia di variabili per tema: `--ok-bg/--ok-border/
--ok-text` e `--ko-bg/--ko-border/--ko-text`. I toni chiari del tema scuro
(`#7de0a0`, `#e8a0a0`) sull'avorio stavano sotto 2:1; nel tema chiaro si
invertono in `#14542c` e `#8f2020`, misurati a 7:1 e 6,9:1 sul tint.

Quando l'invio fallisce, il messaggio offre WhatsApp e email come **link
veri** (`.form-feedback-links`), non come numero scritto nel testo: da
telefono un numero scritto non si tocca.

Mentre il messaggio parte il pulsante tiene il suo colore e dice «Invio in
corso…», con la rotellina accanto (`.submit-btn.is-loading`). Resta raggiungibile
da tastiera: si usa `aria-disabled`, mai `disabled`. Se l'invio non riesce il fuoco
è ancora sul pulsante, e il Tab dopo porta a WhatsApp; se è da correggere un campo,
va su quello. L'avviso dice cosa è successo al messaggio (non è partito, oppure non
si sa) e cosa fare.

Quando il messaggio parte, i campi lasciano il posto a `.form-grazie`: il nome di
chi ha scritto nel ruolo `--fs-sezione`, una riga di testo e, se il messaggio
riguarda la prossima lezione, `.fg-lezione`, la lezione in oro pieno (è attuale,
quindi rientra nella regola dell'«Oro pieno»). Il blocco copia `#hero-prossima`
e ne usa le classi `.hp-*`; le variabili si cambiano sul contenitore. Il giorno
della lezione al posto di «Aggiungi al calendario» ci sono cosa portare e il
parcheggio, come nella prima schermata; a lezione finita il blocco si toglie. Il fuoco
va sul titolo e, se l'inizio del riquadro è sopra lo schermo, lo si riporta in
vista senza animazione. Il riquadro verde resta solo per il caso dei bot.

### Calendario

La lezione di oggi, o la prossima dell'anno, è una riga in oro pieno (`.adesso`).
Nessun colore semaforico (verde/rosso/giallo) per gli stati.

Ogni riga di lezione porta la classe del suo stato (`futura`, `passata`,
`in-corso`), assegnata da `app.js`:
- **passata**: riga attenuata, gemma spenta e badge «Svolta» («Held»), l'unico
  badge di stato visibile nel calendario;
- **in-corso**: gemma piena, più grande, con l'anello netto e ferma;
- **tbd** (si sa solo la data, o nemmeno quella): testi in `--text-muted`.
  Si attenua col colore e non con l'opacità, che portava il titolo oro a
  3,65:1.

Dal novembre 2026 il calendario è una mappa del percorso: un anno per riga
(`.pm-year`), con titolo e stato calcolato da `lezioni.js`; il pulsante apre
le lezioni di quell'anno. La prossima lezione sta nella prima schermata
(`#hero-prossima`), non più in un banner qui.

### Motion

I timing stanno in variabili, che sono la voce cinetica del sito:

- `--t-fast: 0.18s ease`: colore
- `--t-base: 0.25s ease`: fondo, bordo, ombra, opacità al passaggio del mouse
- `--t-move: 0.2s var(--ease-out)`: frecce, spostamenti, comparse
- `--t-press: 0.16s var(--ease-out)`: risposta alla pressione (`scale(0.97)`
  sui pulsanti, `0.96` su quelli fissi)
- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`: la curva d'uscita per ciò che
  entra o risponde a un gesto; le curve predefinite del CSS partono troppo
  piano

Le durate non si scrivono a mano: si usa una di queste variabili.

Si muove solo ciò che risponde a un gesto: tendina «Test» e locandine
entrano in 180-200ms con `@starting-style`, i pulsanti reagiscono alla
pressione. Non c'è movimento che parte da solo: la
dissolvenza d'ingresso dei blocchi (`.sr`) e lo sfondo che si muoveva
(`sfondo-respira`) sono stati tolti nel novembre 2026, e non vanno rimessi.

**Aprire e chiudere** (`fisarmonica.js`, 23 dicembre 2026): «Leggi tutto», FAQ,
anni del calendario, competenze dei conduttori, i 22 punti del libro, i tre
elenchi con «Mostra tutto» e i riquadri dei test si muovono allo stesso modo. Ciò che si apre si
srotola dal punto toccato e spinge giù il resto; ciò che si chiude ci rientra.

- Il comando toccato resta fermo sotto il dito. Se sta sotto l'elenco («Mostra
  meno») sono le righe sopra a scendere al loro posto.
- Aprire dura da 240 a 460ms secondo quanto spazio c'è da coprire sullo schermo,
  chiudere tre quarti di quel tempo, «Mostra meno» 380ms; curva `--ease-out`.
  Sono calcolate dalla distanza, e per questo non sono variabili.
- Ritoccando a metà strada si torna indietro da lì; toccando altrove la pagina
  è subito finita.
- **Solo nel calendario** l'apertura è più lenta, da 380 a 640ms: il filo scende
  lungo le lezioni e accende i segni uno dopo l'altro, e l'oro riempie da
  sinistra la riga della prossima lezione. Le altre aperture non hanno niente
  del genere, e non va aggiunto.
- Scritta, freccia e `aria-expanded` cambiano al tocco, non alla fine.
- Il più degli anni diventa meno coricando il tratto verticale (`.pm-chev`); nei
  test (`.temp-more`) il tratto si accorcia fino a sparire.
- Con «riduci movimento» il testo nuovo compare in dissolvenza (200ms) e la
  chiusura è immediata, sempre col comando fermo.
- L'altezza non si anima: la pagina si calcola una volta sola, poi si muovono
  solo `translate` e `clip-path` di ciò che si vede.

**Eccezione, solo nei test:** il risultato (`.scena` in `test/test.css`) si apre
a tutto schermo nel colore dell'esito, con un'animazione di circa tre secondi
(620ms il colore, 950ms le caselle) che parte premendo «Calcola». Nessun'altra
pagina usa questo trattamento; `--notte` e `--notte-1`…`--notte-4` servono
soltanto lì.

**Spirale dei sette anni** (`#spirale`, nella home): toccando un anno la linea
arriva fin lì e la figura si ingrandisce, da 1 a 1,9 secondi secondo la distanza
(`T` in `app.js`); le righe si aprono in `--t-giro` (0.45s). Il colore è un solo
oro in otto toni, `--s0`…`--s7`, con il testo in `--s-ink` sui primi tre e in
`--s-carta` dal quarto. Sul telefono il blocco va da bordo a bordo, dai 900px sta
nella colonna. È alto quanto serve all'anno con più testo, quindi cambiando anno la
pagina sotto sta ferma; con gli altri anni resta un po' di spazio in fondo all'elenco.

Toccando un punto l'anello gli si apre intorno in 250ms e la riga dell'anno si
allunga in 0,45s per il titolo della lezione; l'altezza è quella del titolo più
lungo dell'anno, così passando da un punto all'altro l'elenco sotto sta fermo. Il
punto si prende entro 24px (14 sul giro più interno). `.sp-nota` dice che i punti
sono lezioni.

**Spirale dei temi** (`argomenti/spirale.js`): sette giri uguali negli stessi toni
`--s0`…`--s7`, un punto per tema. Scrivendo una parola il filo parte dal primo tema
trovato e arriva all'ultimo in 0,35–1,5 secondi secondo la distanza; ogni nome si
scrive in 0,42s quando il filo passa dal suo punto. I nomi sono in Garamond a 18px,
sopra la linea nella metà alta e dentro il giro in quella bassa, così restano
diritti; dove non c'è posto resta il punto. Il tema scelto sta su un nastro pieno
(inchiostro sui toni chiari, carta sugli scuri) e il punto grande lo raggiunge in 0,42s
con le frecce. Ogni cambio parte da dove si trova il disegno: si può scrivere
senza aspettare. All'apertura è fermo, con «riduci movimento» cambia di colpo.

**Figura dell'Enneagramma** (`enneagramma/enneagramma.js`): riquadro in oro pieno `--s0` come
la spirale della home, tratti in `--s-ink`. Il dharma è una linea intera, il karma la stessa
strada al contrario in tratti sempre più corti; una freccia sul primo tratto dice il verso
anche da fermo. Toccando un numero o una direzione un punto arriva al primo numero in 0,45s
e finisce il giro in un secondo. Il numero scelto è pieno, quello a cui porta ha il bordo
doppio, gli altri il bordo sottile; gli stessi segni, linea intera e spezzata, stanno nei due
pulsanti. I numeri sono 44px e la figura arriva a 400: sul telefono il pulsante «Karma» sta
entro 550–750px dalla cima della figura, perché scegliendolo si veda la linea cambiare.
All'apertura è ferma, con «riduci movimento» cambia di colpo.

**Racconto dell'Enneagramma** (`.rc`, stesso file): una figura sola accompagna i nove
racconti. L'arco in `--oro-segno` parte dal 9 e arriva al numero che si legge; il punto sta
fermo per la prima metà del capitolo e nella seconda va verso il prossimo. Da 760px è larga
200px e resta ferma di lato; sotto è una riga di 72px sotto la barra, con numero e nome, e il
disco di 60px si apre a 320 in oro pieno `--s0` in 0,45s. Toccando un numero la pagina salta
al capitolo e il punto fa il giro in 0,3–0,8s; si può anche portarlo col dito o col mouse. Le
linee si interrompono intorno ai numeri con una maschera, perché il fondo della pagina non è
di un colore solo. Con «riduci movimento» il punto è subito al suo posto.

**Divisione dell'Enneagramma** (`.dv`, stesso file): i numeri sono pulsanti di 44px, pieni in
`--s0` quando la linea ci è passata. **Un numero alla volta** (24 dicembre 2026, chiesto da
Anna Carla perché resti impresso; prima un tratto durava 0,27s): la linea si ferma 0,85s su
un numero, che si ingrandisce di un quarto mentre la sua cifra vola nel risultato in 0,65s,
poi va al prossimo in 0,65s. Una cifra ogni secondo e mezzo, dieci secondi per la linea
chiusa; un tocco a metà strada la ricomincia dal numero nuovo. Con «riduci movimento» il ritmo
è lo stesso, ma tratti e cifre compaiono già al loro posto e il numero non si ingrandisce. Il
risultato e la nota hanno un'altezza fissa: cambiando numero la pagina sotto sta ferma.
All'apertura c'è 1 : 7 già fatta.

**Citazioni** (`oracolo.js`, home e `ispirazioni/`): le lettere della citazione letta
compongono la successiva in 0,9–1,5 secondi secondo la lunghezza. Partono in ordine di
lettura, curvano tutte dallo stesso lato e in volo passano per `--oro-segno`; ferme
sono sempre in inchiostro. La firma sfuma e ricompare nello stesso tempo. Col dito il
passaggio segue il trascinamento e si completa oltre il 40% o con un gesto veloce,
altrimenti torna indietro. Un tocco o un altro gesto a metà strada riparte da dove sono
le lettere. Con
«riduci movimento» c'è una dissolvenza di 0,2s. La scheda è alta 350px (430 fino a
640px di larghezza, 470 sotto i 360) per tutte le citazioni: pulsante e pagina
stanno fermi. «Torna alla precedente» compare dopo la prima, nello spazio già riservato.

**Foto degli eventi** (`foto.js`, `#galleria`): la foto toccata esce dal suo riquadro e
riempie lo schermo in circa 0,4 secondi, mentre il ritaglio 4:3 si apre fino ai bordi
veri; chiudendo fa la strada inversa e il riquadro, intanto, resta vuoto. Sono molle a
smorzamento critico, senza rimbalzo: un gesto prende la foto dove si trova e, lasciandola,
il movimento riparte dalla velocità del dito. Si cambia foto oltre il 30% della larghezza
o con un colpo di dito (oltre 250px al secondo); un colpo vale sempre una foto, anche se
la precedente sta ancora arrivando. Il fondo è `--foto-fondo` (la notte nello
scuro, `--s7` nel chiaro) e si dirada trascinando per chiudere. Lo spazio riservato alla
foto è `.foto-area`: margini diversi si danno solo lì. Con «riduci movimento» restano il
trascinamento e una dissolvenza di 0,18s.

**Lezione a tutto schermo** (`scheda-lezione.js`, righe di `#calendario`): la riga
toccata si allarga fino ai bordi in circa mezzo secondo e le parole del titolo vanno
dal loro posto a quello grande; il foglio con i temi sale dal basso (telefono) o entra
da destra (due colonne: da 760px, e sul telefono di traverso). Il fondo è il tono
dell'anno nella spirale, da `--s0` (primo anno) a `--s6` (settimo), con titolo e data in
`--s-ink` nei primi tre anni e in `--s-carta` dal quarto: tutte le coppie stanno sopra
4,5:1 nei due temi. La lezione aperta è sempre in cima alla spirale; passando alla
successiva la spirale gira insieme al dito. Stesse molle e stessa regola delle foto per
passare da una all'altra: oltre il 30% della larghezza o con un colpo di dito. Si chiude trascinando in giù per il
13% dell'altezza. Con «riduci movimento» la scheda compare in 0,18s e le lezioni si
cambiano di colpo.

**Il libro da sfogliare** (`libro/sfoglia.js`, `libro/libro.css`): la copertina lascia
la pagina, si gira e si apre; il foglio segue il dito e si piega. Le pagine sono avorio
nei due temi, con testi in Inter a 16px e titoli in Garamond. Ogni parte si apre con una
tavola piena: blu notte con scritte in oro in Pergamena, oro pieno con scritte in
inchiostro in Officina. Dentro il libro l'oro nel testo vuol dire che si tocca, come nel
resto del sito, tranne sulle tavole, dove è il colore dei titoli. I colori sono due
blocchi di variabili in cima a `libro.css`. Il pulsante «Sfoglia il libro» è un
`.btn-primary`: accanto alla copertina sul computer, sotto la copertina sul telefono,
sempre dentro la prima schermata. Con «riduci movimento» il libro compare aperto e le
pagine cambiano in dissolvenza.

**La pagina del libro** (`libro/`, stili in testa a `libro/libro.css`): dopo la prima
schermata una sezione per parola del titolo, Ricchezza, Abbondanza e Mission. Ognuna si
apre con la definizione e finisce con un link al suo capitolo del libro da sfogliare.
Gli elenchi sono righe con filetti, non card. Tre cose rispondono al tocco, in solo CSS
(`:has()`; dove manca restano leggibili e ferme):

- *Le 8 forme*: la grandezza del titolo è la priorità, dal più grande al più piccolo
  secondo i Veda; «Oggi» rovescia le misure e lascia le righe al loro posto.
- *Da cosa dipende l'abbondanza*: 22 voci in due colonne, una sotto l'altra sul telefono, che si
  aprono sul posto.
- *Le 3 chiavi*: una tavola come quelle del libro da sfogliare, blu notte in Pergamena e
  oro pieno in Officina (`--tav`, `--tav-ink`, `--tav-nota`, `--tav-filo`). Toccando
  cerchio, semicerchio o croce si accende quel segno nei tre glifi e gli altri si
  attenuano.

I disegni (spirali della quinta legge, glifi dei pianeti) sono SVG nell'HTML e prendono il
colore del testo. La spirale dell'abbondanza (24 dicembre 2026) è ricalcata su un disegno di Anna
Carla: un cerchio, un arco e la spirale che dal disco al centro arriva al cerchio. Le linee sono a
3,4 su un disegno di 100, un po' più sottili delle sue e come quelle dei glifi. In «Il nucleo» e
«I semi» la spirale è la stessa, senza il disco e senza il primo mezzo giro. La piramide della sesta legge è invece un elenco ritagliato a triangolo, qui
e nel libro da sfogliare, larga al massimo 400px, con i nomi dentro le fasce. Le nove fasce
sono alte uguali tranne la prima, più alta perché «Arcangeli» (in inglese «Archangels») stia
dentro i lati: `calc(136px - 24%)`, cioè di più dove la piramide è stretta.

**Il filo di un tema** (`scheda-lezione.js`, `data/fili.js`): in una lezione i temi che
tornano in altri anni sono in `--gold-light`, perché si toccano, con sette puntini a fine
riga, uno per anno, pieni dove il tema c'è. Toccandone uno la spirale si srotola in circa
un secondo: da quella che si stringe verso il centro a sette giri larghi uguali, tutti
nello schermo. Il filo si tende da una lezione all'altra nell'ordine degli anni, oscilla
un poco e si ferma; è scuro sui primi giri e chiaro sugli ultimi, come i numeri. Nel
foglio il nome del tema va al suo posto grande e sotto c'è l'elenco delle lezioni, con lo
stesso filo di fianco. Scegliendo una lezione la spirale si riavvolge su quella e il tema
resta evidenziato nell'elenco; trascinando in giù si riavvolge insieme al dito. Il filo
non prende un colore per tema: resta nell'oro e nell'inchiostro della spirale. Con
«riduci movimento» compare già teso.

**Messaggio partito**: i campi sfumano in 180ms, poi l'oro della lezione si stende
da sinistra a destra in `--t-giro`, una volta sola. Con «riduci movimento» compare
fermo.

**Dal giorno alla notte** (`tramonto.js`, pulsante del tema, in tutte le pagine): 0,95
secondi. Verso lo scuro la pagina chiara si raccoglie in un disco largo due quinti del
lato corto dello schermo, passa all'oro della prima schermata (`--s0` del tema chiaro) e
scende a destra, più ambrata e un poco schiacciata all'orizzonte; la pagina scura si scopre
dall'alto e si ferma dov'è il sole, così quasi nessun testo finisce dietro al disco. Verso il
chiaro è l'alba, da sinistra, più rapida all'inizio. Il disco ha il bordo netto, senza
alone. Il cielo (blu notte, stelle, fascia ambrata in basso) si vede solo in quel mezzo
secondo e non va usato come fondo altrove. Premendo di nuovo a metà strada il sole torna
indietro. I colori sono in cima al file, perché vale per cinque fogli di stile diversi. Con
«riduci movimento» il sole non c'è: la pagina nuova compare sopra la vecchia con una
dissolvenza di 0,3 secondi, ferma al suo posto.

**Passaggio fra le pagine** (`passaggio.js`, dicembre 2026). Risponde a un tocco
su un link interno: la figura toccata si sposta al suo posto in 0,45s, una riga
o un pulsante si apre fino a diventare la pagina in 0,48s e con Indietro si
richiude in 0,42s, il resto sfuma in 0,22s. La barra in alto resta ferma. Niente
altro si muove: testi, colori e disposizione delle pagine sono quelli di sempre.

**Cambio di lingua** (`lingua.js`, IT e EN nella barra): da 1,3 a 1,55 secondi secondo
l'altezza dello schermo. Ogni frase si trasforma nella sua traduzione: le lettere in comune
vanno al posto nuovo, le altre svaniscono, quelle che mancano compaiono in `--oro-segno` e
diventano inchiostro. Si comincia dalla riga più in alto e si scende; riquadri e filetti si
spostano insieme alle righe alla loro altezza, foto e spirale non si deformano. La pagina
resta dov'era. Un tocco, un tasto o uno scorrimento a metà strada mostrano subito la pagina
finita. Con «riduci movimento» cambia il testo e basta, nello stesso punto.

Con `prefers-reduced-motion: reduce` spariscono spostamenti, ingrandimenti e
animazioni; restano le dissolvenze di colore e opacità, che aiutano a capire
un cambio di stato.

I controlli nativi (caselle, campi) seguono il tema del sito e non quello del
sistema: `color-scheme: dark` sulla radice, `light` sul tema chiaro.

### Le etichette per aprire e chiudere

Sono due famiglie, e non se ne aggiungono altre. Il testo sta nell'HTML,
mai nel `content` del CSS, che è lo stesso per le due lingue. La freccia invece
sta solo nel CSS (`::after`, 12px, 14px nelle FAQ) e quando è aperto si gira: non
scriverla nel testo del pulsante né in `SC_T`.

| Cosa fa | Italiano | Inglese |
|---|---|---|
| Continua un testo (tutti i `<details>` di prosa) | Leggi tutto | Read more |
| Allunga un elenco | Mostra tutte le foto / le riflessioni | Show all photos / reflections |
| Chiude, in entrambi i casi | Mostra meno | Show less |

Restava fuori «Leggi l'informativa» nel consenso privacy, che apre un testo
legale a sé e si chiama col suo nome. Prima le diciture d'apertura erano
sei: Approfondisci, Continua a leggere, Leggi tutto, Vedi le 8 forme, più
le due della galleria.

## Do's and Don'ts

### Da mantenere

- Il toggle chiaro/scuro: i due temi sono entrambi di prima classe, nessuno
  dei due è una derivazione dell'altro.
- La struttura a sezioni.
- I mockup SVG del gioco (mappa dell'Officina Sotterranea, Fucina dei Ricordi)
  come riferimento cromatico per la sezione giochi e tonale per il resto.
- L'occhiello `.section-eyebrow` sopra i titoli, dove aggiunge un'informazione.

### Da evitare

- Estetica corporate/startup: blu tech, gradienti vivaci, glassmorphism.
- Viola e oro kitsch da spiritualità commerciale; simboli esoterici messi a
  decorazione.
- `#ffffff` come fondo nel tema chiaro.
- Animazioni che partono da sole (ingressi allo scorrere, sfondi in
  movimento). Solo transizioni brevi in risposta a un gesto, secondo la scala
  `--t-*`.
- Effetti da videogioco sul sito istituzionale: particelle, glow, pulsazioni.
- Colori scritti a mano dentro una regola, senza la coppia di variabili.

### Prima di modificare una regola CSS

Gli override `[data-theme="light"]` sono sparsi in tutto `style.css`: prima di
cambiare una regola base, cercare chi la sovrascrive su tutto il file (la
procedura completa è in `CLAUDE.md`).
Se si rimuove qualcosa che aveva un override di tema chiaro a supporto, va
rimosso anche quello. Verificare sempre in entrambi i temi.

### Cache-bust

Dopo ogni modifica a `style.css` si lancia `node scripts/versione.js`, che
aggiorna il `?v=` in tutte le pagine che lo caricano e la `VERSION` del
service worker. Senza, i visitatori di ritorno vedono il CSS vecchio.
