/* SPIRALE DEI TEMI — un punto per ogni tema di lezioni.js, in ordine di anno e
   di lezione, su una spirale di sette giri uguali (quella della home si
   stringe verso il centro: qui i temi del settimo anno devono avere lo stesso
   spazio di quelli del primo). Una ricerca accende i temi che la contengono,
   li unisce col filo e ne scrive il nome lungo il giro, dove c'è posto.
   Si muove solo quando si scrive o si tocca; con «riduci movimento» cambia di
   colpo. L'elenco sotto dice le stesse cose a chi non vede il disegno.
   La usa argomenti.js: scSpiraleTemi(lezioni, {temi, scelto}); temi(x) dà i
   temi di una lezione, scelto(q) avvisa quando si tocca un punto. */
window.scSpiraleTemi=function(lezioni,o){
  var box=document.getElementById('arg-mappa'), fondo=box&&box.querySelector('canvas'), tela=fondo&&fondo.nextElementSibling, g=tela&&tela.getContext&&tela.getContext('2d');
  if(!g)return null;
  var TAU=Math.PI*2, FONT='"EB Garamond", serif', calmo=matchMedia('(prefers-reduced-motion: reduce)');
  var CORPO=18, ALTO=8, STRETTO=false;     /* corpo del testo, sua distanza dalla linea, riquadro da telefono */

  /* ── i punti ── fra una lezione e l'altra resta vuoto il posto di un punto e mezzo */
  var temi=[];
  for(var n=1;n<=7;n++){
    var dell=lezioni.filter(function(x){return x.anno===n;}), righe=dell.map(function(x){return o.temi(x);});
    var tot=righe.reduce(function(a,r){return a+r.length;},0)+1.5*(righe.length-1), k=0;
    righe.forEach(function(r,i){
      r.forEach(function(t){temi.push({i:temi.length,s:n-1+0.06+0.925*(k++ +0.5)/tot,t:t,x:dell[i],v:0,acceso:false});});
      k+=1.5;
    });
  }

  var W=0,H=0,dpr=1,R=1,P=1,X=0,Y=0,toni,INK,CARTA;
  function raggio(s){return R-P*s;}
  function posto(s,fuori){var r=raggio(s)+(fuori||0),a=(s-0.25)*TAU;return [X+r*Math.cos(a),Y+r*Math.sin(a)];}
  function colori(){
    var v=getComputedStyle(document.documentElement),t=function(n){return v.getPropertyValue(n).trim();};
    toni=[0,1,2,3,4,5,6,7].map(function(n){return t('--s'+n);}); INK=t('--s-ink'); CARTA=t('--s-carta');
  }
  /* la fascia in cui cade un punto: 0 fuori dalla spirale, n dentro l'n-esimo giro */
  function fascia(x,y){
    var a=(Math.atan2(y-Y,x-X)/TAU+1.25)%1,d=Math.hypot(x-X,y-Y),n=0;
    while(n<7&&raggio(n+a)>=d)n++;
    return n;
  }
  function sopra(n){return n<3?INK:CARTA;}
  function traccia(c,da,a){
    var passi=Math.max(1,Math.ceil((a-da)*110));
    for(var i=0;i<=passi;i++){var p=posto(da+(a-da)*i/passi); if(i)c.lineTo(p[0],p[1]); else c.moveTo(p[0],p[1]);}
  }

  /* fondo, linea sottile e numeri non cambiano: stanno su un canvas loro, sotto */
  function base(){
    fondo.width=tela.width; fondo.height=tela.height;
    var c=fondo.getContext('2d'); c.setTransform(dpr,0,0,dpr,0,0);
    c.fillStyle=toni[0]; c.fillRect(0,0,W,H);
    for(var n=1;n<=7;n++){c.beginPath(); traccia(c,n-1,n); c.closePath(); c.fillStyle=toni[n]; c.fill();}
    for(n=1;n<=7;n++){
      c.strokeStyle=sopra(n-1); c.lineWidth=1; c.globalAlpha=0.45; c.beginPath(); traccia(c,n-1,n); c.stroke(); c.globalAlpha=1;
      var s=n-1+13/(TAU*raggio(n-1)),p=posto(s,-P*0.5);
      c.font='600 '+Math.min(24,P*0.82)+'px '+FONT; c.textAlign='center'; c.textBaseline='alphabetic'; c.fillStyle=sopra(n); c.fillText(n,p[0],p[1]+P*0.27);
    }
  }

  /* ── le scritte ── ogni lettera ha il suo posto sulla linea. In alto il testo
     sta sopra la linea e segue il giro; in basso sta dentro il giro e corre
     all'incontrario, così è sempre diritto. */
  var passi={}, larghezze={};
  function largo(peso,c){var id=peso+c; if(!(id in passi)){g.font=peso+' '+CORPO+'px '+FONT; passi[id]=g.measureText(c).width;} return passi[id];}
  /* dove comincia ogni lettera; le coppie tengono conto della crenatura */
  function misuraTesto(t,peso){
    var id=peso+t, x=larghezze[id]; if(x)return x;
    x=[0]; for(var i=0;i<t.length;i++)x.push(x[i]+(i<t.length-1?largo(peso,t.substr(i,2))-largo(peso,t[i+1]):largo(peso,t[i])));
    return larghezze[id]=x;
  }
  function accorcia(t,peso,max){
    if(misuraTesto(t,peso)[t.length]<=max)return t;
    var p=t.split(' ');
    while(p.length>1){p.pop(); if(p.length>1&&!/[a-zà-ü]{4}/i.test(p[p.length-1]))continue; var c=p.join(' ').replace(/[\s,:;.–—-]+$/,'')+'…'; if(misuraTesto(c,peso)[c.length]<=max)return c;}
    return p[0];
  }
  /* una scritta sopra il tema q: d dice dove cade il punto sotto il testo, da
     0 (inizio) a 1 (fine). Restituisce il tratto occupato; le lettere si
     calcolano solo per quelle che vincono. */
  function scritta(q,d,capovolta,peso){
    var segno=capovolta?-1:1, mezzo=segno*(ALTO+4), rm=raggio(q.s)+mezzo;
    var t=accorcia(q.t,peso,TAU*rm*(peso!==600?0.52:STRETTO?0.42:0.6)), L=misuraTesto(t,peso)[t.length];
    if(peso!==600&&t!==q.t&&t.length<14)return null;           /* un nome ridotto a una parola non dice niente */
    var giro=TAU*(raggio(q.s+(0.5-d)*L/(TAU*rm))+mezzo), lungo=L/giro, da=q.s-d*lungo+(d===0?-3:d===1?3:0)/giro;
    if(d%1)da=Math.min(Math.max(da,0.012),7-lungo);            /* vicino ai due capi della spirale scivola, col punto sempre sotto */
    var a=da+lungo; if(da<0.01||a>7||q.s<da-0.02||q.s>a+0.02)return null;
    var aria=(peso===600?13:acceso.length>40?12:7)/giro, scala=capovolta?0:-1;     /* la fascia occupata, contata dal giro che la contiene */
    return {q:q,t:t,peso:peso,da:da+scala-aria,a:a+scala+aria,s0:da,s1:a,cap:capovolta,giro:giro,l:null,n:t.length,v:0,w:0};
  }
  /* quanto è diritta una lettera nel punto s: 1 diritta, -1 sottosopra */
  function diritta(s,cap){return (cap?-1:1)*Math.cos(s*TAU);}
  function lettere(e){
    var x=misuraTesto(e.t,e.peso), segno=e.cap?-1:1; e.l=[];
    for(var i=0;i<e.n;i++){
      if(e.t[i]===' ')continue;
      var m=(x[i]+x[i+1])/2/e.giro, s=e.cap?e.s1-m:e.s0+m, r=raggio(s)+segno*ALTO, ang=(s-0.25)*TAU, c=Math.cos(ang), y=Math.sin(ang);
      e.l.push({c:e.t[i],x:X+r*c,y:Y+r*y,i:i,r:ang+segno*Math.PI/2-Math.atan(P/(TAU*r)),n:fascia(X+(r+segno*4)*c,Y+(r+segno*4)*y)});
    }
    return e;
  }
  /* fra tutte le posizioni libere vince quella che si legge meglio: diritta,
     col punto a un capo, senza altri temi accesi sotto */
  function prova(q,messe,peso){
    var meglio=null;
    [0,1,0.5,0.25,0.75,0.12,0.88].forEach(function(d){
      [false,true].forEach(function(cap){
        var e=scritta(q,d,cap,peso); if(!e||messe.some(function(b){return e.da<b.a&&e.a>b.da;}))return;
        var peggio=1,media=0; for(var i=0;i<=8;i++){var u=diritta(e.s0+(e.s1-e.s0)*i/8,cap); peggio=Math.min(peggio,u); media+=u/9;}
        if(peggio<-0.8&&peso!==600)return;
        e.voto=media+1.6*Math.min(0,peggio+0.25)+(d%1?0:0.25)-0.3*acceso.filter(function(x){return x!==q&&x.s>e.s0&&x.s<e.s1;}).length;
        if(!meglio||e.voto>meglio.voto)meglio=e;
      });
    });
    return meglio&&lettere(meglio);
  }

  /* ── lo stato ── */
  var acceso=[], scelto=null, sotto=null, scritte=[], via=[];
  var filo={a:0,b:0,v:0}, moto=null, cursore={s:0,v:0}, corsa=null, giro=0, prima=0;

  function disponi(){
    var vive=scritte, messe=[], id={};
    for(var n=1;n<=7;n++)messe.push({da:n-1,a:n-1+26/(TAU*raggio(n-1)),num:true});
    var fila=[]; [sotto,scelto].forEach(function(q){if(q&&fila.indexOf(q)<0)fila.push(q);});
    fila.forEach(function(q){
      var e=vive.filter(function(v){return v.q===q&&v.peso===600;})[0]||prova(q,messe,600);
      if(e)messe.push(e);
    });
    vive.forEach(function(e){
      if(e.peso===600||!e.q.acceso||fila.indexOf(e.q)>=0)return;
      if(!messe.some(function(b){return e.da<b.a&&e.a>b.da;}))messe.push(e);
    });
    messe.forEach(function(e){if(e.q)id[e.q.i]=1;});
    acceso.forEach(function(q){if(id[q.i])return; var e=prova(q,messe,500); if(e)messe.push(e);});
    var nuove=messe.filter(function(e){return !e.num;});
    vive.forEach(function(e){if(nuove.indexOf(e)<0&&e.v>0.02)via.push(e);});
    scritte=nuove;
  }

  function parti(){
    if(!W)return;
    if(calmo.matches){fine(); disegna(); return;}
    if(!giro){prima=performance.now(); giro=requestAnimationFrame(passo);}
  }
  function fine(){
    if(moto){filo.a=moto.a1; filo.b=moto.b1; moto=null;}
    if(corsa){cursore.s=corsa.a; corsa=null;}
    filo.v=acceso.length?1:0; cursore.v=scelto?1:0; via=[];
    temi.forEach(function(q){q.v=q.acceso?1:0;}); scritte.forEach(function(e){e.v=e.w=1;});
  }
  function passo(ora){
    var dt=Math.min(50,ora-prima), k=1-Math.exp(-dt/80), vivo=false; prima=ora;
    function verso(o,c,t){if(Math.abs(o[c]-t)<0.004)o[c]=t; else{o[c]+=(t-o[c])*k; vivo=true;}}
    if(moto){
      var x=Math.min(1,(ora-moto.t0)/moto.T), e=1-Math.pow(1-x,3);
      filo.a=moto.a0+(moto.a1-moto.a0)*e; filo.b=moto.b0+(moto.b1-moto.b0)*e; if(x<1)vivo=true; else moto=null;
    }
    if(corsa){
      x=Math.min(1,(ora-corsa.t0)/420); e=1-Math.pow(1-x,4);
      cursore.s=corsa.da+(corsa.a-corsa.da)*e; if(x<1)vivo=true; else corsa=null;
    }
    verso(filo,'v',acceso.length?1:0); verso(cursore,'v',scelto?1:0);
    temi.forEach(function(q){verso(q,'v',q.acceso&&q.s<=filo.b+0.004?1:0);});
    scritte.forEach(function(e){
      if(e.q.acceso&&e.q.s>filo.b+0.004){vivo=true; return;}
      verso(e,'v',1); if(e.w<1){e.w=Math.min(1,e.w+dt/(e.peso===600?220:420)); vivo=true;}
    });
    via.forEach(function(e){verso(e,'v',0);}); via=via.filter(function(e){return e.v>0;});
    disegna();
    giro=vivo?requestAnimationFrame(passo):0;
  }

  function disegna(){
    g.setTransform(dpr,0,0,dpr,0,0); g.globalAlpha=1; g.clearRect(0,0,W,H);
    if(filo.v>0&&filo.b>filo.a){
      g.lineWidth=STRETTO?1.7:2; g.lineCap='round'; g.globalAlpha=filo.v;
      for(var n=Math.floor(filo.a)+1;n<=Math.min(7,Math.ceil(filo.b));n++){
        g.strokeStyle=sopra(n-1); g.beginPath(); traccia(g,Math.max(n-1,filo.a),Math.min(n,filo.b)); g.stroke();
      }
    }
    /* i temi non trovati spariscono sotto il filo e restano appena visibili fuori */
    var r0=Math.min(2.1,P*0.085), r1=(STRETTO?3.8:4.6)*(acceso.length>40?0.8:1);
    temi.forEach(function(q){
      var p=posto(q.s), dentro=q.s>=filo.a&&q.s<=filo.b;
      g.fillStyle=sopra(Math.floor(q.s)); g.globalAlpha=(1-q.v)*0.8*(1-filo.v*(dentro?1:0.5))+q.v;
      g.beginPath(); g.arc(p[0],p[1],r0+(r1-r0)*q.v,0,TAU); g.fill();
    });
    [sotto&&{s:sotto.s,v:1},cursore].forEach(function(m){
      if(!m||!m.v)return;
      var p=posto(m.s); g.globalAlpha=m.v; g.fillStyle=sopra(Math.floor(m.s));
      g.beginPath(); g.arc(p[0],p[1],r1*1.5,0,TAU); g.fill();
    });
    g.textAlign='center'; g.textBaseline='alphabetic';
    via.concat(scritte).sort(function(a,b){return a.peso-b.peso;}).forEach(function(e){
      if(!e.v)return;
      var scelta=e.peso===600, chiara=scelta&&sopra(e.l[e.l.length>>1].n)===CARTA;
      /* la scritta scelta sta su un nastro che segue il giro */
      if(scelta){
        var m=4/e.giro, lungo=(e.s1-e.s0+2*m)*e.w, da=e.cap?e.s1+m-lungo:e.s0-m, seg=(e.cap?-1:1)*(ALTO+4.6);
        g.beginPath(); for(var i=0,k=Math.ceil(lungo*120)+1;i<=k;i++){var p=posto(da+lungo*i/k,seg); if(i)g.lineTo(p[0],p[1]); else g.moveTo(p[0],p[1]);}
        g.lineCap='round'; g.lineWidth=STRETTO?19:22; g.strokeStyle=chiara?CARTA:INK; g.globalAlpha=e.v; g.stroke();
      }
      g.font=e.peso+' '+CORPO+'px '+FONT;
      var fronte=e.w*(e.n+8);
      e.l.forEach(function(l){
        var a=Math.min(1,Math.max(0,(fronte-l.i)/8))*e.v; if(a<=0.01)return;
        var c=Math.cos(l.r)*dpr, s=Math.sin(l.r)*dpr;
        g.globalAlpha=a; g.fillStyle=scelta?(chiara?INK:CARTA):sopra(l.n); g.setTransform(c,s,-s,c,l.x*dpr,l.y*dpr); g.fillText(l.c,0,0);
      });
      g.setTransform(dpr,0,0,dpr,0,0);
    });
    g.globalAlpha=1;
  }

  function misura(){
    var w=tela.clientWidth,h=tela.clientHeight; if(w<160||h<160||(w===W&&h===H))return;
    W=w; H=h; dpr=Math.min(2,window.devicePixelRatio||1);
    tela.width=Math.round(w*dpr); tela.height=Math.round(h*dpr);
    var lato=Math.min(w,h); STRETTO=lato<520; R=lato/2-(STRETTO?21:25); P=(R-(STRETTO?18:42))/7; X=w/2; Y=h/2+P*0.12; ALTO=STRETTO?5.5:8;
    CORPO=Math.min(18,P*0.9); passi={}; larghezze={};          /* sotto i 340px i giri sono più stretti di 18px */
    base(); scritte=[]; via=[]; disponi(); fine(); disegna();
  }

  /* è arrivato un carattere, e le misure cambiano. A disegno fermo si rifà tutto;
     se si sta muovendo si rifanno le scritte, e ognuna riprende da dov'era */
  function rifai(){
    if(!giro){W=0; misura(); return;}
    var prime=scritte; passi={}; larghezze={}; scritte=[]; base(); disponi();
    prime.forEach(function(v){
      var e=scritte.filter(function(x){return x.q===v.q&&x.peso===v.peso;})[0];
      if(e){e.v=v.v; e.w=v.w;} else if(v.v>0.02)via.push(v);
    });
  }
  /* greco e sanscrito stanno in file di font a parte: si chiedono solo quando
     una scritta ne ha bisogno, poi si ridisegna */
  var chiesti={};
  function caratteri(){
    if(!document.fonts)return;
    scritte.forEach(function(e){
      var c=e.t.replace(/[\u0000-\u00ff\u2010-\u2026]/g,''), id=e.peso+c; if(!c||chiesti[id])return;
      chiesti[id]=1; document.fonts.load(e.peso+' 18px "EB Garamond"',c).then(function(f){if(f.length)rifai();});
    });
  }

  /* ── ricerca, scelta, tocco ── */
  function segui(q){
    if(q&&scelto&&Math.abs(q.s-scelto.s)<3)corsa={da:cursore.s,a:q.s,t0:performance.now()}; else if(q){corsa=null; cursore.s=q.s; cursore.v=0;}
    scelto=q;
  }
  /* trova(tema) dice se un tema c'entra, null toglie la ricerca; con subito il
     disegno compare già finito (all'apertura della pagina non si muove niente) */
  function cerca(trova,subito){
    var nuovi=trova?temi.filter(function(q){return trova(q.t);}):[], uguali=nuovi.length===acceso.length&&nuovi.every(function(q,i){return q===acceso[i];});
    if(uguali&&(nuovi.length||!scelto))return nuovi;
    temi.forEach(function(q){q.acceso=false;}); nuovi.forEach(function(q){q.acceso=true;});
    var c=acceso.length&&filo.v>0.2; acceso=nuovi; sotto=null;
    if(nuovi.length){
      var a1=nuovi[0].s,b1=nuovi[nuovi.length-1].s,a0=c?filo.a:a1,b0=c?filo.b:a1;
      moto={a0:a0,b0:b0,a1:a1,b1:b1,t0:performance.now(),T:Math.min(1500,350+190*Math.max(Math.abs(b1-b0),Math.abs(a1-a0)))};
    }
    if(!scelto||!scelto.acceso)segui(nuovi[0]||null);
    disponi(); caratteri();
    if(subito){fine(); disegna();} else parti();
    return nuovi;
  }
  function scegli(q){if(q===scelto)return; segui(q); disponi(); caratteri(); parti(); o.scelto(q);}
  function vicino(d){
    var fila=acceso.length?acceso:temi, i=fila.indexOf(scelto)+d;
    return scelto&&fila[i]||null;
  }
  function trovato(e){
    var b=tela.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,m=null,fila=acceso.length?acceso:temi;
    fila.forEach(function(q){var p=posto(q.s),d=Math.hypot(x-p[0],y-p[1]); if(d<(e.pointerType==='mouse'?14:26)&&(!m||d<m.d))m={q:q,d:d};});
    if(m&&m.d<9)return m.q;
    /* anche la scritta si tocca */
    var s=null; scritte.forEach(function(w){w.l.forEach(function(l){if(Math.hypot(x-l.x-Math.sin(l.r)*5,y-l.y+Math.cos(l.r)*5)<10)s=w.q;});});
    return s||(m&&m.q);
  }
  /* senza ricerca, un tocco a vuoto toglie la scelta */
  tela.addEventListener('click',function(e){var q=trovato(e); if(q||!acceso.length)scegli(q||null);});
  tela.addEventListener('pointermove',function(e){
    if(e.pointerType!=='mouse')return;
    var q=trovato(e)||null; tela.style.cursor=q?'pointer':'';
    if(q!==sotto){sotto=q; disponi(); parti();}
  });
  tela.addEventListener('pointerleave',function(){if(sotto){sotto=null; disponi(); parti();}});

  colori(); misura();
  if(window.ResizeObserver)new ResizeObserver(misura).observe(tela); else addEventListener('resize',misura);
  if(document.fonts)Promise.all([document.fonts.load('500 18px "EB Garamond"'),document.fonts.load('600 18px "EB Garamond"')]).then(rifai);
  new MutationObserver(function(){colori(); base(); disegna();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  return {cerca:cerca,scegli:scegli,vicino:vicino,ora:function(){return scelto;}};
};
