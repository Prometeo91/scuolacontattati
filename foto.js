/* FOTO — le foto degli eventi a tutto schermo (#galleria, nella home delle due
   lingue).

   Toccando una foto è quella del riquadro a ingrandirsi: parte dal suo posto
   nella griglia, si apre fino a mostrarsi intera e chiudendo ci torna. Col dito
   si passa alla successiva trascinando di lato, si chiude trascinando in su o
   in giù, si ingrandisce con due dita o con due tocchi; col mouse un clic
   ingrandisce, da tastiera frecce, + e −, Esc.

   Tutto ciò che si muove è una molla (M), con posizione, velocità e arrivo: un
   gesto prende la foto dove si trova, anche a metà volo, e lasciandola la molla
   riparte dalla velocità del dito. Con «riduci movimento» le molle saltano
   all'arrivo e resta una dissolvenza.

   Finché la foto grande non è arrivata si vede la miniatura. Se la miniatura è
   già ritagliata (telefono), la foto resta ritagliata allo stesso modo e si apre
   ai bordi appena arriva quella intera: per questo ogni riquadro dice le misure
   vere in data-mis. Le foto dietro «Mostra tutte» si sfogliano lo stesso: la
   griglia si allunga da sola, così chiudendo c'è un posto dove tornare. */
