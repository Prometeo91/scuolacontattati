/* SCHEDA DELLA LEZIONE — una lezione del calendario a tutto schermo (nella home
   delle due lingue).

   Toccando una riga del calendario è la riga ad allargarsi fino a riempire lo
   schermo: le parole del titolo volano dal loro posto a quello grande. Dietro c'è
   la spirale dei sette anni, la stessa di #insegnamenti, con la lezione aperta
   sempre in cima. Di lato si passa alla lezione dopo o a quella prima, anche da
   un anno all'altro, e la spirale gira insieme al dito: è logaritmica, quindi
   girare e scendere di un livello sono lo stesso movimento. Chiudendo si torna
   alla riga della lezione che si stava leggendo.

   I temi stanno su un foglio che scorre sopra l'oro (telefono) o accanto (da
   760px, e sul telefono di traverso). I contenuti vengono tutti da lezioni.js;
   l'orario dagli attributi di «Aggiungi al calendario», nella prima schermata.

   Come in foto.js, ciò che si muove è una molla (M): un gesto prende la scheda
   dove si trova e la molla riparte dalla velocità del dito. Con «riduci
   movimento» le molle saltano all'arrivo e resta una dissolvenza.

   Ogni lezione ha il suo indirizzo (#anno-5-2). Aprendo una riga si aggiunge una
   voce alla cronologia: il tasto Indietro del telefono chiude la scheda. Chi
   arriva da un link la trova già aperta e ferma. */
