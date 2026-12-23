# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Tre pubblici, che il sito deve servire nello stesso spazio.

**Chi già conosce la Scuola.** Arriva per passaparola o dai messaggi WhatsApp
di Anna Carla. Sa di cosa si tratta e cerca informazioni pratiche: quando è
la prossima lezione, dove si tiene, cosa si affronta. Consulta in fretta,
spesso da telefono.

**Chi la scopre cercando online.** Cerca crescita interiore a Bari, o è
arrivato da un evento pubblico. Non sa chi sono i conduttori né cosa
distingue questa scuola da altre offerte. Prima di qualunque informazione
pratica ha bisogno di capire di cosa si tratta e di potersi fidare.

**Gli allievi che studiano.** Frequentano il percorso e usano il sito come
strumento di studio: fanno i test interattivi (`test/`) che i conduttori
mandano loro col link, ritrovano un argomento nell'indice (`argomenti/`, nato
dalla richiesta di un'allieva), rileggono i temi di una lezione nel
calendario. Restano sulla pagina più a lungo degli altri due pubblici e
tornano più volte.

## Product Purpose

Il sito presenta la Scuola di Consapevolezza ed Alchimia di Bari: il percorso
settennale di studi, i conduttori, gli eventi, il libro. Serve a far conoscere
la Scuola a chi non la conosce, a tenere informato chi la frequenta e, con i
test e l'indice degli argomenti, ad aiutare gli allievi a studiare.

Non è stata designata un'azione di conversione prioritaria: contatto dal form,
WhatsApp, presenza a una lezione e comprensione del percorso valgono tutti
allo stesso modo. Questa è una decisione presa, non una lacuna, e vincola il
design: nessuna delle quattro strade può essere sacrificata per dare risalto
a un'altra.

## Positioning

Quattro elementi distinguono la Scuola, tutti verificabili dal sito stesso.

- **Il percorso strutturato di sette anni.** Ciclo base di 3 anni con 7
  lezioni l'anno, ciclo avanzato di 4 anni con 3 lezioni l'anno. Non seminari
  sciolti: un programma lungo, con titoli, temi e date pubblicati in anticipo.
