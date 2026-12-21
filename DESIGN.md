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
  band: "rgba(201,151,58,0.035)"
  on-gold: "#1a1000"
  tag-olistica: "#b49fe0"
  tag-coaching: "#7de0a0"
  ok-text: "#7de0a0"
  ko-text: "#e8a0a0"
typography:
  display:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "clamp(34px, 6.4vw, 54px)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "clamp(28px, 5vw, 42px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "0"
  title:
    fontFamily: "'EB Garamond', 'EBGaramond-fallback', Georgia, serif"
    fontSize: "20px"
    fontWeight: 500
    letterSpacing: "0.01em"
  body:
    fontFamily: "'Inter', 'Inter-fallback', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"kern\" 1, \"liga\" 1, \"calt\" 1, \"ss01\" 1"
  label:
    fontFamily: "'Inter', 'Inter-fallback', system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    letterSpacing: "0.22em"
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
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 2rem"
  button-primary-hover:
    backgroundColor: "{colors.gold-light}"
    textColor: "{colors.bg}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.gold-light}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 2rem"
  card:
    backgroundColor: "rgba(255,255,255,0.018)"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "1.85rem"
  badge:
    backgroundColor: "rgba(201,151,58,0.12)"
    textColor: "{colors.gold-light}"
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
istituzionale: fondo notturno, oro come unico accento, un serif rinascimentale
per i titoli. Dove il gioco può permettersi effetti, il sito resta fermo.

Anti-reference confermata: l'estetica corporate/startup, il viola-e-oro della
spiritualità commerciale, i simboli esoterici sparsi come decorazione.

**Key Characteristics:**
- Tema chiaro (Pergamena) di default dal novembre 2026; il tema scuro
  (Officina) resta di pari dignità e si sceglie dal pulsante in barra
- Un solo accento cromatico: l'oro, in due livelli
- Titoli serif, corpo sans: due famiglie in tutto
- Profondità per stratificazione e filetti, non per ombre
- Movimento breve e limitato all'ingresso delle sezioni

## Colors

Un accento unico su fondo notturno. L'oro porta gerarchia, stato e brand;
tutto il resto è neutro. Ogni colore esiste come coppia scuro/chiaro in
variabili CSS: nessun colore va scritto a mano in una regola singola.

### Primary — Oro

- **Oro Fucina** (`#c9973a`, `--gold`): bordi attivi, icone, numeri di
  sequenza, occhielli di sezione, fondo della CTA piena.
- **Oro Chiaro** (`#e8c97a`, `--gold-light`): testo degli accenti, link,
  italici, titoli di richiamo, stato hover della CTA piena.

Nel tema chiaro la coppia si scurisce per superare il contrasto AA su fondo
avorio: `--gold: #816018`, `--gold-light: #7d5b1c`, più `--gold-deep: #6b4f18`
per i casi ad alto contrasto. Il tema chiaro ha quindi **tre** livelli d'oro,
lo scuro due.

### Neutral — Testi

- **Inchiostro Chiaro** (`#e8e0f0`, `--text`): testo primario, titoli.
- **Inchiostro Attenuato** (`#c4b8d0`, `--text-muted`): didascalie, metadati.
- **Inchiostro da Lettura** (`#dcd5e6`, `--text-reading`): paragrafi lunghi,
  un soffio sotto `--text` per non abbagliare sul fondo scuro.

Tema chiaro: `--text: #2a1f08`, `--text-muted: #5a4a3a`,
`--text-reading: #3a2c14`, più `--text-soft: #7a6852`. Sono inchiostri caldi,
non grigi freddi.

### Neutral — Superfici

- **Notte** (`#0d0b1a`, `--bg`): fondo pagina del tema scuro.
- **Pergamena** (`--bg-1: #f8f2e6`, `--bg-2: #ede4d0`, `--bg: #f5f0e8`):
  fondo del tema chiaro, costruito come gradiente avorio caldo.
- **Velo** (`rgba(255,255,255,0.04)`, `--surface`): superficie delle card,
  che è una trasparenza sul fondo, non un colore pieno.
- **Filetto** (`rgba(201,151,58,0.18)`, `--border`): bordo di default, oro a
  bassissima opacità. Hover: `rgba(201,151,58,0.4)`.
- **Fascia** (`--band`): fondo a piena larghezza che scandisce il ritmo
  verticale. Nel tema scuro è una velatura (`rgba(201,151,58,0.035)`) su tre
  sezioni; nel tema chiaro è un secondo tono pieno di pergamena (`#ede2ca`) e
  le sezioni si alternano una sì e una no, dalla prima schermata ai contatti.

### Foto vere al posto degli emblemi

Fino al novembre 2026 la home aveva una ventina di emblemi generati
(incisioni in oro su carta blu notte): erano tutti dello stesso stile e
occupavano il posto delle persone. Sono stati tolti dalle 4 chiavi, dai due
pilastri di `#insegnamenti`, dalla mappa del percorso e dalla copertina del
video; in «Chi siamo» ci sono due foto di lezione. Restano incisioni scure
solo in «Due percorsi che si completano» (`pilastro-cerchio`,
`pilastro-viandante`), nella carrozza di Gurdjieff e nelle pagine del libro
(`libro-*`): nel tema chiaro hanno una cornice più definita e un'ombra che
le stacca dal fondo. **Non aggiungere nuove illustrazioni generate**: dove
serve un'immagine si usa una foto della Scuola.

### Le eccezioni all'oro

Fuori dalla famiglia oro vivono poche tinte, e solo per distinguere
categorie dove l'oro non può portare la distinzione perché è già il colore
di tutto il resto: i tag di competenza dei conduttori e i tre archetipi
planetari del libro.

- **Viola** (`--tag-olistica`: `#b49fe0` scuro, `#4a3a66` chiaro): formazione
  olistica e counseling. È anche il colore di `.badge-purple`.
- **Verde** (`--tag-coaching`: `#7de0a0` scuro, `#1f6b3a` chiaro): coaching e
  PNL. È anche il colore di `.badge-green`.

I valori del tema chiaro sono scuriti apposta: le versioni del tema scuro su
fondo pergamena scendevano a 1.28:1 e 1.78:1.

**I tre archetipi planetari del libro** (sezione Libro, «3 Archetipi
Planetari») hanno un colore ciascuno, per lo stesso motivo dei tag: sono tre
categorie affiancate che l'oro da solo non distingue. Il colore sta sul
simbolo (♅ ♆ ♇) e sulla citazione in fondo al pannello, e non esce da quel
blocco.

- **Urano** (`--arch-urano`): l'oro chiaro, `#e8c97a` / `#8a6a10`.
- **Nettuno** (`--arch-nettuno`): il viola dei tag, `#b49fe0` / `#6b5a9e`.
- **Plutone** (`--arch-plutone`): rosso, `#e07d7d` / `#a84040`. È l'unico
  rosso della palette oltre agli errori del form (`--ko-*`), e ha un tono
  diverso apposta: un rosso che significa «errore» non va usato come colore
  di un archetipo, e viceversa.

Contrasto misurato fra 5:1 e 11,7:1 in entrambi i temi.

Il verde di WhatsApp (`#25d366`) sul pulsante sticky non rientra qui: è un
colore di marca di terze parti, non una scelta di palette.

### Testo sopra un fondo oro

`--on-gold` (`#1a1000` scuro, `#f8f2e6` chiaro) è il colore del testo e dei
glifi quando il fondo è oro pieno: skip-link, `.btn-portale:hover`, la pill
della lingua attiva, il triangolo del play. **La coppia si inverte rispetto a
tutte le altre**, perché nel tema chiaro l'oro è scuro. Attenzione alla
specificità quando si usa dentro la nav: `.nav-links a:hover` è più specifico
di una regola di componente e vince sul colore senza vincere sul fondo.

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
dei bordi di Pergamena, il verde di WhatsApp, il rosso del conto alla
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

**La regola dell'oro unico.** L'oro è l'unica famiglia d'accento. Un secondo
colore va introdotto solo se porta un'informazione che l'oro non può portare.
Le eccezioni in essere sono il viola e il verde dei tag di competenza e i
tre colori degli archetipi planetari, descritti sopra: non se ne aggiungono
altre senza deciderlo qui prima.

**Niente bianco puro.** `#ffffff` non è un fondo ammesso nel tema chiaro.

## Typography

**Display Font:** EB Garamond (fallback `EBGaramond-fallback`, Georgia, serif)
**Body Font:** Inter (fallback `Inter-fallback`, system-ui, sans-serif)

**Character:** il Garamond porta il carattere iniziatico e storico, l'Inter
tiene il corpo neutro e leggibile. Due famiglie in tutto, nessun peso oltre
il 600 sui testi (il 700 compare solo sui numeri decorativi di sequenza).

Entrambe sono self-hosted in `fonts/` come woff2 con `unicode-range` per
sottoinsieme, e hanno un fallback con metriche corrette (`size-adjust`,
`ascent-override`) per limitare il layout shift durante il caricamento.

### Hierarchy

- **Display** (Garamond 600, `clamp(54px, 15.5vw, 92px)`, lh 0.98, ls -0.01em):
  `h1` dell'hero, il nome della Scuola su due righe e in un solo colore.
  Uno per pagina.
- **Headline** (Garamond 500, `clamp(28px, 5vw, 42px)`, lh 1.15):
  `.section-title`, il titolo di ogni sezione.
- **Title** (Garamond 500, 20px, ls 0.01em): `.card-title`, titolo di card.
- **Body** (Inter 400, 16px, lh 1.65): testo corrente. I sottotitoli di
  sezione (`.section-sub`) vanno a 17px con lh 1.75; la misura è la colonna
  intera (`--measure: var(--col)`, scelta di Fabio: vedi il commento in
  `style.css`).
- **Misure minime** (novembre 2026): testo da leggere ad almeno 16px, note
  e didascalie ad almeno 14px, etichette di competenza a 13px. Sotto restano
  solo contatori e segni grafici. I testi lunghi sono in Inter, non in
  Garamond: sono le condizioni che aiutano anche chi è dislessico.
- **Da 900px di larghezza** i paragrafi lunghi (`.body-text`, `.card-body`,
  `.faq-answer`, `.section-sub`…) sono a 19px con interlinea 1,7, i titoli
  delle card a 22px e le domande delle FAQ a 20px: con la colonna a 900px
  le righe erano di 80-100 caratteri, ora la media è 72-75.
- **Label** (Inter 500-600, 14px, minuscolo, senza spaziatura):
  `.section-eyebrow`, i gruppi della mappa del percorso (`.pm-group`), le
  etichette dei campi, i mesi degli eventi. **Niente maiuscolo spaziato**:
  fino al novembre 2026 queste etichette erano a 11px in maiuscolo con
  `letter-spacing` largo, ed erano fra le cose che facevano sembrare la
  pagina generata. In `style.css` non c'è più nessun `text-transform:
  uppercase`.

### La scala in pixel

I cinque ruoli sopra sono i gradini principali, ma il foglio ne usa altri per
i componenti. Questi sono **tutti** i valori ammessi, con quanti usi ha
ciascuno: un valore fuori da questo elenco è quasi sempre una svista.

| px | usi | dove |
|---|---|---|
| 32 | 4 | numero del giorno, countdown, controlli del lightbox |
| 28 | 2 | glifi dei pilastri e dell'oracolo |
| 26 | 4 | titoli Garamond intermedi: carrozza, contributo, banner lezione, definizioni |
| 24 | 4 | titoli di pilastro, intestazioni contatti, logo del footer |
| 22 | 6 | citazioni di sezione, giorno degli eventi, titoli delle card galleria |
| 20 | 12 | ruolo **Title**: logo, titoli di card, nomi dei conduttori |
| 17 | 12 | sottotitoli di sezione, testo corrente lungo, domande FAQ |
| 16 | 24 | ruolo **Body**, pulsanti |
| 15 | 20 | voci di menu, testi secondari |
| 14 | 12 | didascalie |
| 13 | 24 | etichette di interfaccia, summary, ruolo dei collaboratori |
| 12 | 21 | citazioni firmate, note |
| 11 | 19 | ruolo **Label**: occhielli, badge |
| 10 | 2 | badge minuti |

Fuori dalla scala restano **8, 6 e 5px**, che non sono testo ma ornamenti:
il separatore fra le lingue, il filetto del footer, il glifo dell'epigrafe.

La scala è stata consolidata da 28 valori distinti a 17: dieci erano orfani
a un pixel o mezzo pixel da un gradino con dieci o venti usi (27, 25, 21, 19,
18, 15.5, 14.5, 13.5, 12.5, 11.5), cioè accidenti, non scelte.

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

### Font features

I testi display usano cifre oldstyle e legature discrezionali
(`"dlig" 1, "onum" 1`); badge, etichette e date usano cifre tabellari
(`"tnum" 1`) per restare allineate in colonna.

### Named Rules

**La regola dell'occhiello.** `.section-eyebrow` è il piccolo testo in
minuscolo dorato sopra un titolo di sezione, con due filetti sfumati ai lati.
Dal redesign del dicembre 2026 **le due home non ne hanno più**: dove diceva
qualcosa è diventato un titolo («Le 4 chiavi del risveglio», «Per gli
studenti»), dove ripeteva il titolo è stato tolto. Resta nelle pagine proprie
(`libro/`, `ispirazioni/`, `giochi/`, `argomenti/`), con la stessa regola di
prima: solo quando aggiunge un'informazione che il titolo non dà.

## Layout

**Le due home** (dicembre 2026, redesign con Hallmark: blocco «Composizione
della home» in fondo a `style.css`, tutto sotto `body.hm`): ogni sezione
occupa tutta la larghezza e dentro ha un contenitore `.hm-c` largo al massimo
1200px più i margini (`--hm-gutter`, da 20 a 64px). Le sezioni non usano card:
righe divise da filetti (`--hm-rule`), colonne affiancate, una frase grande da
sola (`.hm-statement`) dove c'è una citazione che regge la schermata. Le
composizioni in uso:

- **testa divisa** (`.hm-testa`): titolo a sinistra, la riga che lo spiega a
  destra, allineati in basso;
- **split** (`.hm-split-75`, `-56`, `-57`): testo e foto affiancati;
- **righe** (`.hm-row`, `.hm-righe`): titolo su quattro colonne, testo su otto;
- **due colonne fisse**: in Calendario, Libro e FAQ la colonna sinistra
  (contributo, copertina, «In breve») resta ferma mentre si scorre l'altra.

I paragrafi lunghi restano a 760-900px anche dentro il contenitore largo: la
misura di lettura non cambia. I titoli di sezione delle home arrivano a 52px
(`--hm-head`), quelli delle pagine proprie restano a 42. Sotto i 60rem
(960px) ogni composizione va in colonna.

Il ritmo verticale è dato dall'alternanza fra sezioni sul fondo pagina e
sezioni con la fascia `--band`, decisa dalla classe `.hm-band` nell'HTML:
hero, Insegnamenti, Eventi, Libro, Contatti e Giochi sono fascia, le altre no.
Chi aggiunge o toglie una sezione sposta la classe perché l'alternanza resti.
Il filetto epigrafico con il ◆ fra le sezioni è stato tolto.

Le pagine proprie (`libro/`, `ispirazioni/`, `giochi/`, `argomenti/`) restano a
colonna singola: `section` ha `max-width: 900px`, `margin: 0 auto` e padding
`clamp(3rem, 7vw, 5rem) 2rem`. Il footer invece è lo stesso in tutte e dieci
(`.hm-footer`): il nome della Scuola in grande con il motto a destra, sotto i
link su tre colonne e i recapiti.

I breakpoint in uso sono **1024px** (navigazione), **768px** e **700px**
e **640px** (griglie a due colonne che collassano a una) e **480px** (card che
passano da riga a colonna). Non c'è un sistema di griglia astratto: ogni
sezione dichiara la propria `grid-template-columns` e il proprio collasso.

### La barra di navigazione ha tre assetti

Le dodici voci del menu (otto sezioni, con «Eventi» al posto di «Giochi»
dall'ottobre 2026, poi Test, Portale Allievi, selettore di lingua, toggle del
tema) stanno accanto al logo su una riga sola con la
spaziatura piena **solo da 1492px in su**. Le soglie sono misurate
sull'italiano, che ha le voci più lunghe.

- **≥ 1492px**: una riga, spaziatura `1.45rem`, toggle con la scritta.
- **1024–1491px**: spaziatura `0.65rem`, voci a 14px, toggle alla sola icona.
  Da 1210 in su ci stanno accanto al logo; sotto, la barra va a due righe,
  logo sopra e menu sotto, che è un assetto ordinato e voluto.
- **≤ 1023px**: hamburger. Sotto i 1024 le voci si spezzerebbero su due righe
  anche strette, e la barra diventava tre tronconi disallineati.

La soglia era a 768px e lasciava scoperta tutta la fascia dei portatili.
Chi tocca il menu deve rimisurare: aggiungere una voce può far saltare la
riga a 1024, dove il margine è di 4px. La voce «Test» è una tendina
(`<details class="nav-drop">`); la sua freccina è stata compensata
stringendo le spaziature sopra (da 1.5 e 0.7rem), perché le soglie
restassero 1210 e 1492. Su desktop il testo delle voci è centrato nella
riga da 44px e la sottolineatura gli sta attaccata.

Non esiste una scala di spaziature in variabili: i valori sono espressi in
`rem` sul posto. È un debito noto, non una scelta.

## Elevation & Depth

Il sistema è sostanzialmente piatto. La profondità arriva da tre cose, in
quest'ordine: la trasparenza delle superfici sul fondo, il doppio filetto
delle card e un'ombra appena percettibile.

### Shadow Vocabulary

- **Ombra di card** (`--card-shadow`): `0 1px 2px rgba(0,0,0,0.25)` sul tema
  scuro. Nel tema chiaro diventa a due livelli —
  `0 1px 3px rgba(80,60,30,0.10), 0 4px 18px rgba(80,60,30,0.07)` — perché su
  fondo avorio serve più lavoro per staccare la superficie.
- **Alone hover della card**: `0 6px 24px rgba(201,151,58,0.1), 0 2px 8px rgba(0,0,0,0.3)`.
  È l'unica ombra colorata, e compare solo in risposta al puntatore.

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

Il componente portante. Superficie `rgba(255,255,255,0.018)`, bordo `0.5px`
in `--border`, raggio `lg`, padding `1.85rem`. Il tratto distintivo è il
**doppio filetto**: uno pseudo-elemento `::before` con `inset: 6px`, raggio
`lg-inner` e bordo `0.5px rgba(201,151,58,0.12)`. In hover si schiariscono
entrambi i bordi e compare l'alone dorato.

### Pulsanti

- **`.btn-primary`**: fondo `--gold` pieno, testo `--bg`, Garamond 600 16px,
  `letter-spacing: 0.04em`, raggio `sm`, padding `0.8rem 2rem`. Hover: il
  fondo passa a `--gold-light`.
- **`.btn-ghost`**: trasparente, bordo `1px --border-hover`, testo
  `--gold-light`, Garamond 500. Hover: velo `rgba(201,151,58,0.08)` e bordo
  `--gold`.

### Badge (`.badge`)

11px, peso 500, `letter-spacing: 0.05em`, raggio `pill`, padding `3px 11px`.
Due varianti: `.badge-gold` (fondo oro al 12%) e `.badge-purple` (fondo viola
al 15%, testo `#b49fe0`), che è l'unica presenza cromatica fuori dall'oro.

### Link

Oro, sottolineatura solo in hover.

### Aree di tocco

**Ogni comando isolato è alto almeno 44px** — anni della mappa del calendario, `summary`
di «Leggi tutto», pulsanti di galleria e oracolo, hamburger, logo, icone
social, voci del menu del footer, bottoni del banner cookie, chiusura della
lightbox. Dove l'altezza cresce si toglie la spaziatura che la circondava
(la nav ha ridotto il padding verticale, il menu del footer ha azzerato il
gap tra le righe), così la pagina non si allunga.

Tre eccezioni, deliberate:

- **I link dentro una frase** (email e telefono nel footer, «Leggi
  l'informativa completa» nel banner cookie) restano alti quanto la riga:
  allargarli spezzerebbe il testo. È l'eccezione prevista da WCAG 2.5.8.
- **Le etichette corte del menu** (FAQ, Libro) sono larghe 31 e 39px. Un
  `min-width` le centrerebbe in una scatola più larga del testo e romperebbe
  la spaziatura regolare fra le voci.
- **Il selettore di lingua** è 40×32 per metà: a 44 il tondo dorato dell'IT
  attivo diventa un cerchio e non più una losanga.

### Pulsanti fissi

Sul telefono (fino a 768px), dal basso: WhatsApp, Condividi e «torna su»,
che compare solo dopo uno schermo di scroll. Dal tablet in su WhatsApp è
nascosto e restano gli altri due. La colonna sul telefono è alta 180px e
sporge di 32px sulla colonna di testo (il margine della pagina è 32px, i
pulsanti stanno a 12px dal bordo).
Restano sempre visibili: per qualche giorno, nell'ottobre 2026, uscivano a
destra mentre si scorreva verso il basso, e Fabio ha chiesto di tenerli
fermi. All'apertura coprono il margine destro dello slogan: è una scelta di
Fabio.
Chi vuole aggiungere un pulsante fisso sul telefono deve toglierne un altro.
Il Condividi c'è anche nel footer, come quarta icona della fila social: i
due pulsanti hanno la classe `.js-share` e ognuno mostra il proprio toast.

### Schermi bassi

La prima schermata è stata rifatta nel novembre 2026: il nome della Scuola
in grande a sinistra, sotto il motto («Γνῶθι σεαυτόν. Conosci te stesso.») e
la frase di presentazione (`.hero-lead`); accanto, la prossima lezione
(`#hero-prossima`) senza riquadro, sotto un filetto scuro. Tutto allineato a
sinistra, sulla stessa colonna del testo delle sezioni. Prima era una colonna
centrata di sei elementi, col nome in due colori.

Il pulsante pieno è uno solo, «Puoi iniziare da questa lezione: scrivici».
«Scopri il percorso» e «Contattaci» (`.hero-ctas`) sono link finché la
prossima lezione è in vista, e tornano pulsanti quando non ce n'è una in
programma. **Il pulsante pieno deve stare nella prima schermata**:

- **Da 900px di larghezza**: due colonne, presentazione a sinistra e prossima
  lezione a destra, allineate in basso.
- **Sotto i 900px**: una colonna, la prossima lezione sotto la presentazione.
- **Telefono in verticale fino a 700px d'altezza** (375×667, 360×640): via il
  logo, titolo a 46px, caratteri e spazi più stretti.
- **Telefono in orizzontale** (altezza fino a 500px): due colonne, senza logo.
- I pulsanti fissi WhatsApp e Condividi, sul telefono, compaiono solo quando
  `.hero-ctas` esce dallo schermo; il banner dei cookie sta in alto, sotto la
  barra, per non coprirli alla prima visita.

Ogni modifica alla hero va rimisurata a 360×640, 375×667, 390×844, 844×390,
768×1024, 1024×768 e 1440×900: a tutte queste misure il pulsante pieno è
dentro la prima schermata (novembre 2026).

**Il menu a hamburger aperto è alto circa 670px** e la barra è fissa: se è
più alto dello schermo scorre al suo interno, altrimenti su un 375×667 le
ultime voci (Portale, lingua, tema) non si raggiungono.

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

### Calendario

Il giorno con evento si evidenzia in oro. Nessun colore semaforico
(verde/rosso/giallo) per gli stati.

Ogni riga di lezione porta la classe del suo stato (`futura`, `passata`,
`in-corso`), assegnata da `app.js`:
- **passata**: riga attenuata, gemma spenta e badge «Svolta» («Held»), l'unico
  badge di stato visibile nel calendario;
- **in-corso**: gemma piena, più grande, con l'anello netto e ferma;
- **tbd** (si sa solo la data, o nemmeno quella): testi in `--text-muted`.
  Si attenua col colore e non con l'opacità, che portava il titolo oro a
  3,65:1.

Il banner «Prossima lezione» mostra la lezione più vicina e, sotto, una riga
per ogni altro anno in corso con il link alla sua scheda: quando due anni
procedono insieme, ognuno trova la propria data. La scheda Esperienziali a
riposo è uguale alle altre.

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

Si muove solo ciò che risponde a un gesto: tendina «Test», lightbox e
risposte delle FAQ entrano in 180-200ms con `@starting-style`, i pulsanti
reagiscono alla pressione. Non c'è movimento che parte da solo: la
dissolvenza d'ingresso dei blocchi (`.sr`) e lo sfondo che si muoveva
(`sfondo-respira`) sono stati tolti nel novembre 2026, e non vanno rimessi.

Con `prefers-reduced-motion: reduce` spariscono spostamenti, ingrandimenti e
animazioni; restano le dissolvenze di colore e opacità, che aiutano a capire
un cambio di stato.

I controlli nativi (caselle, campi) seguono il tema del sito e non quello del
sistema: `color-scheme: dark` sulla radice, `light` sul tema chiaro.

### Le etichette per aprire e chiudere

Sono due famiglie, e non se ne aggiungono altre. Il testo sta nell'HTML,
mai nel `content` del CSS, che è lo stesso per le due lingue (le card del
libro lo leggono da `data-more` e `data-less`).

| Cosa fa | Italiano | Inglese |
|---|---|---|
| Continua un testo (tutti i `<details>` di prosa) | Leggi tutto | Read more |
| Allunga un elenco | Mostra tutte le foto / le riflessioni / le 8 forme | Show all photos / reflections / the 8 forms |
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
- L'occhiello `.section-eyebrow` sopra i titoli delle pagine proprie (non più nelle home).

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

`style.css` è servito con un `?v=` in `index.html` e `en/index.html`, ed è
elencato fra le risorse CORE del service worker. Ogni modifica al file
richiede di aggiornare entrambi i `?v=`, la voce in `sw.js` e la `VERSION`
del service worker. Senza, i visitatori di ritorno vedono il CSS vecchio.
