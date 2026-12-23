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

   Un tema che torna in altri anni (data/fili.js) è in oro: toccandolo la spirale
   si srotola fino a mostrare i sette anni e un filo unisce le lezioni in cui
   torna. Scegliendone una si riavvolge su quella. Trascinando in giù si riavvolge
   insieme al dito.

   Ogni lezione ha il suo indirizzo (#anno-5-2). Aprendo una riga si aggiunge una
   voce alla cronologia: il tasto Indietro del telefono chiude la scheda, e con un
   filo aperto torna prima alla lezione. Chi arriva da un link la trova già aperta e ferma. */
document.addEventListener('DOMContentLoaded',function(){
  var cal=window.SC_CAL, tab=document.getElementById('anno-tabs');
  if(!cal||!tab||typeof L1==='undefined'||!window.HTMLDialogElement)return;
  var T=SC_EN?{
    chiudi:'Close', prec:'Previous lesson', succ:'Next lesson', precEsp:'Previous seminar', succEsp:'Next seminar',
    dove:'Year {a}, lesson {n}', legenda:'The themes in gold come back in other lessons: the dots show in which of the seven years.', torna:'Back to the lesson', in_:'In {n} lessons, in years {a}', e:' and ', qui:'{d}: you are here', filo:'The thread: {n}. {q}', esp:'Experiential seminar', senzaData:'Date to be set', prossima:'Next lesson, {o}', ore:'{o}'
  }:{
    chiudi:'Chiudi', prec:'Lezione precedente', succ:'Lezione successiva', precEsp:'Seminario precedente', succEsp:'Seminario successivo',
    dove:'{a}° Anno, lezione {n}', legenda:'I temi in oro tornano in altre lezioni: i puntini dicono in quali dei sette anni.', torna:'Torna alla lezione', in_:'In {n} lezioni, nel {a} anno', e:' e ', qui:'{d}: sei qui', filo:'Il filo: {n}. {q}', esp:'Seminario esperienziale', senzaData:'Data da definire', prossima:'Prossima lezione, ore {o}', ore:'Ore {o}'
  };
  var html=document.documentElement, TAU=Math.PI*2, K=1.62;
  var calmo=matchMedia('(prefers-reduced-motion: reduce)');
  function entro(n,a,b){return Math.max(a,Math.min(b,n));}
  function px(n){return n.toFixed(2)+'px';}

  /* ── le lezioni, in fila dal primo anno al settimo; i seminari esperienziali
     sono una fila a parte, perché non stanno sulla spirale ── */
  var corso=[], esperienze=[];
  [L1,L2,L3,L4,L5,L6,L7].forEach(function(L,a){
    L.forEach(function(l,i){corso.push({l:l, anno:a+1, i:i, s:a+(i+0.5)/L.length, fila:corso});});
  });
  /* passata, in corso o futura: si rilegge a ogni apertura, perché la pagina può
     essere rimasta aperta dal giorno prima */
  function stati(){
    var anno=0, prossima=false;
    corso.forEach(function(x){
      var l=x.l; if(x.anno!==anno){anno=x.anno; prossima=false;}
      x.st=l.day&&l.month&&l.year?cal.stato(l.day,l.month,l.year):'';
      x.prossima=x.st==='futura'&&!prossima;
      if(x.st==='in-corso'||x.prossima)prossima=true;   /* oggi c'è lezione: il segno va solo su questa */
    });
  }
  (typeof LESP==='undefined'?[]:LESP).forEach(function(l,i){esperienze.push({l:l, anno:'esp', i:i, s:0, fila:esperienze, st:''});});
  corso.concat(esperienze).forEach(function(x){
    var w=document.querySelectorAll('#panel-anno-'+x.anno+' .lesson-wrap')[x.i];
    x.riga=w&&w.querySelector('.event-row'); if(!x.riga)return;
    if(x.l.titolo){x.riga.removeAttribute('aria-expanded'); x.riga.setAttribute('aria-haspopup','dialog');}
    var p=x.riga.querySelector('.detail-pill'); if(p)p.textContent=SC_T.temi;
  });
  /* i fili (data/fili.js): per ogni tema quello di cui fa parte, per ogni filo le sue
     lezioni in ordine, ciascuna con i posti dei temi nel suo elenco */
  var filoDi={};
  (window.SC_FILI||[]).forEach(function(f){
    var t={nome:f[SC_EN?1:0], nodi:[]};
    corso.forEach(function(x){
      var k=[]; (x.l.temi||[]).forEach(function(q,i){var id=x.anno+'-'+(x.i+1)+' '+q; if(f[2].indexOf(id)>=0){k.push(i); filoDi[id]=t;}});
      if(k.length)t.nodi.push({x:x, k:k});
    });
    t.anni=t.nodi.map(function(n){return n.x.anno;}).filter(function(a,i,l){return l.indexOf(a)===i;});
  });
  function filoDelTema(x,i){return filoDi[x.anno+'-'+(x.i+1)+' '+(x.l.temi||[])[i]];}
  function trova(anno,n){
    return corso.concat(esperienze).filter(function(x){return String(x.anno)===String(anno)&&x.i===n-1;})[0];
  }

  /* ── finestra ── */
  function icona(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';}
  var fin=document.createElement('dialog');
  fin.className='sl';
  fin.innerHTML='<div class="sl-velo"></div><div class="sl-foglio"><canvas class="sl-tela" aria-hidden="true"></canvas><div class="sl-tinta"></div><div class="sl-fondo"></div>'+
    '<article class="sl-pag"></article><article class="sl-pag"></article><article class="sl-pag"></article>'+
    '<div class="sl-filo" role="group" tabindex="-1"></div><div class="sl-parole" aria-hidden="true"></div>'+
    '<button class="sl-chiudi" type="button" aria-label="'+T.chiudi+'">'+icona('M6 6l12 12M18 6L6 18')+'</button></div>'+
    '<p class="sl-voce" aria-live="polite"></p>';
  document.body.appendChild(fin);
  function pezzo(c){return fin.querySelector('.sl-'+c);}
  var velo=pezzo('velo'), foglio=pezzo('foglio'), tela=pezzo('tela'), tinta=pezzo('tinta'), voce=pezzo('voce'), fondo_=pezzo('fondo'), pan=pezzo('filo'), strato=pezzo('parole'), g=tela.getContext('2d');
  var pagine=[].map.call(fin.querySelectorAll('.sl-pag'),function(el){return {el:el, x:null};});

  /* ── molle: a apre (1) e chiude (0), k è il posto nella fila, y e s spostano e
     rimpiccioliscono la scheda mentre la si trascina via ── */
  var M={a:{w:11.5},k:{w:13},y:{w:15},s:{w:15},f:{w:8.5},t:{w:5}};
  function poni(n,p,a){M[n].p=p; M[n].v=0; M[n].a=a===undefined?p:a;}
  poni('a',0); poni('k',0); poni('y',0); poni('s',1); poni('f',0); poni('t',0);
  var FINE={a:0.0015,k:0.0006,y:0.3,s:0.0008,f:0.0008,t:0.002};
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
  /* Seguendo un filo la spirale si srotola: q va da 0, la lezione in cima, a 1,
     i sette anni interi e larghi uguali come in argomenti/. In mezzo il raggio
     passa da uno all'altro in proporzione, che è uno zoom, e la spirale gira
     indietro fino all'inizio dell'anno (m0). */
  var q=0, m0=0, Ri=1, Pi=1, Xi=0, Yi=0;
  function intero(s){return Math.max(1,Ri-Pi*s);}
  function lungo(s,c){var r=raggio(s-c); return q?Math.exp(Math.log(r)*(1-q)+Math.log(intero(s))*q):r;}
  function giri(s,c){return (s-c-0.25+(c-m0)*q)*TAU;}
  function cx(){return X+(Xi-X)*q;}
  function cy(){return Y+(Yi-Y)*q;}
  function punto(s,c){var r=lungo(s,c), a=giri(s,c); return [cx()+r*Math.cos(a),cy()+r*Math.sin(a)];}
  function traccia(da,a,c){
    var passi=Math.max(1,Math.ceil((a-da)*(q?entro(lungo((da+a)/2,c)/2.2,48,110):entro(raggio(da-c)/2,16,120))));
    for(var i=0;i<=passi;i++){var p=punto(da+(a-da)*i/passi,c); if(i)g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]);}
  }
  /* Mentre il filo si tende la spirale è ferma: si copia da un canvas a parte
     invece di ridisegnarla. Quello che è coperto dal foglio non si disegna. */
  var ferma=document.createElement('canvas'), fermaDi='';
  function ruota(c){
    var chi=filo&&q===1?[m0,Ri,Xi,Yi,LT,HT,filo.f.nome].join():'', alto=filo&&!due?Math.min(HT,filo.da+(filo.a-filo.da)*q+20):HT;
    if(chi&&chi===fermaDi){
      g.setTransform(1,0,0,1,0,0); g.globalAlpha=1; g.drawImage(ferma,0,0);
      g.setTransform(dpr,0,0,dpr,0,0); tendi(c,fondo(c)); return;
    }
    fermaDi='';
    g.setTransform(dpr,0,0,dpr,0,0);
    g.save(); g.beginPath(); g.rect(0,0,LT,alto); g.clip();
    giro(c);
    g.restore();
    if(chi){
      ferma.width=tela.width; ferma.height=Math.ceil(alto*dpr); ferma.getContext('2d').drawImage(tela,0,0); fermaDi=chi;
      tendi(c,fondo(c));
    }
  }
  function giro(c){
    var spire=fila===corso, e=spire?fondo(c):0, S=Math.max(1,R/175), i, z, b=c+(m0-c)*q, via=1-q;
    g.fillStyle=foglio.style.backgroundColor=rgb(tono(e*via)); g.fillRect(0,0,LT,HT);
    if(!spire)return;
    /* i giri degli anni passati, che di solito sono fuori dallo schermo */
    if(q)for(var j=1-m0;j<=0;j++){g.beginPath(); traccia(Math.max(0,b+j-1),b+j,c); g.closePath(); g.fillStyle=rgb(tono(e+j*q)); g.fill();}
    for(j=1;q?j<=7-m0:c+j<=8;j++){g.beginPath(); traccia(b+j-1,b+j,c); g.closePath(); g.fillStyle=rgb(tono(e+j)); g.fill();}
    if(q)[[0,3,0],[3,7,7]].forEach(function(t){g.beginPath(); traccia(t[0],t[1],c); g.strokeStyle=rgb(sopra(t[2])); g.globalAlpha=0.4*q; g.lineWidth=1; g.stroke();});
    /* la linea: spessa fino alla lezione aperta, sottile da lì in poi */
    g.globalAlpha=q?entro((via-0.4)/0.6,0,1):1;   /* srotolandosi lascia subito il posto a quella sottile */
    if(via>0.4){
      g.beginPath(); traccia(Math.max(0,c-0.6),c,c); g.strokeStyle=rgb(sopra(e)); g.lineWidth=3.5*S; g.stroke();
      for(i=c;i<7;i=j){
        j=Math.min(7,Math.floor((i-c)*4+1.001)/4+c); var dentro=e+Math.floor((i+j)/2-c);
        g.beginPath(); traccia(i,j,c); g.strokeStyle=rgb(misto(sopra(dentro),tono(dentro+1),0.35)); g.lineWidth=Math.max(0.6,1.3*S*raggio(i-c)/R); g.stroke();
      }
    }
    g.globalAlpha=1;
    if(!filo)numeri(c,e);
    corso.forEach(function(x){
      var d=x.s-c; if(d<-0.6&&!q)return;
      var n=filo?nodoDi(x):-1; if(n>=0&&q>0.02)return;      /* quelli del filo si disegnano dopo, sopra */
      z=entro(raggio(d)/R,0,1.15);
      var p=punto(x.s,c), giro=(e+Math.floor(d+1e-6))*via+Math.floor(x.s)*q, col=rgb(sopra(giro)), vicino=Math.max(0,1-Math.abs(d)*8.5)*via,
          r=(Math.max(1,R*0.04*z)*(1+0.45*vicino)*(x===sotto?1.25:1))*via+2.1*q;
      g.globalAlpha=1-0.45*q;
      g.lineWidth=Math.max(0.6,2*z*S)*via+q; g.strokeStyle=col;
      if(vicino){   /* anello intorno alla lezione aperta */
        g.globalAlpha=vicino; g.beginPath(); g.arc(p[0],p[1],r*1.85,0,TAU); g.fillStyle=rgb(tono(e)); g.fill(); g.stroke(); g.globalAlpha=1;
      }
      g.beginPath(); g.arc(p[0],p[1],r,0,TAU); g.fillStyle=x.st==='passata'||q>0.5?col:rgb(tono(giro+(vicino>0.5?0:1))); g.fill(); g.stroke();
      if(x.prossima||x.st==='in-corso'){g.beginPath(); g.arc(p[0],p[1],r*0.5,0,TAU); g.fillStyle=col; g.fill();}
    });
    g.globalAlpha=1;
    if(filo&&q<1)tendi(c,e);
  }

  function numeri(c,e){
    /* il numero dell'anno, a metà della sua fascia; sparisce quando il giro è
       passato e dove ci arriva sopra il titolo (sugli schermi più piccoli) */
    g.textAlign='center'; g.font='500 100px "EB Garamond", serif';   /* un corpo solo e la scala: vedi app.js */
    for(var i=1;i<=7;i++){
      var s=i-0.885, d=s-c, vivo=Math.max(q,entro(1+(d+0.05)/0.12,0,1)); if(!vivo)continue;
      var f=(lungo(s,c)+lungo(s+1,c))/2, corpo=(0.42*f)*(1-q)+Math.min(24,Pi*0.84)*q, ang=giri(s,c), ny=cy()+f*Math.sin(ang); if(corpo<5)continue;
      pagine.forEach(function(p){if(p.vede)vivo=Math.min(vivo,1-p.vede*(1-q)*entro((ny+corpo*0.33-p.alto-2)/8,0,1));});
      if(!vivo)continue;
      g.globalAlpha=vivo; g.fillStyle=rgb(sopra((e+1+Math.floor(d))*(1-q)+i*q));
      g.save(); g.translate(cx()+f*Math.cos(ang),ny); g.scale(corpo/100,corpo/100);
      if(q>0.5){g.lineJoin='round'; g.lineWidth=34; g.strokeStyle=rgb(tono(i)); g.strokeText(i,0,32);}   /* il filo gli passa dietro */
      g.fillText(i,0,32); g.restore();
    }
    g.globalAlpha=1;
  }

  /* ── il filo ── va da una lezione all'altra nell'ordine in cui si incontrano.
     Mentre arriva è lento, poi si tende con qualche oscillazione, come una corda;
     passando sopra a una riga dell'elenco si pizzica. Cambia da inchiostro a
     carta dove attraversa i giri scuri. */
  var filo=null, adesso=0;
  function nodoDi(x){for(var i=0;i<filo.f.nodi.length;i++)if(filo.f.nodi[i].x===x)return i; return -1;}
  function fascia(x,y){
    var a=(Math.atan2(y-Yi,x-Xi)/TAU+1.25)%1, d=Math.hypot(x-Xi,y-Yi), n=0;
    while(n<7&&intero(n+a)>=d)n++;
    return n;
  }
  function oscilla(k){
    if(k.parte<1)return k.amp;
    var t=(adesso-k.t)/1000; return calmo.matches||t>0.9?0:k.amp*Math.exp(-6*t)*Math.cos(26*t);
  }
  function vibra(){return !!filo&&!calmo.matches&&filo.corde.some(function(k){return k.t&&adesso-k.t<900;});}
  function pizzica(i,forza){
    if(!filo||M.t.p<0.98)return;
    [i-1,i].forEach(function(j){var k=filo.corde[j]; if(k&&adesso-k.t>250){k.t=performance.now(); k.amp=forza*(j%2?-1:1);}});
    adesso=performance.now(); avvia();
  }
  function tendi(c,e){
    var N=filo.f.nodi, u=M.t.p*(N.length-1), vivo=entro((q-0.5)/0.35,0,1), P=N.map(function(n){return punto(n.x.s,c);}), larga=Math.min(2.4,Pi*0.11);
    if(vivo)filo.corde.forEach(function(k,i){
      k.parte=entro(u-i,0,1); if(k.parte>0.995)k.parte=1; if(!k.parte)return;
      var a=P[i], b=P[i+1], L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;
      if(!k.amp)k.amp=Math.min(17,L*0.09)*(i%2?-1:1);
      if(k.parte===1&&!k.t)k.t=adesso;
      var o=oscilla(k), nx=-(b[1]-a[1])/L*o, ny=(b[0]-a[0])/L*o, passi=Math.max(6,Math.ceil(L*k.parte/4)), pezzi=[], ora_=null;
      for(var j=0;j<=passi;j++){
        var t=j/passi*k.parte, h=4*t*(1-t), x=a[0]+(b[0]-a[0])*t+nx*h, y=a[1]+(b[1]-a[1])*t+ny*h, n=fascia(x,y);
        if(!ora_||(n<3)!==(ora_.n<3)){if(ora_)ora_.p.push([x,y]); ora_={n:n,p:[]}; pezzi.push(ora_);}
        ora_.p.push([x,y]); ora_.m=n;
      }
      g.lineJoin='round';
      pezzi.forEach(function(z){
        g.beginPath(); z.p.forEach(function(v,j){if(j)g.lineTo(v[0],v[1]); else g.moveTo(v[0],v[1]);});
        g.lineCap='butt'; g.globalAlpha=vivo*0.85; g.strokeStyle=rgb(tono((z.n+z.m)/2)); g.lineWidth=larga+4; g.stroke();
        g.lineCap='round'; g.globalAlpha=vivo; g.strokeStyle=rgb(sopra(z.n<3?0:7)); g.lineWidth=larga; g.stroke();
      });
    });
    numeri(c,e);
    N.forEach(function(n,i){
      var x=n.x, d=x.s-c, p=P[i], z=entro(raggio(d)/R,0,1.15), giro=(e+Math.floor(d+1e-6))*(1-q)+Math.floor(x.s)*q, qui=x===filo.qui,
          acc=entro((u-i)*6+1,0,1)*vivo, r=Math.max(1,R*0.04*z)*(1-q)+(2.1+(Math.min(6.2,Pi*0.27)-2.1)*acc*(x===sotto?1.3:1))*q, col=rgb(sopra(giro));
      n.acceso=acc;
      if(qui||x===sotto){g.globalAlpha=q*acc; g.beginPath(); g.arc(p[0],p[1],r*1.95,0,TAU); g.fillStyle=rgb(tono(giro)); g.fill(); g.strokeStyle=col; g.lineWidth=1.8; g.stroke();}
      g.globalAlpha=1; g.beginPath(); g.arc(p[0],p[1],r,0,TAU);
      g.fillStyle=q>0.4||x.st==='passata'?col:rgb(tono(giro+1)); g.fill(); g.strokeStyle=col; g.lineWidth=1.5; g.stroke();
    });
    g.globalAlpha=1;
    filo.righe.forEach(function(r,i){
      var f=entro(u-i,0,1).toFixed(2), n=(N[i].acceso||0).toFixed(2);
      if(r.f_!==f)r.style.setProperty('--filo',r.f_=f); if(r.n_!==n)r.style.setProperty('--nodo',r.n_=n);
    });
  }
  function lezioneIn(x,y){
    var m=null, c=rotazione(M.k.p); if(fila===esperienze)return null;
    if(filo){filo.f.nodi.forEach(function(n){var p=punto(n.x.s,c), d=Math.hypot(x-p[0],y-p[1]); if(d<26&&(!m||d<m.d))m={x:n.x,d:d};}); return m&&m.x;}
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
  /* un tema che torna in altri anni si tocca; i sette puntini sono gli anni */
  function tema(x,t,i){
    var f=filoDelTema(x,i); if(!f)return '<li>'+t+'</li>';
    var p='', da=f.anni[0], a=f.anni[f.anni.length-1];
    for(var n=1;n<=7;n++)p+='<circle cx="'+(n*8-4)+'" cy="5" r="'+(f.anni.indexOf(n)<0?1:2.6)+'"'+(f.anni.indexOf(n)<0?' opacity=".55"':'')+'/>';
    return '<li><button type="button" class="sl-tema" data-tema="'+i+'">'+t+'<svg viewBox="0 0 56 10" aria-hidden="true" focusable="false"><path d="M'+(da*8-4)+' 5H'+(a*8-4)+'"/>'+p+'</svg></button></li>';
  }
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
        (c.temi?'<h3 class="sl-capo">'+SC_T.temi+'</h3>'+(c.temi.some(function(t,i){return filoDelTema(x,i);})?'<p class="sl-legenda">'+T.legenda+'</p>':'')+'<ul class="sl-temi">'+c.temi.map(function(t,i){return tema(x,t,i);}).join('')+'</ul>':'')+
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
    q=filo?entro(M.f.p,0,1):0;
    if(filo)srotola();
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
  /* il foglio dei temi diventa quello del filo: stesso colore, cambia l'altezza.
     Il nome del filo esce dalle parole del tema toccato */
  function srotola(){
    var p=pagina(), v=entro(1-q*3.4,0,1), w=entro((q-0.45)/0.4,0,1);
    fondo_.style.transform=due?'none':'translate3d(0,'+px(filo.da+(filo.a-filo.da)*q)+',0)';
    p.dentro.style.opacity=v.toFixed(3); p.testa.style.opacity=v.toFixed(3);
    if(!v)p.testa.style.visibility=p.dentro.style.visibility='hidden'; else{
      p.testa.style.visibility=p.dentro.style.visibility='';
      p.testa.style.clipPath=!due&&filo.da<HT-1?'inset(0 0 '+px(HT-filo.da)+' 0)':'';
    }
    /* il testo del filo resta dentro il foglio anche mentre il foglio si abbassa */
    p.dentro.style.clipPath=!due&&v?'inset('+px(filo.su+(filo.a-filo.da)*q)+' 0 0)':'';
    pan.style.opacity=w.toFixed(3); pan.style.clipPath=!due&&filo.da>filo.a&&q<1?'inset('+px((filo.da-filo.a)*(1-q))+' 0 0)':'';
    var vola=filo.parole.length>0, e=entro(q*1.06,0,1); e=e*e*(3-2*e);
    filo.parole.forEach(function(w){
      w.el.style.transform='translate('+px(w.x0+(w.x1-w.x0)*e)+','+px(w.y0+(w.y1-w.y0)*e)+') scale('+(w.z+(1-w.z)*e).toFixed(4)+')';
      w.el.style.color=rgb(misto(filo.oro,filo.testo,e)); w.el.style.opacity=entro(q*14,0,1).toFixed(2);
    });
    strato.style.visibility=vola&&q<0.999?'visible':'hidden';
    filo.nome.forEach(function(n){n.el.style.opacity=n.vola&&q<0.999?0:'';});
  }
  function avvia(){
    if(raf||fase==='chiusa')return;
    prima=0; fin.classList.add('in-moto'); raf=requestAnimationFrame(passo);
  }
  function passo(t){
    var dt=Math.min(0.05,prima?(t-prima)/1000:1/60), ferme=true;
    prima=t; raf=0; adesso=t;
    if(filo&&M.f.a===1&&M.f.p>0.62)M.t.a=1;
    for(var n in M){
      var m=M[n];
      if(calmo.matches){m.p=m.a; m.v=0; continue;}
      avanza(m,dt);
      if(Math.abs(m.p-m.a)>FINE[n]||Math.abs(m.v)>FINE[n]*12)ferme=false; else{m.p=m.a; m.v=0;}
    }
    if(volo&&fase==='aperta'&&M.a.p===1)lasciaVolo();
    disegna();
    if(vibra())ferme=false;
    if(filo&&M.f.a===1&&!M.t.a)ferme=false;
    if(!ferme){raf=requestAnimationFrame(passo); return;}
    if(fase==='via')finisci();
    else if(filo&&!M.f.a&&!M.f.p&&!gesto){togliFilo(); disegna(); fin.classList.remove('in-moto'); riordina();}
    else if(!gesto){fin.classList.remove('in-moto'); togliCopia(); riordina();}
  }
  /* ferma: la fila torna quella vera e le pagine accanto si preparano */
  /* Alcuni temi hanno lettere greche o segni come «ṅ», in due file di caratteri a
     parte. Arrivando durante un movimento fanno rifare tutta la pagina e lo fermano:
     si chiedono a scheda appena aperta e ferma */
  var lettere=false;
  function chiediLettere(){
    if(lettere||!document.fonts||!document.fonts.load)return;
    lettere=true; document.fonts.load('500 20px "EB Garamond"','\u03c0\u1e45').catch(function(){});
  }
  function riordina(){
    chiediLettere();
    if(filo){attive(); return;}
    var c=ora; mappa={}; mappa[vk]=c; M.k.w=13;
    for(var v=vk-1;v<=vk+1;v++)monta(v);
    attive();
  }
  function attive(){
    pagine.forEach(function(p){
      p.el.inert=p.x!==ora||!!filo;
      if(p.x===ora){var h=p.el.querySelector('.sl-titolo'); fin.setAttribute('aria-label',dove(ora)+': '+(volo&&volo.h===h?volo.t:h.textContent));}
    });
  }
  function pagina(){return pagine.filter(function(p){return p.x===ora;})[0];}

  /* ── indirizzo e cronologia ── */
  function indirizzo(x){return '#anno-'+x.anno+'-'+(x.i+1);}
  function stato(aperta,col){
    var st={}, h=history.state; if(h&&typeof h==='object')for(var k in h)st[k]=h[k];
    if(aperta)st.scScheda=1; else delete st.scScheda;
    if(col)st.scFilo=1; else delete st.scFilo;
    return st;
  }
  function scrivi(come,aperta,dove,col){try{history[come](stato(aperta,col),'',dove);}catch(e){}}
  function spinta(){return !!(history.state&&history.state.scScheda);}
  function sulFilo(){return !!(history.state&&history.state.scFilo);}
  /* Indietro ha portato dal filo alla sua lezione, aperta dal calendario o da un link diretto */
  function dalFilo(){return fase==='aperta'&&!!filo&&!sulFilo()&&(spinta()||location.hash===indirizzo(filo.qui));}
  function lasciaIndirizzo(){scrivi('replaceState',false,'#anno-'+ora.anno);}

  /* ── aprire ── */
  function apri(x,o,fermo){
    if(fase!=='chiusa'||!x)return;
    stati(); fila=x.fila; ora=x; vk=0; mappa={0:x}; origine=o||null; sotto=null;
    colori();
    if(!fermo)scrivi('pushState',true,indirizzo(x));
    pagine.forEach(function(p){p.x=null; p.el.textContent='';});
    fin.classList.toggle('esp',fila===esperienze);
    fin.showModal(); html.classList.add('sl-aperta');
    fase='aperta'; W=foglio.clientWidth; due=colonne.matches;
    poni('k',0); poni('y',0); poni('s',1); poni('f',0); poni('t',0); togliFilo(); monta(0); vista(); pagine.forEach(function(p){if(p.x)p.el.classList.toggle('chiara',scura(p.x));});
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
    if(filo&&M.f.a&&fase==='aperta'){lasciaFilo(); return;}
    if(rientro){poi=true; return;}   /* la voce del filo sta ancora uscendo dalla cronologia */
    if(fase==='via'){finisci(); return;}
    if(fase!=='aperta'||attesa)return;
    if(!spinta()){lasciaIndirizzo(); chiudi(); return;}
    attesa=setTimeout(chiudi,400);
    history.back();
  }
  function chiudi(){
    clearTimeout(attesa); attesa=0;
    if(fase!=='aperta')return;
    if(filo){poni('f',0); togliFilo();}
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
    if(filo){if(M.f.a)return; smetti();}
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

  /* ── seguire un filo ── */
  function anni(f){
    var a=f.anni.map(function(n){return SC_EN?n:n+'°';}), u=a.pop();
    return T.in_.replace('{n}',f.nodi.length).replace('{a}',(a.length?a.join(', ')+T.e:'')+u);
  }
  function temaDi(x,k){return pagina().el.querySelector('.sl-tema[data-tema="'+k+'"]');}
  function rett(el){var o=foglio.getBoundingClientRect(), r=el.getBoundingClientRect(); return {x:r.left-o.left, y:r.top-o.top, w:r.width, h:r.height};}
  /* le parole che il nome del filo ha in comune con il tema passano da uno all'altro */
  function accoppia(b){
    strato.textContent=''; filo.parole=[]; filo.nome.forEach(function(n){n.vola=false;});
    if(!b||calmo.matches)return;
    var o=foglio.getBoundingClientRect(), t=b.firstChild.data.match(/\S+/g), r=parole(b), z=parseFloat(getComputedStyle(b).fontSize)/parseFloat(getComputedStyle(filo.h).fontSize), prese={};
    var pulita=function(w){return w.toLowerCase().replace(/[^\wà-ü]/g,'');}, vista_=b.closest('.sl-testo').getBoundingClientRect();
    filo.nome.forEach(function(n){
      for(var i=0;i<t.length;i++)if(!prese[i]&&pulita(t[i])===pulita(n.el.textContent)&&r[i].top>o.top&&r[i].bottom<o.top+H){
        prese[i]=1; n.vola=true;
        var c=document.createElement('span'), q1=parole(n.el)[0]; c.textContent=n.el.textContent; strato.appendChild(c);
        filo.parole.push({el:c, z:z, x0:r[i].left-o.left, y0:r[i].top-o.top, x1:q1.left-o.left, y1:q1.top-o.top}); break;
      }
    });
  }
  function misuraFilo(){
    var alto=due?0:Math.min(pan.firstChild.offsetHeight+pan.lastChild.scrollHeight,Math.round(H*(H<700?0.6:0.56)));
    pan.style.top=due?'0':px(H-alto); pan.style.height=due?'100%':px(alto);
    filo.a=due?0:H-alto;
    var w=due?LT:W, h=due?H:H-alto, m=due?34:20;
    Ri=Math.min(w/2-m,h/2-m*0.72,300); Pi=(Ri-Math.max(9,Ri*0.09))/7; Xi=w/2; Yi=h/2+Pi*0.1+(due?0:3);
  }
  /* da dove parte il foglio (da), e quanto della pagina gli è già passato sopra (su) */
  function parti(p){filo.da=entro(rett(p.carta).y,0,H); filo.su=filo.da-rett(p.dentro).y;}
  function segui(f,b){
    if(fase!=='aperta'||!f||filo&&M.f.a)return;
    if(filo)smetti();
    if(M.k.p!==vk)poni('k',vk);
    var p=pagina();
    filo={f:f, qui:ora, k:+b.dataset.tema, corde:f.nodi.slice(1).map(function(){return {t:0,amp:0,parte:0};}), parole:[]}; parti(p);
    f.nodi.forEach(function(n){n.acceso=0;});
    pan.innerHTML='<div class="sl-barra"><button type="button" class="sl-tasto sl-torna" aria-label="'+T.torna+'">'+icona('M14.5 5.5L8 12l6.5 6.5')+'</button><p>'+dove(ora)+'</p></div>'+
      '<div class="sl-testo"><h2 class="sl-nome">'+f.nome.split(' ').map(function(w){return '<span>'+w+'</span>';}).join(' ')+'</h2><p class="sl-sotto">'+anni(f)+'</p>'+
      '<ol class="sl-nodi">'+f.nodi.map(function(n){
        var c=cal.loc(n.x.l).temi, t=n.k.map(function(i){return '<b>'+c[i]+'</b>';}).join(''), d=dove(n.x);
        return '<li>'+(n.x===ora?'<div class="sl-nodo">'+t+'<span>'+T.qui.replace('{d}',d)+'</span></div>':'<button type="button" class="sl-nodo">'+t+'<span>'+d+'</span></button>')+'</li>';
      }).join('')+'</ol></div>';
    fin.classList.add('in-filo'); pan.setAttribute('aria-label',f.nome); pan.scrollTop=0;
    filo.h=pan.querySelector('.sl-nome'); filo.righe=[].slice.call(pan.querySelectorAll('.sl-nodi li'));
    filo.nome=[].map.call(filo.h.children,function(el){return {el:el};});
    filo.oro=canali(getComputedStyle(b).color); filo.testo=canali(getComputedStyle(filo.h).color);
    m0=Math.floor(ora.s); misuraFilo(); accoppia(b);
    M.f.w=8.5; M.f.a=1; poni('t',0,calmo.matches?1:0); sotto=null;
    pezzo('chiudi').setAttribute('aria-label',T.torna);
    voce.textContent=T.filo.replace('{n}',f.nome).replace('{q}',anni(f));
    if(!rientro)scrivi('pushState',spinta(),indirizzo(ora),true);
    attive(); pan.focus({preventScroll:true});
    if(calmo.matches)[tela,pan].forEach(function(e){if(e.animate)e.animate([{opacity:0},{opacity:1}],{duration:200});});
    avvia();
  }
  /* La spirale si riavvolge, sulla lezione di prima o su quella scelta. Il filo ha
     una voce sua nella cronologia: si toglie tornando indietro, e quando il
     browser ci è arrivato (popstate) l'indirizzo diventa quello della lezione */
  var rientro=false, poi=false;
  function lasciaFilo(x){
    if(!filo||!M.f.a)return;
    if(sulFilo()&&!rientro){rientro=true; history.back();}
    var n=filo.f.nodi[nodoDi(x||filo.qui)], k=x&&x!==filo.qui?n.k[0]:filo.k;
    if(x&&x!==ora){
      ora=x; mappa={}; mappa[vk]=x; pagine.forEach(function(p){p.x=null;}); monta(vk); m0=Math.floor(x.s);
      if(!rientro)scrivi('replaceState',spinta(),indirizzo(x)); voce.textContent=dove(x)+': '+titolo(x);
    }
    var b=temaDi(ora,k), p=pagina();
    [].forEach.call(p.el.querySelectorAll('.sl-temi .qui'),function(l){l.classList.remove('qui');});
    if(b){
      b.parentNode.classList.add('qui');
      if(x&&due){var r=rett(b); p.carta.scrollTop+=r.y-H*0.38;}
    }
    parti(p); filo.torna=b; if(x)accoppia(b);
    M.f.w=7.5; M.f.a=0; avvia();
  }
  /* a metà del ritorno: un altro gesto lo conclude subito */
  function smetti(){poni('f',0); poni('t',0); togliFilo(); riordina(); disegna();}
  function togliFilo(){
    if(!filo)return;
    var b=filo.torna; filo=null; q=0; sotto=null; fin.classList.remove('in-filo');
    pan.textContent=strato.textContent=''; fondo_.style.transform='';
    pagine.forEach(function(p){if(!p.x)return; p.dentro.style.opacity=p.testa.style.opacity=p.testa.style.clipPath=p.dentro.style.clipPath=p.dentro.style.visibility=p.testa.style.visibility='';});
    pezzo('chiudi').setAttribute('aria-label',T.chiudi); attive();
    if(b&&b.isConnected)b.focus({preventScroll:true});
  }
  pan.addEventListener('pointerover',function(e){
    if(!filo||e.pointerType!=='mouse')return;
    var l=e.target.closest('li'), i=l?filo.righe.indexOf(l):-1, x=i<0?null:filo.f.nodi[i].x;
    if(x!==sotto){sotto=x; if(x)pizzica(i,5); disegna();}
  });
  pan.addEventListener('pointerleave',function(){if(filo&&sotto){sotto=null; disegna();}});
  pan.addEventListener('focusin',function(e){
    var l=filo&&e.target.closest('li'); if(!l||!e.target.matches(':focus-visible'))return;
    sotto=filo.f.nodi[filo.righe.indexOf(l)].x; pizzica(filo.righe.indexOf(l),5); disegna();
  });

  fin.addEventListener('click',function(e){
    var b=e.target.closest('button');
    if(b){
      if(b.matches('.sl-tema')){segui(filoDelTema(ora,+b.dataset.tema),b); return;}
      if(b.matches('.sl-torna')){lasciaFilo(); return;}
      if(b.matches('.sl-nodo')){lasciaFilo(filo.f.nodi[filo.righe.indexOf(b.parentNode)].x); return;}
      if(b.matches('.sl-chiudi'))esci();
      else if(b.matches('.sl-prec'))vai(vk-1,'.sl-prec');
      else if(b.matches('.sl-succ'))vai(vk+1,'.sl-succ');
      else if(b.matches('.sl-dopo'))vai(vk+1);
      return;
    }
    if(filo){
      var o=foglio.getBoundingClientRect(), s=!e.target.closest('.sl-filo')&&lezioneIn(e.clientX-o.left,e.clientY-o.top);
      if(s)lasciaFilo(s);
      return;
    }
    if(e.target.closest('.sl-testa')&&!e.target.closest('a')){
      var q=foglio.getBoundingClientRect(), x=lezioneIn(e.clientX-q.left,e.clientY-q.top);
      if(x)salta(x);
    }
  });
  fin.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse'||fase!=='aperta')return;
    if(filo){
      if(e.target.closest('.sl-filo'))return;
      var o=foglio.getBoundingClientRect(), s=lezioneIn(e.clientX-o.left,e.clientY-o.top); foglio.style.cursor=s?'pointer':'';
      if(s!==sotto){sotto=s; if(s)pizzica(nodoDi(s),5); disegna(); filo.righe.forEach(function(r,i){r.classList.toggle('sotto',filo.f.nodi[i].x===s);});}
      return;
    }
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
    if(rientro){
      rientro=false; if(fase==='aperta')scrivi('replaceState',spinta(),indirizzo(ora));
      if(poi){poi=false; esci();}
      return;
    }
    if(fase==='aperta'&&attesa&&spinta()){history.back(); return;}   /* una voce del filo rimasta indietro */
    if(dalFilo()){lasciaFilo(); return;}
    if(fase==='aperta'&&!filo&&sulFilo())scrivi('replaceState',true,indirizzo(ora));   /* avanti, su un filo già chiuso */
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
    if(filo&&!M.f.a){if(q>0.3)return; smetti();}
    if(filo){gesto={tipo:'', filo:true, x0:t.clientX, y0:t.clientY, f:M.f.p, orme:[]}; salvaOrma(gesto,t,e); return;}
    gesto={tipo:'', x0:t.clientX, y0:t.clientY, k:M.k.p, y:M.y.p, da:vk, orme:[]}; salvaOrma(gesto,t,e);
  },{passive:true});
  foglio.addEventListener('touchmove',function(e){
    var g=gesto; if(!g||fase!=='aperta'||g.tipo==='scorri')return;
    var t=e.touches[0], dx=t.clientX-g.x0, dy=t.clientY-g.y0; salvaOrma(g,t,e);
    if(g.filo){   /* trascinando in giù la spirale si riavvolge insieme al dito */
      if(!filo)return;
      if(!g.tipo){
        if(Math.hypot(dx,dy)<6)return;
        var l=pan.contains(e.target)&&pan.scrollHeight>pan.clientHeight+1;
        g.tipo=dy>0&&Math.abs(dy)>Math.abs(dx)&&!(l&&pan.scrollTop>0)?'riavvolgi':l?'scorri':'fermo';
        if(g.tipo==='scorri'||!e.cancelable){g.tipo='scorri'; return;}
        g.y0=t.clientY; dy=0; g.f=M.f.p;
        if(g.tipo==='riavvolgi'){parti(pagina()); filo.torna=temaDi(ora,filo.k);}
      }
      if(e.cancelable)e.preventDefault();
      if(g.tipo==='riavvolgi'){poni('f',entro(g.f-dy/(H*0.5),0.001,1));   /* mai 0: è il segno che si sta già riavvolgendo */
        avvia();}
      return;
    }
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
    if(g.filo){
      if(g.tipo==='riavvolgi'){if(e.type!=='touchcancel'&&(M.f.p<0.7&&v.y>-200||v.y>550))lasciaFilo(); else{M.f.w=11; M.f.a=1;} M.f.v=-v.y/(H*0.5); avvia();}
      return;
    }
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
    if(e.ctrlKey||filo)return;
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
    vista(); if(filo){misuraFilo(); parti(pagina()); filo.parole=[]; strato.textContent=''; filo.nome.forEach(function(n){n.vola=false;});} P=null; M.a.p=M.a.a=1; lasciaVolo(); togliCopia(); poni('k',vk);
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
    },
    /* la lezione di oggi, dalla prima schermata: il titolo è lo stesso e vola anche da lì */
    dallaPrima:function(anno,n,link){
      var hp=document.getElementById('hero-prossima');
      apri(trova(anno,n),{box:hp, titolo:hp.querySelector('.hp-data'), fuoco:link, x:trova(anno,n)});
    },
    dalFilo:function(){return rientro||dalFilo();}   /* lo chiede RITORNO in app.js */
  };
  if(sulFilo())scrivi('replaceState',spinta(),location.hash);   /* ricaricando, il filo non si riapre */
  daIndirizzo();
});
