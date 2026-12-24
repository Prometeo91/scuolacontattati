/* ═══════════════════════════════════════════════════
   I FILI — i temi che tornano in lezioni di anni diversi (file unico IT+EN).
   In una lezione a tutto schermo questi temi sono in oro: toccandone uno,
   scheda-lezione.js mostra il filo sulla spirale dei sette anni.

   Ogni filo: nome in italiano, nome in inglese, temi che unisce. Un tema si
   scrive come in lezioni.js, dopo anno e lezione: '3-6 Il Discernimento'.

   Regole:
   - il titolo del tema deve nominare la stessa cosa: una parola in comune non
     basta («Fuoco Prometeo» non sta con la «Messa a Fuoco»);
   - almeno due anni diversi; un tema sta in un filo solo;
   - chi cambia il testo di un tema in lezioni.js lo cambia anche qui:
     scripts/controlla.js dà errore se non lo trova.
   L'elenco è stato fatto dai titoli. I casi dubbi li ha decisi Anna Carla il
   22 dicembre 2026, e valgono anche quando i titoli non si somigliano:
   - uniti: il Focus del primo anno con la Messa a Fuoco; la Spirale Aurea e il
     Tempo come Spirale con la Legge della Misura; la Pineale con il Terzo Occhio;
     la Legge del Compenso con lo Scambio Magico; gli Arcani Evolutivi con i 22
     Sentieri Arcani;
   - separati: lo Studio a Spirale dalla Spirale Aurea; la Legge di Compensazione
     dalla Legge del Compenso; la Legge del Compenso dai temi sul Sacrificio, che
     da soli stanno tutti nel quarto anno e quindi non fanno un filo.
   ═══════════════════════════════════════════════════ */