- **L'impianto alchemico ed ermetico.** Un corpo di studi con una tradizione
  alle spalle (Gurdjieff, l'Enneagramma, le Leggi Universali, le fasi
  dell'Opus), non pratiche generiche di benessere.
- **L'esperienza dei conduttori.** Anna Carla Digregorio e Nicolaos
  Anifantis, e il libro *Ricchezza, Abbondanza e Mission* (Gagliano Edizioni).
- **L'accessibilità.** Molti eventi a ingresso libero e presenza a festival
  pubblici: si può conoscere la Scuola prima di impegnarsi in un percorso
  lungo.

## Operating Context

La Scuola opera a Bari. Le lezioni si tengono alla MeetingRoom, Via Argiro
135, 3° piano, la domenica dalle 9:00; la Scuola partecipa anche a eventi
pubblici come il Festival Nuova Umanità al Parco Gargasole. Via Giuseppe
Capruzzi 316 è il recapito del titolare del trattamento (Nicolaos) e compare
solo nell'informativa privacy, non è una sede di lezione.

Il contributo è pubblicato: 30 € a lezione, oppure pacchetto annuale per gli
anni 1-3 a 180 € invece di 210 €. Si paga di persona o con bonifico; il libro
lo vende l'editore. Per questo il sito non ha condizioni di vendita né
informativa sul recesso.

Le novità arrivano spesso da Anna Carla via WhatsApp e vanno riportate sul
sito: date aggiunte, programmi che si definiscono, seminari da promuovere.
Il sito è quindi un documento che si aggiorna a strappi, non una brochure
ferma.

Quando c'è un seminario da promuovere si ricrea una sezione `#seminario` in
entrambe le lingue, più due landing con i meta Open Graph per la condivisione
su WhatsApp e Facebook. Fuori da quei periodi la sezione non esiste.

Il sito esiste in italiano e inglese, in file speculari. Ogni contenuto va
scritto due volte. Fa eccezione una parte dei test: vedi sotto.

## Capabilities and Constraints

- Sito statico in HTML/CSS/JS vanilla, **senza build step**. Nessun
  framework, nessun bundler. Una migrazione ad Astro è stata provata (PR #21)
  e revertata (PR #22).
- La home è una pagina unica; accanto ci sono pagine proprie: `libro/`,
  `ispirazioni/`, `giochi/` (separate dalla home nell'ottobre 2026 per
  accorciarla, che lì restano come anteprime), `argomenti/` (indice dei temi
  delle lezioni, costruito da `lezioni.js`), `enneagramma/` (i nove enneatipi
  con le parole di Anna Carla) e cinque test in `test/`. Barra,
  footer e banner dei cookie sono copiati in ogni pagina: chi cambia il menu
  lo cambia ovunque.
- `index.html` (it) e `en/index.html` (en) sono speculari, così come ogni
  pagina propria e la sua versione in `en/`: ogni modifica ai contenuti va
  applicata a entrambe.
- **I test sono per gli allievi.** Quattro Elementi e Temperamento esistono
  in due lingue; Enneatipo, Mappa dell'Enneagramma e Sette Raggi solo in
  italiano, e la pagina inglese li presenta e rimanda a quella italiana.
  Domande e testi dei test sono dei conduttori e non si correggono.
- `lezioni.js` è la fonte di verità dei contenuti delle lezioni (array
  `L1`…`L7`, un array per anno). Nessun testo sul percorso di studi va
  scritto senza averlo consultato. Le traduzioni inglesi stanno in `L_EN`
  nello stesso file e vanno aggiornate insieme all'italiano.
- Una lezione di cui si conosce solo la data si inserisce con i soli campi
  `num`/`day`/`month`/`year`: il calendario ha già lo stato «programma in
  definizione». Titoli e temi non si inventano.
- Service worker con cache stale-while-revalidate: ogni modifica a
  `style.css`, `app.js`, `lezioni.js`, `data/*.js` o `test/test.*` richiede
  il cache-bust, che fa `node scripts/versione.js` (impronta del file come
  `?v=` in tutte le pagine e in `sw.js`). Senza, i visitatori di ritorno
  vedono il file vecchio. `node scripts/controlla.js` va lanciato prima di
  ogni push.
- Gli eventi hanno `data-expires` nel markup e scadono da soli; lo schema.org
  JSON-LD nell'`<head>` va tenuto allineato a quanto mostrato in pagina.
- Quindici giochi didattici in JavaScript senza librerie, uno per cartella,
  con engine e stili condivisi in `giochi/`.
- **Il numero di lezioni per anno rispecchia quello che la Scuola sa, non lo
  schema teorico.** Anno 1 (2025/26) ne ha avute 6 invece di 7; Anno 3 ne ha
  ancora 6 perché quel ciclo non è ancora cominciato con 7. Nessuno dei due è
  un errore da sanare, e nessuna revisione deve «allinearli» allo schema.
- **Il primo anno non riparte a breve**: la prossima coorte è attesa fra due
  o tre anni, senza data. Il sito non lo dice e non deve dirlo; la riga
  «Concluso · 2025/26» dell'Anno 1 basta. Non è una lacuna da colmare.
- **Obblighi di legge.** La P.IVA 08713530726 (di Nicolaos, titolare del
  trattamento) sta nella riga del copyright di ogni footer. Google Analytics
  parte solo dopo «Accetto». I font sono serviti dal sito (`fonts/`), mai da
  Google. Le due informative privacy elencano ogni servizio esterno e ogni
  chiave salvata nel browser: chi ne aggiunge uno le aggiorna.

## Brand Commitments

- Nome: **Scuola ContattaTi** — Scuola di Consapevolezza ed Alchimia, Bari.
- Conduttori: Anna Carla Digregorio e Nicolaos Anifantis.
- Libro: *Ricchezza, Abbondanza e Mission*, Gagliano Edizioni.
- Il toggle chiaro/scuro è un impegno preso: i due temi sono entrambi di
  prima classe, nessuno è una derivazione dell'altro. Dal novembre 2026 il
  predefinito è il chiaro, scelto da Fabio perché le foto della Scuola sono
  tutte di giorno.
- **Voce.** Niente prosa manierata: quando esiste l'espressione letterale si
  usa quella. Tre tell già ripuliti dal sito e da non reintrodurre: il chiasmo
  «non X, ma Y», l'em-dash retorico a metà periodo (quelli strutturali restano),
  le triplette decorative dove due termini bastano.
- **I testi altrui non si toccano.** Le citazioni firmate dai conduttori, le
  riflessioni del quaderno della Scuola, i brani di autori terzi restano come
  sono, anche quando contengono gli stessi pattern. Si interviene solo sulla
  copy scritta per il sito.

## Evidence on Hand

- Contenuti reali delle lezioni in `lezioni.js`: titoli, sottotitoli,
  descrizioni, elenchi di temi, citazioni con autore, date. A dicembre 2026
  tutti e sette gli anni hanno le lezioni con titolo, tranne una lezione
  dell'Anno 2 di cui si conosce solo la data.
- Eventi passati in `data/eventi.js`, con luogo e dettaglio, in due lingue.
- Citazioni in `data/citazioni.js`.
- Fotografie, locandine e immagini di galleria in `images/`.
- Il libro pubblicato, con editore reale.
- Partecipazioni documentate a eventi pubblici (Festival Nuova Umanità,
  Parco Gargasole, Bari, settembre 2026).
- Il contributo pubblicato (vedi Operating Context), nelle FAQ, nel riquadro
  «In breve» e nel JSON-LD: chi cambia un prezzo lo cambia in tutti e tre.
- Cinque test scritti dai conduttori e l'indice degli argomenti.

Assenze da non colmare inventando: non esistono testimonianze di allievi,
numeri di iscritti, riconoscimenti o dati di risultato.
Se una di queste cose servisse, va chiesta a Fabio.

## Product Principles

1. **Tre letture nello stesso spazio.** Chi sa già deve trovare in fretta;
   chi arriva freddo deve poter capire da zero; chi studia deve ritrovare un
   tema o un test senza passare dalla presentazione. Nessuna può essere
   servita a spese delle altre.
2. **Nessuna delle quattro strade ha la precedenza.** Contatto, WhatsApp,
   presenza, comprensione del percorso: il design non ne privilegia una.
3. **Si può conoscere prima di impegnarsi.** L'accessibilità degli eventi
   pubblici è parte del posizionamento e va resa visibile.
4. **Il percorso non si racconta a memoria.** Titoli, temi e date vengono da
   `lezioni.js`. Dove il dato manca, lo stato «in definizione» è una risposta
   legittima.
5. **Tutto esiste due volte.** Italiano e inglese sono lo stesso sito, non
   uno principale e una traduzione. L'unica eccezione decisa sono i tre test
   solo in italiano.

## Accessibility & Inclusion

- Il tema chiaro usa toni d'oro scuriti apposta per superare il contrasto
  **WCAG AA** su fondo avorio. Un accento più chiaro romperebbe il requisito.
- `prefers-reduced-motion: reduce` è rispettato in tutto il sito.
- Il pubblico consulta spesso da telefono: il sito deve reggere a larghezza
  ridotta senza perdere informazioni. I comandi isolati sono alti almeno
  44px.
- **Leggibilità anche per chi è dislessico** (misure della British Dyslexia
  Association, novembre 2026): testi da leggere in Inter ad almeno 16px,
  note ad almeno 14px, mai giustificati, interlinea almeno 1,5. I testi lunghi
  restano in sans; il serif va a titoli, citazioni brevi e prima schermata.
  Vale anche per test, argomenti, privacy e giochi, che hanno fogli di stile
  propri.
- **Niente movimento che parte da solo**: si muove solo ciò che risponde a un
  gesto.
