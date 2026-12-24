/* ═══════════════════════════════════════════════════
   Scuola ContattaTi — app.js
   Tutti gli script di pagina in un unico file cacheable.
   Caricato con defer: esegue dopo il parsing HTML completo.
   FILE UNICO per sito italiano (/) e inglese (/en/):
   le stringhe UI sono scelte in base a <html lang="...">.
   ═══════════════════════════════════════════════════ */

/* ── LINGUA (i18n) ──
   Per modificare una stringa dell'interfaccia aggiornala in
   ENTRAMBE le tabelle qui sotto (en e it). */
var SC_EN = (document.documentElement.lang || 'it').indexOf('en') === 0;
var SC_T = SC_EN ? {
  menu:'Menu', chiudi:'Close',
  mesi:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  mesiL:['January','February','March','April','May','June','July','August','September','October','November','December'],
  giorniL:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
  concluso:'Completed', inCorsoStato:'In progress', prossimaL:'next lesson', primaL:'first lesson',
  inProgramma:'{n} lessons planned', dateDaDefinire:'dates to be set',
  videoTitle:'Introductory video of the Scuola ContattaTi',
  inCorso:'&#9679; In progress', conclusa:'Completed', svolta:'Held', iscriviti:'Enrol',
  inCorsoOra:' — In progress now', prossima:' ✶ Next', prossimaLezione:'Next lesson',
  anno:'Year', lezione:'Lesson', temi:'Topics',
  inArrivo:'Coming soon', locandinaInArrivo:'Details coming soon',
  di:'of',
  tuttiEventi:'Show all events ▾', ingressoLibero:'Free entry',
  formAttendiTitolo:'Please wait',
  formCampiTitolo:'Check the highlighted fields', formCampiTesto:'The message has not been sent yet.',
  erroreObbligatorio:'Required field', erroreEmail:'Enter a valid email address, like name@example.com', errorePrivacy:'To send the message, accept the privacy notice.',
  formAttendiTesto:'Please wait a few seconds and try again.',
  formInviatoTitolo:'Message sent',
  formInviatoTesto:'Thank you, we will reply soon.',
  grazie:'Thank you', grazieTesto:'Your message has arrived and we will reply as soon as possible.',
  grazieTuo:'Bring a pen and a notebook: it will be your “Know Thyself Notebook”.', altroMessaggio:'Write another message',
  oggi:'today', domani:'tomorrow', inCorsoFino:'Lesson in progress, until ', comeArrivare:'Get directions',
  portaOggi:'Bring a pen and your notebook.', strisceOggi:'Blue-line parking in the centre is free today.',
  porta:'Bring a pen and your “Know Thyself Notebook”.', strisceBlu:'On Sundays the blue-line parking spaces in the centre are free.',
  puntuali:'We begin at {ora}: arriving a few minutes early leaves time to sign the attendance sheet and pay the fee.',
  promemoria:'Lesson tomorrow at {ora}', apriLezione:'Open this lesson',
  lezioneDiOggi:'Today’s lesson', annoLezione:'Year {anno}, lesson {n} of {tot}', rileggi:'Review the {n} topics', laProssima:'Next', lezioniAnno:'The lessons of Year {anno}',
  apriFile:'Open the file to save it', seraPrima:'Reminder: 6 pm the day before', giornoOra:'{giorno}, at {ora}', apriFileVoce:'Open the downloaded file to save the date.',
  invioInCorso:'Sending…',
  formErroreTitolo:'Sending error',
  formErroreTesto:'Your message has not been sent. Try again shortly, or write to us directly:',
  formTempoTitolo:'No response',
  formTempoTesto:'We do not know whether your message has arrived. Try again shortly, or write to us directly:',
  formConnTitolo:'Connection error',
  formConnTesto:'Unable to send the message. Check your connection and try again, or write to us directly:',
  mostraMeno:'Show less ▴', mostraTutte:'Show all photos ▾',
  mostraRiflessioni:'Show all reflections ▾',
  chiudi:'Close'
} : {
  menu:'Menu', chiudi:'Chiudi',
  mesi:['Gen','Feb','Mar','Apr','Mag','Giu','Lug','Ago','Set','Ott','Nov','Dic'],
  mesiL:['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
  giorniL:['Domenica','Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato'],
  concluso:'Concluso', inCorsoStato:'In corso', prossimaL:'prossima lezione', primaL:'prima lezione',
  inProgramma:'{n} lezioni in programma', dateDaDefinire:'date da definire',
  videoTitle:'Video di presentazione della Scuola ContattaTi',
  inCorso:'&#9679; In corso', conclusa:'Conclusa', svolta:'Svolta', iscriviti:'Iscriviti',
  inCorsoOra:' — In corso ora', prossima:' ✶ Prossima', prossimaLezione:'Prossima lezione',
  anno:'Anno', lezione:'Lezione', temi:'Temi',
  inArrivo:'In arrivo', locandinaInArrivo:'Locandina in arrivo',
  di:'di',
  tuttiEventi:'Mostra tutti gli eventi ▾', ingressoLibero:'Ingresso libero',
  formAttendiTitolo:'Attendi un momento',
  formCampiTitolo:'Controlla i campi evidenziati', formCampiTesto:'Il messaggio non è ancora partito.',
  erroreObbligatorio:'Campo obbligatorio', erroreEmail:'Inserisci un indirizzo email valido, come nome@esempio.it', errorePrivacy:'Per inviare il messaggio accetta l’informativa.',
  formAttendiTesto:'Attendi qualche secondo e riprova.',
  formInviatoTitolo:'Messaggio inviato',
  formInviatoTesto:'Grazie, ti risponderemo presto.',
  grazie:'Grazie', grazieTesto:'Il tuo messaggio è arrivato e ti risponderemo il prima possibile.',
  grazieTuo:'Porta una penna e un quaderno: sarà il tuo «Quaderno Conosci Te Stesso».', altroMessaggio:'Scrivi un altro messaggio',
  oggi:'oggi', domani:'domani', inCorsoFino:'Lezione in corso, fino alle ', comeArrivare:'Come arrivare',
  portaOggi:'Porta penna e quaderno.', strisceOggi:'Oggi le strisce blu del centro sono gratuite.',
  porta:'Porta una penna e il tuo «Quaderno Conosci Te Stesso».', strisceBlu:'La domenica le strisce blu del centro sono gratuite.',
  puntuali:'Si inizia alle {ora}: arrivare qualche minuto prima lascia il tempo di firmare le presenze e versare il contributo.',
  promemoria:'Domani lezione alle {ora}', apriLezione:'Apri questa lezione',
  lezioneDiOggi:'La lezione di oggi', annoLezione:'{anno}° anno, lezione {n} di {tot}', rileggi:'Rileggi i {n} temi', laProssima:'La prossima', lezioniAnno:'Le lezioni del {anno}° anno',
  apriFile:'Apri il file per salvarla', seraPrima:'Promemoria: la sera prima alle 18', giornoOra:'{giorno}, alle {ora}', apriFileVoce:'Apri il file scaricato per salvare la data.',
  invioInCorso:'Invio in corso…',
  formErroreTitolo:'Errore nell’invio',
  formErroreTesto:'Il messaggio non è partito. Riprova fra poco, oppure scrivici direttamente:',
  formTempoTitolo:'Nessuna risposta',
  formTempoTesto:'Non sappiamo se il messaggio è arrivato. Riprova fra poco, oppure scrivici direttamente:',
  formConnTitolo:'Errore di connessione',
  formConnTesto:'Impossibile inviare il messaggio. Verifica la tua connessione e riprova, oppure scrivici direttamente:',
  mostraMeno:'Mostra meno ▴', mostraTutte:'Mostra tutte le foto ▾',
  mostraRiflessioni:'Mostra tutte le riflessioni ▾',
  chiudi:'Chiudi'
};

/* ── STORAGE SICURO — localStorage può lanciare SecurityError se l'utente
      blocca tutti i cookie: questi helper non devono mai uccidere lo script ── */
function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}

/* ── APRIRE E CHIUDERE — il movimento è in fisarmonica.js; se quel file non c'è
      si apre e si chiude di colpo ── */
function apreChiude(o){
  if(window.SC_FISARMONICA)SC_FISARMONICA(o); else {o.dice(o.apri);o.mostra(o.apri);}
}
/* Un elenco che si allunga col pulsante che ha sotto: eventi, foto, riflessioni */
function allunga(btn,lista,nascosti,piu){
  btn.setAttribute('aria-expanded','false');
  btn.addEventListener('click',function(e){
    apreChiude({apri:btn.getAttribute('aria-expanded')!=='true',comando:btn,fermo:btn,subito:!e.isTrusted,
      nuovi:[].slice.call(lista.querySelectorAll(nascosti)),
      dice:function(si){btn.setAttribute('aria-expanded',si);btn.textContent=si?SC_T.mostraMeno:piu;},
      mostra:function(si){lista.classList.toggle('expanded',si);}});
  });
}

/* ── COOKIE BANNER (GDPR / ePrivacy) ── */
(function(){
  var KEY = 'sc-cookie';
  var banner = document.getElementById('cookie-banner');
  var choice = lsGet(KEY);
  if(!choice){ banner.hidden = false; }
  if(choice === 'reject'){ togliCookieGA(); }   // chi aveva rifiutato quando il sito non li cancellava

  // Cross-page: se l'utente arriva da privacy.html dopo aver rimosso sc-cookie,
  // il banner potrebbe non apparire subito (race condition con scroll restore).
  // Ricontrolliamo dopo il load completo.
  window.addEventListener('load', function(){
    if(!lsGet(KEY) && banner.hidden){ banner.hidden = false; }
  });

  function loadGA(){
    if(window.__gaLoaded) return;
    window.__gaLoaded = true;
    if(typeof gtag === 'function'){
      gtag('consent', 'update', { 'analytics_storage': 'granted' });
    }
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-2NTMVVV5GB';
    document.head.appendChild(s);
    if(typeof gtag === 'function'){
      gtag('config', 'G-2NTMVVV5GB', { 'allow_google_signals': false, 'allow_ad_personalization_signals': false });
    }
  }

  // Chi rifiuta dopo avere accettato ha ancora nel browser i cookie _ga: durano due
  // anni e Google non li toglie. Li scrive sul dominio più alto che può, quindi si
  // cancellano su ogni livello del dominio.
  function togliCookieGA(){
    var pezzi = location.hostname.split('.');
    document.cookie.split(';').forEach(function(c){
      var nome = c.split('=')[0].trim();
      if(!/^_ga(_|$)/.test(nome)) return;
      var via = nome + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = via;
      for(var i = 0; i < pezzi.length - 1; i++){ document.cookie = via + '; domain=.' + pezzi.slice(i).join('.'); }
    });
  }

  document.getElementById('cookieAccept').addEventListener('click', function(){
    lsSet(KEY, 'accept');
    chiudi();
    loadGA();
  });
  document.getElementById('cookieReject').addEventListener('click', function(){
    lsSet(KEY, 'reject');
    chiudi();
    window['ga-disable-G-2NTMVVV5GB'] = true;   // prima, così Google non li riscrive
    togliCookieGA();
  });

  // «Gestisci cookie» nel footer riapre il banner: da tastiera ci si trova sul primo
  // pulsante e, fatta la scelta, di nuovo sul link
  var manage = document.getElementById('manageCookies'), dalLink = false;
  if(manage){
    manage.addEventListener('click', function(e){
      e.preventDefault();
      banner.hidden = false;
      dalLink = true;
      document.getElementById('cookieReject').focus({preventScroll:true});
    });
  }
  function chiudi(){
    banner.hidden = true;
    if(dalLink){ dalLink = false; manage.focus({preventScroll:true}); }
  }
})();