document.addEventListener('DOMContentLoaded',function(){
  var cal=window.SC_CAL, tab=document.getElementById('anno-tabs');
  if(!cal||!tab||typeof L1==='undefined'||!window.HTMLDialogElement)return;
  var T=SC_EN?{
    chiudi:'Close', prec:'Previous lesson', succ:'Next lesson', precEsp:'Previous seminar', succEsp:'Next seminar',
    dove:'Year {a}, lesson {n}', esp:'Experiential seminar', senzaData:'Date to be set', prossima:'Next lesson, {o}', ore:'{o}'
  }:{
    chiudi:'Chiudi', prec:'Lezione precedente', succ:'Lezione successiva', precEsp:'Seminario precedente', succEsp:'Seminario successivo',
    dove:'{a}° Anno, lezione {n}', esp:'Seminario esperienziale', senzaData:'Data da definire', prossima:'Prossima lezione, ore {o}', ore:'Ore {o}'
  };
  var html=document.documentElement, TAU=Math.PI*2, K=1.62;
  var calmo=matchMedia('(prefers-reduced-motion: reduce)');
  function entro(n,a,b){return Math.max(a,Math.min(b,n));}
  function px(n){return n.toFixed(2)+'px';}

  /* ── le lezioni, in fila dal primo anno al settimo; i seminari esperienziali
     sono una fila a parte, perché non stanno sulla spirale ── */
  var corso=[], esperienze=[];
  [L1,L2,L3,L4,L5,L6,L7].forEach(function(L,a){
    var prossima=false;
    L.forEach(function(l,i){
      var x={l:l, anno:a+1, i:i, s:a+(i+0.5)/L.length, fila:corso, st:l.day&&l.month&&l.year?cal.stato(l.day,l.month,l.year):''};
      if(x.st==='in-corso')prossima=true;   /* oggi c'è lezione: il segno va solo su questa */
      if(x.st==='futura'&&!prossima)x.prossima=prossima=true;
      corso.push(x);
    });
  });
  (typeof LESP==='undefined'?[]:LESP).forEach(function(l,i){esperienze.push({l:l, anno:'esp', i:i, s:0, fila:esperienze, st:''});});
  corso.concat(esperienze).forEach(function(x){
    var w=document.querySelectorAll('#panel-anno-'+x.anno+' .lesson-wrap')[x.i];
    x.riga=w&&w.querySelector('.event-row'); if(!x.riga)return;
    if(x.l.titolo){x.riga.removeAttribute('aria-expanded'); x.riga.setAttribute('aria-haspopup','dialog');}
    var p=x.riga.querySelector('.detail-pill'); if(p)p.textContent=SC_T.temi;
  });
  function trova(anno,n){
    return corso.concat(esperienze).filter(function(x){return String(x.anno)===String(anno)&&x.i===n-1;})[0];
  }

  /* ── finestra ── */
  function icona(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';}
  var fin=document.createElement('dialog');
  fin.className='sl';
  fin.innerHTML='<div class="sl-velo"></div><div class="sl-foglio"><canvas class="sl-tela" aria-hidden="true"></canvas><div class="sl-tinta"></div>'+
    '<article class="sl-pag"></article><article class="sl-pag"></article><article class="sl-pag"></article>'+
    '<button class="sl-chiudi" type="button" aria-label="'+T.chiudi+'">'+icona('M6 6l12 12M18 6L6 18')+'</button></div>'+
    '<p class="sl-voce" aria-live="polite"></p>';
  document.body.appendChild(fin);
  function pezzo(c){return fin.querySelector('.sl-'+c);}
  var velo=pezzo('velo'), foglio=pezzo('foglio'), tela=pezzo('tela'), tinta=pezzo('tinta'), voce=pezzo('voce'), g=tela.getContext('2d');
  var pagine=[].map.call(fin.querySelectorAll('.sl-pag'),function(el){return {el:el, x:null};});

  /* ── molle: a apre (1) e chiude (0), k è il posto nella fila, y e s spostano e
     rimpiccioliscono la scheda mentre la si trascina via ── */
  var M={a:{w:11.5},k:{w:13},y:{w:15},s:{w:15}};
  function poni(n,p,a){M[n].p=p; M[n].v=0; M[n].a=a===undefined?p:a;}
  poni('a',0); poni('k',0); poni('y',0); poni('s',1);
  var FINE={a:0.0015,k:0.0006,y:0.3,s:0.0008};
  var fase='chiusa', raf=0, prima=0, gesto=null, sotto=null;
  function avanza(m,dt){
    var d=m.p-m.a, q=m.v+m.w*d, e=Math.exp(-m.w*dt);
    m.p=m.a+(d+q*dt)*e; m.v=(m.v-m.w*q*dt)*e;
  }

  /* ── la fila: k conta le pagine, mappa dice quale lezione c'è in ognuna. Di
     solito vanno insieme; toccando un punto lontano sulla spirale la pagina
     accanto diventa quella, e la spirale fa da sola tutti i giri in mezzo ── */
  var fila=corso, ora=null, vk=0, mappa={};
  function quale(v){return v in mappa?mappa[v]:fila[fila.indexOf(ora)+v-vk];}
  function rotazione(k){
    var v=Math.floor(k), f=k-v, a=quale(v), b=quale(v+1);
    if(!a)return b.s-(1-f)*0.15; if(!b)return a.s+f*0.15;
    return a.s+(b.s-a.s)*f;
  }

  /* ── misure ── */
  /* due colonne: la stessa condizione di style.css */
  var colonne=matchMedia('(min-width: 760px), (max-height: 520px) and (orientation: landscape)');
  var W=0, H=0, due=false, LT=0, HT=0, R=1, X=0, Y=0, C=8, dpr=1;
  function vista(){
    var q=foglio.getBoundingClientRect();
    W=foglio.clientWidth; H=foglio.clientHeight; due=colonne.matches;
    var testa=pagine[0].el.querySelector('.sl-testa')||pagine[1].el.querySelector('.sl-testa');
    LT=due?Math.round(W*0.46):W; HT=due?H:testa?testa.offsetHeight:H;
    var basso=H<=520, testo=basso?220:due?Math.min(292,H*0.46):235, alto=basso?30:due?56:42, spazio=HT-testo-alto;
    R=entro(spazio/1.786,basso?52:due?70:88,Math.min(LT*0.43,330));
    X=due?Math.round(LT*0.5):W/2; Y=alto+R+Math.max(0,spazio-1.786*R)*0.45;
    /* la linea già percorsa esce dal bordo sinistro sopra l'angolo in basso: non
       passa sul titolo */
    var angolo=0.25+Math.atan2(HT-Y,X)/TAU; C=(Math.log(Math.hypot(X,HT-Y)*1.08/R)/Math.log(K)/angolo-1)/angolo;
    pagine.forEach(function(p){p.alto=null;});
    dpr=Math.min(2,window.devicePixelRatio||1);
    if(tela.width!==Math.round(LT*dpr)||tela.height!==Math.round(HT*dpr)){
      tela.width=Math.round(LT*dpr); tela.height=Math.round(HT*dpr); tela.style.width=LT+'px'; tela.style.height=HT+'px';
    }
    return q;
  }

  /* ── spirale: la stessa di app.js (blocco SPIRALE), ruotata perché il punto c
     stia in cima; d è la distanza da c, in giri. Il fondo ha il tono dell'anno e
     ogni giro più interno quello dell'anno dopo: passando da un anno all'altro i
     toni scorrono di un posto. Il titolo ha così sempre dietro un colore solo. ── */
  var toni=[], INK=[], CARTA=[], NITIDO=0.07;
  function canali(c){
    if(c.charAt(0)==='#')return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16);});
    return c.match(/[\d.]+/g).map(Number);
  }
  function colori(){
    var v=getComputedStyle(html), t=function(n){return canali(v.getPropertyValue(n).trim());};
    toni=[0,1,2,3,4,5,6,7].map(function(n){return t('--s'+n);}); INK=t('--s-ink'); CARTA=t('--s-carta');
  }
  function misto(a,b,f){return a.map(function(n,i){return n+(b[i]-n)*f;});}
  function rgb(c){return 'rgb('+c.map(Math.round).join(',')+')';}
  function tono(n){n=entro(n,0,7); var i=Math.floor(n); return misto(toni[i],toni[Math.min(7,i+1)],n-i);}
  /* tinta di linee e scritte sopra il tono n: inchiostro fino al terzo, poi carta */
  function sopra(n){return misto(INK,CARTA,entro(n-2,0,1));}
  function scura(x){return x.anno!=='esp'&&x.anno>3;}
  /* il tono di fondo quando in cima c'è c: cambia solo a cavallo di due anni */
  function fondo(c){
    var n=Math.round(c), f=entro((c-n)/NITIDO/2+0.5,0,1);
    return n<1||n>6?entro(Math.floor(c),0,6):n-1+f*f*(3-2*f);
  }
  function raggio(d){return d>=0?R*Math.pow(K,-d):Math.min(6000,R*Math.pow(K,-d*(1-C*d)));}
  function punto(s,c){var r=raggio(s-c), a=(s-c-0.25)*TAU; return [X+r*Math.cos(a),Y+r*Math.sin(a)];}
  function traccia(da,a,c){
    var passi=Math.max(1,Math.ceil((a-da)*entro(raggio(da-c)/2,16,120)));
    for(var i=0;i<=passi;i++){var p=punto(da+(a-da)*i/passi,c); if(i)g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]);}
  }
  function ruota(c){
    g.setTransform(dpr,0,0,dpr,0,0);
    var spire=fila===corso, e=spire?fondo(c):0, S=Math.max(1,R/175), i, z;
    g.fillStyle=foglio.style.backgroundColor=rgb(tono(e)); g.fillRect(0,0,LT,HT);
    if(!spire)return;
    for(var j=1;c+j<=8;j++){g.beginPath(); traccia(c+j-1,c+j,c); g.closePath(); g.fillStyle=rgb(tono(e+j)); g.fill();}
    /* la linea: spessa fino alla lezione aperta, sottile da lì in poi */
    g.beginPath(); traccia(Math.max(0,c-0.6),c,c); g.strokeStyle=rgb(sopra(e)); g.lineWidth=3.5*S; g.stroke();
    for(i=c;i<7;i=j){
      j=Math.min(7,Math.floor((i-c)*4+1.001)/4+c); var dentro=e+Math.floor((i+j)/2-c);
      g.beginPath(); traccia(i,j,c); g.strokeStyle=rgb(misto(sopra(dentro),tono(dentro+1),0.35)); g.lineWidth=Math.max(0.6,1.3*S*raggio(i-c)/R); g.stroke();
    }
    /* il numero dell'anno, a metà della sua fascia; sparisce quando il giro è
       passato e dove ci arriva sopra il titolo (sugli schermi più piccoli) */
    g.textAlign='center'; g.font='500 100px "EB Garamond", serif';   /* un corpo solo e la scala: vedi app.js */
    for(i=1;i<=7;i++){
      var s=i-0.885, d=s-c, vivo=entro(1+(d+0.05)/0.12,0,1); if(!vivo)continue;
      var f=(raggio(d)+raggio(d+1))/2, corpo=0.42*f, ang=(d-0.25)*TAU, ny=Y+f*Math.sin(ang); if(corpo<5)continue;
      pagine.forEach(function(p){if(p.vede)vivo=Math.min(vivo,1-p.vede*entro((ny+corpo*0.33-p.alto-2)/8,0,1));});
      if(!vivo)continue;
      g.globalAlpha=vivo; g.fillStyle=rgb(sopra(e+1+Math.floor(d)));
      g.save(); g.translate(X+f*Math.cos(ang),ny); g.scale(corpo/100,corpo/100); g.fillText(i,0,32); g.restore();
    }
    g.globalAlpha=1;
    corso.forEach(function(x){
      var d=x.s-c; if(d<-0.6)return;
      z=entro(raggio(d)/R,0,1.15);
      var p=punto(x.s,c), giro=e+Math.floor(d+1e-6), col=rgb(sopra(giro)), vicino=Math.max(0,1-Math.abs(d)*8.5),
          r=Math.max(1,R*0.04*z)*(1+0.45*vicino)*(x===sotto?1.25:1);
      g.lineWidth=Math.max(0.6,2*z*S); g.strokeStyle=col;
      if(vicino){   /* anello intorno alla lezione aperta */
        g.globalAlpha=vicino; g.beginPath(); g.arc(p[0],p[1],r*1.85,0,TAU); g.fillStyle=rgb(tono(e)); g.fill(); g.stroke(); g.globalAlpha=1;
      }
      g.beginPath(); g.arc(p[0],p[1],r,0,TAU); g.fillStyle=x.st==='passata'?col:rgb(tono(giro+(vicino>0.5?0:1))); g.fill(); g.stroke();
      if(x.prossima||x.st==='in-corso'){g.beginPath(); g.arc(p[0],p[1],r*0.5,0,TAU); g.fillStyle=col; g.fill();}
    });
  }
  function lezioneIn(x,y){
    var m=null, c=rotazione(M.k.p); if(fila===esperienze)return null;
    corso.forEach(function(l){
      var p=punto(l.s,c), d=Math.hypot(x-p[0],y-p[1]);
      if(d<(l.s-c>0.9?13:24)&&(!m||d<m.d))m={x:l,d:d};
    });
    return m&&m.x;
  }

  /* ── pagina di una lezione ── */
  var ORARIO=cal.inizio+'–'+cal.fine;
  function dove(x){return x.anno==='esp'?T.esp:T.dove.replace('{a}',x.anno).replace('{n}',cal.romano(x.i+1));}
  function data(x){
    var l=x.l; if(x.anno==='esp')return '';
    if(!x.st)return T.senzaData;
    var m=SC_T.mesiL[l.month-1];
    return SC_T.giorniL[new Date(l.year,l.month-1,l.day).getDay()]+' '+l.day+' '+(SC_EN?m:m.toLowerCase())+' '+l.year;
  }
  function nota(x){
    if(x.st==='passata')return SC_T.svolta;
    if(x.st==='in-corso')return SC_T.inCorsoFino+cal.fine;
    if(!x.st||!cal.inizio)return '';
    return (x.prossima?T.prossima:T.ore).replace('{o}',ORARIO);
  }
  function titolo(x){return cal.loc(x.l).titolo||SC_T.locandinaInArrivo;}
  function monta(v){
    var p=pagine[((v%3)+3)%3], x=quale(v);
    p.v=v; if(p.x===x)return p;
    p.x=x||null; p.alto=null; p.el.classList.toggle('vuota',!x);
    if(!x){p.el.textContent=''; return p;}
    var c=cal.loc(x.l), io=fila.indexOf(x), dopo=fila[io+1], esp=x.anno==='esp', t=titolo(x), d=data(x), n=nota(x);
    p.el.innerHTML='<header class="sl-testa"><h2 class="sl-titolo'+(t.length>58?' lungo':'')+'">'+t+'</h2>'+
        (d?'<p class="sl-data">'+d+'</p>':'')+(n?'<p class="sl-nota">'+n+'</p>':'')+'</header>'+
      '<div class="sl-carta" tabindex="-1"><div class="sl-dentro"><div class="sl-barra">'+
        '<button type="button" class="sl-tasto sl-prec" aria-label="'+(esp?T.precEsp:T.prec)+'"'+(io?'':' disabled')+'>'+icona('M14.5 5.5L8 12l6.5 6.5')+'</button>'+
        '<p>'+dove(x)+'</p>'+
        '<button type="button" class="sl-tasto sl-succ" aria-label="'+(esp?T.succEsp:T.succ)+'"'+(dopo?'':' disabled')+'>'+icona('M9.5 5.5L16 12l-6.5 6.5')+'</button></div>'+
      '<div class="sl-testo">'+
        (c.sottotitolo?'<p class="sl-sotto">'+c.sottotitolo+'</p>':'')+
        (c.desc?'<p class="body-text sl-desc">'+c.desc+'</p>':'')+
        (c.temi?'<h3 class="sl-capo">'+SC_T.temi+'</h3><ul class="sl-temi">'+c.temi.map(function(q){return '<li>'+q+'</li>';}).join('')+'</ul>':'')+
        (c.citazione?'<blockquote class="sl-cit">'+c.citazione+'<cite>&mdash; '+c.autore+'</cite></blockquote>':'')+
        (dopo?'<button type="button" class="sl-dopo"><span>'+dove(dopo)+'</span><b>'+titolo(dopo)+'</b>'+icona('M5 12h14M13 6l6 6-6 6')+'</button>':'')+
      '</div></div></div>';
    p.testa=p.el.firstChild; p.carta=p.el.lastChild; p.dentro=p.carta.firstChild;
    p.scorre=due?p.carta:p.el; p.el.scrollTop=0; p.carta.scrollTop=0;
    if(x.prossima||x.st==='in-corso')invito(p,x);
    p.el.classList.toggle('chiara',scura(x));
    return p;
  }
  /* La prossima lezione di tutte ha lo stesso pulsante della prima schermata
     («Puoi iniziare da questa lezione», o «Come arrivare» il giorno stesso) */
  function invito(p,x){
    var a=document.getElementById('hp-partecipa'), t=document.getElementById('hp-titolo');
    if(!a||!t||t.getAttribute('href')!=='#anno-'+x.anno||document.getElementById('hero-prossima').hidden)return;
    var b=a.cloneNode(true); b.removeAttribute('id'); b.className='sl-invito';
    b.addEventListener('click',function(e){
      if(b.target)return;
      e.preventDefault(); lasciaIndirizzo(); finisci(); a.click();
    });
    p.testa.appendChild(b);
  }

  /* ── il volo del titolo: ogni parola dal suo posto nella riga a quello grande ── */
  var volo=null, P=null, copia=null, giu=0;   /* giu: quanto era scorsa la pagina */
  function parole(el){   /* i rettangoli delle parole di un testo, senza toccarlo */
    var n=el.firstChild, out=[], r=document.createRange(), m, re=/\S+/g;
    if(!n||n.nodeType!==3)return out;
    while((m=re.exec(n.data))){r.setStart(n,m.index); r.setEnd(n,m.index+m[0].length); out.push(r.getBoundingClientRect());}
    return out;
  }
  function prepara(p,da){
    lasciaVolo();
    var h=p.testa.querySelector('.sl-titolo'), t=h.textContent;
    giu=due?0:p.scorre.scrollTop;
    if(!da.titolo||da.titolo.textContent!==t)return;   /* una lezione senza titolo, o un'altra riga: niente volo */
    var da_=parole(da.titolo), q=t.split(/\s+/).filter(Boolean);
    if(!q.length||da_.length!==q.length||!da_[0].width)return;
    h.setAttribute('aria-label',t); h.textContent='';
    var el=q.map(function(w,i){if(i)h.appendChild(document.createTextNode(' ')); var b=document.createElement('span'); b.textContent=w; h.appendChild(b); return b;});
    foglio.style.transform='none';
    var sr=getComputedStyle(da.titolo), sh=getComputedStyle(h), z=parseFloat(sr.fontSize)/parseFloat(sh.fontSize);
    volo={h:h, t:t, z:z, da:canali(sr.color), a:canali(sh.color), w:el.map(function(b,i){
      var a=b.getBoundingClientRect(), c=parole(b)[0], o=da_[i];   /* c: la parola senza l'interlinea, come nella riga */
      return {el:b, x:o.left-a.left, y:o.top-a.top-(c.top-a.top)*z};
    })};
  }
  function lasciaVolo(){
    if(!volo)return;
    volo.h.textContent=volo.t; volo.h.style.color=''; volo.h.removeAttribute('aria-label'); volo=null;
  }
  /* da dove nasce la scheda e dove torna: la riga del calendario, o quella
     della spirale di #insegnamenti */
  var origine=null;
  function posto(o){
    var q=o.box.getBoundingClientRect();
    return {t:q.top, r:W-q.right, b:H-q.bottom, l:q.left, raggio:parseFloat(getComputedStyle(o.box).borderTopLeftRadius)||14};
  }
  function togliCopia(){tinta.style.opacity=0; if(copia){copia.remove(); copia=null;}}
  function ricopia(o){
    togliCopia(); if(!o.copia)return;
    var q=o.box.getBoundingClientRect(), w=document.createElement('div');
    /* lo stesso contesto di .calendar-list, perché i suoi stili valgano anche qui */
    w.className='sl-copia calendar-list'; w.style.cssText='left:'+px(q.left)+';top:'+px(q.top)+';width:'+px(q.width)+';height:'+px(q.height);
    var c=o.box.cloneNode(true); c.removeAttribute('tabindex'); w.appendChild(c); w.setAttribute('aria-hidden','true'); w.inert=true;
    if(volo){var t=c.querySelector('.event-sub'); if(t)t.style.visibility='hidden';}
    foglio.insertBefore(w,pagine[0].el); copia=w;
    /* il colore della riga, reso pieno, riempie la scheda finché non è l'oro a coprirla */
    var f=canali(getComputedStyle(o.box).backgroundColor), sfondo=canali(getComputedStyle(html).getPropertyValue('--bg').trim());
    tinta.style.backgroundColor=rgb(misto(sfondo,f.slice(0,3),f.length>3?f[3]:1));
  }
  function daRiga(x){return x.riga&&{box:x.riga, titolo:x.riga.querySelector('.event-sub'), copia:true, fuoco:x.riga};}

  /* ── disegno ── */
  function disegna(){
    var a=entro(M.a.p,0,1), centro=Math.round(M.k.p), via=1-a;
    for(var v=centro-1;v<=centro+1;v++){
      var o=v-M.k.p, vedi=Math.abs(o)<0.999, p=vedi?monta(v):pagine[((v%3)+3)%3];   /* quelle accanto le prepara riordina(), da ferma: così la prima si apre prima */
      p.el.style.visibility=vedi?'visible':'hidden'; p.el.style.zIndex=v===centro?1:0;
      p.vede=0;
      if(!vedi||!p.x)continue;
      if(p.alto===null)p.alto=p.testa.firstChild.offsetTop;
      p.vede=Math.max(0,1-Math.abs(o)*1.7);
      /* sul telefono la pagina segue il dito e il titolo sfuma; a due colonne
         cambiano solo i testi */
      p.el.style.transform=due||!o?'none':'translate3d('+px(o*(W+20))+',0,0)';
      p.testa.style.transform=o?'translate3d('+px(due?o*90:0)+',0,0)':'none';
      p.testa.style.opacity=o?p.vede.toFixed(3):'';
      p.dentro.style.transform=due&&o?'translate3d('+px(o*70)+',0,0)':'';
      p.dentro.style.opacity=due&&o?Math.max(0,1-Math.abs(o)*1.9).toFixed(3):'';
      /* il foglio sale dal basso, o entra da destra, mentre la scheda si apre */
      p.carta.style.transform=!via?'':due?'translate3d('+px(via*(W-LT))+',0,0)':'translate3d(0,'+px(via*(H*0.75+giu))+',0)';
      [].forEach.call(p.testa.children,function(e){if(!volo||e!==volo.h)e.style.opacity=via?entro((a-0.55)/0.4,0,1).toFixed(3):'';});
    }
    if(volo)volo.h.style.color=rgb(misto(volo.da,volo.a,entro((a-0.04)/0.3,0,1)));
    if(volo)volo.w.forEach(function(w,i,L){
      var e=1-entro((a-0.1*i/L.length)/0.9,0,1);
      w.el.style.transform=e?'translate('+px(w.x*e)+','+px(w.y*e)+') scale('+(1+(volo.z-1)*e).toFixed(4)+')':'none';
    });
    ruota(rotazione(M.k.p)-via*0.45);
    if(P&&via){
      foglio.style.clipPath='inset('+px(P.t*via)+' '+px(P.r*via)+' '+px(P.b*via)+' '+px(P.l*via)+' round '+px(P.raggio*Math.min(1,via*6))+')';
    }else foglio.style.clipPath=M.s.p<0.999?'inset(0 round '+px(Math.min(22,(1-M.s.p)*260))+')':'none';
    foglio.style.opacity=via&&P&&!origine.copia?entro(a/0.14,0,1).toFixed(3):'';   /* dalla spirale: oro su oro */
    if(copia){copia.style.opacity=entro(1-a*5,0,1).toFixed(3); tinta.style.opacity=entro(1-(a-0.04)/0.36,0,1).toFixed(3);}
    foglio.style.transform=M.y.p||M.s.p!==1?'translate3d(0,'+px(M.y.p)+',0) scale('+M.s.p.toFixed(4)+')':'none';
    velo.style.opacity=(a*entro(1-Math.abs(M.y.p)/H*0.9,0,1)).toFixed(3);
    pezzo('chiudi').style.opacity=entro((a-0.6)/0.35,0,1).toFixed(3);
  }
  function avvia(){
    if(raf||fase==='chiusa')return;
    prima=0; fin.classList.add('in-moto'); raf=requestAnimationFrame(passo);
  }
  function passo(t){
    var dt=Math.min(0.05,prima?(t-prima)/1000:1/60), ferme=true;
    prima=t; raf=0;
    for(var n in M){
      var m=M[n];
      if(calmo.matches){m.p=m.a; m.v=0; continue;}
      avanza(m,dt);
      if(Math.abs(m.p-m.a)>FINE[n]||Math.abs(m.v)>FINE[n]*12)ferme=false; else{m.p=m.a; m.v=0;}
    }
    if(volo&&fase==='aperta'&&M.a.p===1)lasciaVolo();
    disegna();
    if(!ferme){raf=requestAnimationFrame(passo); return;}
    if(fase==='via')finisci();
    else if(!gesto){fin.classList.remove('in-moto'); togliCopia(); riordina();}
  }
  /* ferma: la fila torna quella vera e le pagine accanto si preparano */
  function riordina(){
    var c=ora; mappa={}; mappa[vk]=c; M.k.w=13;
    for(var v=vk-1;v<=vk+1;v++)monta(v);
    attive();
  }
  function attive(){
    pagine.forEach(function(p){
      p.el.inert=p.x!==ora;
      if(p.x===ora){var h=p.el.querySelector('.sl-titolo'); fin.setAttribute('aria-label',dove(ora)+': '+(volo&&volo.h===h?volo.t:h.textContent));}
    });
  }
  function pagina(){return pagine.filter(function(p){return p.x===ora;})[0];}

  /* ── indirizzo e cronologia ── */
  function indirizzo(x){return '#anno-'+x.anno+'-'+(x.i+1);}
  function stato(aperta){
    var st={}, h=history.state; if(h&&typeof h==='object')for(var k in h)st[k]=h[k];
    if(aperta)st.scScheda=1; else delete st.scScheda;
    return st;
  }
  function scrivi(come,aperta,dove){try{history[come](stato(aperta),'',dove);}catch(e){}}
  function spinta(){return !!(history.state&&history.state.scScheda);}
  function lasciaIndirizzo(){scrivi('replaceState',false,'#anno-'+ora.anno);}

  /* ── aprire ── */
  function apri(x,o,fermo){
    if(fase!=='chiusa'||!x)return;
    fila=x.fila; ora=x; vk=0; mappa={0:x}; origine=o||null; sotto=null;
    colori();
    if(!fermo)scrivi('pushState',true,indirizzo(x));
    pagine.forEach(function(p){p.x=null; p.el.textContent='';});
    fin.classList.toggle('esp',fila===esperienze);
    fin.showModal(); html.classList.add('sl-aperta');
    fase='aperta'; W=foglio.clientWidth; due=colonne.matches;
    poni('k',0); poni('y',0); poni('s',1); monta(0); vista(); pagine.forEach(function(p){if(p.x)p.el.classList.toggle('chiara',scura(p.x));});
    if(fermo||calmo.matches||!o){
      P=null; poni('a',1); disegna(); riordina();
      if(!fermo&&fin.animate)fin.animate([{opacity:0},{opacity:1}],{duration:180,easing:'ease'});
    }else{
      P=posto(o); poni('a',0,1); prepara(monta(0),o); ricopia(o); disegna(); attive(); avvia();
    }
    pagina().carta.focus({preventScroll:true});
    if(document.fonts)document.fonts.load('500 40px "EB Garamond"').then(function(){if(fase!=='chiusa')disegna();});
  }

  /* ── chiudere: la scheda torna alla riga della lezione che si legge. Se si è
     cambiato anno, il calendario dietro ci si porta da solo ── */
  function allinea(){
    var o=origine;
    if(!o||o.x!==ora||!o.box.isConnected){
      if(!ora.riga)return null;
      o=daRiga(ora);
      var t=document.getElementById('tab-anno-'+ora.anno);
      if(t&&t.getAttribute('aria-expanded')!=='true')t.click();
    }
    if(!o.box.offsetParent)return null;
    var nav=document.querySelector('nav'), alto=(nav?nav.getBoundingClientRect().bottom:0)+8, basso=innerHeight-8;
    html.classList.add('cv-off');
    for(var i=0;i<2;i++){
      var r=o.box.getBoundingClientRect();
      if(r.top>=alto&&r.bottom<=basso)break;
      html.style.scrollBehavior='auto';
      window.scrollBy(0,r.top-Math.max(alto,(alto+basso-r.height)/2));
      html.style.scrollBehavior='';
    }
    return o;
  }
  /* X, Esc e trascinamento passano dalla cronologia, così l'indirizzo e il tasto
     Indietro restano in ordine; la chiusura vera parte da popstate */
  var attesa=0;
  function esci(){
    if(fase==='via'){finisci(); return;}
    if(fase!=='aperta'||attesa)return;
    if(!spinta()){lasciaIndirizzo(); chiudi(); return;}
    attesa=setTimeout(chiudi,400);
    history.back();
  }
  function chiudi(){
    clearTimeout(attesa); attesa=0;
    if(fase!=='aperta')return;
    fase='via'; gesto=null;
    vk=Math.round(M.k.a); M.k.a=vk;
    var o=allinea(); origine=o;
    if(calmo.matches||!o){
      cancelAnimationFrame(raf); raf=0;
      if(fin.animate)fin.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease',fill:'forwards'}).onfinish=function(){this.cancel(); finisci();};
      else finisci();
      return;
    }
    P=posto(o); var p=pagina();
    if(p){p.scorre.scrollTop=Math.min(p.scorre.scrollTop,HT); prepara(p,o);}
    ricopia(o);
    M.a.w=13; M.a.a=0; M.y.a=0; M.s.a=1; disegna(); avvia();
  }
  function finisci(){
    if(fase==='chiusa')return;
    cancelAnimationFrame(raf); raf=0; clearTimeout(attesa); attesa=0;
    lasciaVolo(); togliCopia(); fase='chiusa'; gesto=null; M.a.w=11.5;
    html.classList.remove('sl-aperta'); fin.classList.remove('in-moto');
    fin.close(); foglio.style.clipPath=foglio.style.transform='none';
    pagine.forEach(function(p){p.x=null; p.el.textContent='';});
    var f=origine&&origine.fuoco;
    if(f&&f.tabIndex<0)f=document.getElementById('tab-anno-'+ora.anno);   /* riga che non si apre */
    if(f)f.focus({preventScroll:true});
    origine=null;
  }

  /* ── cambiare lezione ── */
  function vai(v,fuoco){
    var x=quale(v); if(!x||fase!=='aperta')return;
    if(x!==ora){
      mappa[vk]=ora; mappa[v]=x; ora=x; vk=v;
      scrivi('replaceState',spinta(),indirizzo(x));
      voce.textContent=dove(x)+': '+titolo(x);
      lasciaVolo();
    }
    M.k.a=v; M.y.a=0; M.s.a=1;
    monta(v); attive();
    var p=pagina(), b=fuoco&&p.el.querySelector(fuoco);
    p.el.style.visibility='visible'; (b&&!b.disabled?b:p.carta).focus({preventScroll:true});
    avvia();
  }
  /* un punto qualunque della spirale: più è lontano, più i giri in mezzo si vedono */
  function salta(x){
    var qui=fila.indexOf(ora), li=fila.indexOf(x), v=vk+(li>qui?1:-1);
    if(li===qui)return;
    if(Math.abs(li-qui)>1){
      if(M.k.p!==vk){poni('k',vk);}
      pagine.forEach(function(p){if(p.x!==ora)p.x=null;});   /* la fila cambia: quelle di prima si rifanno */
      mappa={}; mappa[vk]=ora; mappa[v]=x; M.k.w=13/(1+0.55*Math.abs(x.s-ora.s));
    }
    vai(v);
  }

  fin.addEventListener('click',function(e){
    var b=e.target.closest('button');
    if(b){
      if(b.matches('.sl-chiudi'))esci();
      else if(b.matches('.sl-prec'))vai(vk-1,'.sl-prec');
      else if(b.matches('.sl-succ'))vai(vk+1,'.sl-succ');
      else if(b.matches('.sl-dopo'))vai(vk+1);
      return;
    }
    if(e.target.closest('.sl-testa')&&!e.target.closest('a')){
      var q=foglio.getBoundingClientRect(), x=lezioneIn(e.clientX-q.left,e.clientY-q.top);
      if(x)salta(x);
    }
  });
  fin.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse'||fase!=='aperta')return;
    var t=e.target.closest('.sl-testa'), x=t&&!e.target.closest('a')?lezioneIn(e.clientX,e.clientY):null;
    if(t)t.style.cursor=x&&x!==ora?'pointer':'';
    if(x!==sotto){sotto=x; disegna();}
  });
  /* Esc, e il tasto Indietro di Android dove il browser lo collega alle finestre */
  fin.addEventListener('cancel',function(e){e.preventDefault(); esci();});
  fin.addEventListener('close',function(){if(!fin.open&&fase!=='chiusa'){if(spinta())lasciaIndirizzo(); finisci();}});
  fin.addEventListener('keydown',function(e){
    if(e.ctrlKey||e.metaKey||e.altKey||fase!=='aperta')return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault(); vai(vk+(e.key==='ArrowRight'?1:-1));}
  });
  window.addEventListener('popstate',function(){
    if(fase==='aperta'&&!spinta())chiudi();
    else if(fase==='chiusa'&&spinta())daIndirizzo();
  });

  /* ── dito: di lato si cambia lezione, in giù dall'inizio della pagina si chiude;
     tutto il resto è lo scorrimento del browser ── */
  function salvaOrma(g,t,e){g.orme.push({t:e.timeStamp,x:t.clientX,y:t.clientY}); if(g.orme.length>12)g.orme.shift();}
  function velocita(g,t){
    var u=g.orme[g.orme.length-1], a=u;
    for(var i=g.orme.length-1;i>=0&&u.t-g.orme[i].t<90;i--)a=g.orme[i];
    var dt=(u.t-a.t)/1000;
    return t-u.t>90||dt<0.008?{x:0,y:0}:{x:entro((u.x-a.x)/dt,-3500,3500),y:entro((u.y-a.y)/dt,-3500,3500)};
  }
  foglio.addEventListener('touchstart',function(e){
    if(fase!=='aperta')return;
    if(e.touches.length>1){if(gesto&&gesto.tipo)lascia(e); gesto=null; return;}
    var t=e.touches[0];
    gesto={tipo:'', x0:t.clientX, y0:t.clientY, k:M.k.p, y:M.y.p, da:vk, orme:[]}; salvaOrma(gesto,t,e);
  },{passive:true});
  foglio.addEventListener('touchmove',function(e){
    var g=gesto; if(!g||fase!=='aperta'||g.tipo==='scorri')return;
    var t=e.touches[0], dx=t.clientX-g.x0, dy=t.clientY-g.y0; salvaOrma(g,t,e);
    if(!g.tipo){
      if(Math.hypot(dx,dy)<6)return;
      var p=pagina(), s=p&&p.scorre;
      if(Math.abs(dx)>Math.abs(dy)*1.15)g.tipo='sfoglia';
      else if(dy>0&&!(s&&s.contains(e.target)&&s.scrollTop>0))g.tipo='congeda';
      else if(s&&s.scrollHeight>s.clientHeight+1&&s.contains(e.target)){g.tipo='scorri'; return;}
      else g.tipo='fermo';
      if(!e.cancelable){g.tipo='scorri'; return;}
      g.x0=t.clientX; g.y0=t.clientY; dx=dy=0; g.k=M.k.p; g.y=M.y.p; M.k.v=M.y.v=0;
    }
    if(e.cancelable)e.preventDefault();
    if(g.tipo==='sfoglia'){
      var k=g.k-dx/(W+20), min=quale(vk-1)?vk-1:vk, max=quale(vk+1)?vk+1:vk;
      if(k<min)k=min-(min-k)*0.3; if(k>max)k=max+(k-max)*0.3;
      M.k.p=M.k.a=k;
    }else if(g.tipo==='congeda'){
      var y=Math.max(0,g.y+dy); poni('y',y*0.85); poni('s',1-Math.min(0.14,y/H*0.24));
    }
    avvia();
  },{passive:false});
  function lascia(e){
    var g=gesto; if(!g)return; gesto=null;
    if(fase!=='aperta')return;
    var v=velocita(g,e.timeStamp);
    if(g.tipo==='sfoglia'){
      /* un colpo di dito vale sempre una lezione, anche se la precedente sta
         ancora arrivando, e un colpo all'indietro annulla; trascinando piano
         conta dove ci si ferma */
      var u=g.orme[g.orme.length-1], o=Math.abs(v.x)<250?M.k.p-g.da:(u.x-g.x0)*v.x>0?-v.x:0,
          a=g.da+(o>0.3?1:o<-0.3?-1:0); if(!quale(a))a=vk;
      vai(a); M.k.v=-v.x/(W+20);
    }else if(g.tipo==='congeda'){
      if(e.type!=='touchcancel'&&(M.y.p>H*0.13&&v.y>-200||v.y>650))esci(); else{M.y.a=0; M.s.a=1;}
      M.y.v=v.y*0.4;
    }
    avvia();
  }
  foglio.addEventListener('touchend',lascia); foglio.addEventListener('touchcancel',lascia);

  /* trackpad e rotella: di lato si sfoglia; sopra l'oro scorrono i temi, e la
     pagina dietro resta ferma */
  var pausa=0;
  fin.addEventListener('wheel',function(e){
    if(e.ctrlKey)return;
    var p=pagina(), s=p&&p.scorre; if(fase!=='aperta'||!s){e.preventDefault(); return;}
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){
      e.preventDefault();
      if(Math.abs(e.deltaX)>18&&e.timeStamp-pausa>420){pausa=e.timeStamp; vai(vk+(e.deltaX>0?1:-1));}
      return;
    }
    if(!s.contains(e.target)){e.preventDefault(); s.scrollTop+=e.deltaY*(e.deltaMode?24:1);}
    else if(s.scrollHeight<=s.clientHeight+1)e.preventDefault();
  },{passive:false});

  window.addEventListener('resize',function(){
    if(fase==='chiusa')return;
    if(fase==='via'){finisci(); return;}
    var era=due; W=foglio.clientWidth; due=colonne.matches;
    if(era!==due)pagine.forEach(function(p){if(p.x)p.scorre=due?p.carta:p.el;});
    vista(); P=null; M.a.p=M.a.a=1; lasciaVolo(); togliCopia(); poni('k',vk);
    pagine.forEach(function(p){if(p.x)p.el.classList.toggle('chiara',scura(p.x));});
    disegna();
  });

  /* ── da dove si apre ── */
  function daIndirizzo(){
    var m=(location.hash||'').match(/^#anno-(\d|esp)-(\d)$/), x=m&&trova(m[1],+m[2]);
    if(x)apri(x,null,true);
  }
  window.SC_SCHEDA={
    daRiga:function(riga){
      var x=corso.concat(esperienze).filter(function(y){return y.riga===riga;})[0], o=daRiga(x); o.x=x;
      apri(x,o);
    },
    daSpirale:function(anno,n,li){
      var t=li.querySelector('.sp-lez-titolo');
      apri(trova(anno,n),{box:li, titolo:t, fuoco:li.querySelector('.sp-det a'), x:trova(anno,n)});
    }
  };
  daIndirizzo();
});