(function(){
  var riquadri=[].slice.call(document.querySelectorAll('.gallery-item'));
  if(!riquadri.length)return;
  var en=(document.documentElement.lang||'it').indexOf('en')===0;
  var T=en?{foto:'Photos',prec:'Previous photo',succ:'Next photo',chiudi:'Close',di:'of'}
          :{foto:'Foto',prec:'Foto precedente',succ:'Foto successiva',chiudi:'Chiudi',di:'di'};
  var calmo=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var STACCO=24;            /* spazio fra una foto e l'altra mentre si sfoglia */
  var html=document.documentElement;

  var foto=riquadri.map(function(el){
    var im=el.querySelector('img'), m=(el.getAttribute('data-mis')||'').split('x'), ev=el.closest('.gallery-event');
    return {el:el, im:im, src:el.getAttribute('data-src'), testo:im.alt,
      evento:ev?ev.querySelector('.gallery-event-title').textContent:'',
      w:+m[0]||+im.getAttribute('width'), h:+m[1]||+im.getAttribute('height')};
  });
  var N=foto.length;
  function quale(k){return foto[((k%N)+N)%N];}

  /* ── finestra ── */
  function icona(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';}
  var fin=document.createElement('dialog');
  fin.className='foto'; fin.setAttribute('aria-label',T.foto);
  fin.innerHTML='<div class="foto-fondo"></div><div class="foto-area"></div>'+
    '<div class="foto-scena"><div class="foto-lastra"></div><div class="foto-lastra"></div><div class="foto-lastra"></div></div>'+
    '<div class="foto-comandi">'+
      '<p class="foto-conto"></p>'+
      '<button class="foto-tasto foto-chiudi" type="button" aria-label="'+T.chiudi+'">'+icona('M6 6l12 12M18 6L6 18')+'</button>'+
      '<button class="foto-tasto foto-prec" type="button" aria-label="'+T.prec+'">'+icona('M14.5 5.5L8 12l6.5 6.5')+'</button>'+
      '<p class="foto-testo" aria-live="polite"><span class="foto-cosa"></span><span class="foto-dove"></span></p>'+
      '<button class="foto-tasto foto-succ" type="button" aria-label="'+T.succ+'">'+icona('M9.5 5.5L16 12l-6.5 6.5')+'</button>'+
    '</div>';
  document.body.appendChild(fin);
  function pezzo(c){return fin.querySelector('.foto-'+c);}
  var fondo=pezzo('fondo'), area=pezzo('area'), scena=pezzo('scena'), comandi=pezzo('comandi');
  var lastre=[].map.call(fin.querySelectorAll('.foto-lastra'),function(el){
    return {el:el, mini:null, k:null, manca:{p:0,v:0,a:0}};
  });

  /* ── molle: x, y e s spostano e ingrandiscono la foto attiva, c la ritaglia
     come nel riquadro (1) o la mostra intera (0), b è il fondo, k la posizione
     nella fila: 3,4 sta fra la quarta foto e la quinta ── */
  var M={x:{},y:{},s:{},c:{},b:{},k:{}}, W=15;
  function poni(n,p,a){M[n].p=p; M[n].v=0; M[n].a=a===undefined?p:a;}
  Object.keys(M).forEach(function(n){poni(n,0);});
  var fase='chiusa', corrente=0, attiva=0, raf=0, prima=0, V=null;

  function avanza(m,dt){
    var d=m.p-m.a, q=m.v+W*d, e=Math.exp(-W*dt);
    m.p=m.a+(d+q*dt)*e; m.v=(m.v-W*q*dt)*e;
  }
  function arrivata(m,vicino){
    if(Math.abs(m.p-m.a)>vicino||Math.abs(m.v)>vicino*12)return false;
    m.p=m.a; m.v=0; return true;
  }

  /* ── misure ── */
  function vista(){
    var s=scena.getBoundingClientRect(), a=area.getBoundingClientRect();
    V={w:s.width, h:s.height, cx:a.left+a.width/2, cy:a.top+a.height/2, aw:a.width, ah:a.height,
       passo:s.width+STACCO, raggio:parseFloat(getComputedStyle(area).borderTopLeftRadius)||0};
  }
  function adatta(f){
    var r=Math.min(V.aw/f.w,V.ah/f.h,1);
    return {w:f.w*r, h:f.h*r};
  }
  function punto(f){  /* object-position, da 0 a 1 */
    var p=getComputedStyle(f.im).objectPosition.split(' ').map(parseFloat);
    return {x:(isNaN(p[0])?50:p[0])/100, y:(isNaN(p[1])?50:p[1])/100};
  }
  /* la parte di foto che si vede in un riquadro 4:3, in frazioni della foto */
  function ritaglio(f){
    var o=punto(f), w=Math.min(1,(4/3)*f.h/f.w), h=Math.min(1,f.w/f.h*3/4);
    return {x:(1-w)*o.x, y:(1-h)*o.y, w:w, h:h};
  }
  /* dove sta la foto intera se il suo riquadro della griglia ne fosse la finestra */
  function posto(f){
    var q=f.el.getBoundingClientRect(), b=f.im.getBoundingClientRect(), o=punto(f), F=adatta(f);
    var z=Math.max(b.width/f.w,b.height/f.h), w=f.w*z, h=f.h*z,
        x=b.left+(b.width-w)*o.x, y=b.top+(b.height-h)*o.y;
    return {x:x+w/2-V.cx, y:y+h/2-V.cy, s:w/F.w,
      r:{x:(q.left-x)/w, y:(q.top-y)/h, w:q.width/w, h:q.height/h},
      raggio:parseFloat(getComputedStyle(f.el).borderTopLeftRadius)||0};
  }
  var P=null;   /* il posto della foto attiva nella griglia */

  /* ── immagini ── */
  function indirizzoMini(f){
    if(f.im.currentSrc)return f.im.currentSrc;
    var s=f.im.parentNode.querySelector('source');
    return s&&matchMedia(s.media).matches?s.srcset:f.im.src;
  }
  function carica(f){
    if(!f.arrivo){
      var g=new Image(); g.alt=''; g.draggable=false; g.src=f.src;
      f.arrivo=(g.decode?g.decode():new Promise(function(si,no){g.onload=si; g.onerror=no;})).then(function(){
        f.piena=g; f.w=g.naturalWidth; f.h=g.naturalHeight;
      });
      f.arrivo.catch(function(){f.arrivo=null;});   /* senza rete resta la miniatura; si riprova la volta dopo */
    }
    return f.arrivo;
  }
  function mostraPiena(l,f){
    if(l.f!==f||!f.piena)return;
    /* va sotto la miniatura, che sfuma: così i bordi che si aprono sono già pieni */
    if(f.piena.parentNode!==l.el){misuraLastra(l); l.el.insertBefore(f.piena,l.mini); l.mini.classList.add('superata');}
    l.manca.a=0; if(!l.pronta)l.manca.p=0;
    avvia();
  }
  function sistemaMini(l){
    var f=l.f, n=l.mini, r=ritaglio(f), intera=!n.naturalWidth||Math.abs(n.naturalWidth/n.naturalHeight-f.w/f.h)<0.03*f.w/f.h;
    if(intera)r={x:0,y:0,w:1,h:1};
    n.style.left=r.x*100+'%'; n.style.top=r.y*100+'%'; n.style.width=r.w*100+'%'; n.style.height=r.h*100+'%';
    if(!f.piena){l.manca.p=l.manca.a=intera?0:1;}
  }
  function misuraLastra(l){
    var F=adatta(l.f); l.F=F; l.r=ritaglio(l.f);
    l.el.style.width=F.w+'px'; l.el.style.height=F.h+'px';
  }
  function monta(k){
    var l=lastre[((k%3)+3)%3], f=quale(k);
    if(l.k===k)return l;
    l.el.textContent='';
    l.k=k; l.f=f; l.pronta=false; l.manca.v=0;
    misuraLastra(l);
    /* un'immagine nuova ogni volta: cambiando src a quella di prima resterebbe la
       foto vecchia finché non arriva l'altra */
    var n=l.mini=new Image();
    n.alt=''; n.draggable=false;
    n.onload=function(){if(l.mini===n){sistemaMini(l); avvia();}};
    n.src=indirizzoMini(f); l.el.appendChild(n);
    sistemaMini(l);
    if(f.piena)mostraPiena(l,f);
    l.pronta=true;
    return l;
  }
  function smonta(){lastre.forEach(function(l){l.el.textContent=''; l.k=null; l.f=null;});}
  /* prima quella che si guarda, poi le due accanto, una alla volta */
  function caricaIntorno(k){
    var risparmia=navigator.connection&&navigator.connection.saveData, coda=risparmia?[k]:[k,k+1,k-1];
    (function prossima(){
      if(!coda.length||fase==='chiusa'||corrente!==k)return;
      var q=coda.shift(), f=quale(q);
      carica(f).then(function(){
        lastre.forEach(function(l){if(l.f===f)mostraPiena(l,f);});
        prossima();
      },function(){});
    })();
  }

  /* ── disegno ── */
  function px(n){return n.toFixed(2)+'px';}
  function disegna(){
    var centro=Math.round(M.k.p), b=Math.max(0,Math.min(1,M.b.p));
    for(var k=centro-1;k<=centro+1;k++){
      var l=monta(k), F=l.F, io=k===attiva, ox=(k-M.k.p)*V.passo;
      l.el.style.visibility=Math.abs(ox)<V.passo||io?'visible':'hidden';
      var x=V.cx-F.w/2+ox, y=V.cy-F.h/2, s=1, c=0, g=l.manca.p;
      if(io){x+=M.x.p; y+=M.y.p; s=M.s.p; c=Math.max(0,Math.min(1,M.c.p));}
      l.el.style.transform='translate3d('+px(x)+','+px(y)+',0) scale('+s.toFixed(5)+')';
      l.el.style.opacity=io?'':b.toFixed(3);
      var r=l.r, t=r.y*g, d=(1-r.x-r.w)*g, u=(1-r.y-r.h)*g, a=r.x*g, raggio=V.raggio;
      if(c&&P){
        var q=P.r;
        t+=(q.y-t)*c; d+=(1-q.x-q.w-d)*c; u+=(1-q.y-q.h-u)*c; a+=(q.x-a)*c;
        raggio+=(P.raggio-raggio)*c;
      }
      l.el.style.clipPath=t+d+u+a+raggio<0.001?'none':
        'inset('+px(t*F.h)+' '+px(d*F.w)+' '+px(u*F.h)+' '+px(a*F.w)+' round '+px(raggio/s)+')';
    }
    fondo.style.opacity=b.toFixed(3);
    comandi.style.opacity=Math.max(0,(b-0.6)/0.4).toFixed(3);
  }

  function avvia(){
    if(raf||fase==='chiusa'||!V)return;
    prima=0; fin.classList.add('in-moto');
    raf=requestAnimationFrame(passo);
  }
  function passo(t){
    var dt=Math.min(0.05,prima?(t-prima)/1000:1/60), ferme=true, via=fase==='via';
    prima=t; raf=0;
    var misura={x:0.4,y:0.4,s:0.0012,c:0.006,b:0.006,k:0.0008};
    for(var n in M){
      if(calmo.matches){M[n].p=M[n].a; M[n].v=0; continue;}
      avanza(M[n],dt);
      if(!arrivata(M[n],misura[n]*(via?2:1)))ferme=false;
    }
    lastre.forEach(function(l){
      if(calmo.matches)l.manca.p=l.manca.a;
      avanza(l.manca,dt); if(!arrivata(l.manca,0.004))ferme=false;
    });
    /* tornata a misura intera, la foto attiva è quella che si guarda */
    if(!via&&attiva!==corrente&&M.s.p===1&&M.x.p===0&&M.y.p===0)attiva=corrente;
    if(!via&&M.b.p===1&&M.b.a===1)allinea();
    disegna();
    if(!ferme){raf=requestAnimationFrame(passo); return;}
    if(via)finisci();
    else if(!gesto)fin.classList.remove('in-moto');   /* da ferma il browser la ridisegna alla nuova misura, nitida */
  }

  /* ── dietro il fondo pieno la pagina segue le foto: il riquadro di quella che
     si guarda è sempre in vista, pronto ad accoglierla ── */
  var vuoto=null, allineata=null;
  function svuota(f){
    if(vuoto===f)return;
    if(vuoto)vuoto.el.classList.remove('fuori');
    vuoto=f; if(f)f.el.classList.add('fuori');
  }
  function allinea(){
    if(allineata===corrente)return;
    allineata=corrente;
    var f=quale(corrente), griglia=f.el.parentNode, tog=document.getElementById('galleryToggle');
    if(!f.el.offsetParent&&tog&&!griglia.classList.contains('expanded'))tog.click();
    svuota(f);
    var nav=document.querySelector('nav'), alto=(nav?nav.getBoundingClientRect().bottom:0)+8, basso=window.innerHeight-8;
    for(var i=0;i<2;i++){
      var r=f.el.getBoundingClientRect();
      if(r.top>=alto&&r.bottom<=basso)break;
      html.style.scrollBehavior='auto';
      window.scrollBy(0,r.top-(alto+basso-r.height)/2);
      html.style.scrollBehavior='';
    }
  }

  function didascalia(){
    var f=quale(corrente), n=((corrente%N)+N)%N+1;
    pezzo('cosa').textContent=f.testo; pezzo('dove').textContent=f.evento;
    pezzo('conto').textContent=n+' '+T.di+' '+N;
  }
  function vai(k){
    if(k!==corrente){corrente=k; didascalia(); caricaIntorno(k);}
    M.k.a=k;
    if(calmo.matches)attiva=k;
    riposa();
  }
  function riposa(){
    M.x.a=0; M.y.a=0; M.s.a=1; M.c.a=0; M.b.a=1; fin.classList.remove('ingrandita');
    avvia();
  }

  /* ── aprire e chiudere ── */
  function apri(i){
    if(fase!=='chiusa')return;
    var f=foto[i];
    if(fin.showModal)fin.showModal(); else fin.setAttribute('open','');
    html.classList.add('foto-aperta');
    fase='apre'; corrente=attiva=i; allineata=null; vista(); didascalia();
    P=posto(f); poni('k',i); W=15;
    if(calmo.matches){poni('x',0); poni('y',0); poni('s',1); poni('c',0); poni('b',1);}
    else{poni('x',P.x,0); poni('y',P.y,0); poni('s',P.s,1); poni('c',1,0); poni('b',0,1);}
    disegna();
    pezzo('chiudi').focus({preventScroll:true});
    caricaIntorno(i);
    /* la miniatura è già in memoria: si aspetta solo che sia disegnabile, per non
       lasciare un fotogramma vuoto fra il riquadro e la foto che ne esce */
    var l=monta(i), via=false, parti=function(){
      if(via||fase!=='apre')return; via=true;
      fase='aperta'; svuota(f); avvia();
      if(calmo.matches&&fin.animate)fin.animate([{opacity:0},{opacity:1}],{duration:180,easing:'ease'});
    };
    if(l.mini.decode)l.mini.decode().then(parti,parti); setTimeout(parti,80);
  }
  function chiudi(){
    if(fase==='via'){finisci(); return;}
    if(fase==='chiusa')return;
    fase='via'; gesto=null; dita={};
    M.k.a=corrente;
    if(attiva!==corrente){attiva=corrente; poni('x',0); poni('y',0); poni('s',1);}
    allinea(); P=posto(quale(corrente));
    W=16; M.x.a=P.x; M.y.a=P.y; M.s.a=P.s; M.c.a=1; M.b.a=0;
    fin.classList.remove('ingrandita');
    if(calmo.matches&&fin.animate){
      cancelAnimationFrame(raf); raf=0;
      fin.animate([{opacity:1},{opacity:0}],{duration:160,easing:'ease',fill:'forwards'}).onfinish=function(){this.cancel(); finisci();};
      return;
    }
    avvia();
  }
  function finisci(){
    if(fase==='chiusa')return;
    cancelAnimationFrame(raf); raf=0; fase='chiusa';
    svuota(null);
    html.classList.remove('foto-aperta'); fin.classList.remove('in-moto','ingrandita');
    if(fin.open){if(fin.close)fin.close(); else fin.removeAttribute('open');}
    quale(corrente).el.focus({preventScroll:true});
    smonta();
  }

  riquadri.forEach(function(el,i){
    /* da tastiera: i div diventano pulsanti */
    el.setAttribute('tabindex','0'); el.setAttribute('role','button'); el.setAttribute('aria-haspopup','dialog');
    if(foto[i].testo)el.setAttribute('aria-label',foto[i].testo);
    el.addEventListener('click',function(){apri(i);});
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault(); apri(i);}});
    /* col mouse la foto comincia ad arrivare quando ci si passa sopra; col dito
       no, perché sfiorare un riquadro di solito vuol dire scorrere la pagina */
    el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')carica(foto[i]).catch(function(){});});
  });
  pezzo('chiudi').addEventListener('click',chiudi);
  pezzo('prec').addEventListener('click',function(){vai(corrente-1);});
  pezzo('succ').addEventListener('click',function(){vai(corrente+1);});
  /* Esc, e il tasto Indietro di Android dove il browser lo collega alle finestre */
  fin.addEventListener('cancel',function(e){e.preventDefault(); chiudi();});
  /* se la chiude il browser. L'evento arriva al fotogramma dopo: chi nel frattempo
     ha riaperto una foto la vedrebbe sparire, quindi si guarda se è chiusa davvero */
  fin.addEventListener('close',function(){if(!fin.open)finisci();});

  /* ── ingrandire ── */
  function massimo(){var f=quale(corrente); return Math.min(5,Math.max(3,f.w/adatta(f).w));}
  function limiti(s){
    var F=adatta(quale(corrente)), w=F.w*s/2, h=F.h*s/2;
    return {x0:2*w>V.w?V.w-V.cx-w:0, x1:2*w>V.w?w-V.cx:0, y0:2*h>V.h?V.h-V.cy-h:0, y1:2*h>V.h?h-V.cy:0};
  }
  function entro(n,a,b){return Math.max(a,Math.min(b,n));}
  function elastico(n,a,b){  /* oltre il bordo segue il dito sempre meno */
    var o=n<a?n-a:n>b?n-b:0;
    return entro(n,a,b)+(o?o*0.55/(1+Math.abs(o)/V.w*1.4):0);
  }
  function ingrandisci(s,x,y){
    if(attiva!==corrente){attiva=corrente; poni('x',0); poni('y',0); poni('s',1);}
    if(s<1.02){riposa(); return;}
    s=Math.min(s,massimo());
    var L=limiti(s), z=s/M.s.p;
    M.x.a=entro(x-V.cx-(x-V.cx-M.x.p)*z,L.x0,L.x1);
    M.y.a=entro(y-V.cy-(y-V.cy-M.y.p)*z,L.y0,L.y1);
    M.s.a=s; fin.classList.add('ingrandita'); avvia();
  }
  function doppio(x,y){
    var f=quale(corrente);
    if(M.s.a>1.02)riposa(); else ingrandisci(entro(f.w/adatta(f).w,2,3),x,y);
  }
  function sullaFoto(x,y){
    var F=adatta(quale(corrente));
    return Math.abs(x-V.cx-M.x.p)<=F.w*M.s.p/2&&Math.abs(y-V.cy-M.y.p)<=F.h*M.s.p/2;
  }

  /* ── gesti ── */
  var dita={}, gesto=null, tocco=null;
  function centro(){
    var ids=Object.keys(dita), a=dita[ids[0]], b=dita[ids[1]];
    return b?{x:(a.x+b.x)/2, y:(a.y+b.y)/2, d:Math.hypot(a.x-b.x,a.y-b.y)||1, n:2}:{x:a.x, y:a.y, d:1, n:1};
  }
  function ferma(n){M[n].v=0; M[n].a=M[n].p;}
  function prendi(t){
    var c=centro();
    if(c.n===2&&attiva!==corrente){attiva=corrente; poni('x',0); poni('y',0); poni('s',1);}
    if(attiva===corrente){ferma('x'); ferma('y'); ferma('s');}
    if(c.n===1&&M.s.p<=1.02)ferma('k'); else M.k.a=corrente;
    gesto={tipo:c.n===2?'pizzico':M.s.p>1.02?'sposta':'attesa', x0:c.x, y0:c.y, d0:c.d,
      x:M.x.p, y:M.y.p, s:M.s.p, k:M.k.p, da:corrente, orme:[{t:t,x:c.x,y:c.y}], mosso:gesto?gesto.mosso:false};
  }
  scena.addEventListener('pointerdown',function(e){
    if(fase!=='aperta'||e.button>0||Object.keys(dita).length>1)return;
    dita[e.pointerId]={x:e.clientX,y:e.clientY};
    try{scena.setPointerCapture(e.pointerId);}catch(err){}
    prendi(e.timeStamp);
  });
  scena.addEventListener('pointermove',function(e){
    var d=dita[e.pointerId];
    if(!d||!gesto||fase!=='aperta')return;
    d.x=e.clientX; d.y=e.clientY;
    var g=gesto, c=centro(), dx=c.x-g.x0, dy=c.y-g.y0;
    g.orme.push({t:e.timeStamp,x:c.x,y:c.y}); if(g.orme.length>12)g.orme.shift();
    if(g.tipo==='attesa'){
      if(Math.hypot(dx,dy)<8)return;
      g.tipo=Math.abs(dx)>Math.abs(dy)?'sfoglia':'congeda'; g.x0=c.x; g.y0=c.y; dx=dy=0;
      /* chi sfoglia lascia finire alla foto il suo volo d'apertura */
      if(g.tipo==='sfoglia')riposa();
    }
    g.mosso=true;
    if(g.tipo==='sfoglia'){M.k.p=M.k.a=g.k-dx/V.passo;}
    else if(g.tipo==='congeda'){
      var lontano=Math.abs(dy)/V.h, s=g.s*(1-Math.min(0.4,lontano*0.7));
      /* il punto preso resta sotto il dito anche mentre la foto rimpicciolisce */
      poni('x',g.x+dx+(g.x0-V.cx-g.x)*(1-s/g.s));
      poni('y',g.y+dy+(g.y0-V.cy-g.y)*(1-s/g.s));
      poni('s',s); poni('b',1-Math.min(0.92,lontano*2));
    }else{
      var z=g.s, L;
      if(g.tipo==='pizzico'){
        z=g.s*c.d/g.d0; var m=massimo();
        if(z>m)z=m*(1+0.3*(1-1/(1+(z/m-1)*1.5))); if(z<1)z=1-(1-z)*0.8;
        poni('b',z<1?1-Math.min(0.8,(1-z)*1.6):1);
        fin.classList.toggle('ingrandita',z>1.02);
      }
      var x=c.x-V.cx-(g.x0-V.cx-g.x)*z/g.s, y=c.y-V.cy-(g.y0-V.cy-g.y)*z/g.s;
      L=limiti(z);
      poni('s',z); poni('x',z<1?x:elastico(x,L.x0,L.x1)); poni('y',z<1?y:elastico(y,L.y0,L.y1));
    }
    avvia();
  });
  function velocita(g,t){
    var u=g.orme[g.orme.length-1], a=u;
    for(var i=g.orme.length-1;i>=0&&u.t-g.orme[i].t<90;i--)a=g.orme[i];
    var dt=(u.t-a.t)/1000;
    return t-u.t>90||dt<0.008?{x:0,y:0}:{x:entro((u.x-a.x)/dt,-3500,3500),y:entro((u.y-a.y)/dt,-3500,3500)};  /* fermata prima di alzare il dito: non è un lancio */
  }
  function lascia(e){
    if(!dita[e.pointerId])return;
    delete dita[e.pointerId];
    var g=gesto; if(!g||fase!=='aperta')return;
    if(Object.keys(dita).length){prendi(e.timeStamp); return;}
    gesto=null;
    var v=velocita(g,e.timeStamp), x=e.clientX, y=e.clientY;
    if(!g.mosso){
      if(M.s.p<=1.02)riposa(); M.k.a=corrente;
      if(e.type!=='pointerup')return;
      if(!sullaFoto(x,y)){chiudi(); return;}
      if(e.pointerType==='mouse'){doppio(x,y); return;}
      if(tocco&&e.timeStamp-tocco.t<320&&Math.hypot(x-tocco.x,y-tocco.y)<36){tocco=null; doppio(x,y);}
      else tocco={t:e.timeStamp,x:x,y:y};
      return;
    }
    tocco=null; W=15;
    if(g.tipo==='sfoglia'){
      /* un colpo di dito vale sempre una foto, anche se la precedente sta ancora
         arrivando, e un colpo all'indietro annulla; trascinando piano conta
         dove ci si ferma */
      var u=g.orme[g.orme.length-1], o=Math.abs(v.x)<250?M.k.p-g.da:(u.x-g.x0)*v.x>0?-v.x:0;
      vai(g.da+(Math.abs(o)>0.3?(o>0?1:-1):0)); M.k.v=-v.x/V.passo; return;
    }
    if(g.tipo==='congeda'){
      var dy=y-g.y0, verso=dy<0?-1:1;
      if(e.type==='pointerup'&&(Math.abs(dy)>V.h*0.14&&v.y*verso>-200||v.y*verso>700)){chiudi();}
      else riposa();
      M.x.v=v.x; M.y.v=v.y; return;
    }
    if(M.s.p<0.82){chiudi(); return;}
    if(M.s.p<1.05){riposa(); return;}
    /* resta dov'è, con lo slancio del dito, e rientra se è fuori dai bordi */
    var s=Math.min(M.s.p,massimo()), z=s/M.s.p, L=limiti(s), lx=g.orme[g.orme.length-1];
    M.s.a=s; M.b.a=1;
    M.x.a=entro(lx.x-V.cx-(lx.x-V.cx-M.x.p)*z+v.x*0.18,L.x0,L.x1);
    M.y.a=entro(lx.y-V.cy-(lx.y-V.cy-M.y.p)*z+v.y*0.18,L.y0,L.y1);
    M.x.v=v.x; M.y.v=v.y; avvia();
  }
  scena.addEventListener('pointerup',lascia);
  scena.addEventListener('pointercancel',lascia);

  /* il gesto è tutto della finestra: senza questo Chrome gli dà lo slancio di uno
     scorrimento, e il primo tocco dopo la chiusura serve a fermarlo e va perso */
  scena.addEventListener('touchmove',function(e){if(e.cancelable)e.preventDefault();},{passive:false});

  /* rotella e trackpad: la pagina dietro resta ferma */
  var pausa=0;
  fin.addEventListener('wheel',function(e){
    e.preventDefault();
    if(fase!=='aperta'||gesto)return;
    if(e.ctrlKey){ingrandisci(entro(M.s.a*Math.exp(-e.deltaY*0.012),0.9,massimo()),e.clientX,e.clientY); return;}
    if(M.s.a>1.02){
      var L=limiti(M.s.a);
      M.x.a=entro(M.x.a-e.deltaX,L.x0,L.x1); M.y.a=entro(M.y.a-e.deltaY,L.y0,L.y1); avvia(); return;
    }
    if(Math.abs(e.deltaX)>18&&Math.abs(e.deltaX)>Math.abs(e.deltaY)&&e.timeStamp-pausa>380){
      pausa=e.timeStamp; vai(corrente+(e.deltaX>0?1:-1));
    }
  },{passive:false});
  fin.addEventListener('keydown',function(e){
    var t=e.key, sulTasto=e.target.closest('button')&&(t===' '||t==='Enter');
    if(sulTasto||t==='Tab'||t==='Escape'||e.ctrlKey||e.metaKey||e.altKey)return;
    if(fase==='aperta'){
      if(t==='ArrowLeft')vai(corrente-1);
      else if(t==='ArrowRight')vai(corrente+1);
      else if(t==='+'||t==='=')ingrandisci(M.s.a*1.5,V.cx,V.cy);
      else if(t==='-')ingrandisci(M.s.a/1.5,V.cx,V.cy);
      else if(t==='0')riposa();
    }
    if(/^(Arrow|Page|Home|End| )/.test(t))e.preventDefault();  /* non scorre la pagina dietro */
  });

  window.addEventListener('resize',function(){
    if(fase==='chiusa')return;
    vista(); lastre.forEach(function(l){if(l.f)misuraLastra(l);});
    if(fase==='via'){finisci(); return;}
    allineata=null; riposa();
  });
})();