/* Si torna alla home col tasto Indietro o ricaricando, con una posizione
   salvata: gli scroll automatici verso #anno-3 o #ancora non devono partire,
   la pagina la rimette RITORNO in fondo al file. */
var SC_RITORNO = (function(){
  try {
    var nv = performance.getEntriesByType('navigation')[0];
    return !!(nv && /^(back_forward|reload)$/.test(nv.type) && history.state && history.state.scPos);
  } catch(e) { return false; }
})();

/* ── MAIN APP (DOMContentLoaded) ── */
document.addEventListener('DOMContentLoaded', function() {

  /* Converti numero in cifra romana */
  function toRoman(n){var v=[1,4,5,9,10,40,50,90,100,400,500,900,1000],s=['I','IV','V','IX','X','XL','L','XC','C','CD','D','CM','M'],r='';for(var i=v.length-1;i>=0;i--){while(n>=v[i]){r+=s[i];n-=v[i];}}return r;}

  /* EVENTI A SCADENZA — nasconde gli elementi con data-expires superata.
     data-expires = ULTIMO GIORNO dell'evento, formato AAAA-MM-GG:
     l'elemento resta visibile per tutto quel giorno e sparisce dal successivo.
     Se tutti i .seminar-section sono scaduti, nasconde anche la sezione
     #seminario e la relativa voce di menu. */
  (function(){
    var now=new Date();
    document.querySelectorAll('[data-expires]').forEach(function(el){
      var end=new Date(el.getAttribute('data-expires')+'T23:59:59');
      if(!isNaN(end) && now>end){
        el.style.display='none';
        el.setAttribute('data-expired','1');
      }
    });
    var sem=document.getElementById('seminario');
    if(sem){
      var tot=sem.querySelectorAll('.seminar-section').length;
      var exp=sem.querySelectorAll('.seminar-section[data-expired]').length;
      if(tot>0 && tot===exp){
        sem.style.display='none';
        var nl=document.querySelector('.nav-links a[href="#seminario"]');
        if(nl) nl.style.display='none';
      }
    }
    /* JSON-LD: rimuovi gli Event con endDate superata. Google esegue il JS,
       quindi evita structured data di eventi passati senza interventi a mano.
       Tocca solo gli script ld+json in forma array (il blocco eventi). */
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(sc){
      var data;try{data=JSON.parse(sc.textContent);}catch(e){return;}
      if(!Array.isArray(data))return;
      var kept=data.filter(function(o){
        return !(o && o['@type']==='Event' && o.endDate && new Date(o.endDate)<now);
      });
      if(kept.length===data.length)return;
      if(kept.length===0){sc.parentNode.removeChild(sc);}
      else{sc.textContent=JSON.stringify(kept,null,2);}
    });
  })();

  /* THEME TOGGLE */
  var themeBtn=document.getElementById('themeToggle');
  if(themeBtn){
    var isDark=document.documentElement.getAttribute('data-theme')!=='light';
    function cambiaTema(){
      isDark=!isDark;
      if(isDark){
        document.documentElement.removeAttribute('data-theme');
        lsSet('sctema2','dark');
      } else {
        document.documentElement.setAttribute('data-theme','light');
        lsSet('sctema2','light');
      }
      apriMenu(false);
      coloreBrowser();
    }
    /* il tramonto e l'alba sono in tramonto.js */
    themeBtn.addEventListener('click',function(){
      if(window.SC_TRAMONTO)window.SC_TRAMONTO(!isDark,cambiaTema); else cambiaTema();
    });
  }

  /* EMAIL */
  var u='scuola-contattati',d='libero.it',em=u+'@'+d;
  var lnk='<a href="mailto:'+em+'" style="color:var(--text-muted)">'+em+'</a>';
  var ed=document.getElementById('email-display');
  var ef=document.getElementById('email-footer');
  if(ed)ed.innerHTML=lnk; if(ef)ef.innerHTML=lnk;

  /* HELPERS */
  var mesi=SC_T.mesi;
  var mesiL=SC_T.mesiL;
  function stato(d,m,y){var n=new Date(),s=new Date(y,m-1,d,9,0),e=new Date(y,m-1,d,13,30);if(n>=s&&n<=e)return 'in-corso';if(n>e)return 'passata';return 'futura';}
  function toggle(row,panel){var o=panel.classList.contains('open');document.querySelectorAll('.lesson-panel.open').forEach(function(p){p.classList.remove('open');var r=p.closest('.lesson-wrap').querySelector('.event-row');r.classList.remove('open');r.setAttribute('aria-expanded','false');});if(!o){panel.classList.add('open');row.classList.add('open');row.setAttribute('aria-expanded','true');}}
  /* Una lezione si apre a tutto schermo (scheda-lezione.js). Se quel file non
     c'è, o il browser non conosce <dialog>, si apre il pannello sotto la riga. */
  function alTocco(row,panel){
    function apri(){if(window.SC_SCHEDA)SC_SCHEDA.daRiga(row);else toggle(row,panel);}
    row.addEventListener('click',apri);
    row.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();apri();}});
  }
  /* Vista localizzata di una lezione: sulla pagina inglese usa il campo .en
     aggiunto in fondo a lezioni.js, altrimenti i campi italiani. Se una
     traduzione manca si ricade sull'italiano invece di mostrare un buco. */
  function loc(l){ return (SC_EN && l.en) ? l.en : l; }
  function temiHTML(t){return '<ul class="lesson-topics">'+t.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul>';}
  /* il titolo della lezione sta già nella riga sopra: nel pannello resta il sottotitolo */
  function panelHTML(l){var c=loc(l);return '<div class="lesson-panel"><div class="lesson-panel-inner">'+(c.sottotitolo?'<p class="lesson-panel-title">'+c.sottotitolo+'</p>':'')+(c.desc?'<p class="body-text-sm mb-1 lesson-desc">'+c.desc+'</p>':'')+temiHTML(c.temi)+(c.citazione?'<div class="lesson-quote">'+c.citazione+'<cite>'+c.autore+'</cite></div>':'')+'</div></div>';}

  /* per scheda-lezione.js. Gli orari si leggono qui perché il giorno della
     lezione «Aggiungi al calendario», che li porta, sparisce dalla pagina */
  var hpCal=document.getElementById('hp-calendario');
  window.SC_CAL={stato:stato,loc:loc,romano:toRoman,
    inizio:hpCal?hpCal.getAttribute('data-inizio').replace(/^0/,''):'',
    fine:hpCal?hpCal.getAttribute('data-fine'):''};

  /* INCONTRI ED EVENTI in #galleria — render da data/eventi.js (file unico
     IT+EN). Aperti e in vista: conoscere la Scuola prima di iscriversi è parte
     del suo posizionamento. Si vedono i più recenti; gli altri col pulsante. */
  var presList=document.getElementById('presList');
  if(presList && window.SC_EVENTI){
    var VISIBILI=4;
    /* Un evento con la data di oggi o successiva va in «In programma», in
       ordine di data; se non ce ne sono resta la riga scritta nell'HTML. */
    var oggi0=new Date(); oggi0.setHours(0,0,0,0);
    var futuro=function(ev){return new Date(ev.year,ev.month-1,ev.day)>=oggi0;};
    var prossimiList=document.getElementById('prossimiList');
    var inArrivo=prossimiList?SC_EVENTI.filter(futuro).reverse():[];
    var passati=SC_EVENTI.filter(function(ev){return inArrivo.indexOf(ev)<0;});
    if(inArrivo.length){
      prossimiList.hidden=false;
      var pv=document.getElementById('prossimiVuoto'); if(pv)pv.hidden=true;
    }
    inArrivo.map(function(ev){return [ev,prossimiList,-1];}).concat(passati.map(function(ev,i){return [ev,presList,i];})).forEach(function(x){
      var ev=x[0], i=x[2];
      var txt=SC_EN?ev.en:ev.it;
      var card=document.createElement('div');
      card.className='evento-card'+(i>=VISIBILI?' pres-hidden':'');
      card.innerHTML='<div class="evento-data"><p class="evento-giorno">'+ev.day+'</p><p class="evento-mese">'+mesi[ev.month-1]+' '+ev.year+'</p></div><div class="evento-vline"></div><div class="flex-1"><p class="evento-titolo">'+txt.titolo+'</p><p class="evento-dettaglio">'+txt.dettaglio+'</p>'+(ev.libero?'<p class="evento-badge"><span class="badge badge-gold">'+SC_T.ingressoLibero+'</span></p>':'')+'</div>';
      x[1].appendChild(card);
    });
    var presTog=document.getElementById('presToggle');
    if(presTog&&passati.length>VISIBILI){
      presTog.hidden=false;
      allunga(presTog,presList,'.pres-hidden',SC_T.tuttiEventi);
    }
  }

  /* ── LA BARRA IN ALTO ──
     Sul telefono le voci stanno in un menu che scende sopra la pagina: lo stato
     è l'aria-expanded del pulsante, e il CSS segue quello. */
  var barra=document.querySelector('.barra'), menuBtn=barra&&barra.querySelector('.nav-toggle');
  function menuAperto(){ return !!menuBtn&&menuBtn.getAttribute('aria-expanded')==='true'; }
  function apriMenu(si){
    if(!menuBtn||si===menuAperto())return;
    menuBtn.setAttribute('aria-expanded',si);
    menuBtn.firstElementChild.textContent=si?SC_T.chiudi:SC_T.menu;
    segui();
  }
  /* La barra del browser prende il colore di quella del sito */
  function coloreBrowser(){
    var c=barra&&getComputedStyle(barra).getPropertyValue('--barra-fondo').trim(), m=document.getElementById('metaThemeColor');
    if(c&&m&&m.content!==c)m.content=c;
  }

  /* Il filo sul bordo della barra arriva alla voce della sezione che si sta
     leggendo, e la riempie man mano che si va avanti. Conta la linea al 30%
     dello schermo sotto la barra, la stessa per la voce corrente. Dopo
     l'ultima voce il filo prosegue fino al bordo destro mentre la pagina
     finisce. Dove le voci non si vedono (telefono) dice a che punto è la
     pagina; nelle pagine proprie, sul computer, non c'è. */
  var computer=window.matchMedia('(min-width: 1024px)'), hero=document.querySelector('.hero');
  var filo=barra&&barra.querySelector('.nav-filo'), larga=1, alta=64, corrente=null;
  var voci=[].map.call(barra?barra.querySelectorAll('.nav-links > a'):[],function(a){
    var id=a.getAttribute('data-id')||(a.getAttribute('href').charAt(0)==='#'&&a.getAttribute('href').slice(1));
    return {a:a, sez:id&&document.getElementById(id)};
  }).filter(function(v){ return v.sez; });
  /* le misure della barra cambiano solo con lo schermo e coi caratteri: a ogni
     scorrimento si leggono soltanto le sezioni */
  function misuraBarra(){
    if(!barra)return;
    larga=barra.offsetWidth; alta=barra.offsetHeight;
    document.documentElement.style.setProperty('--nav-h',alta+'px');
    var sin=barra.getBoundingClientRect().left;
    voci.forEach(function(v){
      var r=v.a.getBoundingClientRect(), q=parseFloat(getComputedStyle(v.a).paddingLeft);
      v.da=r.left-sin+q; v.al=r.right-sin-q;
    });
    segui();
  }
  function segui(){
    if(!barra)return;
    var y=window.scrollY, vista=window.innerHeight, linea=alta+vista*0.3, fine=Math.max(1,document.documentElement.scrollHeight-vista);
    var inOro=!!hero&&!menuAperto()&&hero.getBoundingClientRect().bottom>alta+1, i=-1, x=0, r=null;
    voci.forEach(function(v,k){ var q=v.sez.getBoundingClientRect(); if(q.height&&q.top<=linea){ i=k; r=q; } });
    if(y<8)i=-1;
    var dentro=i>=0&&linea<r.bottom;
    if(!computer.matches)x=larga*Math.min(1,y/fine);
    else if(i>=0){
      x=voci[i].da+(voci[i].al-voci[i].da)*Math.min(1,(linea-r.top)/Math.max(1,r.height));
      if(!dentro&&i===voci.length-1)x+=(larga-x)*Math.min(1,(linea-r.bottom)/Math.max(1,fine-y+linea-r.bottom));
    }
    filo.style.transform='scaleX('+(x/larga).toFixed(4)+')';
    var ora=dentro?voci[i].a:null;
    if(ora!==corrente){
      if(corrente)corrente.removeAttribute('aria-current');
      if(ora)ora.setAttribute('aria-current','true');
      corrente=ora;
    }
    barra.classList.toggle('scorsa',y>8);
    if(hero&&barra.classList.contains('sulla-prima')!==inOro){ barra.classList.toggle('sulla-prima',inOro); coloreBrowser(); }
  }
  if(barra){
    /* chi arriva a metà pagina trova la barra già del suo colore, senza dissolvenza */
    barra.classList.add('ferma');
    misuraBarra(); coloreBrowser();
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ barra.classList.remove('ferma'); }); });
    var inCoda=false;
    window.addEventListener('scroll',function(){
      if(!inCoda){ inCoda=true; requestAnimationFrame(function(){ inCoda=false; segui(); }); }
    },{passive:true});
    window.addEventListener('resize',misuraBarra);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(misuraBarra);

    menuBtn.addEventListener('click',function(){ apriMenu(!menuAperto()); });
    barra.querySelector('.nav-panel').addEventListener('click',function(e){ if(e.target.closest('a'))apriMenu(false); });
    /* tendina «Test» e menu: si chiudono toccando fuori e con Esc, che
       riporta il fuoco sul comando che li ha aperti */
    var test=barra.querySelector('.nav-drop');
    /* con le lettere allargate la tendina uscirebbe a destra: si sposta di quanto serve */
    test.addEventListener('toggle',function(){
      var m=test.querySelector('.nav-drop-menu'); m.style.marginLeft='';
      if(test.open&&computer.matches)m.style.marginLeft=Math.min(0,larga-8-m.getBoundingClientRect().right)+'px';
    });
    document.addEventListener('click',function(e){
      if(test.open&&!test.contains(e.target))test.open=false;
      if(!barra.contains(e.target))apriMenu(false);
    });
    document.addEventListener('keydown',function(e){
      if(e.key!=='Escape')return;
      if(test.open){ test.open=false; test.querySelector('summary').focus(); }
      else if(menuAperto()){ apriMenu(false); menuBtn.focus(); }
    });
    if(computer.addEventListener)computer.addEventListener('change',function(){ apriMenu(false); });
  }

  /* VIDEO FACADE — swap CSS thumbnail with embedded YouTube iframe on user action */
  function activateVideoFacade(facade) {
    var videoId = facade.getAttribute('data-video-id');
    if (!videoId) return;
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0&modestbranding=1';
    iframe.title = facade.getAttribute('data-video-title') || SC_T.videoTitle;
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    facade.innerHTML = '';
    facade.appendChild(iframe);
    facade.style.cursor = 'default';
    facade.removeAttribute('role');
    facade.removeAttribute('tabindex');
    facade.removeAttribute('aria-label');
    /* Il pulsante non c'è più: senza, da tastiera si ripartiva dall'inizio della pagina */
    iframe.focus({ preventScroll: true });
  }
  document.querySelectorAll('.video-facade').forEach(function(facade) {
    facade.addEventListener('click', function() { activateVideoFacade(facade); });
    facade.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateVideoFacade(facade);
      }
    });
  });

  /* La riga già in pagina prende stato, scritta e bollino di quella nuova, ma resta
     lo stesso elemento: scheda-lezione.js la conosce, e può essere aperta. */
  function aggiornaRiga(r,nuova){
    var aperta=r.classList.contains('open');
    r.className=nuova.className; r.classList.toggle('open',aperta);
    ['.event-title','.badge'].forEach(function(s){var a=r.querySelector(s), b=nuova.querySelector(s); if(a&&b)a.parentNode.replaceChild(b,a);});
  }
  /* La prima volta scrive le righe, le altre volte le aggiorna (vedi riguarda) */
  function renderAnno(lista,listId,label){
    var el=document.getElementById(listId);if(!el)return;
    var prossimaTrovata=false,adessoTrovato=false;
    lista.forEach(function(l,i){
      var gia=el.children[i];
      var w=document.createElement('div');w.className='lesson-wrap';
      var hasDate=l.day&&l.month&&l.year;
      var data=hasDate?l.day+' '+(SC_EN?mesiL[l.month-1]:mesiL[l.month-1].toLowerCase())+' '+l.year:'';
      var st=hasDate?stato(l.day,l.month,l.year):null;
      var isPr=st==='futura'&&!prossimaTrovata;
      if(st==='futura')prossimaTrovata=true;
      /* in oro pieno una riga sola: la lezione di oggi, se no la prossima */
      var ad=(st==='in-corso'||isPr)&&!adessoTrovato;
      if(ad)adessoTrovato=true;
      var bc,bt;
      if(st==='in-corso'){bc='badge badge-green';bt=SC_T.inCorso;}
      else if(st==='passata'){bc='badge badge-muted';bt=SC_T.svolta;}
      else if(isPr){bc='badge badge-gold';bt=SC_T.iscriviti;}
      else if(st==='futura'){bc='badge badge-purple';bt=mesiL[l.month-1]+' '+l.year;}
      else{bc='';bt='';}
      var sfx=st==='in-corso'?SC_T.inCorsoOra:isPr?SC_T.prossima:'';
      if(!l.titolo){
        var dataBadge=hasDate?'<span class="'+bc+'">'+bt+'</span>':'<span class="badge badge-muted">'+SC_T.inArrivo+'</span>';
        w.innerHTML='<div class="event-row tbd'+(st?' '+st:'')+(ad?' adesso':'')+'"><div class="event-date"><p class="event-day ev-num">'+toRoman(l.num)+'</p><p class="event-month">'+label+'</p></div><div class="event-vline"></div><div class="event-info"><p class="event-title">'+SC_T.lezione+' '+toRoman(l.num)+sfx+'</p>'+(hasDate?'<p class="event-sub">'+data+'</p>':'<p class="event-sub">'+SC_T.locandinaInArrivo+'</p>')+'</div>'+dataBadge+'</div>';
        if(gia)aggiornaRiga(gia.firstElementChild,w.firstElementChild); else el.appendChild(w);
        return;
      }
      var badgeHTML=hasDate?'<span class="'+bc+'">'+bt+'</span>':'';
      w.innerHTML='<div class="event-row has-detail'+(st?' '+st:'')+(ad?' adesso':'')+'" role="button" tabindex="0" aria-expanded="false"><div class="event-date"><p class="event-day ev-num">'+toRoman(l.num)+'</p><p class="event-month">'+label+'</p></div><div class="event-vline"></div><div class="event-info"><p class="event-title">'+SC_T.lezione+' '+toRoman(l.num)+sfx+'</p><p class="event-sub">'+loc(l).titolo+'</p>'+(hasDate?'<p style="font-size:14px;color:var(--text-muted);margin-top:2px;">'+data+'</p>':'')+'</div>'+badgeHTML+'<span class="detail-pill">'+SC_T.temi+' ▾</span></div>'+panelHTML(l);
      if(gia){aggiornaRiga(gia.firstElementChild,w.firstElementChild);return;}
      el.appendChild(w);
      var row=w.querySelector('.event-row'),panel=w.querySelector('.lesson-panel');
      alTocco(row,panel);
    });
  }

  function renderEsp(lista,listId){
    var el=document.getElementById(listId);if(!el)return;
    lista.forEach(function(l){
      var w=document.createElement('div');w.className='lesson-wrap';
      w.innerHTML='<div class="event-row event-row-esp has-detail" role="button" tabindex="0" aria-expanded="false"><div class="event-date event-date-esp"><p class="ev-num-esp">✦</p></div><div class="event-vline event-vline-esp"></div><div class="event-info"><p class="event-sub">'+loc(l).titolo+'</p></div><span class="detail-pill detail-pill-esp">'+SC_T.temi+' ▾</span></div>'+panelHTML(l);
      el.appendChild(w);
      var row=w.querySelector('.event-row'),panel=w.querySelector('.lesson-panel');
      alTocco(row,panel);
    });
  }

  /* Calendario e banner della prossima lezione: solo dove c'è lezioni.js
     (la home). Le pagine Libro, Ispirazioni e Giochi non lo caricano. */
  if(typeof L2!=='undefined'){
    var ANNI=[L1,L2,L3,L4,L5,L6,L7], rifaiSpirale=null;
    var righeAnni=function(){ANNI.forEach(function(L,i){renderAnno(L,'calendar-list'+(i?'-anno'+(i+1):''),SC_T.anno+' '+(i+1));});};
    righeAnni();
    renderEsp(LESP,'calendar-list-esp');

    /* SPIRALE DEI SETTE ANNI (#spirale, in Insegnamenti): un giro per anno, un
       punto per lezione (pieno se tenuta, col centro se è la prossima di
       quell'anno). Verso il centro è una spirale logaritmica, che ingrandita
       resta uguale a sé stessa: toccando un anno si scende fino al suo giro,
       toccando un punto si legge quale lezione è. Si muove solo dopo un tocco;
       con «riduci movimento» cambia di colpo. */
    (function(){
      var sp=document.getElementById('spirale'); if(!sp)return;
      var tela=sp.querySelector('canvas'), g=tela.getContext&&tela.getContext('2d'); if(!g)return;
      var K=1.62, TAU=Math.PI*2, calmo=matchMedia('(prefers-reduced-motion: reduce)');
      var elenco=sp.querySelector('.sp-elenco'), righe=[].slice.call(sp.querySelectorAll('li')), testi=[].slice.call(sp.querySelectorAll('.sp-nota, .sp-ciclo, li'));
      var anni=ANNI.map(function(lista){
        return lista.map(function(l){return {l:l,d:l.day&&l.month&&l.year?new Date(l.year,l.month-1,l.day):null};});
      });
      function segnaPunti(){
        anni.forEach(function(L){
          var pross=null;
          L.forEach(function(x){
            x.fatta=!!x.d&&stato(x.l.day,x.l.month,x.l.year)==='passata'; x.prossima=false;
            if(x.d&&!x.fatta&&(!pross||x.d<pross.d))pross=x;
          });
          if(pross)pross.prossima=true;
        });
      }
      segnaPunti();
      var toni, INK, CARTA, W=0, H=0, riservata=0, R=1, X=0, Y=0, C=8, u=1, attivo=1, giro=0;
      var scelta=null, sotto=null, alone=0, cresce=0;  /* lezione scelta, quella sotto il mouse, anello che si apre */
      /* tinta delle scritte e della linea sopra il tono n */
      function sopra(n){return n<3?INK:CARTA;}
      function colori(){
        var v=getComputedStyle(document.documentElement), t=function(n){return v.getPropertyValue(n).trim();};
        toni=[0,1,2,3,4,5,6,7].map(function(n){return t('--s'+n);}); INK=t('--s-ink'); CARTA=t('--s-carta');
      }
      /* raggio alla profondità d, in anni, sotto quello guardato (u). Sopra
         (d<0) la linea si apre molto più in fretta: i giri passati escono dal
         riquadro e fanno da fondo. */
      function raggio(d){return d>=0?R*Math.pow(K,-d):Math.min(6000,R*Math.pow(K,-d*(1-C*d)));}
      function punto(s){var r=raggio(s-u+1), a=(s-0.25)*TAU; return [X+r*Math.cos(a),Y+r*Math.sin(a)];}
      function traccia(da,a){
        var n=Math.max(12,Math.min(120,Math.ceil(raggio(da-u+1)/2))), passi=Math.max(1,Math.ceil((a-da)*n));
        for(var i=0;i<=passi;i++){var p=punto(da+(a-da)*i/passi); if(i)g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]);}
      }
      /* quale tono c'è in un punto del riquadro: 0 fuori, n dentro l'n-esimo giro */
      function tono(x,y){
        var a=(Math.atan2(y-Y,x-X)/TAU+1.25)%1, d=Math.hypot(x-X,y-Y), n=0;
        while(n<7&&raggio(n+a-u+1)>=d)n++;
        return n;
      }
      function disegna(){
        if(!W)return;
        g.fillStyle=toni[0]; g.fillRect(0,0,W,H);
        for(var n=1;n<=7;n++){
          if(n<u-2)continue;
          g.beginPath(); traccia(n-1,n); g.closePath(); g.fillStyle=toni[n]; g.fill();
        }
        /* il corpo è uno solo e i numeri si ingrandiscono con la scala: con un corpo
           diverso a ogni fotogramma il browser rifà il carattere, e su un telefono
           lento era il 70% del tempo */
        g.font='500 100px "EB Garamond", serif'; g.textAlign='center';
        for(n=1;n<=7;n++){
          var z=Math.min(1.15,Math.pow(K,u-n)), L=anni[n-1]; if(n<u-1.2)continue;
          g.strokeStyle=sopra(n-1);
          if(u>n-1){g.beginPath(); traccia(n-1,Math.min(n,u)); g.lineWidth=3.5*z; g.stroke();}
          if(u<n){g.beginPath(); traccia(Math.max(n-1,u),n); g.lineWidth=Math.max(0.6,1.2*z); g.globalAlpha=0.6; g.stroke(); g.globalAlpha=1;}
          for(var i=0;i<L.length;i++){
            var p=punto(n-1+(i+0.5)/L.length), r=Math.max(1,R*0.036*z);
            if(L[i]===scelta){
              g.beginPath(); g.arc(p[0],p[1],r*(1.35+0.95*alone),0,TAU); g.lineWidth=Math.max(0.6,2*z); g.globalAlpha=alone; g.stroke(); g.globalAlpha=1;
            }
            if(L[i]===scelta||L[i]===sotto)r*=1.2;
            g.beginPath(); g.arc(p[0],p[1],L[i].prossima?r*1.35:r,0,TAU);
            g.fillStyle=L[i].fatta?sopra(n-1):toni[n]; g.fill(); g.lineWidth=Math.max(0.6,2*z); g.stroke();
            if(L[i].prossima){g.beginPath(); g.arc(p[0],p[1],r*0.6,0,TAU); g.fillStyle=sopra(n-1); g.fill();}
          }
          /* il numero sta a metà della fascia del suo giro */
          var s=n-0.885, f=(raggio(s-u+1)+raggio(s-u+2))/2, c=0.42*f, ang=(s-0.25)*TAU;
          if(c>5){g.save(); g.translate(X+f*Math.cos(ang),Y+f*Math.sin(ang)); g.scale(c/100,c/100); g.fillStyle=sopra(n); g.fillText(n,0,32); g.restore();}
        }
        tinge();
      }
      /* le scritte dell'elenco prendono il colore che si legge sul tono che hanno sotto */
      function tinge(){
        var q=sp.getBoundingClientRect();
        testi.map(function(t){var b=t.getBoundingClientRect(); return tono(b.left-q.left+60,b.top-q.top+24)<3;})
          .forEach(function(ink,i){testi[i].classList.toggle('ink',ink); testi[i].classList.toggle('carta',!ink);});
      }
      /* Il blocco è alto quanto serve all'anno con più testo: aprendo una riga la
         pagina sotto sta ferma. Prima si spostava di qualche pixel a ogni
         fotogramma, e su un telefono lento ridisegnarla tutta lasciava alla
         spirale 8 fotogrammi al secondo. */
      function riserva(){
        var su=attivo-1, h=0;
        elenco.style.minHeight=''; sp.classList.add('sp-misura');
        function apri(i){righe.forEach(function(li,j){li.classList.toggle('su',i===j);}); return Math.ceil(elenco.getBoundingClientRect().height);}
        righe.forEach(function(li,i){h=Math.max(h,apri(i));});
        apri(su); sp.classList.remove('sp-misura'); elenco.style.minHeight=h+'px'; riservata=h;
      }
      /* La tela va a scatti di 64px e a parità di larghezza cresce soltanto
         (l'avanzo è tagliato da .sp). Se resta quella basta ricolorare le scritte
         che si sono spostate, e mentre si gira ci pensa il fotogramma dopo. */
      function misura(){
        var largo=innerWidth>=900, w=sp.clientWidth, h; if(!w)return;
        if(w!==W){righe.forEach(libera); riserva();}  /* testi più larghi o più stretti: le altezze riservate non valgono più */
        h=Math.ceil(sp.clientHeight/64)*64;
        if(w===W&&h<=H){if(!giro)tinge(); return;}
        var dpr=Math.min(2,window.devicePixelRatio||1);
        W=w; H=h; tela.width=Math.round(w*dpr); tela.height=Math.round(h*dpr);
        tela.style.width=w+'px'; tela.style.height=h+'px'; g.setTransform(dpr,0,0,dpr,0,0);
        R=largo?W*0.255:Math.min(W,480)*0.45; X=largo?R:W/2; Y=largo?R*1.3:R+22;
        /* a mezzo giro la linea già passata è sotto il bordo: non attraversa l'elenco */
        C=2*(2*Math.log(H*1.15/R)/Math.log(K)-1);
        disegna();
      }
      /* La lezione di un punto si legge nella riga del suo anno, al posto dello
         stato; il link porta a quella lezione nel calendario. L'altezza è quella
         della più lunga dell'anno: passando da un punto all'altro l'elenco sotto
         sta fermo. */
      function scrivi(li,x){
        var det=li.querySelector('.sp-det > div'), a=det.querySelector('a'), box=det.querySelector('.sp-lez');
        if(!box){
          if(!x)return;
          box=document.createElement('div'); box.className='sp-lez';
          box.innerHTML='<p class="sp-lez-data"></p><p class="sp-lez-titolo"></p>';
          det.insertBefore(box,a); a.setAttribute('data-anno',a.textContent);
        }
        box.hidden=!x; det.firstElementChild.hidden=!!x;
        var t=x&&loc(x.l).titolo;
        a.textContent=t?SC_T.apriLezione:a.getAttribute('data-anno');
        if(!x){a.removeAttribute('data-lezione');return;}
        if(t)a.setAttribute('data-lezione',x.l.num); else a.removeAttribute('data-lezione');
        var m=x.d?mesiL[x.l.month-1]:'';
        box.firstChild.textContent=SC_T.lezione+' '+toRoman(x.l.num)+(x.d?' · '+x.l.day+' '+(SC_EN?m:m.toLowerCase())+' '+x.l.year:'');
        box.lastChild.textContent=t||''; box.lastChild.hidden=!t;
      }
      function libera(li){li.querySelector('.sp-det > div').style.removeProperty('--alto');}
      function scegli(x){
        if(x===scelta)return;
        var li=righe[attivo-1], det=li.querySelector('.sp-det > div'), da=det.offsetHeight, a=0;
        libera(li);
        if(x){anni[attivo-1].forEach(function(y){scrivi(li,y); a=Math.max(a,det.scrollHeight);}); det.style.setProperty('--alto',a+'px'); elenco.style.height='';}
        scrivi(li,x); a=a||det.offsetHeight; scelta=x;
        if(da&&a!==da&&det.animate&&!calmo.matches)det.animate([{height:da+'px'},{height:a+'px'}],{duration:450,easing:'cubic-bezier(0.23,1,0.32,1)'});
        cancelAnimationFrame(cresce);
        if(calmo.matches||!x){alone=1; disegna(); return;}
        var t0=performance.now(); alone=0;
        cresce=requestAnimationFrame(function passo(t){
          var k=Math.min(1,Math.max(0,(t-t0)/250)); alone=1-Math.pow(1-k,3); disegna();
          if(k<1)cresce=requestAnimationFrame(passo);
        });
      }
      /* il punto sotto il dito: largo sul giro aperto e su quello prima, stretto
         su quello dopo, dove i punti sono vicini */
      function lezioneIn(x,y){
        var m=null;
        for(var n=Math.max(1,attivo-1);n<=Math.min(7,attivo+1);n++)anni[n-1].forEach(function(l,i,L){
          var p=punto(n-1+(i+0.5)/L.length), d=Math.hypot(x-p[0],y-p[1]);
          if(d<(n>attivo?14:24)&&(!m||d<m.d))m={n:n,x:l,d:d};
        });
        return m;
      }
      function vai(n){
        if(n===attivo){scegli(null); return;}
        /* la lezione che si leggeva resta scritta finché la sua riga si chiude */
        var prima=righe[attivo-1];
        if(!scelta)elenco.style.height=riservata+'px';  /* i titoli che cambiano corpo vanno a capo a metà strada */
        scelta=null; cancelAnimationFrame(cresce); libera(prima); scrivi(righe[n-1],null);
        setTimeout(function(){if(!prima.classList.contains('su'))scrivi(prima,null);},calmo.matches?0:500);
        attivo=n; cancelAnimationFrame(giro); giro=0;
        righe.forEach(function(li,i){
          li.classList.toggle('su',i===n-1);
          li.querySelector('button').setAttribute('aria-expanded',i===n-1?'true':'false');
        });
        if(calmo.matches){u=n; elenco.style.height=''; disegna(); return;}
        var da=u, t0=performance.now(), T=Math.min(1900,1000+260*(Math.abs(n-da)-1));
        giro=requestAnimationFrame(function passo(t){
          var x=Math.min(1,Math.max(0,(t-t0)/T));
          u=da+(n-da)*(x<0.5?4*x*x*x:1-Math.pow(2-2*x,3)/2);
          disegna(); giro=x<1?requestAnimationFrame(passo):0;
          if(!giro)elenco.style.height='';
        });
      }
      righe.forEach(function(li,i){li.querySelector('button').addEventListener('click',function(){vai(i+1);});});
      /* dall'altra lingua si arriva con lo stesso anno e la stessa lezione */
      var G=window.SC_LINGUA&&SC_LINGUA.giro;
      if(G&&anni[G[0]-1]){
        attivo=u=G[0]; scelta=G[1]&&anni[attivo-1][G[1]-1]||null; alone=1;
        righe.forEach(function(li,i){li.classList.toggle('su',i===attivo-1); li.querySelector('button').setAttribute('aria-expanded',i===attivo-1?'true':'false');});
        scrivi(righe[attivo-1],scelta);
      }
      /* scorciatoia col dito o col mouse; da tastiera ci sono le righe */
      tela.addEventListener('click',function(e){
        var q=tela.getBoundingClientRect(), x=e.clientX-q.left, y=e.clientY-q.top, m=lezioneIn(x,y);
        if(m){if(m.n!==attivo)vai(m.n); scegli(m.x);}
        else if(Math.hypot(x-X,y-Y)<R*1.1)vai(Math.max(1,tono(x,y)));
      });
      /* col mouse il punto si ingrandisce prima del clic */
      function guarda(x){if(x!==sotto){sotto=x; disegna();}}
      tela.addEventListener('pointermove',function(e){
        if(e.pointerType!=='mouse')return;
        var q=tela.getBoundingClientRect(), m=lezioneIn(e.clientX-q.left,e.clientY-q.top);
        guarda(m?m.x:null);
      });
      tela.addEventListener('pointerleave',function(){guarda(null);});
      /* si disegna quando la sezione si avvicina, non al caricamento */
      rifaiSpirale=function(){segnaPunti(); if(W&&!giro&&!scelta)riserva(); disegna();};
      function parti(){
        colori(); misura();
        if(window.ResizeObserver)new ResizeObserver(misura).observe(sp); else addEventListener('resize',misura);
        /* arrivati i caratteri le righe vanno a capo altrove: l'altezza si rimisura */
        if(document.fonts)Promise.all(['500','600'].map(function(p){return document.fonts.load(p+' 40px "EB Garamond"');})).then(function(){
          if(!giro&&!scelta&&W)riserva(); disegna();
        });
        new MutationObserver(function(){colori(); disegna();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
      }
      if(!window.IntersectionObserver){parti();return;}
      var oss=new IntersectionObserver(function(v){if(v[v.length-1].isIntersecting){oss.disconnect();parti();}},{rootMargin:'600px'});
      oss.observe(sp);
    })();

    /* PROSSIMA LEZIONE E MAPPA DEL PERCORSO — tutto calcolato da lezioni.js,
       niente scritto a mano nel markup. Riempie il riquadro dell'hero, scrive
       lo stato di ogni anno nella mappa (concluso, in corso con la prossima
       data, date da definire) e apre l'anno della prossima lezione. Le
       lezioni senza data (programma in definizione) non contano per le date:
       non si inventa niente. */
    (function(){
      var pross, prossPerAnno, fatta, oggi;   /* fatta: la lezione finita oggi */
      function giorno(d,l){
        var g=SC_T.giorniL[d.getDay()], m=SC_T.mesiL[l.month-1];
        return (SC_EN?g:g.toLowerCase())+' '+l.day+' '+(SC_EN?m:m.toLowerCase());
      }

      function conta(){
        pross=fatta=null; prossPerAnno=[]; oggi=new Date(); oggi.setHours(0,0,0,0);
        ANNI.forEach(function(lista,i){
          var conData=lista.filter(function(l){return l.day&&l.month&&l.year;});
          var propria=null, svolte=0;
          conData.forEach(function(l){
            var d=new Date(l.year,l.month-1,l.day,9,0);
            if(stato(l.day,l.month,l.year)==='passata'){
              svolte++;
              if(+new Date(d).setHours(0,0,0,0)===+oggi&&l.titolo&&(l.temi||[]).length>1)fatta={l:l,anno:i+1,lista:lista};
              return;
            }
            if(!propria||d<propria.d)propria={d:d,l:l,anno:i+1};
          });
          if(propria){ prossPerAnno.push(propria); if(!pross||propria.d<pross.d)pross=propria; }

          /* stato dell'anno nella mappa: «Concluso · 2025/26»,
             «In corso · 2026/27 · prossima lezione domenica 8 novembre»,
             «6 lezioni in programma · date da definire» */
          var el=document.getElementById('stato-anno-'+(i+1));
          if(!el||!lista.length)return;
          var testo, cls='';
          if(!conData.length){
            testo=SC_T.inProgramma.replace('{n}',lista.length)+' · '+SC_T.dateDaDefinire;
          } else {
            var y1=conData[0].year, y2=conData[conData.length-1].year;
            var aa=y1===y2?String(y1):y1+'/'+String(y2).slice(2);
            if(!propria) testo=SC_T.concluso+' · '+aa;
            else {
              cls='corso';
              testo=(svolte?SC_T.inCorsoStato+' · '+aa+' · '+SC_T.prossimaL:aa+' · '+SC_T.primaL)+' '+giorno(propria.d,propria.l);
            }
          }
          el.textContent=testo;
          /* lo stesso stato sotto l'anno aperto della spirale */
          var sp=document.getElementById('sp-stato-'+(i+1));
          if(sp)sp.textContent=conData.length?testo:SC_T.dateDaDefinire.charAt(0).toUpperCase()+SC_T.dateDaDefinire.slice(1);
          var anno=el.closest('.pm-year').classList;
          anno.toggle('corso',!!cls); anno.toggle('concluso',!!conData.length&&!propria);
        });
      }
      conta();

      /* «tra 6 giorni», «domani», «oggi», accanto a «Prossima lezione» nell'hero */
      function conto(d){
        var mez=new Date(d);mez.setHours(0,0,0,0);
        var n=Math.round((mez-oggi)/86400000);
        if(n<=1)return '<strong>'+(n<1?SC_T.oggi:SC_T.domani)+'</strong>';
        return SC_EN?'in <strong>'+n+' days</strong>':'tra <strong>'+n+' giorni</strong>';
      }

      /* MAPPA: ogni anno si apre e si chiude col suo pulsante. L'anno aperto
         finisce nell'URL (#anno-3), così si può mandare a qualcuno il link di
         un anno preciso. replaceState e non pushState: il tasto Indietro deve
         riportare alla pagina da cui si arriva; history.state si passa
         com'è perché lo usa il blocco RITORNO. */
      function apri(anno,aperto,soloPannello){
        var btn=document.getElementById('tab-anno-'+anno), pan=document.getElementById('panel-anno-'+anno);
        if(!btn||!pan)return false;
        if(!soloPannello)btn.setAttribute('aria-expanded',aperto?'true':'false');
        pan.hidden=!aperto;
        btn.closest('.pm-year').classList.toggle('open',aperto);
        return true;
      }
      function segnaURL(anno){
        if(!window.history||!history.replaceState)return;
        try{history.replaceState(history.state,'','#anno-'+anno);}catch(e){}
      }
      /* Aprendo un anno il filo scende lungo le lezioni e le accende una dopo
         l'altra; arrivato a quella di oggi, o alla prossima, l'oro ne riempie la
         riga. Il passo è più lento delle altre aperture: il filo si deve vedere. */
      var FILO=[0.33,0.55,0.25,1];
      function filo(m,inizio,corsa){
        [].forEach.call(m.o.nuovi[0].querySelectorAll('.lesson-wrap'),function(w){
          var y=w.getBoundingClientRect().top-inizio+30, q=w.querySelector('.adesso');
          if(y>corsa)return;
          var o={duration:260,delay:SC_FISARMONICA.quando(FILO,y/corsa)*m.T,easing:'cubic-bezier(0.23,1,0.32,1)',fill:'backwards',pseudoElement:'::before'};
          m.extra.push(w.animate([{transform:'rotate(45deg) scale(0)'},{}],o));
          if(q)m.extra.push(q.animate([{clipPath:'inset(-20px 100% -20px -60px)'},{clipPath:'inset(-20px -20px -20px -60px)'}],{duration:450,delay:o.delay+80,easing:o.easing,fill:'backwards'}));
        });
      }
      document.querySelectorAll('.pm-head').forEach(function(btn){
        btn.addEventListener('click',function(e){
          var anno=btn.dataset.anno, aperto=btn.getAttribute('aria-expanded')!=='true';
          apreChiude({apri:aperto,comando:btn,subito:!e.isTrusted,nuovi:[document.getElementById('panel-anno-'+anno)],
            dice:function(si){btn.setAttribute('aria-expanded',si);},
            mostra:function(si){apri(anno,si,true);},
            curva:aperto?FILO:null,tempo:aperto?function(corsa){return Math.max(380,Math.min(640,300+corsa*0.6));}:null,dopo:filo});
          if(aperto)segnaURL(anno);
        });
      });
      /* Link a un anno da un'altra parte della pagina (riquadro dell'hero,
         indice degli Insegnamenti): lo apre, senza richiuderlo se è già
         aperto, e ci scorre */
      function vaiAnno(anno,e,lezione){
        /* da un punto della spirale, o dalla lezione di oggi nella prima
           schermata, la lezione si apre lì dove si è */
        if(lezione&&window.SC_SCHEDA){
          e.preventDefault(); var li=e.target.closest('#spirale li');
          if(li)SC_SCHEDA.daSpirale(anno,lezione,li); else SC_SCHEDA.dallaPrima(anno,lezione,e.target.closest('a'));
          return;
        }
        if(!apri(anno,true))return;
        e.preventDefault(); segnaURL(anno);
        /* scroll animato: prima si disegnano tutte le sezioni (vedi .cv-off) */
        document.documentElement.classList.add('cv-off');
        /* senza la scheda si arriva alla lezione nel calendario, già aperta */
        var w=lezione&&document.querySelectorAll('#panel-anno-'+anno+' .lesson-wrap')[lezione-1], riga=w&&w.querySelector('.event-row');
        if(riga){ if(!riga.classList.contains('open'))riga.click(); riga.focus({preventScroll:true}); }
        (w||document.getElementById('pm-anno-'+anno)).scrollIntoView({behavior:'smooth',block:'start'});
      }
      document.addEventListener('click',function(e){
        var a=e.target.closest&&e.target.closest('a[href^="#anno-"]');
        if(!a)return;
        var dove=a.getAttribute('href').slice(6).split('-');   /* #anno-5, o #anno-5-2 */
        vaiAnno(dove[0],e,+(dove[1]||a.getAttribute('data-lezione')));
      });
      /* «5° anno: domenica 10 gennaio», con l'anno solare se diverso */
      function altroAnno(x){
        var p=document.createElement('p');
        p.appendChild(document.createTextNode((SC_EN?'Year '+x.anno:x.anno+'° anno')+': '));
        var a=document.createElement('a'); a.href='#anno-'+x.anno;
        a.textContent=giorno(x.d,x.l)+(x.l.year!==pross.l.year?' '+x.l.year:'');
        p.appendChild(a);
        return p;
      }

      /* La prossima lezione nel riquadro dell'hero, sopra i pulsanti: chi
         arriva per sapere quando è la prossima lezione la trova nella prima
         schermata. Sede e orario sono nel markup. */
      var hp=document.getElementById('hero-prossima'), vuoto=hp&&hp.cloneNode(true);
      /* Il riquadro com'era nell'HTML, per riscriverlo in un altro momento della
         giornata. Il pulsante resta lo stesso elemento: lo sorvegliano i pulsanti
         fissi del telefono. */
      function daCapo(){
        var n=vuoto.cloneNode(true), p=document.getElementById('hp-partecipa'), q=n.querySelector('#hp-partecipa');
        [].slice.call(p.attributes).forEach(function(a){p.removeAttribute(a.name);});
        [].slice.call(q.attributes).forEach(function(a){p.setAttribute(a.name,a.value);});
        p.textContent=q.textContent; q.parentNode.replaceChild(p,q);
        hp.textContent=''; while(n.firstChild)hp.appendChild(n.firstChild);
        hp.className=vuoto.className; hp.hidden=true;
      }
      /* Finita la lezione, fino a mezzanotte il riquadro tiene quella di oggi: il
         pulsante la apre a tutto schermo, e sotto il titolo ci sono le lezioni
         dell'anno su un tratto di spirale, piene quelle fatte. Gli elementi si
         aggiornano senza sostituirli: #hp-partecipa è sorvegliato dai pulsanti fissi
         del telefono. Una lezione senza temi lascia il posto alla prossima. */
      function lezioneFinita(){
        var L=fatta.lista, k=L.indexOf(fatta.l), n=L.length;
        var scrivi=function(t){return t.replace('{anno}',fatta.anno).replace('{n}',k+1).replace('{tot}',n);};
        hp.classList.add('finita');
        hp.querySelector('.hp-label').textContent=SC_T.lezioneDiOggi;
        document.getElementById('hp-data').textContent=loc(fatta.l).titolo;
        document.getElementById('hp-titolo').parentNode.remove();
        document.getElementById('hp-calendario').parentNode.remove();
        var dove=hp.querySelector('.hp-luogo'); dove.textContent=scrivi(SC_T.annoLezione);
        var tappe=document.createElement('div'); tappe.className='hp-tappe';
        tappe.innerHTML='<svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14Q50 -14 100 14"/></svg><ol></ol>';
        var ol=tappe.lastChild; ol.setAttribute('aria-label',scrivi(SC_T.lezioniAnno));
        L.forEach(function(l,i){
          var li=document.createElement('li'), el=document.createElement(l.titolo?'a':'span'), t=(i+0.5)/n, m=l.day?mesi[l.month-1]:'';
          if(!SC_EN)m=m.toLowerCase();
          li.style.setProperty('--y',Math.pow(2*t-1,2).toFixed(3));   /* la curva qui sopra, a quel punto */
          var svolta=i!==k&&l.day&&stato(l.day,l.month,l.year)==='passata';
          if(i===k)li.className='oggi'; else if(svolta)li.className='fatta';
          /* con sette lezioni, sul telefono, giorno e mese stanno su due righe */
          el.innerHTML='<i aria-hidden="true"></i><span>'+(i===k?SC_T.oggi:!l.day?toRoman(l.num):l.day+(n>4?'<br>':' ')+m)+'</span>';
          if(l.titolo){
            el.href='#anno-'+fatta.anno+'-'+(i+1);
            el.setAttribute('aria-label',[loc(l).titolo,i===k?SC_T.oggi:l.day?l.day+' '+(SC_EN?mesiL[l.month-1]:mesiL[l.month-1].toLowerCase()):SC_T.lezione+' '+toRoman(l.num)].concat(svolta?SC_T.svolta.toLowerCase():[]).join(', '));
          }
          li.appendChild(el); ol.appendChild(li);
        });
        dove.after(tappe);
        var p=document.getElementById('hp-partecipa');
        p.textContent=SC_T.rileggi.replace('{n}',loc(fatta.l).temi.length); p.href='#anno-'+fatta.anno+'-'+(k+1); p.removeAttribute('data-oggetto');
        if(pross){
          var a=altroAnno(pross), q=a.lastChild; a.className='hp-altri';
          a.textContent=SC_T.laProssima+': '; a.appendChild(q); a.appendChild(document.createTextNode(', '+(SC_EN?'Year '+pross.anno:pross.anno+'° anno')));
          hp.appendChild(a);
        }
        hp.hidden=false;
      }
      function riempi(){
        if(hp&&fatta)lezioneFinita();
        else if(hp&&pross){
          var hg=SC_T.giorniL[pross.d.getDay()], hm=SC_T.mesiL[pross.l.month-1];
          document.getElementById('hp-data').textContent=hg+' '+pross.l.day+' '+(SC_EN?hm:hm.toLowerCase());
          document.getElementById('hp-count').innerHTML=conto(pross.d);
          var ht=document.getElementById('hp-titolo'), htl=loc(pross.l);
          ht.textContent=(SC_EN?'Year '+pross.anno:pross.anno+'° anno')+(htl.titolo?': '+htl.titolo:'');
          ht.href='#anno-'+pross.anno;
          /* l'oggetto del messaggio dice quale lezione: «Partecipare alla lezione di domenica 8 novembre (2° anno)» */
          var hpp=document.getElementById('hp-partecipa');
          if(hpp)hpp.setAttribute('data-oggetto',(SC_EN?'Joining the lesson on ':'Partecipare alla lezione di ')+giorno(pross.d,pross.l)+' ('+(SC_EN?'Year '+pross.anno:pross.anno+'° anno')+')');
          /* «Aggiungi al calendario»: un file .ics con la lezione. Orario e
             sede sono quelli scritti sul pulsante (ora di Roma, portata in UTC:
             l'ora legale va dall'ultima domenica di marzo all'ultima di ottobre). */
          var hc=document.getElementById('hp-calendario');
          if(hc){
            var oraInizio=hc.getAttribute('data-inizio').replace(/^0/,'');
            var cy=pross.l.year, cm=pross.l.month-1, cg=pross.l.day;
            var ultimaDom=function(m){var u=new Date(Date.UTC(cy,m+1,0));return u.getUTCDate()-u.getUTCDay();};
            var legale=(cm>2&&cm<9)||(cm===2&&cg>=ultimaDom(2))||(cm===9&&cg<ultimaDom(9));
            var utc=function(hhmm){var p=hhmm.split(':');return new Date(Date.UTC(cy,cm,cg,p[0]-(legale?2:1),+p[1])).toISOString().replace(/[-:]|\.\d{3}/g,'');};
            var esc=function(t){return String(t).replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\n/g,'\\n');};
            var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Scuola ContattaTi//Lezioni//IT','BEGIN:VEVENT',
              'UID:lezione-'+cy+'-'+(cm+1)+'-'+cg+'-anno'+pross.anno+'@scuolacontattati.com',
              'DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),
              'DTSTART:'+utc(hc.getAttribute('data-inizio')),'DTEND:'+utc(hc.getAttribute('data-fine')),
              'SUMMARY:'+esc('Scuola ContattaTi · '+ht.textContent),
              'LOCATION:'+esc(hc.getAttribute('data-luogo')),
              'DESCRIPTION:'+esc([SC_T.porta,SC_T.puntuali.replace('{ora}',oraInizio),SC_T.strisceBlu].join('\n')),
              'URL:https://scuolacontattati.com/'+(SC_EN?'en/':'')+'#anno-'+pross.anno,
              /* promemoria alle 18 della sera prima, in tempo per il quaderno */
              'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:-PT15H','DESCRIPTION:'+esc(SC_T.promemoria.replace('{ora}',oraInizio)),'END:VALARM',
              'END:VEVENT','END:VCALENDAR'].map(function(r){return r.replace(/(.{60})(?=.)/g,'$1\r\n ');}).join('\r\n');
            hc.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(ics);
            hc.setAttribute('download',SC_EN?'scuola-contattati-lesson.ics':'lezione-scuola-contattati.ics');
            hc.parentNode.hidden=false;
            /* Il giorno della lezione chi apre il sito è per strada: il pulsante
               porta alla mappa e al posto di «Aggiungi al calendario» c'è cosa
               portare e dove si parcheggia. */
            var mappa=hp.querySelector('.hp-luogo a');
            if(hpp&&mappa&&+new Date(pross.d).setHours(0,0,0,0)===+oggi){
              if(stato(cg,cm+1,cy)==='in-corso')hp.querySelector('.hp-label').textContent=SC_T.inCorsoFino+hc.getAttribute('data-fine');
              hpp.textContent=SC_T.comeArrivare; hpp.href=mappa.href; hpp.target='_blank'; hpp.rel='noopener'; hpp.removeAttribute('data-oggetto');
              hc.parentNode.className='hp-oggi'; hc.parentNode.textContent=SC_T.portaOggi+(pross.d.getDay()?'':' '+SC_T.strisceOggi);
            }
          }
          prossPerAnno.filter(function(x){return x!==pross;}).sort(function(a,b){return a.d-b.d;}).forEach(function(x){
            var p=altroAnno(x); p.className='hp-altri';
            hp.appendChild(p);
          });
          hp.hidden=false;
        }
      }
      riempi();
      /* Dopo il tocco il link diventa il foglio di quel giorno e dice cosa fare
         del file. Il promemoria della sera prima si nomina solo su iPhone, iPad e
         Mac: Google Calendar, secondo più segnalazioni, lo perde, e lì si legge il
         giorno. Il clic si ascolta sulla pagina perché ringrazia() copia questo
         riquadro sotto il modulo. */
      document.addEventListener('click',function(e){
        var a=e.target.closest('.hp-calendario a'); if(!a||!pross||a.classList.contains('presa'))return;
        var g=giorno(pross.d,pross.l), resta=/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&new Date()<new Date(pross.l.year,pross.l.month-1,pross.l.day-1,18);
        var nota=resta?SC_T.seraPrima:SC_T.giornoOra.replace('{giorno}',g.charAt(0).toUpperCase()+g.slice(1)).replace('{ora}',SC_CAL.inizio);
        var prima=document.createElement('span'); prima.className='hc-prima'; while(a.firstChild)prima.appendChild(a.firstChild);
        a.appendChild(prima);
        a.insertAdjacentHTML('beforeend','<span class="hc-foglio" aria-hidden="true"><b>'+pross.l.day+'</b></span><span class="hc-detto" aria-hidden="true"><span>'+SC_T.apriFile+'</span><span>'+nota+'</span></span>');
        var voce=document.createElement('span'); voce.className='hc-voce'; voce.setAttribute('role','status'); a.parentNode.appendChild(voce);
        a.getBoundingClientRect();   /* il punto di partenza del movimento */
        a.classList.add('presa');
        setTimeout(function(){voce.textContent=SC_T.apriFileVoce+' '+nota+'.';},150);   /* la zona dev'essere già nella pagina, o non viene letta */
      });
      /* Riquadro riempito o lasciato nascosto: finisce la riserva di spazio
         (vedi .hp-attesa in style.css e lo script in <head>) */
      document.documentElement.classList.remove('hp-attesa');

      /* Chi torna su una scheda lasciata aperta dalla sera prima leggeva ancora
         «domani», senza «Come arrivare»: se nel frattempo è cambiato il giorno, o la
         lezione è cominciata o finita, si rifà sul posto tutto ciò che dipende
         dall'ora. Solo tornando sulla pagina, mai mentre la si legge; con una lezione
         o una foto a tutto schermo si aspetta che si chiuda. La sezione che si stava
         leggendo resta dov'era, anche se il riquadro cambia altezza. */
      function momento(){
        return new Date().toDateString()+ANNI.map(function(L){return L.map(function(l){return l.day?stato(l.day,l.month,l.year):'';});});
      }
      var ultimo=momento();
      function riguarda(){
        var m=momento();
        if(m===ultimo||document.hidden||document.querySelector('dialog[open]'))return;
        ultimo=m;
        var sez=[].filter.call(document.querySelectorAll('main > section'),function(s){return s.getBoundingClientRect().top<=alta;}).pop();
        var y=sez?sez.getBoundingClientRect().top:0, fuoco=document.activeElement;
        righeAnni(); conta(); if(hp){daCapo(); riempi();} if(rifaiSpirale)rifaiSpirale();
        var lez=document.querySelector('.fg-lezione'); if(lez)copiaLezione(lez);
        if(sez)window.scrollBy({top:sez.getBoundingClientRect().top-y,behavior:'instant'});
        if(fuoco!==document.activeElement&&fuoco.isConnected)fuoco.focus({preventScroll:true});   /* il pulsante è uscito un momento dalla pagina */
      }
      document.addEventListener('visibilitychange',riguarda);
      window.addEventListener('pageshow',riguarda);        /* Indietro può rimettere la pagina di ieri */
      document.addEventListener('close',riguarda,true);    /* la finestra a tutto schermo si è chiusa */

      /* Quale anno si apre all'arrivo: quello scritto nell'URL (#anno-3,
         #anno-esp, o #anno-3-2 per la seconda lezione, che si apre anche lei:
         ci arrivano i link di argomenti/), altrimenti quello della prossima
         lezione. */
      var daURL=(location.hash||'').match(/^#anno-(\d|esp)(?:-(\d))?$/);
      var annoSel=daURL?daURL[1]:(pross?String(pross.anno):null);
      if(annoSel&&apri(annoSel,true)&&daURL&&!SC_RITORNO&&!window.SC_LINGUA){
        /* #anno-3 non è l'id di nessun elemento: il browser non scrolla da
           solo, e chi apre il link resterebbe in cima alla pagina. */
        window.addEventListener('load',function(){
          var w=daURL[2]&&document.querySelectorAll('#panel-anno-'+annoSel+' .lesson-wrap')[daURL[2]-1], riga=w&&w.querySelector('.event-row');
          if(riga&&!window.SC_SCHEDA&&!riga.classList.contains('open'))riga.click();
          var r=w||document.getElementById('pm-anno-'+annoSel);
          /* la lezione è già aperta a tutto schermo: la pagina dietro ci va di colpo */
          if(r)r.scrollIntoView({behavior:w&&window.SC_SCHEDA?'instant':'auto'});
        });
      }
    })();
  }

  /* BANNER "PORTE APERTE" rimosso: il messaggio del contributo è stato elevato in un elemento .contributo visibile in cima alla sezione (una sola fonte, niente duplicazioni). */

  /* Pulsanti fissi del telefono nascosti finché si vede il pulsante pieno
     dell'hero o i link sotto (vedi .hero-cta-in-vista in style.css). Servono
     tutti e due: su molti telefoni all'apertura i link sono ancora sotto il
     bordo, e i pulsanti fissi coprivano la fine di «scrivici» */
  var heroCta=[].slice.call(document.querySelectorAll('#hp-partecipa, .hero-ctas'));
  if(heroCta.length&&'IntersectionObserver' in window){
    var ctaViste=[], ctaOss=new IntersectionObserver(function(en){
      en.forEach(function(e){ctaViste[heroCta.indexOf(e.target)]=e.isIntersecting;});
      document.documentElement.classList.toggle('hero-cta-in-vista',ctaViste.some(Boolean));
    });
    heroCta.forEach(function(e){ctaOss.observe(e);});
  }

  /* Pulsanti che portano al form con un oggetto già scritto (data-oggetto,
     es. «Chiedi un primo colloquio» del Percorso Individuale): lo scrivono
     solo se il campo è vuoto, per non cancellare quello che c'era. Il clic si
     ascolta sulla pagina: quello della prossima lezione cambia col giorno. */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[data-oggetto]'), o=a&&document.getElementById('cf-oggetto');
    if(o&&!o.value)o.value=a.getAttribute('data-oggetto');
  });

  /* BACK TO TOP */
  var btt=document.getElementById('backToTop');
  if(btt){
    /* Show after ~1 screen of scroll, hide below 0.8 screens — hysteresis to prevent flicker */
    var bttVisible=false;
    window.addEventListener('scroll',function(){
      var vh=window.innerHeight;
      var y=window.scrollY;
      if(!bttVisible && y > vh){
        bttVisible=true;
        btt.classList.add('visible');
      } else if(bttVisible && y < vh * 0.8){
        bttVisible=false;
        btt.classList.remove('visible');
      }
    },{passive:true});
    btt.addEventListener('click',function(e){
      e.preventDefault();
      window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
      /* in cima il pulsante sparisce: chi usa la tastiera riparte dalla barra */
      if(e.detail===0)document.querySelector('.nav-logo').focus({preventScroll:true});
    });
  }

  /* CONDIVIDI — due pulsanti con la classe .js-share: quello fisso in basso
     a destra (#shareSiteBtn) e quello nel footer. Ognuno ha il suo toast. */
  var shareBtns=document.querySelectorAll('.js-share');
  if(shareBtns.length){
    var canon=document.querySelector('link[rel="canonical"]');
    var siteURL=canon?canon.href:'https://scuolacontattati.com/';
    /* Il toast sta dentro il pulsante e cambia solo l'opacità: un lettore di
       schermo non lo annuncia. La conferma va scritta in una regione live a sé. */
    var annuncio=document.createElement('div');
    annuncio.className='share-status';annuncio.setAttribute('role','status');
    document.body.appendChild(annuncio);
    var copyLink=function(btn){
      var showToast=function(){
        var toast=btn.querySelector('.share-toast');
        if(toast){toast.classList.add('show');annuncio.textContent=toast.textContent;setTimeout(function(){toast.classList.remove('show');annuncio.textContent='';},2000);}
      };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(siteURL).then(showToast).catch(function(){ window.prompt('Link',siteURL); });
      } else {
        window.prompt('Link',siteURL);
      }
    };
    Array.prototype.forEach.call(shareBtns,function(btn){
      btn.addEventListener('click',function(){
        if(navigator.share){
          /* Se la share sheet non si apre (errore diverso dall'annullamento dell'utente), copia il link */
          navigator.share({title:'Scuola ContattaTi',url:siteURL}).catch(function(err){
            if(!err || err.name!=='AbortError') copyLink(btn);
          });
        } else {
          copyLink(btn);
        }
      });
    });
  }

  /* CONTENT-VISIBILITY — style.css salta il disegno delle sezioni lontane
     finché non si avvicinano. Uno scroll animato verso un'ancora però calcola
     la destinazione all'inizio: le sezioni attraversate si disegnano durante
     la corsa, cambiano altezza e il bersaglio si sposta (il menu mandava
     «FAQ» cinquemila pixel più in là). Al primo clic su un link interno si
     disegna tutto, prima che lo scroll parta. */
  var cvOff=function(){document.documentElement.classList.add('cv-off');};
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="#"]');
    if(a&&a.hash&&a.pathname===location.pathname)cvOff();
  },true);
  window.addEventListener('hashchange',cvOff);

  /* La lezione nel ringraziamento è una copia del riquadro della prima schermata.
     Quando quello cambia (riguarda) si ricopia, nello stesso elemento perché l'oro
     non si stenda di nuovo; se è passato a un'altra lezione, quella di cui si è
     scritto è finita e resta solo il grazie. */
  function copiaLezione(lez){
    var c=document.getElementById('hero-prossima').cloneNode(true);
    var quale=function(e){return [].map.call(e.querySelectorAll('.hp-data,.hp-titolo'),function(x){return x.textContent;}).join();};
    if(lez.firstChild&&quale(lez)!==quale(c)){lez.remove();return;}
    c.querySelectorAll('.hp-partecipa,.hp-altri').forEach(function(e){e.remove();});
    /* il giorno della lezione cosa portare lo dice già il riquadro, col parcheggio */
    var nota=c.querySelector('.hp-oggi');
    if(!nota){
      nota=document.createElement('p'); nota.textContent=SC_T.grazieTuo;
      c.insertBefore(nota,c.querySelector('.hp-calendario'));
    }
    nota.className='fg-porta';
    /* se la data era già stata presa dalla prima schermata, qui il link riparte com'era */
    var presa=c.querySelector('.presa');
    if(presa){presa.classList.remove('presa'); presa.innerHTML=presa.querySelector('.hc-prima').innerHTML; presa.parentNode.lastChild.remove();}
    c.querySelectorAll('[id]').forEach(function(e){e.removeAttribute('id');});
    lez.textContent=''; while(c.firstChild)lez.appendChild(c.firstChild);
  }

  /* CONTACT FORM — AJAX submission with feedback */
  var cForm=document.getElementById('contact-form');
  if(cForm){
    var cBtn=document.getElementById('contact-submit');
    var cFb=document.getElementById('form-feedback');
    /* Anti-bot: si misura dal primo tasto premuto nel modulo, non dal
       caricamento della pagina. Contare dal caricamento respingeva chi
       tornava sui contatti e riscriveva in fretta (dopo un invio riuscito il
       contatore ripartiva da zero), mentre non fermava il bot che apre la
       pagina, aspetta e poi spara. Fra il primo carattere e l'invio tre
       secondi non li fa nessuno: i bot compilano e spediscono nello stesso
       istante. Se non risulta nessuna digitazione non si respinge: potrebbe
       essere un riempimento automatico del browser, e restano honeypot e
       filtri di Formspree. */
    var cTocco=0;
    cForm.addEventListener('input',function(){ if(!cTocco) cTocco=Date.now(); },true);
    cForm.addEventListener('change',function(){ if(!cTocco) cTocco=Date.now(); },true);

    /* Se l'invio fallisce, WhatsApp e email vanno offerti come link veri:
       scritti nel testo del messaggio, da telefono non si possono toccare. */
    var cFallback='<span class="form-feedback-links">'
      +'<a href="https://wa.me/393349991888" target="_blank" rel="noopener">WhatsApp 334 999 1888</a>'
      +'<a href="mailto:'+em+'">'+em+'</a></span>';

    function scorri(el){ el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'}); }
    function showFeedback(kind,title,body,azioni){
      cFb.className='form-feedback visible '+kind;
      cFb.innerHTML='<strong>'+title+'</strong>'+body+(azioni||'');
      /* Scroll the feedback into view smoothly if off-screen */
      var r=cFb.getBoundingClientRect();
      if(r.top<0||r.bottom>window.innerHeight)scorri(cFb);
    }

    /* Errori dei campi scritti dal sito, sotto il campo, nella lingua della
       pagina: i fumetti del browser (novalidate li spegne) arrivavano nella
       lingua del browser, sparivano al primo tocco e lo screen reader non li
       associava al campo. aria-invalid e aria-describedby fanno quel lavoro. */
    var campi=[].slice.call(cForm.querySelectorAll('input[required],textarea[required]'));
    function msgErrore(el){
      if(el.type==='checkbox')return SC_T.errorePrivacy;
      if(el.validity.valueMissing)return SC_T.erroreObbligatorio;
      if(el.validity.typeMismatch||el.validity.patternMismatch)return SC_T.erroreEmail;
      return el.validationMessage;
    }
    function segnaCampo(el){
      var box=el.closest('.field')||el.closest('.privacy-consent');
      if(!box)return;
      var err=box.querySelector('.field-error');
      if(el.validity.valid){
        if(err)err.remove();
        el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby');
        return;
      }
      if(!err){ err=document.createElement('p'); err.className='field-error'; err.id='err-'+el.id; box.appendChild(err); }
      err.textContent=msgErrore(el);
      el.setAttribute('aria-invalid','true'); el.setAttribute('aria-describedby',err.id);
    }
    function pulisciErrori(){
      campi.forEach(function(el){ el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); });
      cForm.querySelectorAll('.field-error').forEach(function(e){ e.remove(); });
    }
    /* l'errore sparisce appena il campo torna valido, senza aspettare l'invio */
    campi.forEach(function(el){
      ['input','change'].forEach(function(t){ el.addEventListener(t,function(){ el.setCustomValidity(''); if(el.hasAttribute('aria-invalid'))segnaCampo(el); }); });
    });
    /* segna i campi da correggere e porta sul primo */
    function correggi(){
      campi.forEach(segnaCampo);
      showFeedback('error',SC_T.formCampiTitolo,SC_T.formCampiTesto);
      var primo=campi.filter(function(e){return !e.validity.valid;})[0];
      if(primo){ primo.focus({preventScroll:true}); scorri(primo); }
    }

    /* Mentre il messaggio parte il pulsante lo dice a parole e non si può premere
       due volte. Non si usa `disabled`: un pulsante disattivato perde il fuoco, e
       da tastiera, se l'invio non riusciva, si ripartiva dall'inizio della pagina.
       La stessa frase va in #form-feedback, che finché è nascosto la dice solo
       allo screen reader. */
    var inviando=false, cScritta=cBtn.textContent;
    function attesa(si){
      inviando=si;
      cBtn.classList.toggle('is-loading',si);
      cBtn.textContent=si?SC_T.invioInCorso:cScritta;
      if(si){ cBtn.setAttribute('aria-disabled','true'); cFb.className='form-feedback'; }
      else cBtn.removeAttribute('aria-disabled');
      cFb.textContent=si?SC_T.invioInCorso:'';
    }

    /* Messaggio partito: il modulo lascia il posto alla risposta, col nome di chi
       ha scritto. Chi arriva da «Puoi iniziare da questa lezione» trova sotto la
       lezione, copiata dalla prima schermata, con cosa portare e il pulsante per
       il calendario. Nome ed email restano per un secondo messaggio. */
    function ringrazia(){
      var campo=function(id){return document.getElementById(id);};
      var nome=campo('cf-nome').value.trim().replace(/\s+/g,' '), ogg=campo('cf-oggetto').value.trim();
      if(nome===nome.toLowerCase()||nome===nome.toUpperCase())nome=nome.toLowerCase().replace(/(^|[\s'’-])(\S)/g,function(t,a,b){return a+b.toUpperCase();});
      var box=document.createElement('div'); box.className='form-grazie';
      box.innerHTML='<h3 class="fg-titolo" tabindex="-1"></h3><p class="fg-testo"></p>';
      box.firstChild.textContent=SC_T.grazie+(nome&&nome.length<=40?', '+nome:'')+'.';
      box.lastChild.textContent=SC_T.grazieTesto;
      var hp=campo('hero-prossima'), part=campo('hp-partecipa');
      if(hp&&part&&ogg&&ogg===part.getAttribute('data-oggetto')){
        var lez=document.createElement('div'); lez.className='fg-lezione';
        copiaLezione(lez); box.appendChild(lez);
      }
      var altro=document.createElement('button'); altro.type='button'; altro.className='btn-ghost fg-altro'; altro.textContent=SC_T.altroMessaggio;
      box.appendChild(altro);
      altro.addEventListener('click',function(){
        box.remove(); cForm.classList.remove('inviato'); campo('cf-oggetto').focus();
      });
      cForm.classList.add('esce');
      setTimeout(function(){
        attesa(false);
        ['cf-oggetto','cf-messaggio'].forEach(function(id){campo(id).value='';}); campo('cf-privacy').checked=false;
        cForm.classList.remove('esce'); cForm.classList.add('inviato'); cForm.appendChild(box);
        /* sul telefono il pulsante è in fondo al modulo: si rimette in vista l'inizio */
        var top=cForm.getBoundingClientRect().top, nav=document.querySelector('nav'), min=(nav?nav.offsetHeight:0)+16;
        if(top<min)window.scrollBy({top:top-min,behavior:'instant'});
        box.firstChild.focus({preventScroll:true});
      },180);
    }

    cForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(inviando)return;

      if(!cForm.checkValidity()){
        correggi();
        return;
      }

      if(cTocco&&Date.now()-cTocco<3000){
        showFeedback('error',SC_T.formAttendiTitolo,SC_T.formAttendiTesto);
        return;
      }

      /* Honeypot: if the hidden _gotcha field is filled, silently drop */
      var hp=document.getElementById('cf-website');
      if(hp&&hp.value){
        /* Fake success to not tip off the bot */
        showFeedback('success',SC_T.formInviatoTitolo,SC_T.formInviatoTesto);
        cForm.reset();
        return;
      }

      /* All checks passed — send via AJAX */
      var data=new FormData(cForm);
      attesa(true);

      /* Con poca rete la risposta può non arrivare mai: dopo mezzo minuto si smette
         di aspettare. Il messaggio potrebbe essere arrivato lo stesso, e lo si dice. */
      var stop=window.AbortController?new AbortController():null, scaduto=false;
      var limite=setTimeout(function(){ scaduto=true; if(stop)stop.abort(); },30000);

      fetch(cForm.action,{
        method:'POST',
        body:data,
        headers:{'Accept':'application/json'},
        signal:stop?stop.signal:undefined
      }).then(function(resp){
        if(resp.ok){
          clearTimeout(limite);
          ringrazia();
          pulisciErrori();
          cTocco=0; /* il secondo messaggio si cronometra da capo */
          return;
        }
        /* Formspree spiega l'errore in inglese: non si riporta. Se ha rifiutato
           l'indirizzo email lo si dice sotto il campo, nella lingua della pagina. */
        resp.json().catch(function(){}).then(function(json){
          var email=document.getElementById('cf-email');
          clearTimeout(limite); attesa(false);
          if(json&&[].concat(json.errors||[]).some(function(e){return e.field===email.name;})){
            email.setCustomValidity(SC_T.erroreEmail);
            correggi();
          }else showFeedback('error',SC_T.formErroreTitolo,SC_T.formErroreTesto,cFallback);
        });
      },function(){
        clearTimeout(limite);
        attesa(false);
        if(scaduto)showFeedback('error',SC_T.formTempoTitolo,SC_T.formTempoTesto,cFallback);
        else showFeedback('error',SC_T.formConnTitolo,SC_T.formConnTesto,cFallback);
      });
    });
  }

});

