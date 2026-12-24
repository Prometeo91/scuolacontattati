/* I TESTI DEL LIBRO DA SFOGLIARE, nelle due lingue. Vengono dalle slide del
   seminario in natura «Ricchezza, abbondanza e mission» di Anna Carla
   Digregorio: sono scelti e messi in pagina, non riscritti. Non correggerli.

   Ogni testo si scrive con la sua traduzione accanto (prima l'italiano, poi
   l'inglese), così nessuna delle due lingue resta indietro: controlla.js dà
   errore se ne manca una.

   Un capitolo ha un nome (indice) e una o più parti. Ogni parte si apre con una
   tavola: numero, segno o titolo in grande. «pagine» sono gruppi di blocchi: ogni
   gruppo comincia una pagina nuova. «chiusa» è una frase che riempie la facciata
   rimasta libera quando la tavola seguente finirebbe a destra. La divisione in
   pagine la fa sfoglia.js secondo lo schermo. */
(function(){
  var EN=document.documentElement.lang==='en';
  function t(it,en){return EN?en:it;}
  function p(it,en){return '<p>'+t(it,en)+'</p>';}
  function det(it,en){return '<p class="det">'+t(it,en)+'</p>';}
  function h(it,en){return '<h4>'+t(it,en)+'</h4>';}
  function fonte(it,en){return '<p class="aut">'+t(it,en)+'</p>';}
  /* un punto numerato: titolo e testo in italiano, poi in inglese */
  function punto(n,it,en){var x=t(it,en); return '<div class="lb-punto"><b>'+n+'</b><h4>'+x[0]+'</h4><p>'+(x[1]||'')+'</p></div>';}
  function elenco(it,en){return '<ul>'+t(it,en).map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';}
  function prove(it,en){return '<p class="et">'+t('Le prove','The trials')+'</p>'+elenco(it,en);}
  function coppie(it,en){return '<dl class="lb-coppie">'+t(it,en).map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join('')+'</dl>';}

  /* i segni: cerchio, croce e semicerchio, come li spiegano le slide */
  function sg(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';}
  var URANO=sg('<path d="M5 3c2.6 3.4 2.6 8.4 0 11.8M19 3c-2.6 3.4-2.6 8.4 0 11.8M7 8.9h10M12 3.6v11.2"/><circle cx="12" cy="18" r="3.2"/>'),
      NETTUNO=sg('<path d="M12 2.6v18.8M8 17h8M4.8 4v3.4a7.2 7.2 0 0 0 14.4 0V4M3 5.8l1.8-2.2 1.8 2.2M17.4 5.8l1.8-2.2L21 5.8M10.2 4.8L12 2.6l1.8 2.2"/>'),
      PLUTONE=sg('<circle cx="12" cy="5.8" r="3.1"/><path d="M5 5.4a7 7 0 0 0 14 0M12 12.4v9M8 17.2h8"/>');
  function glifo(d,it,en){return '<div><span>'+sg(d)+'</span>'+p(it,en)+'</div>';}

  /* la spirale dell'abbondanza, ricalcata sul disegno di Anna Carla: un cerchio, un arco e la spirale
     che dal centro arriva al cerchio. Ripetuta tre volte, come nella pagina (libro/index.html) */
  function spirale(giro,centro,it,en){
    return '<figure><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="50" cy="50" r="46.5"/><path d="M9.3 70.3A37.9 37.9 0 0 1 46.2 40.9A37.9 37.9 0 0 1 84.1 80.2"/><path d="'+giro+'"/>'+centro+'</svg><figcaption>'+t(it,en)+'</figcaption></figure>';
  }
  var disco='<circle cx="48.3" cy="73.2" r="6.5" fill="currentColor" stroke="none"/>',
      cuore='<path fill="currentColor" stroke="none" d="M48.3 79.8c-7.6-4.9-9.2-8.7-7.8-11.6 1.6-3.1 6.2-2.9 7.8.7 1.6-3.6 6.2-3.8 7.8-.7 1.4 2.9-.2 6.7-7.8 11.6z"/>',
      semi='<ellipse fill="currentColor" stroke="none" cx="48.3" cy="67.4" rx="1.9" ry="3" transform="rotate(0 48.3 67.4)"/><ellipse fill="currentColor" stroke="none" cx="42.8" cy="71.6" rx="1.9" ry="3" transform="rotate(72 42.8 71.6)"/><ellipse fill="currentColor" stroke="none" cx="53.8" cy="71.6" rx="1.9" ry="3" transform="rotate(-72 53.8 71.6)"/><ellipse fill="currentColor" stroke="none" cx="44.9" cy="77.9" rx="1.9" ry="3" transform="rotate(36 44.9 77.9)"/><ellipse fill="currentColor" stroke="none" cx="51.7" cy="77.9" rx="1.9" ry="3" transform="rotate(-36 51.7 77.9)"/>',
      aperta='M36 75.8C34.8 72.9 35.4 69.3 37 66.5C38.6 63.7 41.5 61.6 44.6 60.8C47.7 59.9 51 60.3 53.8 61.7C56.7 63.1 58.9 65.6 59.9 68.5C61 71.4 61.1 74.6 60.2 77.7C59.4 80.7 57.5 83.6 54.7 85.8C51.9 88.1 48 89.4 43.8 89.1C39.7 88.8 35.2 86.9 32 83.3C28.8 79.6 27.1 74.4 27.7 69.2C28.3 64.1 31.2 59 35.4 55.8C39.7 52.6 45.3 51.3 50.5 52C55.7 52.8 60.5 55.5 63.8 59.5C67.1 63.4 68.9 68.5 68.7 73.5C68.5 78.5 66.3 83.3 63.1 87.2C59.9 91.1 55.6 94.7 50 96.4';      /* senza il disco: al centro ci stanno il cuore e i semi */
  var SPIRALI='<div class="lb-spirali">'+spirale('M51.6 77C51 78.2 50 79.6 48.1 80.7C46.2 81.8 43.5 81.9 41 80.8C38.5 79.6 36.1 77.2 35.5 74.1C34.8 71 36 67.6 38 65.1C39.9 62.5 43 60.9 46.1 60.4C49.2 60 52.5 60.7 55.1 62.4C57.7 64.1 59.5 66.8 60.3 69.7C61.1 72.7 60.9 75.8 59.9 78.8C58.8 81.7 56.7 84.5 53.7 86.6C50.8 88.6 46.8 89.6 42.6 89C38.4 88.4 34.1 86.1 31.2 82.3C28.3 78.5 27 73.2 27.9 68.1C28.8 63 31.9 58.2 36.2 55.2C40.6 52.3 46.2 51.3 51.3 52.2C56.4 53.1 61 55.9 64.2 59.9C67.3 63.9 69 68.9 68.7 73.9C68.4 78.8 66.2 83.5 63 87.3C59.8 91.2 55.5 94.8 50 96.4',disco,'La spirale','The spiral')+spirale(aperta,cuore,'Il nucleo','The core')+spirale(aperta,semi,'I semi','The seeds')+'</div>';
  var PIRAMIDE='<ol class="lb-piramide">'+t(['Dio','Arcangeli','Angeli','Uomo','Animali','Piante','Minerali','Cose','Demoni'],['God','Archangels','Angels','Human','Animals','Plants','Minerals','Things','Demons']).map(function(x,i){return '<li'+(i===3?' class="uomo"':'')+'>'+x+'</li>';}).join('')+'</ol>';

  window.SC_LIBRO={
  fronte:{
    titolo:'Ricchezza, Abbondanza e Mission',
    sotto:t('Le chiavi della realizzazione interiore','The keys to inner realisation'),
    firma:t('Pagine dal seminario di<br>Anna Carla Digregorio','Pages from the seminar by<br>Anna Carla Digregorio')},
  epigrafe:{
    testo:t('«L’abbondanza non è qualcosa che acquisisci, ma è qualcosa con cui sintonizzarti.»','“Abundance is not something we acquire. It is something we tune into.”'),
    firma:'Wayne Dyer'},
  fine:{
    testo:t('La vera abbondanza è l’energia che nasce quando ci allineiamo alla nostra vera essenza, ascoltiamo il richiamo della nostra missione e ci permettiamo di sintonizzarci alla nostra esistenza, in uno stato di eudaimonia!','True abundance is the energy that arises when we align with our true essence, listen to the call of our mission and allow ourselves to attune to our existence, in a state of eudaimonia!'),
    firma:'Anna Carla Digregorio'},
  dove:{
    titolo:t('Dove trovare il libro','Where to find the book'),
    righe:t(['Libreria Roma, P.zza Aldo Moro 13, Bari.','Si ordina in tutte le librerie e sul web.','Gagliano Edizioni'],['Libreria Roma, P.zza Aldo Moro 13, Bari.','It can be ordered from any bookshop and online.','Gagliano Edizioni']),
    nota:t('Le pagine che hai sfogliato riprendono il seminario in natura «Ricchezza, abbondanza e mission». Non sono quelle del libro stampato.','The pages you have just read come from the seminar in nature “Wealth, abundance and mission”. They are not the pages of the printed book.')},

  capitoli:[
    {id:'alc', nome:t('La prospettiva alchemica','The alchemical perspective'), parti:[{
      t:t('La prospettiva alchemica','The alchemical perspective'),
      extra:coppie([['piombo','oro'],['ombra','luce'],['materia grezza','materia raffinata'],['natura inferiore','natura superiore']],[['lead','gold'],['shadow','light'],['raw matter','refined matter'],['lower nature','higher nature']]),
      pagine:[[
        det('L’alchimia è il potere innato dell’uomo di trasformare sé stesso.','Alchemy is the innate human power to transform oneself.'),
        p('Servirà comprare la «zappa» migliore se non so come coltivare il terreno? Non è lo strumento in sé a fare la differenza, ma il terreno su cui viene usato.','What use is buying the best “hoe” if I do not know how to work the soil? It is not the tool itself that makes the difference, but the soil on which it is used.'),
        p('Come un diamante: subirà urti, pressioni, levigature, per manifestarsi in tutta la sua luce! Dalla grafite al diamante grezzo: opera della natura. Dal diamante grezzo al diamante raffinato: opera dell’uomo.','Like a diamond: it will undergo knocks, pressure and polishing, to manifest in all its light! From graphite to rough diamond: the work of nature. From rough diamond to refined diamond: the work of man.'),
        p('La vera realizzazione di noi stessi nasce da una trasformazione interiore autentica e profonda. Ricchezza, abbondanza e mission sono le manifestazioni naturali di questa metamorfosi, e non qualcosa da inseguire all’esterno.','The true realisation of ourselves arises from an authentic and deep inner transformation. Wealth, abundance and mission are the natural manifestations of this metamorphosis, and not something to chase outside.')]],
      chiusa:t('Prima o poi l’esterno si adegua al nostro interno.','Sooner or later the outside adapts to what is inside us.')}]},

    {id:'def', nome:t('Ricchezza, abbondanza, mission','Wealth, abundance, mission'), parti:[{
      t:t('Ricchezza<br>Abbondanza<br>Mission','Wealth<br>Abundance<br>Mission'), tt:t('Ricchezza, abbondanza, mission','Wealth, abundance, mission'), parole:true, fluido:true,
      pagine:[[
        h('Ricchezza','Wealth')+p('Ciò che è già dentro di noi e si manifesta all’esterno come riflesso nel piano fisico. È il nostro valore intrinseco. Si riflette nel mondo attraverso le nostre azioni e il nostro modo di essere.','What is already within us and manifests outwardly as a reflection in the physical plane. It is our intrinsic value. It is reflected in the world through our actions and our way of being.'),
        h('Abbondanza','Abundance')+p('È il potenziale di tutto ciò che possiamo ricevere e manifestare. L’insieme di tutte le possibilità e opportunità che la vita può offrirci.','It is the potential of all we can receive and manifest. The sum of all the possibilities and opportunities that life can offer us.'),
        h('Mission','Mission')+p('Il faro che illumina il nostro cammino. Il contributo unico che possiamo offrire al mondo, il senso profondo per cui siamo qui.','The lighthouse that illuminates our path. The unique contribution we can offer to the world, the deep purpose for which we are here.')],
       [h('Ricchezza vs abbondanza','Wealth vs abundance')+p('Ricchezza: è una misura tangibile, non necessariamente materiale.','Wealth: it is a tangible measure, not necessarily a material one.')+p('Abbondanza: è collegata a una sensazione interiore di pienezza e soddisfazione. È una mentalità prospera: «Il Signore è il mio pastore, non manco di nulla» (Salmo 23, re Davide). È una disposizione d’animo.','Abundance: it is linked to an inner feeling of fullness and satisfaction. It is a prosperous mindset: “The Lord is my shepherd; I shall not want” (Psalm 23, King David). It is a disposition of the soul.'),
        p('Ci permette di riconoscere la bellezza e le opportunità della vita al di là di ciò che possediamo.','It allows us to recognise the beauty and opportunities of life beyond what we possess.'),
        det('La seconda può generare la prima, ma non è vero il contrario.','The second can generate the first, but the opposite is not true.')],
       [h('La felicità','Happiness')+p('<i>Felix</i>: prospero, abbondante. L’albero è <i>felix</i> quando produce frutti. Noi siamo felici quando siamo fecondi di vita, di progetti, di relazioni e viviamo secondo la nostra natura.','<i>Felix</i>: prosperous, abundant. A tree is <i>felix</i> when it bears fruit. We are happy when we are fertile with life, projects and relationships, and live according to our nature.'),
        p('Felicità è aderire perfettamente a sé stessi. Per questo occorre conoscere sé stessi: diversamente la felicità sarà sfuggente.','Happiness is adhering perfectly to oneself. For this one must know oneself: otherwise happiness will be elusive.'),
        det('«Colui che conosce tutto, ma ignora sé stesso, è privo di ogni cosa.»','“Whoever knows everything but does not know themselves lacks everything.”')+fonte('Vangelo di Tommaso','Gospel of Thomas')]],
      chiusa:t('L’abbondanza coincide con la felicità: essere in sintonia con il proprio destino.','Abundance coincides with happiness: being in tune with one’s own destiny.')}]},

    {id:'for', nome:t('Le 8 forme della ricchezza','The 8 forms of wealth'), parti:[{
      n:'8', t:t('Forme della ricchezza secondo i Veda','Forms of wealth according to the Vedas'), nota:t('Il vero benessere nasce dall’armonia tra queste dimensioni.','True well-being arises from the harmony of these dimensions.'),
      pagine:[[
        punto(1,['La conoscenza spirituale interiore','È la più importante, poiché è il mezzo dell’illuminazione.'],['Inner spiritual knowledge','It is the most important, because it is the means of enlightenment.']),
        punto(2,['Il servizio','Offrire sé stessi in un progetto di valore.'],['Service','Offering oneself in a project of value.']),
        punto(3,['La fede e il coraggio','Fiducia sia nella vita sia nell’anima.'],['Faith and courage','Trust both in life and in the soul.']),
        punto(4,['La fiducia in sé stessi','Consapevolezza del proprio potenziale.'],['Self-confidence','Awareness of one’s own potential.']),
        punto(5,['Le virtù visibili','Qualità manifestate, che generano rispetto e onore.'],['Visible virtues','Qualities made manifest, which generate respect and honour.']),
        punto(6,['Le relazioni sane','Le persone che ci sostengono e ci sono vicine.'],['Healthy relationships','The people who support us and are close to us.']),
        punto(7,['La salute e il benessere fisico e mentale'],['Physical and mental health and well-being']),
        punto(8,['La sussistenza e un’economia solida'],['Subsistence and a solid economy'])]],
      chiusa:t('Ciò che sfugge al nostro sguardo sfuggirà anche alle nostre mani!','What escapes our gaze will also escape our hands!')}]},

    {id:'dip', nome:t('Da cosa dipende l’abbondanza','What abundance depends on'), parti:[{
      n:'22', t:t('Da cosa dipende l’abbondanza?','What does abundance depend on?'), nota:t('Riconoscere le proprie difficoltà è il primo passo per trasformarle in punti di forza.','Recognising one’s own difficulties is the first step to turning them into strengths.'), pari:true,
      pagine:[[
        punto(1,['Paura del cambiamento','Resistenza al nuovo.'],['Fear of change','Resistance to the new.']),
        punto(2,['Autosabotaggi','Difficoltà a ricevere. Paura di perdere. Ossessione per il controllo o la sicurezza: non «oso».'],['Self-sabotage','Difficulty in receiving. Fear of losing. Obsession with control or security: I do not “dare”.']),
        punto(3,['Colpa, merito, vergogna, vittimismo o eroismo','Sentire la ricchezza immeritata. Sentirsi in colpa verso chi ha meno. Vergogna di avere più degli altri.'],['Guilt, merit, shame, victimhood or heroism','Feeling that wealth is undeserved. Feeling guilty towards those who have less. Shame at having more than others.']),
        punto(4,['Riconoscere il proprio valore','Quanto apportiamo, e non quanto riceviamo, mostra il nostro valore.'],['Recognising one’s own value','How much we contribute, and not how much we receive, shows our value.']),
        punto(5,['Credenze limitanti','Bloccano il flusso dell’abbondanza. «Il denaro è la radice di ogni male.» «Bisogna sudare per guadagnare.» Distorcono il rapporto con il denaro.'],['Limiting beliefs','They block the flow of abundance. “Money is the root of all evil.” “You have to sweat to earn.” They distort our relationship with money.']),
        punto(6,['Fede e paura di non farcela','Fede: ogni essere ha un ruolo nel cosmo, uno scopo e un senso.'],['Faith and fear of not making it','Faith: every being has a role in the cosmos, a purpose and a meaning.']),
        punto(7,['Gratitudine','È un attivatore di abbondanza. La lamentela e l’ingratitudine (lamentela implicita) sono un attivatore di carenza.'],['Gratitude','It is an activator of abundance. Complaint and ingratitude (implicit complaint) are an activator of lack.']),
        punto(8,['Parsimonia, non spreco','Riconoscere il valore; onorare come sacro ciò che abbiamo.'],['Thrift, not waste','Recognising value; honouring what we have as sacred.']),
        punto(9,['Generosità','Il «dare» autentico genera un circolo virtuoso, sia per chi riceve sia per chi offre.'],['Generosity','Authentic “giving” creates a virtuous circle, both for those who receive and for those who offer.']),
        punto(10,['Differenza tra impegno e sforzo','Il nostro agire diviene potente perché animato da un senso profondo, quando lo rendiamo «prezioso».'],['Difference between commitment and effort','Our action becomes powerful because it is animated by a deep meaning, when we make it “precious”.']),
        punto(11,['Presenza e proattività','Non attendere che qualcosa accada, ma prendere azioni concrete in sintonia con la mission.'],['Presence and proactivity','Not waiting for something to happen, but taking concrete action in tune with the mission.']),
        punto(12,['Astrattezza','Disconnessione dal piano materiale. «Tutto e subito», «tutto facile».'],['Abstractness','Disconnection from the material plane. “Everything, right now”, “everything easy”.']),
        punto(13,['Impazienza e fuga','Abbandonare prima che si sviluppi. Portano a una conoscenza parziale.'],['Impatience and escape','Giving up before it develops. They lead to partial knowledge.']),
        punto(14,['Coerenza','Le mie azioni quotidiane, i pensieri, le mie abitudini sono allineate con la vita che voglio creare?'],['Coherence','Are my daily actions, my thoughts, my habits aligned with the life I want to create?']),
        punto(15,['Comunicazione con il campo morfogenetico (universo)','Siamo co-creatori: ogni pensiero, sentimento e intenzione viene in relazione con il campo di coscienza.'],['Communication with the morphogenetic field (universe)','We are co-creators: every thought, feeling and intention comes into relation with the field of consciousness.']),
        punto(16,['Chiarezza di sentimento','Non desideriamo il denaro in sé, ma le emozioni e le esperienze che esso può offrire.'],['Clarity of feeling','We do not desire money in itself, but the emotions and experiences it can offer.']),
        punto(17,['Responsabilità','Prendere in mano la propria vita. Responsabilizzarsi non è colpevolizzarsi, ma accogliere il proprio potere creativo.'],['Responsibility','Taking one’s life into one’s own hands. Taking responsibility is not blaming oneself, but welcoming one’s own creative power.']),
        punto(18,['Risultati vs frutti','Il valore sta nell’azione e non nel risultato. Impegno pieno dà frutti sempre!'],['Results vs fruits','The value lies in the action and not in the result. Full commitment always bears fruit!']),
        punto(19,['Riconoscere l’abbondanza','Imparare a vedere l’oro nelle piccole cose moltiplica l’abbondanza!'],['Recognising abundance','Learning to see the gold in small things multiplies abundance!']),
        punto(20,['Intenzione profonda','Comprendere perché desideriamo l’abbondanza: per essere persone più generose e libere, o per paura, approvazione, vanità.'],['Deep intention','Understanding why we desire abundance: to be more generous and freer people, or out of fear, approval, vanity.']),
        punto(21,['Vision o sogno','Per prima cosa: sapere dove voglio andare.'],['Vision or dream','First of all: knowing where I want to go.']),
        punto(22,['Chiarezza d’intento','Un intento confuso porta azioni contraddittorie e risultati incoerenti.'],['Clarity of intent','A confused intent brings contradictory actions and incoherent results.'])]],
      chiusa:t('«Non cercare di diventare un uomo di successo, ma piuttosto un uomo di valore.»','“Try not to become a man of success but rather try to become a man of value.”'), firma:'A. Einstein'}]},

    {id:'leg', nome:t('Le 6 leggi dell’abbondanza','The 6 laws of abundance'), parti:[{
      n:'6', t:t('Leggi collegate all’abbondanza','Laws connected to abundance'), nota:t('Non si tratta di credere ciecamente a esse, ma di osservare, sperimentare, applicare.','It is not a matter of believing in them blindly, but of observing, experimenting, applying.'), fluido:true,
      pagine:[[
        punto(1,['Legge della gestazione','Come un seme, come un fiore, come un frutto. L’impazienza non porterà un fiore a sbocciare prima, ma potrebbe farci rinunciare a godere della sua bellezza prima che sbocci.'],['Law of gestation','Like a seed, like a flower, like a fruit. Impatience will not make a flower bloom sooner, but it could make us give up enjoying its beauty before it blooms.']),
        punto(2,['Legge di attrazione','Non attraiamo ciò che vogliamo, ma ciò che siamo. La ricchezza esterna è riflesso della ricchezza interiore.'],['Law of attraction','We do not attract what we want, but what we are. Outer wealth is a reflection of inner wealth.']),
        punto(3,['Legge dell’aspettativa','Attaccamento e insicurezza bloccano il risultato. Invece, per poter manifestare ciò che desideriamo (i frutti), bisogna «guardare dentro».'],['Law of expectation','Attachment and insecurity block the result. Instead, to be able to manifest what we desire (the fruits), we must “look within”.']),
        punto(4,['Legge del lasciare andare','Libera dal bisogno di dimostrare qualcosa o punire qualcuno. L’energia deve fluire liberamente, ma i legami col passato la bloccano.'],['Law of letting go','It frees us from the need to prove something or punish someone. Energy must flow freely, but ties with the past block it.'])],
       [punto(5,['Legge dell’abbondanza','L’universo è per sua natura abbondante: 1&nbsp;seme →&nbsp;1&nbsp;albero →&nbsp;tanti&nbsp;frutti →&nbsp;tanti&nbsp;semi →&nbsp;tanti&nbsp;alberi.'],['Law of abundance','The universe is abundant by nature: 1&nbsp;seed →&nbsp;1&nbsp;tree →&nbsp;many&nbsp;fruits →&nbsp;many&nbsp;seeds →&nbsp;many&nbsp;trees.']),
        SPIRALI,
        p('La cornucopia è un vortice che attira e amplifica l’energia in noi. La sua forza nasce dal centro e si irradia ed espande all’esterno: ancorarsi al nucleo.','The cornucopia is a vortex that attracts and amplifies the energy in us. Its strength arises from the centre and radiates and expands outwards: anchoring oneself to the core.'),
        p('Al centro, «semi in attesa del nostro sguardo consapevole»: sono i semi di ciò che in potenza potremmo realizzare nella nostra vita.','At the centre, “seeds awaiting our conscious gaze”: they are the seeds of what we could potentially realise in our life.'),
        p('È collegata al 1° chakra: sopravvivenza, insicurezza, radicamento. Uno squilibrio ci disconnette dall’abbondanza. Esempio:','It is connected to the 1st chakra: survival, insecurity, grounding. An imbalance disconnects us from abundance. Example:')+
        elenco(['Paesi occidentali (attivi nel 3° chakra): frequenze disarmoniche.','Paesi in via di sviluppo (prime lezioni di vita): anime più giovani.'],['Western countries (active in the 3rd chakra): disharmonious frequencies.','Developing countries (first life lessons): younger souls.'])],
       [punto(6,['Legge del potere personale','Tutto ciò che è sopra di noi ci domina ed è nostro padrone. Su quale piano ci posizioniamo? Sovrano o suddito? Libero o schiavo? Le dipendenze sono il contrario della libertà.'],['Law of personal power','Everything that is above us dominates us and is our master. On which plane do we place ourselves? Sovereign or subject? Free or slave? Dependencies are the opposite of freedom.']),
        PIRAMIDE]],
      chiusa:t('Più diamo ciò che siamo, più riceviamo ciò di cui abbiamo bisogno.','The more we give what we are, the more we receive what we need.')}]},

    {id:'mis', nome:t('La mission','Mission'), parti:[{
      t:t('La mission','Mission'), nota:t('La direzione in cui la nostra essenza desidera donarsi!','The direction in which our essence wishes to give itself!'), grande:true,
      pagine:[[
        p('C’è una forma più profonda di abbondanza: quella che nasce quando mettiamo in circolo «ciò che siamo, ciò che amiamo e ciò che sappiamo fare».','There is a deeper form of abundance: the one that arises when we put into circulation “what we are, what we love and what we know how to do”.'),
        h('Missione della personalità','Mission of the personality')+p('Ruolo nella vita quotidiana. Madre, padre, partner, intraprendere una professione specifica.','A role in daily life. Mother, father, partner, taking up a specific profession.'),
        h('Missione dell’anima','Mission of the soul')+p('Capacità di trasmettere al mondo la propria essenza (il proprio messaggio, una qualità unica interiore), indipendentemente da come verrà manifestata.','The ability to convey one’s own essence to the world (one’s own message, a unique inner quality), regardless of how it will be manifested.'),
        det('La missione non si pianifica con la mente, né si può forzare: si scopre camminando.','The mission is not planned with the mind, nor can it be forced: it is discovered by walking.')],
       [h('Il dolore come chiave della missione','Pain as the key to the mission')+p('Il dolore non è un ostacolo alla missione, ma la porta attraverso cui si rivela. Proprio nella nostra ferita si cela la nostra più grande medicina.','Pain is not an obstacle to the mission, but the door through which it reveals itself. It is in our very wound that our greatest medicine is hidden.'),
        p('Quando trasmutiamo il nostro tormento interiore, questo si trasfigura in dono: è il principio della metamorfosi.','When we transmute our inner torment, it is transfigured into a gift: it is the principle of metamorphosis.'),
        det('Ciò che ci ha fatto cadere, ora ci eleva; ciò che ci ha spezzato ora diviene il fondamento della nostra forza e della nostra missione.','What made us fall now raises us; what broke us now becomes the foundation of our strength and of our mission.')],
       [h('Il viaggio del vasaio','The potter’s journey')+p('Immagina… L’anima è il vasaio e la tua vita è un blocco di argilla grezzo: informe, caotica, densa.','Imagine… The soul is the potter and your life is a rough block of clay: shapeless, chaotic, dense.'),
        p('La lavora, la preme con le dita, sembra quasi spezzarla. Ma ogni pressione ha il suo scopo: dare forma. Ciò che prima sembrava solo sofferenza col tempo diviene curva armoniosa, una cavità che potrà contenere qualcosa.','It works it, presses it with its fingers, almost seems to break it. But every pressure has its purpose: to give shape. What at first seemed only suffering becomes, with time, a harmonious curve, a hollow that will be able to hold something.'),
        p('È lì che nasce la missione: nella parte più vuota e fragile del vaso, quella che ha conosciuto il vuoto e ora può accogliere.','That is where the mission is born: in the emptiest and most fragile part of the vase, the one that has known emptiness and can now receive.')]],
      chiusa:t('Là dove c’è missione c’è abbondanza. Là dove c’è resistenza alla missione c’è scarsità!','Where there is mission there is abundance. Where there is resistance to the mission there is scarcity!')}]},

    {id:'chi', nome:t('Le 3 chiavi della realizzazione','The 3 keys to realisation'), parti:[
      {n:'3', t:t('Chiavi della realizzazione interiore','Keys to inner realisation'), nota:t('Movimenti trasformativi profondi che tutti attraversiamo, prima o poi.','Deep transformative movements that we all go through, sooner or later.'),
       pagine:[[
        p('Quando facciamo riferimento alla realizzazione interiore intendiamo il frutto del processo di individuazione: il cammino per diventare chi si è davvero, al di là delle maschere o aspettative esterne, vivendo in accordo con la propria verità profonda.','When we refer to inner realisation we mean the fruit of the process of individuation: the path to becoming who one really is, beyond masks or outside expectations, living in accordance with one’s own deep truth.'),
        p('Esempio: scolpire una statua dal blocco di marmo. Non si aggiunge nulla, ma si toglie ciò che non siamo, per far emergere chi siamo davvero.','Example: carving a statue from a block of marble. Nothing is added, but what we are not is taken away, so that who we really are can emerge.'),
        '<div class="lb-glifi">'+h('I glifi','The glyphs')+glifo('<circle cx="12" cy="12" r="8"/>','Cerchio: spirito','Circle: spirit')+glifo('<path d="M12 4v16M4 12h16"/>','Croce: materia','Cross: matter')+glifo('<path d="M4 8a8 8 0 0 0 16 0"/>','Semicerchio: anima','Semicircle: soul')+'</div>',
        p('Urano, Nettuno e Plutone ci «influenzano» non nel senso astrologico, ma in quanto incarnano prove simboliche da affrontare per liberare il nostro potenziale.','Uranus, Neptune and Pluto “influence” us not in the astrological sense, but because they embody symbolic trials to be faced in order to free our potential.')]],
       chiusa:t('Non pianeti, ma tappe di viaggio.','Not planets, but stages of a journey.')},
      {segno:URANO, t:t('Urano','Uranus'), nota:t('Cosa vuole essere liberato in me?','What wants to be freed in me?'),
       pagine:[[
        h('Libertà interiore','Inner freedom')+p('Liberarci da ciò che non siamo e diventare strumento per ciò che siamo venuti a portare. Abbondanza: si attiva rimanendo fedeli alla propria unicità.','Freeing ourselves from what we are not and becoming an instrument of what we came to bring. Abundance: it is activated by remaining faithful to one’s own uniqueness.'),
        p('Come un fulmine squarcia il cielo, illuminando ciò che era nascosto nell’ombra: rompe le catene e ci mostra una nuova strada.','Like a bolt of lightning that rips through the sky, illuminating what was hidden in shadow: it breaks the chains and shows us a new path.'),
        prove(['Cambiamenti improvvisi ed epifanie','Abbandono di vecchie credenze','Sfida all’identità personale e sociale'],['Sudden changes and epiphanies','Abandoning old beliefs','A challenge to personal and social identity']),
        det('«La verità vi renderà liberi.»','“The truth shall set you free.”')+fonte('Vangelo di Giovanni','Gospel of John')]],
       chiusa:t('Sono le grandi intuizioni a portare grandi ricchezze.','It is great intuitions that bring great wealth.')},
      {segno:NETTUNO, t:t('Nettuno','Neptune'), nota:t('Cosa sono chiamato ad ascoltare nel profondo?','What am I called to listen to deep within?'),
       pagine:[[
        h('Visione e fede','Vision and faith')+p('Dissoluzione dell’ego egoistico e separativo per ricordarci che «tutto è uno», ogni essere è parte di un «unico grande progetto».','Dissolution of the selfish and separative ego to remember that “all is one”, that every being is part of a “single great design”.'),
        p('Un fiume che scorre verso il mare: man mano che avanza, le sue acque si mescolano con quelle dell’oceano, perdendo la loro identità separativa per diventare parte di qualcosa di più grande.','A river flowing toward the sea: as it advances, its waters merge with those of the ocean, losing their separative identity to become part of something greater.'),
        prove(['Confine tra spiritualità e illusione','Aumento della sensibilità, con rischio di confusione','Dissoluzione di sé come essere fisso'],['The boundary between spirituality and illusion','Increased sensitivity, with a risk of confusion','Dissolution of oneself as a fixed being']),
        det('«Cercate prima il regno di Dio e la sua giustizia e tutte queste cose vi saranno date in aggiunta.»','“Seek first the kingdom of God and His righteousness, and all these things shall be added unto you.”')+fonte('Vangelo di Matteo','Gospel of Matthew')]],
       chiusa:t('Rimanere ancorati al cuore, ma aprirsi all’invisibile.','Remaining anchored to the heart, but opening up to the invisible.')},
      {segno:PLUTONE, t:t('Plutone','Pluto'), nota:t('Cosa devo lasciare morire?','What must I let die?'),
       pagine:[[
        h('Potere personale e trasformazione dell’ombra','Personal power and transformation of the shadow')+p('Affrontare le proprie ombre e attraversare le morti interiori necessarie a far emergere l’oro nascosto. È il cammino dell’alchimista.','Facing one’s own shadows and passing through the inner deaths necessary to bring out the hidden gold. It is the alchemist’s journey.'),
        p('È come il fuoco di un vulcano, invisibile agli occhi, ma capace di trasformare tutto ciò che tocca.','It is like the fire of a volcano, invisible to the eye but capable of transforming everything it touches.'),
        prove(['Esperienze trasformative e crisi profonde','Confronto con l’inconscio e le proprie ombre','Liberazione da attaccamenti distruttivi e dipendenze'],['Transformative experiences and deep crises','Confrontation with the unconscious and one’s own shadows','Release from destructive attachments and dependencies']),
        det('«Chi vorrà salvare la propria vita la perderà, ma chi perderà la propria vita a causa mia la troverà.»','“Whoever wishes to save their life will lose it, but whoever loses it for my sake will find it.”')+fonte('Vangelo di Matteo','Gospel of Matthew')]],
       chiusa:t('Morire per rinascere più aderenti al nostro nucleo.','Dying in order to be reborn closer to our core.')}]}
  ]};
})();