window.SC_FILI=[
  ['Il Ricordo di Sé', 'Self-Remembering', [
    '1-6 Identificazione ed il Ricordo di Sé',
    '2-4 Ricordo di Sé e Buddheità',
    '3-2 La Legge del 13, o del Ricordo di Sé',
    '3-6 Il Ricordo di Sé ed il Testimone Silenzioso'
  ]],
  ['Il Lavoro su di Sé', 'Work on Oneself', [
    '1-1 Opus Alchemicum — Lavoro su di Sé',
    '1-1 Regole di Pratica di Lavoro su di Sé',
    '1-4 Pratica di Lavoro su di Sé',
    '2-2 Legge del Lavoro su di Sé',
    '3-2 Temperanza e Lavoro su di Sé'
  ]],
  ['La Pietra Filosofale', 'The Philosopher’s Stone', [
    '1-1 La Quintessenza e la Pietra Filosofale',
    '5-3 Lapis Philosophorum — Pietra Filosofale',
    '6-1 La Fabbricazione della Pietra Filosofale'
  ]],
  ['Solve et Coagula', 'Solve et Coagula', [
    '1-1 Il Processo di Solve et Coagula',
    '4-3 La Fiamma Violetta di Saint Germain: Solve et Coagula'
  ]],
  ['L’Ego', 'The Ego', [
    '1-1 La prigione dell’Ego',
    '1-2 Gli Schemi dell’Ego',
    '1-3 La Mente e l’Ego Spirituale',
    '2-2 La Trappola dell’Ego'
  ]],
  ['I 3 Veleni', 'The 3 Poisons', [
    '1-1 I 3 Veleni e i 3 Rimedi',
    '4-3 I 3 veleni: ignoranza, avversione, attaccamento'
  ]],
  ['Kairos e Kronos', 'Kairos and Kronos', [
    '1-2 L’Hic et Nunc — Kairos e Kronos',
    '7-1 Kronos, Kairos e Aion il Tempo di Dio'
  ]],
  ['Il Qui ed Ora', 'Here and Now', [
    '1-2 Il Dramma ed il Potere del Qui ed Ora',
    '1-5 Legge del Qui ed Ora',
    '5-3 Autosugestione: Subconscio — Qui ed Ora'
  ]],
  ['La Messa a Fuoco', 'Focus', [
    '1-2 Il Fuoco Alchemico: il Focus',
    '3-3 Legge del Focus, la Bacchetta Magica',
    '3-6 La Legge della Messa a Fuoco',
    '4-3 Legge della messa a fuoco',
    '7-3 Focus: la Bacchetta Magica del Mago'
  ]],
  ['La Legge di Liberazione', 'The Law of Liberation', [
    '1-2 La Legge di Liberazione',
    '3-4 Legge di Liberazione'
  ]],
  ['L’Attenzione', 'Attention', [
    '1-2 Mindfulness e Sati — L’Attenzione',
    '5-1 Arte dell’Attenzione'
  ]],
  ['Il Ritorno all’Uno', 'The Return to the One', [
    '1-3 La Legge del Ritorno all’Uno',
    '2-2 La Legge del 9: il Ritorno all’Uno',
    '3-5 Come Ritornare all’Uno'
  ]],
  ['La Legge di Polarità', 'The Law of Polarity', [
    '2-1 La Legge di Polarità',
    '5-2 Legge di Polarità'
  ]],
  ['La Legge del Ritmo', 'The Law of Rhythm', [
    '1-3 La Legge del Ritmo',
    '5-2 Legge del Ritmo'
  ]],
  ['Il Pendolo', 'The Pendulum', [
    '1-3 La Legge del Pendolo',
    '1-3 L’Idea di Sé e i Pendoli Mentali',
    '3-6 Trascendere la Dualità del Pendolo'
  ]],
  ['L’Eden', 'Eden', [
    '1-3 La Caduta dall’Eden',
    '3-1 Caduta e Risalita all’Eden'
  ]],
  ['Il Pi Greco', 'Pi', [
    '1-3 Legge delle Infinite Possibilità: il Pi Greco — π — e la Trinità',
    '7-3 Shin la Triplice Fiamma e il Codice π'
  ]],
  ['Causa ed Effetto', 'Cause and Effect', [
    '1-4 La Legge di Causa Effetto',
    '5-2 Legge di Causalità'
  ]],
  ['La Responsabilità', 'Responsibility', [
    '1-4 Responsabilità e Colpa: Stoicismo',
    '1-5 Leggi di Responsabilità e Legge dell’Accettazione',
    '5-2 Legge di Assunzione o Responsabilità'
  ]],
  ['La Legge di Attrazione', 'The Law of Attraction', [
    '1-4 La Legge di Attrazione e Risonanza',
    '4-1 Legge d’Attrazione come legge del corpo astrale'
  ]],
  ['La Legge di Creazione', 'The Law of Creation', [
    '1-4 La Legge di Creazione Intenzionale',
    '4-1 La Legge di Creazione'
  ]],
  ['La Pineale e il Terzo Occhio', 'The Pineal Gland and the Third Eye', [
    '1-4 La Pineale: DMT, Amandanide, Pinealina e Onde Gamma',
    '2-6 Pineale, Occhio di Horus e Occhio di Ra',
    '7-3 Attivazione del Terzo Occhio'
  ]],
  ['Il Karma', 'Karma', [
    '1-5 Legge del Karma e del Dharma',
    '1-5 Karma Positivo e Negativo',
    '1-5 Debito e Credito Karmico',
    '2-1 Karma, Destino e Libero Arbitrio',
    '2-2 Enneagramma: Via del Karma e Via del Dharma',
    '4-1 Tendenze karmiche e controtendenze',
    '4-2 I 4 tipi di Attaccamento e il destino karmico',
    '4-3 Karma e formazione del destino',
    '4-3 I 4 Lipika: i Signori del Karma'
  ]],
  ['La Legge Mistica', 'The Mystical Law', [
    '1-5 Il Seme Divino e l’Imago Dei: la Legge Mistica',
    '2-4 Legge Mistica'
  ]],
  ['Gli Autosabotaggi', 'Self-sabotage', [
    '1-5 Autosabotaggi e Vittimismo',
    '2-5 Gli Auto-Sabotaggi ed il Procrastinare'
  ]],
  ['Il Servizio', 'Service', [
    '1-5 Legge del Servizio',
    '3-4 Il Servizio e Agni Yoga'
  ]],
  ['La Spirale Aurea e la Misura', 'The Golden Spiral and Measure', [
    '3-2 La Spirale Aurea e la Costante di Fidia Φ (PHI)',
    '4-2 Legge della Misura',
    '6-2 Legge della Misura',
    '7-1 Multidimensionalità: il Tempo come Spirale e l’Io come Frattale'
  ]],
  ['La Trasmutazione', 'Transmutation', [
    '1-6 Legge Trasmutativa',
    '2-3 I 4 Passi della Trasmutazione Iniziatica',
    '5-2 La Trasmutazione Mentale',
    '5-3 Come Trasmutare le nostre Convinzioni e Credenze che bloccano il nostro Potenziale'
  ]],
  ['Mercurio, Zolfo, Sale', 'Mercury, Sulphur, Salt', [
    '1-6 Il Sal-Nitro, Mercurio-Loquens e Zolfo-Ignis',
    '6-1 Le 3 Sostanze: Mercurio, Zolfo, Sale'
  ]],
  ['Il Libero Arbitrio', 'Free Will', [
    '2-1 La Legge del Libero Arbitrio',
    '3-1 Codice Binario e Quantistico: il Libero Arbitrio'
  ]],
  ['Il Discernimento', 'Discernment', [
    '2-1 Il Bivio ed il Discernimento',
    '2-4 Giudizio e Discernimento',
    '3-6 Il Discernimento'
  ]],
  ['La Legge della Scelta', 'The Law of Choice', [
    '2-1 La Legge dell’8, o della Scelta',
    '3-4 Legge del 6 o Legge della Ricongiunzione degli Opposti o della Scelta'
  ]],
  ['La Personalità', 'Personality', [
    '2-2 Personalità, Carattere, Comportamento e Essenza',
    '4-2 La Personalità e Individualizzazione'
  ]],
  ['Maya e la Matrix', 'Maya and the Matrix', [
    '2-3 Il Velo di Maya',
    '2-6 La Maya di Krishna: Matrix e Realtà Olografica',
    '3-6 Il Sogno della Coscienza e la Matrix'
  ]],
  ['La Legge di Compensazione', 'The Law of Compensation', [
    '2-4 Legge di Compensazione',
    '3-3 Legge di Compensazione'
  ]],
  ['Il Cuore', 'The Heart', [
    '2-6 La Legge dell’Amore ed Apertura del Cuore',
    '3-4 La Via Solare della Coscienza o Via del Cuore',
    '5-3 La Magia del Cuore Puro: Tiphareth, Chokmah'
  ]],
  ['Eros', 'Eros', [
    '2-6 Le 3 Forme dell’Amore: Eros, Agapè, Philìa',
    '7-3 Eros, Centro Sessuale e Magnetismo Bianco'
  ]],
  ['L’Adam Kadmon', 'Adam Kadmon', [
    '3-1 L’Adam Kadmon',
    '6-3 Pentacolo-Adam Kadmon-Gloria'
  ]],
  ['L’Akasha', 'Akasha', [
    '3-1 Registri Akashici',
    '3-4 Da’at la Sephira Nascosta — L’Akasha',
    '4-3 Legge Akashica'
  ]],
  ['Il Femminino Sacro', 'The Sacred Feminine', [
    '3-2 La Vescica Piscis ed il Femminino Sacro',
    '5-2 Il Genere Mentale: Femminino e Mascolino Sacro e Dissacrato'
  ]],
  ['La Coscienza Cristica', 'Christ Consciousness', [
    '3-2 La Coscienza Cristica o Cristallo',
    '4-3 L’IO SONO e la coscienza cristica'
  ]],
  ['La Magia Ermetica', 'Hermetic Magic', [
    '3-3 La Magia Naturale e la Magia Ermetica',
    '3-4 Ho’oponopono e la Magia Ermetica',
    '5-1 La Magia Ermetica',
    '5-3 15 Elementi nella Magia Ermetica',
    '7-1 Magia Ermetica e Sciamanesimo: un Percorso di Trasformazione'
  ]],
  ['Lo Scambio Magico', 'Magical Exchange', [
    '3-3 La Legge dello Scambio Magico, i Sacrifici e i Re Magi',
    '5-2 Legge del Compenso o del Prezzo'
  ]],
  ['Gli Arcani', 'The Arcana', [
    '1-1 Arcani Evolutivi VII-XI',
    '1-2 Gli Arcani Evolutivi XII-XIII',
    '1-4 Arcani Evolutivi La Torre e La Stella',
    '1-6 Arcani Evolutivi: La Luna, il Sole, il Giudizio, il Mondo',
    '3-2 I 22 Sentieri Arcani'
  ]],
  ['La Legge di Connessione', 'The Law of Connection', [
    '3-3 Legge della Connessione',
    '4-3 Legge di Connessione'
  ]],
  ['Il DNA', 'DNA', [
    '3-4 Logos Divino celato nel DNA-GNA',
    '4-3 Il DNA come libro karmico',
    '5-3 Logos-Verbo-Parola-Informazione: DNA',
    '7-3 DNA e la Parola Latente',
    '7-3 I 12 Strati del DNA'
  ]],
  ['Il Padre Nostro', 'The Lord’s Prayer', [
    '3-5 Le 7 Richieste del Padre Nostro — 7 Peccati Capitali — 7 Doni dello Spirito Santo',
    '4-1 La Preghiera del Padre Nostro'
  ]],
  ['La Mano Destra e la Mano Sinistra', 'The Right Hand and the Left Hand', [
    '3-5 La Magia: il Sentiero della Mano Destra e della Mano Sinistra',
    '4-1 Legge di Evoluzione — Il Sentiero della Mano Destra',
    '4-1 Lilith, Samael, Gamaliel — Il Sentiero della Mano Sinistra'
  ]],
  ['La Freccia e il Serpente', 'The Arrow and the Serpent', [
    '3-6 La Via della Freccia e la Via del Serpente',
    '4-3 La Via della Freccia e la Via del Serpente'
  ]],
  ['La Legge di Corrispondenza', 'The Law of Correspondence', [
    '4-2 Legge di Corrispondenza',
    '5-2 Legge di Corrispondenza'
  ]],
  ['Il Filo della Coscienza', 'The Thread of Consciousness', [
    '4-3 Il Sutratma: il filo di memoria monadico',
    '6-3 Sutratma — Antahkarana — Attività Creativa',
    '7-3 L’Antahkarana: il Filo della Coscienza'
  ]],
  ['Le Tavole di Smeraldo', 'The Emerald Tablets', [
    '5-1 Come accedere alla Sapienza delle Tavole di Smeraldo',
    '6-1 Prima Proposizione Tavole di Smeraldo',
    '6-1 Seconda Proposizione Tavole di Smeraldo',
    '6-1 Terza Proposizione Tavole di Smeraldo',
    '6-2 Quarta Proposizione — Tavole di Smeraldo',
    '6-2 Quinta Proposizione — Tavole di Smeraldo',
    '6-3 Sesta Proposizione delle Tavole di Smeraldo',
    '6-3 Settima Proposizione delle Tavole di Smeraldo',
    '6-3 Ottava Proposizione delle Tavole di Smeraldo',
    '6-3 Nona Proposizione delle Tavole di Smeraldo',
    '6-3 Decima Proposizione delle Tavole di Smeraldo'
  ]]
];