/* ── GALLERY TOGGLE ── (le foto a tutto schermo sono in foto.js) */
(function(){
  /* Gallery toggle */
  var tog=document.getElementById('galleryToggle');
  var grid=document.getElementById('galleryGrid');
  if(tog&&grid)allunga(tog,grid,'.gallery-hidden',SC_T.mostraTutte);

  /* Riflessioni toggle — stesso pattern della galleria */
  var rtog=document.getElementById('riflessioniToggle');
  var rlist=document.getElementById('riflessioniList');
  if(rtog&&rlist)allunga(rtog,rlist,'.riflessione-hidden',SC_T.mostraRiflessioni);
})();

/* ── SEMINAR ANNOUNCE DISMISS ── */
  // Seminar announcement dismiss
  (function(){
    var a=document.getElementById('seminarAnnounce');
    var c=document.getElementById('seminarAnnounceClose');
    if(a&&c){
      try{if(sessionStorage.getItem('seminarClosed')==='1'){a.style.display='none';}}catch(e){}
      c.addEventListener('click',function(){a.style.display='none';try{sessionStorage.setItem('seminarClosed','1');}catch(e){}});
    }
  })();

/* ── FLYER LIGHTBOX ── */
  (function(){
    var ov=document.getElementById('flyerLightbox');
    if(!ov && (document.getElementById('seminarFlyer')||document.getElementById('residenzialeFlyer'))){
      /* markup perso in un vecchio upload: lo ricostruiamo riusando .lightbox-overlay */
      ov=document.createElement('div');
      ov.id='flyerLightbox';
      ov.className='lightbox-overlay';
      ov.innerHTML='<button class="lightbox-close" id="flyerClose" aria-label="'+SC_T.chiudi+'">\u00d7</button><img id="flyerLightboxImg" src="" alt=""/>';
      document.body.appendChild(ov);
    }
    if(!ov)return;
    var img=document.getElementById('flyerLightboxImg');
    var cl=document.getElementById('flyerClose');
    ov.setAttribute('role','dialog');
    ov.setAttribute('aria-modal','true');
    var lastFocus=null;
    function open(src,origin){
      lastFocus=origin||document.activeElement;
      img.src=src;ov.classList.add('active');document.body.style.overflow='hidden';
      if(cl)cl.focus();
    }
    function close(){
      ov.classList.remove('active');document.body.style.overflow='';
      if(lastFocus&&lastFocus.focus)lastFocus.focus();
    }
    ['seminarFlyer','residenzialeFlyer'].forEach(function(id){
      var fl=document.getElementById(id);
      if(!fl)return;
      /* le locandine diventano attivabili da tastiera */
      fl.setAttribute('tabindex','0');
      fl.setAttribute('role','button');
      if(fl.title)fl.setAttribute('aria-label',fl.title);
      fl.addEventListener('click',function(){open(fl.src,fl);});
      fl.addEventListener('keydown',function(e){
        if(e.key==='Enter'||e.key===' '){e.preventDefault();open(fl.src,fl);}
      });
    });
    cl.addEventListener('click',close);
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&ov.classList.contains('active'))close();});
  })();

