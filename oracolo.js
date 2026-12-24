/* ORACOLO — la citazione di «Pensieri & ispirazioni» (home e ispirazioni/, nelle
   due lingue). Va caricato dopo data/citazioni.js.

   Chiedendo un'altra citazione le lettere di quella letta vanno a comporre la
   nuova: ogni lettera prende il posto della stessa lettera più vicina, quelle
   che avanzano svaniscono e quelle che mancano compaiono in oro. In media circa
   sette lettere su dieci ci sono già. Il disegno sta su un canvas che esiste
   solo durante il passaggio: prima e dopo c'è il testo vero, che si seleziona e
   si legge con uno screen reader.

   Col dito si può anche trascinare: verso sinistra la prossima, verso destra la
   precedente, e le lettere seguono il dito finché non lo si alza. La scheda ha
   un'altezza sola per tutte le citazioni e il carattere si adatta (adatta()):
   così il pulsante resta sotto il dito e la pagina non si sposta. */
(function(){
  var carta=document.getElementById('quoteOracle'), testo=document.getElementById('quoteText'),
      autore=document.getElementById('quoteAuthor'), btn=document.getElementById('quoteBtn'),
      prec=document.getElementById('quotePrec'), conta=document.getElementById('quoteCounter');
  if(!carta||!testo||!btn||!window.SC_QUOTES)return;
  var lingua=(document.documentElement.lang||'it').indexOf('en')===0?'en':'it';
  var citazioni=window.SC_QUOTES.map(function(q){return q[lingua];});
  var calmo=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
  var spazio=testo.parentNode, ico=btn.querySelector('svg'), giri=0;

  /* gemello invisibile: misura la citazione che sta per arrivare senza toccare quella letta */
  var prova=document.createElement('p');
  prova.className='quote-oracle-text'; prova.setAttribute('aria-hidden','true'); prova.style.visibility='hidden';
  spazio.appendChild(prova);
  var tela=document.createElement('canvas');
  tela.className='quote-oracle-tela'; tela.setAttribute('aria-hidden','true');
  carta.appendChild(tela);
  var ctx=tela.getContext('2d');

  /* ── quali si sono viste ── */
  var viste=[], pos=-1, estratta=-1;
  /* i segni della lingua, come nel resto del sito */
  function frase(i){return lingua==='en'?'\u201C'+citazioni[i].t+'\u201D':'\u00AB'+citazioni[i].t+'\u00BB';}
  function firma(i){return citazioni[i].a;}
  function estrai(){
    if(estratta<0){
      var gia=viste.length>=citazioni.length?viste.slice(-1):viste;
      do{estratta=Math.floor(Math.random()*citazioni.length);}while(gia.indexOf(estratta)!==-1);
    }
    return estratta;
  }
  /* chi ricarica o torna indietro ritrova la stessa citazione */
  function segna(){
    try{var s={},st=history.state;if(st&&typeof st==='object')for(var k in st)s[k]=st[k];s.scCit=viste.slice(0,pos+1);history.replaceState(s,'');}catch(e){}
  }
  function salvate(){
    try{
      var nv=performance.getEntriesByType('navigation')[0],altra=window.SC_LINGUA&&SC_LINGUA.cit,c=altra||history.state&&history.state.scCit;
      if((altra||nv&&/^(back_forward|reload)$/.test(nv.type))&&Array.isArray(c)&&c.length&&c.every(function(i){return !!citazioni[i];}))return c.slice();
    }catch(e){}
    return null;
  }

  function alta(p){return p.offsetHeight+(parseFloat(getComputedStyle(p).marginBottom)||0);}
  /* Chi allarga le lettere (lo fa chi è dislessico) non vedrebbe la fine delle citazioni
     lunghe: se la più lunga non sta nella scheda, la scheda si alza quanto serve, una
     misura sola per tutte. Con le lettere normali ci sta, e non cambia niente. */
  var lunga=citazioni.reduce(function(m,c,i){return c.t.length>citazioni[m].t.length?i:m;},0);
  function allarga(){
    carta.style.minHeight='';
    var H=spazio.clientHeight, c=parseFloat(getComputedStyle(spazio).getPropertyValue('--cit-min'));
    if(!H)return;
    prova.textContent=frase(lunga); prova.style.fontSize=c+'px'; prova.style.lineHeight=c*1.5+'px';
    var manca=alta(prova)-H;
    prova.textContent='';
    if(manca>0)carta.style.minHeight=Math.ceil(carta.offsetHeight+manca+c*1.5)+'px';   /* una riga in più: un'altra quasi lunga uguale può andare a capo peggio */
  }

  /* ── il corpo più grande con cui la citazione sta nella scheda ── */
  function adatta(p){
    var st=getComputedStyle(spazio), H=spazio.clientHeight, W=spazio.clientWidth,
        min=parseFloat(st.getPropertyValue('--cit-min')), max=parseFloat(st.getPropertyValue('--cit-max'));
    if(!H||!W)return;
    function sta(c){
      p.style.fontSize=c+'px';
      p.style.lineHeight=Math.round(c*(1.5-Math.min(1,Math.max(0,(c-20)/28))*0.27))+'px';  /* pixel interi: le righe del canvas combaciano col testo */
      return alta(p)<=H&&p.scrollWidth<=W;
    }
    while(min<max){var m=Math.ceil((min+max)/2);if(sta(m))min=m;else max=m-1;}
    sta(min);
  }

  /* ── lettere: carattere, posizione della linea di base e corpo ── */
  var font='', inchiostro, oro;
  function lettere(p){
    var st=getComputedStyle(p), corpo=parseFloat(st.fontSize), n=p.firstChild, s=n.data, o=carta.getBoundingClientRect(), r=document.createRange(), out=[];
    font=st.fontStyle+' '+st.fontWeight+' ';
    ctx.font=font+corpo+'px '+st.fontFamily;
    var su=Math.round(ctx.measureText('x').fontBoundingBoxAscent);
    for(var i=0;i<s.length;i++){
      var due=/[\uD800-\uDBFF]/.test(s[i])?2:1, c=s.substr(i,due);
      if(/\s/.test(c))continue;
      r.setStart(n,i); r.setEnd(n,i+due); i+=due-1;
      var q=r.getClientRects()[0];
      if(q)out.push({c:c,x:q.left-o.left-carta.clientLeft,y:Math.round((q.top-o.top-carta.clientTop)*dpr)/dpr+su,s:corpo,g:0});
    }
    return out;
  }
  function nuda(c){return c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}

  /* ── a ogni lettera nuova la stessa lettera più vicina fra quelle lette ── */
  function componi(da,a){
    var parti=[], N=a.length, presa=[], fatta=[];
    a.forEach(function(l,j){l.t0=0.42*j/N;});
    [function(c){return c;},nuda].forEach(function(chiave){
      var gruppi={}, coppie=[];
      da.forEach(function(l,i){if(!presa[i]){var k=chiave(l.c);(gruppi[k]=gruppi[k]||[]).push(i);}});
      a.forEach(function(l,j){
        if(!fatta[j])(gruppi[chiave(l.c)]||[]).forEach(function(i){
          var dx=da[i].x-l.x,dy=da[i].y-l.y; coppie.push([dx*dx+dy*dy,i,j]);
        });
      });
      coppie.sort(function(p,q){return p[0]-q[0];}).forEach(function(p){
        if(presa[p[1]]||fatta[p[2]])return;
        presa[p[1]]=fatta[p[2]]=true;
        parti.push({da:da[p[1]],a:a[p[2]],t0:a[p[2]].t0,d:0.58});
      });
    });
    da.forEach(function(l,i){if(!presa[i])parti.push({da:l,t0:0.12*i/da.length,d:0.3});});
    a.forEach(function(l,j){if(!fatta[j])parti.push({a:l,t0:l.t0+0.2,d:0.38});});
    return parti;
  }
  function morbida(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
  /* dov'è ogni lettera al punto p del passaggio, da 0 a 1 */
  function stato(q,p){
    var t=Math.min(1,Math.max(0,(p-q.t0)/q.d)), k=morbida(t), da=q.da, a=q.a;
    if(!a)return {c:da.c,x:da.x,y:da.y+k*6,s:da.s,o:1-k,g:da.g*(1-k)};
    if(!da)return {c:a.c,x:a.x,y:a.y,s:a.s,o:k,g:1-Math.max(0,t*2-1)};
    /* tutte curvano dallo stesso lato: chi va a destra passa sopra, chi va a sinistra sotto */
    var dx=a.x-da.x, dy=a.y-da.y, arco=Math.sin(Math.PI*k)*0.16;
    return {c:t<0.5?da.c:a.c,x:da.x+dx*k+dy*arco,y:da.y+dy*k-dx*arco,s:da.s+(a.s-da.s)*k,o:1,
      g:Math.max(da.g*(1-t),Math.sin(Math.PI*t)*Math.min(1,(Math.abs(dx)+Math.abs(dy))/40))};
  }

  /* ── tela ── */
  var dpr=1, famiglia='', tinte=[];
  function rgb(v){ctx.fillStyle='#000';ctx.fillStyle=v;var h=ctx.fillStyle;return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16);});}
  function prepara(){
    var st=getComputedStyle(carta), w=carta.clientWidth, h=carta.clientHeight;
    dpr=Math.min(2,window.devicePixelRatio||1);  /* a 3x un telefono medio scende sotto i 60 fotogrammi, e in movimento non si nota */
    famiglia=getComputedStyle(testo).fontFamily;
    tela.width=Math.round(w*dpr); tela.height=Math.round(h*dpr);
    inchiostro=rgb(st.getPropertyValue('--text').trim()); oro=rgb(st.getPropertyValue('--oro-segno').trim());
    tinte=[]; for(var i=0;i<=12;i++)tinte.push('rgb('+inchiostro.map(function(v,k){return Math.round(v+(oro[k]-v)*i/12);}).join()+')');
  }
  function disegna(parti,p,corpo){
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,tela.width,tela.height);
    ctx.font=font+corpo+'px '+famiglia; ctx.textBaseline='alphabetic';
    parti.forEach(function(q){
      var l=stato(q,p), k=dpr*l.s/corpo;
      if(l.o<=0.01)return;
      ctx.globalAlpha=l.o; ctx.fillStyle=tinte[Math.round(l.g*12)];
      ctx.setTransform(k,0,0,k,l.x*dpr,l.y*dpr); ctx.fillText(l.c,0,0);
    });
  }

  /* ── passaggio ── */
  var viaggio=null, raf=0;
  function apri(i){
    var da;
    if(viaggio){  /* chiesta un'altra a metà strada: si riparte da dove sono le lettere */
      cancelAnimationFrame(raf);
      da=viaggio.parti.map(function(q){return stato(q,viaggio.p);}).filter(function(l){return l.o>0.4;});
    }else{prepara(); da=lettere(testo);}
    prova.textContent=frase(i); adatta(prova);
    var a=lettere(prova);
    viaggio={i:i,parti:componi(da,a),p:0,corpo:a[0].s,ms:Math.min(1500,900+a.length*2.4),da:autore.textContent,a:firma(i)};
    testo.style.opacity=0; tela.style.opacity=1; tela.style.transition='none';
    mostra(0);
  }
  function mostra(p){
    var v=viaggio; v.p=p;
    disegna(v.parti,p,v.corpo);
    var f=p<0.5?v.da:v.a; if(autore.textContent!==f)autore.textContent=f;
    autore.style.opacity=p<0.5?Math.max(0,1-p/0.3):Math.min(1,Math.max(0,(p-0.7)/0.3));
  }
  function scrivi(i){testo.textContent=frase(i); autore.textContent=firma(i); adatta(testo);}
  function chiudi(){
    viaggio=null; testo.style.opacity=''; autore.style.opacity='';
    tela.style.transition='opacity 0.12s linear'; tela.style.opacity=0;
  }
  /* porta il passaggio in fondo (verso 1) o indietro (verso 0), a passo di v per ms */
  function corri(verso,v,fine){
    var prima=0;
    cancelAnimationFrame(raf);
    raf=requestAnimationFrame(function passo(ora){
      var p=viaggio.p+(prima?Math.min(60,ora-prima)*v*(verso?1:-1):0); prima=ora;
      if(verso?p>=1:p<=0){mostra(verso); if(fine)fine(); chiudi(); return;}
      mostra(p); raf=requestAnimationFrame(passo);
    });
  }

  /* la citazione è decisa: testo vero, conteggio e cronologia cambiano subito */
  function decidi(avanti){
    if(avanti){
      viste=viste.slice(0,pos+1); viste.push(estrai()); estratta=-1;
      if(viste.length>citazioni.length)viste=viste.slice(-1);
      pos=viste.length-1;
    }else pos--;
    segna(); comandi();
    if(ico){giri+=avanti?1:-1; ico.style.transform='rotate('+giri*180+'deg)';}
  }
  function comandi(){
    if(conta)conta.textContent=(pos+1)+' / '+citazioni.length;
    if(prec){
      if(pos<1&&document.activeElement===prec)btn.focus();
      prec.style.visibility=pos<1?'hidden':'visible';
    }
  }
  function cambia(avanti){
    if(!avanti&&pos<1)return;
    var i=avanti?estrai():viste[pos-1];
    if(calmo.matches){
      decidi(avanti); carta.classList.add('fading');
      setTimeout(function(){scrivi(i); carta.classList.remove('fading');},200);
      return;
    }
    apri(i); decidi(avanti);
    testo.textContent=frase(i); testo.style.fontSize=prova.style.fontSize; testo.style.lineHeight=prova.style.lineHeight;
    corri(1,1/viaggio.ms);
  }
  btn.addEventListener('click',function(){cambia(true);});
  if(prec)prec.addEventListener('click',function(){cambia(false);});

  /* ── col dito: le lettere seguono il trascinamento (col mouse no, serve a selezionare) ── */
  var dito=null;
  carta.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'||!e.isPrimary||calmo.matches)return;
    dito={id:e.pointerId,x:e.clientX,y:e.clientY,v:0,ux:e.clientX,ut:e.timeStamp,preso:false};
  });
  carta.addEventListener('pointermove',function(e){
    if(!dito||e.pointerId!==dito.id)return;
    var dx=e.clientX-dito.x;
    if(!dito.preso){
      if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-dito.y)*1.2)return;
      /* le lettere sono già in viaggio: un altro colpo vale come il pulsante */
      if(viaggio){dito=null; cambia(dx<0); return;}
      dito.preso=true; dito.avanti=dx<0; dito.x=e.clientX; dx=0;
      dito.fermo=!dito.avanti&&pos<1;
      apri(dito.fermo?estrai():dito.avanti?estrai():viste[pos-1]);
      try{carta.setPointerCapture(e.pointerId);}catch(err){}
    }
    var dt=e.timeStamp-dito.ut;
    if(dt>0){dito.v=0.6*dito.v+0.4*(e.clientX-dito.ux)/dt; dito.ux=e.clientX; dito.ut=e.timeStamp;}
    var p=Math.max(0,(dito.avanti?-dx:dx)/(carta.clientWidth*0.75));
    /* senza una precedente le lettere si smuovono appena e tornano al loro posto */
    mostra(dito.fermo?0.16*(1-1/(1+p*3)):Math.min(0.995,p));
  });
  function lascia(e){
    if(!dito||e.pointerId!==dito.id)return;
    var d=dito; dito=null;
    if(!d.preso||!viaggio)return;
    if(e.timeStamp-d.ut>90)d.v=0;  /* fermato prima di alzarlo: non è un lancio */
    var v=(d.avanti?-d.v:d.v)/(carta.clientWidth*0.75), passo=1/viaggio.ms;
    if(!d.fermo&&e.type==='pointerup'&&(viaggio.p>0.4&&v>-0.0004||v>0.0006)){
      decidi(d.avanti);
      testo.textContent=frase(viaggio.i); testo.style.fontSize=prova.style.fontSize; testo.style.lineHeight=prova.style.lineHeight;
      corri(1,Math.min(3*passo,Math.max(passo,v)));
    }else corri(0,Math.max(1.6*passo,viaggio.p/350));
  }
  carta.addEventListener('pointerup',lascia);
  carta.addEventListener('pointercancel',lascia);

  /* la prima compare subito e ferma */
  var prima=salvate();
  viste=prima||[estrai()]; estratta=-1; pos=viste.length-1;
  testo.textContent=frase(viste[pos]); autore.textContent=firma(viste[pos]);
  if(!prima||window.SC_LINGUA)segna();
  comandi();
  /* il corpo si calcola quando la sezione viene disegnata, e di nuovo se cambia larghezza */
  function rifai(){
    if(viaggio){cancelAnimationFrame(raf); dito=null; autore.textContent=firma(viste[pos]); testo.textContent=frase(viste[pos]); chiudi();}
    allarga(); adatta(testo);
  }
  if('ResizeObserver' in window){
    new ResizeObserver(rifai).observe(spazio);
    /* le lettere si possono allargare anche a pagina aperta */
    new ResizeObserver(function(){if(!viaggio)rifai();}).observe(testo);
  }else{rifai(); window.addEventListener('resize',rifai);}
  if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){if(!viaggio)adatta(testo);});
})();