/* ── SERVICE WORKER — cache offline per pagine e giochi visitati ── */
(function(){
  if(!('serviceWorker' in navigator))return;
  window.addEventListener('load',function(){
    navigator.serviceWorker.register('/sw.js').catch(function(){});
  });
})();

/* ── HASH RE-SCROLL ──
   Quando si arriva da link esterno con #ancora (es. #giochi da Facebook),
   il browser scrolla prima che il JS popoli i contenuti dinamici sopra
   (oracolo citazioni, carosello), spostando la sezione dopo lo scroll.
   Ri-scrolliamo all'ancora a caricamento completo. */
(function(){
  if(!location.hash || SC_RITORNO || window.SC_LINGUA) return;
  var id = location.hash.slice(1);
  function rescroll(){
    var el = document.getElementById(id);
    if(el) el.scrollIntoView();
  }
  window.addEventListener('load', function(){
    setTimeout(rescroll, 150);
  });
})();

/* ── RITORNO — il punto della home in cui si era ──
   Il browser, tornando indietro, rimette lo stesso numero di pixel. Ma le
   sezioni lontane hanno altezze stimate finché non si disegnano (vedi
   CONTENT-VISIBILITY), e quelle sopra il punto cambiano altezza fra l'andata
   e il ritorno: si atterrava anche duemila pixel più in là, e chi aveva un
   #anno-3 nell'URL veniva riportato al calendario. Si salva quindi in
   history.state la sezione in cima allo schermo e lo scarto dentro di essa,
   e la si rimette qui. Lo script in <head> toglie il ripristino al browser
   (scrollRestoration «manual») su tutte le visite della home: lasciato
   acceso, Chrome a volte completa il suo dopo questo e sposta la pagina di
   nuovo. Per questo anche Indietro fra le ancore della home (#faq → punto di
   prima) passa da qui. */
(function(){
  if(!document.getElementById('chi-siamo') || !history.replaceState) return;
  function salva(){
    var y = window.scrollY, pos = { y: y }, s = document.querySelectorAll('main > section[id]');
    for (var i = s.length - 1; i >= 0; i--) {
      var top = s[i].getBoundingClientRect().top + y;
      if (top <= y) { pos = { id: s[i].id, off: y - top }; break; }
    }
    var st = history.state && typeof history.state === 'object' ? history.state : {};
    var nuovo = {}; for (var k in st) nuovo[k] = st[k];
    nuovo.scPos = pos;
    try { history.replaceState(nuovo, ''); } catch(e) {}
  }
  var timer;
  window.addEventListener('scroll', function(){ clearTimeout(timer); timer = setTimeout(salva, 200); }, { passive: true });
  /* anche subito prima di un clic: un link #ancora apre una voce nuova */
  document.addEventListener('click', function(){ clearTimeout(timer); salva(); }, true);
  window.addEventListener('pagehide', salva);

  /* Lo script in <head> lascia il ripristino al browser quando non ha una
     posizione salvata o non sa il tipo di navigazione: allora si salva
     soltanto, per la prossima volta, e non si tocca lo scroll. */
  if (history.scrollRestoration !== 'manual') return;

  function rimetti(){
    var pos = history.state && history.state.scPos, y = 0;
    if (pos) {
      var el = pos.id && document.getElementById(pos.id);
      y = el ? el.getBoundingClientRect().top + window.scrollY + pos.off : pos.y;
    } else if (location.hash) {
      var t = document.getElementById(location.hash.slice(1));
      if (t) { t.scrollIntoView(); return; }
    }
    var html = document.documentElement, sb = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';   /* senza animazione: html ha smooth */
    window.scrollTo(0, y);
    html.style.scrollBehavior = sb;
  }
  window.addEventListener('popstate', function(){
    /* dal filo di un tema alla sua lezione: la scheda resta aperta, e ridisegnare
       la home che c'è sotto fermava il movimento per mezzo secondo */
    if (window.SC_SCHEDA && SC_SCHEDA.dalFilo()) return;
    document.documentElement.classList.add('cv-off');
    rimetti();
  });

  if (!SC_RITORNO) return;
  /* Se nel frattempo chi legge ha già scrollato, non lo si riporta indietro.
     Conta solo l'input vero: scrollY cambia anche da solo, quando il browser
     compensa i contenuti che crescono sopra (scroll anchoring). */
  var mosso = false;
  ['wheel','touchstart','keydown','mousedown'].forEach(function(t){
    window.addEventListener(t, function(){ mosso = true; }, { once: true, passive: true });
  });
  function primaVolta(){ if (!mosso) rimetti(); }
  /* Dopo gli altri DOMContentLoaded, che costruiscono calendario ed eventi;
     poi di nuovo a caricamento finito, quando sono arrivati i caratteri. */
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(primaVolta, 0); });
  window.addEventListener('load', function(){ setTimeout(primaVolta, 0); });
})();
