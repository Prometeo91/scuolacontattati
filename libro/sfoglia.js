/* IL LIBRO DA SFOGLIARE (libro/ ed en/libro/). Toccando la copertina il libro
   lascia la pagina, si gira e si apre; poi si sfoglia trascinando, con le frecce
   o toccando ai lati. I testi stanno in testi.js, gli stili in libro.css.

   Un foglio che gira è fatto di strisce verticali (N): ognuna ha la sua
   inclinazione, e quella del bordo libero parte prima di quella vicina al dorso,
   così la carta si piega invece di ruotare rigida. A foglio fermo si vede la
   pagina intera, senza strisce.

   Il libro aperto è una voce della cronologia (scLibro): Indietro lo chiude, e
   ricaricando la pagina si ritrova aperto al foglio di prima. */
(function(){
  var cop=document.getElementById('copertina'), link=document.getElementById('sfoglia'), L=window.SC_LIBRO;
  /* senza <dialog> o senza testi il pulsante resta un link ai contenuti del libro */
  if(!cop||!link||!L||!window.HTMLDialogElement||!window.Promise)return;
  var foto=cop.querySelector('img'), EN=document.documentElement.lang==='en';
  var T=EN?{libro:'The book to leaf through',indice:'Contents',chiudi:'Close the book',prec:'Previous page',succ:'Next page',trascina:'Drag to turn the pages',inizio:'Where to begin'}
    :{libro:'Il libro da sfogliare',indice:'Indice',chiudi:'Chiudi il libro',prec:'Pagina precedente',succ:'Pagina successiva',trascina:'Trascina per sfogliare',inizio:'Da dove cominciare'};
  var calmo=matchMedia('(prefers-reduced-motion: reduce)'), html=document.documentElement;
  var N=14, O=2 /* ogni striscia continua di due pixel sotto la vicina, o si vede il fondo. Davanti sta sotto quella verso il bordo, dietro sotto quella verso il dorso: così la giuntura cade sempre sul lato sinistro del disegno, l'unico che comincia su un pixel intero */, PIEGA=0.62, RAP=280/416, D=26;

  var CAP=L.capitoli;
  var AVANTI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 5.5L16 12l-6.5 6.5"/></svg>';
  function p(t){return '<p>'+t+'</p>';}
  function aut(t){return '<p class="aut">'+t+'</p>';}

  /* ── finestra ── */
  function ic(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';}
  var fin=document.createElement('dialog'); fin.className='lb'; fin.setAttribute('aria-label',T.libro);
  fin.innerHTML='<div class="lb-fondo"></div><div class="lb-scena"><div class="lb-libro"></div></div><div class="lb-comandi">'+
    '<button class="lb-indice" type="button">'+T.indice+'</button>'+
    '<button class="lb-tasto lb-chiudi" type="button" aria-label="'+T.chiudi+'">'+ic('M6 6l12 12M18 6L6 18')+'</button>'+
    '<button class="lb-tasto lb-prec" type="button" aria-label="'+T.prec+'">'+ic('M14.5 5.5L8 12l6.5 6.5')+'</button>'+
    '<p class="lb-dovesei" aria-live="polite"></p>'+
    '<button class="lb-tasto lb-succ" type="button" aria-label="'+T.succ+'">'+ic('M9.5 5.5L16 12l-6.5 6.5')+'</button></div>';
  document.body.appendChild(fin);
  function q(s){return fin.querySelector('.lb-'+s);}
  var fondo=q('fondo'), scena=q('scena'), libro=q('libro'), comandi=q('comandi'), dove=q('dovesei');

  var V=null, PG=[], F=[], n=0, IND=2, una=false, stretto=false, el={}, fogli={}, cur=0, fase='chiusa', raf=0, prima=0, presa=null, tempi=[];
  var volo={p:0,v:0,a:0}, piatto={p:0,v:0,a:0};

  fin.tabIndex=-1;
  function crea(c,h){var d=document.createElement('div'); d.className=c; if(h)d.innerHTML=h; return d;}
  function box(d,w,h,x,y){d.style.width=w+'px'; d.style.height=h+'px'; if(x!==undefined)d.style.left=x+'px'; if(y!==undefined)d.style.top=y+'px'; return d;}

  function misura(){
    var W=innerWidth, H=innerHeight, su=W<900?60:26, giu=W<900?78:72, h=Math.min(760,H-su-giu);
    una=W<900||h<480;
    fin.classList.toggle('una',una);
    var w=una?Math.min(W-24,Math.max(h*RAP,Math.min(W-160,430))):Math.min(h*RAP,(W-170)/2);
    w=Math.floor(w/N)*N; h=Math.round(Math.min(h,w/RAP));
    stretto=!una&&w<430; fin.classList.toggle('stretto',stretto);
    V={W:W,H:H,w:w,h:h,cx:Math.round(W/2),y:Math.round(su+(H-su-giu-h)/2),px:una?1500:2300};
    scena.style.perspective=V.px+'px'; scena.style.perspectiveOrigin='50% '+(V.y+h/2)+'px';
  }

  /* ── impaginare: i blocchi scorrono da una pagina all'altra finché ci stanno ── */
  var fatta='', caratteri=null, pronti=false;
  /* le pagine si misurano coi caratteri veri: con quelli di riserva il testo andrebbe a capo altrove */
  function carica(){
    function ok(){pronti=true;}
    if(!caratteri)caratteri=(document.fonts&&document.fonts.load?Promise.all(['400 20px "EB Garamond"','italic 400 20px "EB Garamond"','500 20px "EB Garamond"','400 16px Inter','500 16px Inter'].map(function(f){return document.fonts.load(f);})):Promise.resolve()).then(ok,ok);
    return caratteri;
  }
  function impagina(){
    var chiave=V.w+'x'+V.h+una; if(chiave===fatta)return; fatta=pronti?chiave:'';
    PG=[];
    var banco=crea('lb'+(una?' una':'')+(stretto?' stretto':'')); banco.style.cssText='visibility:hidden;pointer-events:none;z-index:-1;contain:strict'; banco.setAttribute('aria-hidden','true'); document.body.appendChild(banco);
    var prova=crea('lb-pag vede'), dentro=crea('lb-in'); prova.appendChild(dentro); box(prova,V.w,V.h); banco.appendChild(prova);
    dentro.style.height='auto'; dentro.style.bottom='auto';
    function ci(h){dentro.innerHTML=h; return dentro.offsetHeight<=V.h;}
    function metti(classe,h,cap){PG.push({c:classe,h:h,cap:cap});}
    function scorri(testa,blocchi,cap){
      var h=testa;
      blocchi=blocchi.slice();
      for(var j=0;j<blocchi.length;j++)(function(b){
        if(ci(h+b)){h+=b; return;}
        if(h&&h!==testa){metti('',h,cap); h='';}
        if(ci(h+b)){h+=b; return;}
        /* un elenco più alto della pagina si divide */
        var m=b.match(/^((?:<p>[^<]*<\/p>)?)<(ul|ol)>([\s\S]*)<\/\2>$/);
        if(m){h+=m[1]; m[3].split('</li>').filter(Boolean).forEach(function(li){
          li+='</li>'; var lista=function(x){return h+'<'+m[2]+'>'+x+'</'+m[2]+'>';};
          if(scorri.l&&!ci(lista(scorri.l+li))){metti('',lista(scorri.l),cap); h=''; scorri.l='';}
          scorri.l=(scorri.l||'')+li;
        }); h+='<'+m[2]+'>'+scorri.l+'</'+m[2]+'>'; scorri.l='';}
        else{
          /* un blocco più alto della pagina: prima le sue parti, poi le frasi */
          var c=document.createElement('div'); c.innerHTML=b; var u=c.children, parti;
          if(u.length>1)parti=[].map.call(u,function(x){return x.outerHTML;});
          else if(u.length&&u[0].tagName==='P'){var f=u[0].innerHTML.match(/[^.:]+[.:»]*\s*/g)||[]; if(f.length>1)parti=f.map(function(x){return '<p>'+x.trim()+'</p>';});}
          if(parti){blocchi.splice.apply(blocchi,[j+1,0].concat(parti));} else h+=b;
        }
      })(blocchi[j]);
      if(h)metti('',h,cap);
    }
    /* un elenco lungo si divide in pagine piene uguali, invece di lasciarne una sola riga in fondo */
    function pareggia(testa,g,c){
      function alto(x){dentro.innerHTML=x; return dentro.offsetHeight;}
      var vuoto=alto(''), capo=alto(testa), m=g.map(function(x){return alto(x)-vuoto;}), giu=0, su=V.h;
      /* la pagina col titolo si riempie, le altre si dividono il resto in parti uguali */
      function dividi(lim){var pp=[[]],h=capo; m.forEach(function(x,i){if(h+x>(testa&&pp.length===1?V.h:lim)&&(pp[pp.length-1].length||testa&&pp.length===1)){pp.push([]); h=vuoto;} h+=x; pp[pp.length-1].push(g[i]);}); return pp;}
      var k=dividi(V.h).length;
      while(su-giu>2){var mm=(su+giu)/2; if(dividi(mm).length<=k)su=mm; else giu=mm;}
      dividi(su).forEach(function(x,i){metti('',(i?'':testa)+x.join(''),c);});
    }
    metti('lb-front','<h3>'+L.fronte.titolo+'</h3>'+p(L.fronte.sotto)+aut(L.fronte.firma),null);
    metti('lb-cita',p(L.epigrafe.testo)+aut(L.epigrafe.firma),null);
    IND=PG.length;
    scorri('<h3>'+T.inizio+'</h3>',CAP.map(function(c){return '<button class="lb-vai" type="button" data-cap="'+c.id+'"><span>'+c.nome+'</span>'+AVANTI+'</button>';}),null);
    CAP.forEach(function(c){
      c.pag=PG.length;
      c.parti.forEach(function(s){
        var segno=s.n?'<div class="lb-num">'+s.n+'</div>':s.segno?'<div class="lb-glifo">'+s.segno+'</div>':'';
        if(una){
          var testa='<div class="lb-testa'+(s.segno?' conglifo':'')+'">'+segno+'<h3>'+(s.tt||s.t)+'</h3></div>';
          var primi=(s.nota?['<p class="det">'+s.nota+'</p>']:[]).concat(s.extra?[s.extra]:[]);
          (s.fluido?[[].concat.apply([],s.pagine)]:s.pagine).forEach(function(g,i){s.pari?pareggia(i?'':testa+primi.join(''),g,c):scorri(i?'':testa,i?g:primi.concat(g),c);});
        }else{
          metti('lb-tav'+(s.parole||s.grande?' parole':''),segno+'<h3>'+s.t+'</h3>'+(s.extra||'')+(s.nota?p(s.nota):''),c);
          (s.fluido&&stretto?[[].concat.apply([],s.pagine)]:s.pagine).forEach(function(g){(s.pari?pareggia:scorri)('',g,c);});
          if(PG.length%2===0&&s.chiusa)metti('lb-cita chiusa',p(s.chiusa)+(s.firma?aut(s.firma):''),c);
        }
      });
    });
    metti('lb-cita',p(L.fine.testo)+aut(L.fine.firma),null);
    metti('lb-dove','<h3>'+L.dove.titolo+'</h3>'+L.dove.righe.map(p).join('')+'<p class="nota">'+L.dove.nota+'</p>',null);
    if(!una&&PG.length%2)metti('','',null);
    banco.remove();
    n=una?PG.length-1:PG.length/2;      /* quanti fogli si possono girare */
  }
  function fogliNuovi(){F=[]; for(var i=0;i<n;i++)F.push({p:0,v:0,a:0});}
  function fronte(i){return una?PG[i]:PG[2*i];}
  function retro(i){return una?null:PG[2*i+1];}
  function pagina(g,lato){
    var d=crea('lb-pag '+lato+' '+(g?g.c:''),g?'<div class="lb-in">'+g.h+'</div>':''); box(d,V.w,V.h); return d;
  }

  /* ── costruire il libro ── */
  function costruisci(){
    libro.textContent=''; fogli={}; var w=V.w,h=V.h,b=una?3:4;
    box(libro,w,h);
    el.dietro=box(crea('lb-piatto'),w+b,h+2*b,0,-b); el.dietro.style.transform='translateZ('+(-D)+'px)';
    el.dorso=box(crea('lb-dorso'),D,h+2*b,-D/2,-b); el.dorso.style.transform='translateZ('+(-D/2)+'px) rotateY(-90deg)';
    el.lato=box(crea('lb-lato'),D-4,h,w-(D-4)/2,0); el.lato.style.transform='translateZ('+(-D/2)+'px) rotateY(90deg)';
    el.tdx=box(crea('lb-taglio dx'),w*.02+4,h-2,w,1); el.tsx=box(crea('lb-taglio sx'),w*.02+4,h-2,-w-(w*.02+4),1);
    el.tdx.style.width=el.tsx.style.width='9px'; el.tsx.style.left=(-w-9)+'px';
    el.cop=box(crea('lb-cop','<img alt="" src="'+foto.src+'"><div class="lb-guardia"></div>'),w+b,h+2*b,0,-b);
    [el.dietro,el.dorso,el.lato,el.tdx,el.tsx,el.cop].forEach(function(x){libro.appendChild(x);});
    el.fr=[]; el.re=[];
    for(var i=0;i<(una?PG.length:n);i++){el.fr.push(libro.appendChild(pagina(fronte(i),'dx')));}
    if(!una){for(i=0;i<n;i++){var s=libro.appendChild(pagina(retro(i),'sx')); s.style.left=-w+'px'; el.re.push(s);}
      /* l'ultima facciata a destra è la guardia della copertina */
      var g=crea('lb-pag dx'); box(g,w,h); g.classList.add('guardia'); el.fr.push(libro.appendChild(g));}
    el.odx=box(crea('lb-ombra dx'),w,h,0,0); el.osx=box(crea('lb-ombra sx'),w,h,-w,0);
    el.odx.style.transform=el.osx.style.transform='translateZ(.3px)';
    libro.appendChild(el.odx); libro.appendChild(el.osx);
  }
  /* il foglio i in strisce */
  function foglio(i){
    if(fogli[i])return fogli[i];
    var g=box(crea('lb-foglio'),V.w,V.h) /* con le sue misure, o Safari lo crede vuoto e non lo disegna */, sw=V.w/N, f=pagina(fronte(i),'dx'), r=una?null:pagina(retro(i),'sx'), S=[];
    g.setAttribute('aria-hidden','true');
    for(var k=0;k<N;k++){
      var s=box(crea('lb-str'),sw,V.h), a=box(crea('lb-fac'),sw+O,V.h,0), o=k?O:0, z=box(crea('lb-fac die'),sw+o,V.h,-o), c=k?f.cloneNode(true):f;
      c.style.left=-k*sw+'px'; a.appendChild(c); var ba=a.appendChild(crea('lb-buio'));
      if(r){var d=k?r.cloneNode(true):r; d.style.left=(k+1)*sw-V.w+'px'; z.appendChild(d);}
      var bz=z.appendChild(crea('lb-buio'));
      s.appendChild(a); s.appendChild(z); g.appendChild(s); S.push({s:s,a:ba,z:bz,fa:a,fz:z});
    }
    libro.appendChild(g);
    return fogli[i]={g:g,S:S};
  }
  function butta(i){if(fogli[i]){fogli[i].g.remove(); delete fogli[i];}}

  /* ── la piega: inclinazione alla distanza s dal dorso, a foglio girato per t ── */
  function dolce(x){return x<=0?0:x>=1?1:x*x*(3-2*x);}
  function incl(s,t){return Math.PI*dolce(t*(1+PIEGA)-PIEGA*(1-s));}
  function bordo(t){var x=0; for(var k=0;k<N;k++)x+=Math.cos(incl((k+.5)/N,t))/N; return x;}   /* da 1 a −1 */
  function daBordo(x){var a=0,b=1; for(var i=0;i<18;i++){var m=(a+b)/2; if(bordo(m)>x)a=m; else b=m;} return (a+b)/2;}

  var tinta='';   /* --lb-ombra, letta una volta all'apertura */
  function ombra(g,a,b){return 'linear-gradient('+g+'deg,rgba('+tinta+','+(a*.24).toFixed(3)+'),rgba('+tinta+','+(b*.24).toFixed(3)+'))';}
  function gira(i,ox,oy){
    var o=fogli[i]; if(!o)return;
    var t=Math.max(0,Math.min(1,F[i].p)), sw=V.w/N, x=0, v=dolce((t-.58)/.22), z=((1-v)*(n-i)+v*i)*.3+.5, alto=0;   /* chi sta sopra cambia solo quando il foglio è in piedi */
    /* Ogni striscia è una figura piatta con la prospettiva scritta nella sua trasformazione, dipinta in ordine, e la faccia
       da mostrare la decide questo ciclo. Con uno spazio 3D comune il browser taglia le strisce dove si toccano; con
       backface-visibility Firefox lascia vedere il fronte sul retro; con la proprietà perspective Safari la perde. */
    o.g.style.transform='translateZ('+z.toFixed(2)+'px)';
    var px=ox.toFixed(1), py=(oy-V.h/2).toFixed(1), occhio='translate('+px+'px,'+py+'px) perspective('+V.px+'px) translate('+(-px)+'px,'+(-py)+'px) ';
    for(var k=0;k<N;k++){
      var f=incl((k+.5)/N,t), S=o.S[k], c=Math.cos(f);
      S.s.style.transform=occhio+'translate3d('+x.toFixed(2)+'px,0,'+alto.toFixed(2)+'px) rotateY('+(-f*180/Math.PI).toFixed(2)+'deg)';
      /* l'ombra sfuma dentro ogni striscia, così la curva non si vede a gradini */
      var c0=Math.cos(incl(k/N,t)), c1=Math.cos(incl((k+1)/N,t));
      if(c>-.3)S.a.style.background=ombra(90,1-c0,1-c1); if(c<.3)S.z.style.background=ombra(270,1+c0,1+c1);
      var mx=x+sw*c/2, mz=alto+sw*Math.sin(f)/2, davanti=c*(V.px-mz)-Math.sin(f)*(ox-mx)>0;
      if(S.davanti!==davanti){S.davanti=davanti; S.fa.style.display=davanti?'':'none'; S.fz.style.display=davanti?'none':''; S.s.style.zIndex=davanti?k:2*N-k;}
      x+=sw*c; alto+=sw*Math.sin(f);
    }
  }
  function inVolo(i){var f=F[i]; return f.p!==f.a||f.v!==0||(presa&&presa.i===i);}

  var visti=[];
  function vede(){
    var a=n,b=-1,i;
    for(i=0;i<n;i++)if(inVolo(i)){a=Math.min(a,i); b=Math.max(b,i);}
    var dx=b<0?cur:b+1, sx=(b<0?cur:a)-1;
    visti.forEach(function(e){e.classList.remove('vede');}); visti=[];
    if(piatto.p>.02&&el.fr[dx]){visti.push(el.fr[dx]);} if(!una&&sx>=0)visti.push(el.re[sx]);
    visti.forEach(function(e){e.classList.add('vede');});
    /* i due fogli che possono girare stanno pronti sotto le pagine ferme */
    for(i=0;i<n;i++){
      var pronto=i===cur||i===cur-1;
      if(inVolo(i)){foglio(i).g.style.visibility=''; }
      else if(fogli[i]){if(!pronto)butta(i); else fogli[i].g.style.visibility='hidden';}
      else if(pronto&&fase==='aperta'&&b<0)foglio(i).g.style.visibility='hidden';
    }
  }

  function disegna(){
    var w=V.w, f=Math.max(0,Math.min(1,volo.p)), c=Math.max(0,Math.min(1,piatto.p)), r=V.da, s0=r.width/w;
    var sm=dolce(f), s=s0+(1-s0)*f, chiuso=V.cx-w/2, x1=una?chiuso:chiuso+c*w/2, y1=V.y;
    var x=r.left+(x1-r.left)*f, y=r.top+(y1-r.top)*f, arco=Math.sin(Math.PI*f);
    libro.style.transform='translate3d('+(x+w*(s-1)/2).toFixed(2)+'px,'+(y+V.h*(s-1)/2).toFixed(2)+'px,0) scale('+s.toFixed(4)+')'+
      (arco>.002?' rotateX('+(arco*7).toFixed(2)+'deg) rotateY('+(arco*26*(1-c)).toFixed(2)+'deg)':'');
    el.cop.style.transform='translateZ('+(1.5-3.5*dolce((c-.6)/.3)).toFixed(2)+'px) rotateY('+(-180*c).toFixed(2)+'deg)';
    el.dietro.style.transform='translateZ('+(-D+(D-3)*c).toFixed(2)+'px)';
    el.cop.style.visibility=una&&c>.995?'hidden':'';
    fondo.style.opacity=sm.toFixed(3);
    comandi.style.opacity=Math.max(0,(c-.6)/.4).toFixed(3);
    var sd=0,ss=0;
    for(var i=0;i<n;i++)if(fogli[i]&&inVolo(i)){gira(i,V.W/2-x,V.H/2-y); var t=Math.max(0,Math.min(1,F[i].p)), m=Math.sin(Math.PI*t); sd=Math.max(sd,m*(1-t*.7)); ss=Math.max(ss,m*t);}
    if(c<1)sd=Math.max(sd,(1-c)*.9);
    el.odx.style.opacity=sd.toFixed(3); el.osx.style.opacity=una?0:ss.toFixed(3);
    var letti=0; for(i=0;i<n;i++)letti+=F[i].p; letti=n?letti/n:0;
    el.tdx.style.transform='translateZ(-1px) scaleX('+(.25+.75*(1-letti)).toFixed(3)+')'; el.tdx.style.opacity=c>.02?1:0;
    el.tsx.style.transform='translateZ(-1px) scaleX('+letti.toFixed(3)+')'; el.tsx.style.opacity=una?0:1;
    el.lato.style.visibility=el.dorso.style.visibility=arco>.01?'':'hidden';
  }

  /* ── molle ── */
  function avanza(m,W,dt){var d=m.p-m.a, k=m.v+W*d, e=Math.exp(-W*dt); m.p=m.a+(d+k*dt)*e; m.v=(m.v-W*k*dt)*e; if(Math.abs(m.p-m.a)<.0012&&Math.abs(m.v)<.02){m.p=m.a; m.v=0;}}
  function avvia(){if(!raf&&fase!=='chiusa'){prima=0; raf=requestAnimationFrame(passo);}}
  function passo(t){
    raf=0; var dt=Math.min(.06,prima?(t-prima)/1000:1/60), mosso=false; prima=t;
    if(fase==='apre'&&volo.p>.42)piatto.a=1;
    if(fase==='via'){var su=F.some(function(f){return f.p>.35;}); if(!su&&!tempi.length)piatto.a=0; if(piatto.p<.45&&!su&&!tempi.length)volo.a=0;}
    avanza(volo,fase==='via'?9.5:7.5,dt); avanza(piatto,fase==='via'?9:6.2,dt);
    F.forEach(function(f,i){if(!(presa&&presa.i===i)){avanza(f,fase==='via'?13:9,dt); if(Math.abs(f.p-f.a)<.03&&Math.abs(f.v)<.6){f.p=f.a; f.v=0;}} if(inVolo(i))mosso=true;});
    vede(); disegna();
    if(fase==='apre'&&piatto.p>.94&&volo.p>.985){fase='aperta'; vede();}
    if(fase==='via'&&volo.p===0&&piatto.p===0){finisci(); return;}
    if(mosso||volo.p!==volo.a||piatto.p!==piatto.a||fase==='apre'||fase==='via')raf=requestAnimationFrame(passo);
  }

  function etichetta(){
    var g=una?PG[cur]:(PG[2*cur]||PG[2*cur-1]), h=una?null:PG[2*cur-1], c=(g&&g.cap)||(h&&h.cap);
    segna(); fin.setAttribute('data-k',cur); var qui=cur===foglioDi(IND), su=document.activeElement;
    dove.textContent=c?c.nome:qui?T.indice:cur<foglioDi(IND)?T.trascina:cur>=(una?n:n-1)?L.dove.titolo:''; q('indice').hidden=qui;
    q('prec').disabled=cur===0; q('succ').disabled=cur===n;
    /* il pulsante premuto sta per sparire o si è spento: porterebbe via il focus, e le frecce non girerebbero più le pagine */
    if(su&&su.matches('.lb [hidden],.lb :disabled,.lb-vai'))fin.focus({preventScroll:true});
  }
  /* sfoglia fino a k: più fogli partono uno dopo l'altro, come facendoli scorrere col pollice */
  function vai(k){
    k=Math.max(0,Math.min(n,k)); if(k===cur)return;
    var avanti=k>cur, lista=[]; for(var i=avanti?cur:cur-1;avanti?i<k:i>=k;i+=avanti?1:-1)lista.push(i);
    cur=k; etichetta();
    if(calmo.matches){lista.forEach(function(i){F[i].p=F[i].a=avanti?1:0; F[i].v=0;}); vede(); disegna(); libro.animate([{opacity:.15},{opacity:1}],{duration:220}); return;}
    if(lista.length>5){lista.splice(2,lista.length-5).forEach(function(i){F[i].p=F[i].a=avanti?1:0; F[i].v=0;});}
    lista.forEach(function(i,j){
      var via=function(){F[i].a=avanti?1:0; avvia();};
      if(!j)via(); else{var id=setTimeout(function(){tempi=tempi.filter(function(x){return x!==id;}); via();},j*85); tempi.push(id);}
    });
  }

  function foglioDi(pg){return una?pg:Math.ceil(pg/2);}

  /* ── cronologia ── */
  function spinta(){return !!(history.state&&history.state.scLibro);}
  function scrivi(come,v){
    var st={}, h=history.state; if(h&&typeof h==='object')for(var k in h)st[k]=h[k];
    if(v)st.scLibro=v; else delete st.scLibro;
    try{history[come](st,'');}catch(e){}
  }
  function segna(){if(spinta()&&(fase==='apre'||fase==='aperta'))scrivi('replaceState',punto());}
  /* dove si sta leggendo, in un modo che vale anche se cambiano lo schermo e il numero delle pagine */
  function lungo(c){return PG.filter(function(g){return g.cap===c;}).length;}
  function punto(){
    var i=una?cur:2*cur-1; if(!una&&!(PG[i]&&PG[i].cap))i++;
    var c=PG[i]&&PG[i].cap; return c?{c:c.id,q:(i-c.pag)/lungo(c)}:{k:cur,n:n};
  }
  function ritrova(v){
    var c=CAP.filter(function(c){return c.id===v.c;})[0];
    var k=c?foglioDi(c.pag+Math.min(lungo(c)-1,Math.round(v.q*lungo(c)))):v.k>v.n/2?n-(v.n-v.k):Math.min(v.k,foglioDi(IND));
    return Math.max(0,Math.min(n,k||0));
  }

  /* ── aprire e chiudere ── */
  /* da: il punto salvato nella cronologia, quando si ricarica o si va avanti.
     nuovo: si apre da un link della pagina, direttamente a quel capitolo */
  var origine=link;
  function apri(da,nuovo){
    if(fase!=='chiusa')return;
    fase='attesa';
    if(!da||nuovo)scrivi('pushState',da||{k:0,n:1});
    if(pronti){comincia(da); return;}
    var via=function(){if(fase==='attesa')comincia(da);}; carica().then(via); setTimeout(via,1500);
  }
  function comincia(da){
    V=null; misura(); V.da=foto.getBoundingClientRect();
    fin.showModal(); fin.focus({preventScroll:true}); html.classList.add('lb-aperto');
    tinta=getComputedStyle(fin).getPropertyValue('--lb-ombra').trim();
    impagina(); fogliNuovi(); cur=da?ritrova(da):0;
    F.forEach(function(f,i){f.p=f.a=i<cur?1:0;}); costruisci(); fase='apre'; etichetta();
    volo={p:0,v:0,a:1}; piatto={p:0,v:0,a:0};
    if(da||calmo.matches){volo.p=piatto.p=piatto.a=1; fase='aperta'; vede(); disegna(); fin.animate([{opacity:0},{opacity:1}],{duration:220}); cop.classList.add('fuori'); return;}
    vede(); disegna();
    var im=el.cop.querySelector('img'), via=false, parti=function(){if(via||fase!=='apre')return; via=true; cop.classList.add('fuori'); avvia();};
    (im.decode?im.decode():Promise.resolve()).then(parti,parti); setTimeout(parti,90);
  }
  /* X, Esc e il tocco fuori dal libro passano dalla cronologia, così Indietro resta in ordine:
     la chiusura vera parte da popstate */
  var attesa=0, dopo=null;   /* dopo: «avanti» premuto mentre il libro si sta ancora chiudendo */
  function esci(){
    if(fase==='via'){finisci(); return;}
    if(attesa||fase==='chiusa')return;
    if(!spinta()){chiudi(); return;}
    attesa=setTimeout(chiudi,400); history.back();
  }
  function chiudi(){
    clearTimeout(attesa); attesa=0;
    if(fase==='attesa'){fase='chiusa'; return;}
    if(fase==='chiusa'||fase==='via')return;
    presa=null; giu=null; fin.classList.remove('presa');
    V.da=foto.getBoundingClientRect();
    /* la copertina è fuori dallo schermo (il libro si è aperto da un capitolo): sfuma sul posto */
    if(calmo.matches||V.da.bottom<0||V.da.top>innerHeight){fase='via'; fin.animate([{opacity:1},{opacity:0}],{duration:180,fill:'forwards'}).onfinish=function(){this.cancel(); if(fase==='via')finisci();}; return;}
    fase='via'; if(cur)vai(0); avvia();
  }
  function finisci(){
    cancelAnimationFrame(raf); raf=0; fase='chiusa'; tempi.forEach(clearTimeout); tempi=[];
    html.classList.remove('lb-aperto'); cop.classList.remove('fuori'); if(fin.open)fin.close(); libro.textContent=''; fogli={}; origine.focus({preventScroll:true}); origine=link;
    if(dopo){var v=dopo; dopo=null; apri(v);}
  }
  addEventListener('popstate',function(){
    var v=spinta()?history.state.scLibro:null; dopo=null;
    if(!v)chiudi(); else if(fase==='chiusa')apri(v); else if(fase==='via')dopo=v;
  });
  link.setAttribute('role','button'); link.setAttribute('aria-haspopup','dialog'); cop.classList.add('apribile');
  link.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return; e.preventDefault(); apri();});
  link.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault(); apri();}});
  foto.addEventListener('click',function(){apri();});
  /* «Sfoglia il capitolo …» in fondo ai blocchi della pagina */
  [].forEach.call(document.querySelectorAll('[data-capitolo]'),function(a){
    a.setAttribute('aria-haspopup','dialog');
    a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return; e.preventDefault(); origine=a; apri({c:a.getAttribute('data-capitolo'),q:0},true);});
    a.addEventListener('pointerdown',prepara);
  });
  /* le pagine si preparano quando la copertina è sotto gli occhi o sotto il dito, così il libro parte subito */
  function prepara(){carica().then(function(){if(fase==='chiusa'){misura(); impagina();}});}
  [link,foto].forEach(function(x){x.addEventListener('pointerdown',prepara);}); link.addEventListener('focus',prepara);
  if('IntersectionObserver' in window){var guarda=new IntersectionObserver(function(v){if(!v[0].isIntersecting)return; guarda.disconnect(); setTimeout(function(){(window.requestIdleCallback||setTimeout)(prepara);},400);},{threshold:.5}); guarda.observe(foto);}
  q('chiudi').addEventListener('click',esci);
  q('indice').addEventListener('click',function(){if(fase==='aperta')vai(foglioDi(IND));});
  q('prec').addEventListener('click',function(){vai(cur-1);}); q('succ').addEventListener('click',function(){vai(cur+1);});
  fin.addEventListener('cancel',function(e){e.preventDefault(); esci();});
  /* il browser può chiudere la finestra da solo (secondo Esc, Indietro su Android) */
  fin.addEventListener('close',function(){if(fin.open||fase==='chiusa')return; var s=spinta(); finisci(); if(s)history.back();});
  /* la pagina dietro resta ferma: senza, la rotella la farebbe scorrere */
  fin.addEventListener('wheel',function(e){if(!e.ctrlKey)e.preventDefault();},{passive:false});
  fin.addEventListener('keydown',function(e){
    var k=e.key; if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(k===' '&&e.target!==fin)return;   /* su un pulsante lo spazio lo preme */
    var a=k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '&&!e.shiftKey?cur+1:k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k===' '?cur-1:k==='Home'?0:k==='End'?n:null;
    if(a===null)return;
    e.preventDefault(); if(fase==='aperta')vai(a);
  });
  addEventListener('resize',function(){if(fase!=='aperta')return; var v=punto(); misura(); V.da=foto.getBoundingClientRect(); impagina(); fogliNuovi(); costruisci(); cur=ritrova(v); F.forEach(function(f,i){f.p=f.a=i<cur?1:0;}); etichetta(); vede(); disegna();});

  /* ── il dito tiene il bordo del foglio ── */
  var giu=null;
  function dorsoX(){return una?V.cx-V.w/2:V.cx;}
  scena.addEventListener('pointerdown',function(e){
    if(fase!=='aperta'||e.button>0||giu)return;
    giu={id:e.pointerId,x:e.clientX,y:e.clientY,su:e.target.closest('.lb-vai'),orme:[{t:e.timeStamp,x:e.clientX}],mosso:false};
  });
  scena.addEventListener('pointermove',function(e){
    if(!giu||e.pointerId!==giu.id){solleva(e); return;}
    var dx=e.clientX-giu.x;
    if(!giu.mosso){
      if(Math.hypot(dx,e.clientY-giu.y)<8)return;
      giu.mosso=true;
      if(Math.abs(dx)<Math.abs(e.clientY-giu.y))return;
      var avanti=dx<0, i=avanti?cur:cur-1;
      if(i<0||i>=n)return;
      try{scena.setPointerCapture(e.pointerId);}catch(err){}
      if(calmo.matches){vai(avanti?cur+1:cur-1); return;}
      /* la distanza fra il dito e il bordo libero, che si annulla strada facendo */
      F[i].v=0; presa={i:i,avanti:avanti,x0:e.clientX,b0:bordo(Math.max(0,Math.min(1,F[i].p)))*V.w};
      fin.classList.add('presa');
    }
    if(!presa)return;
    giu.orme.push({t:e.timeStamp,x:e.clientX}); if(giu.orme.length>10)giu.orme.shift();
    /* in una pagina sola il dorso è sul bordo dello schermo: il gesto si allunga */
    var k=una?1.75:1, X=presa.b0+(e.clientX-presa.x0)*k;
    F[presa.i].p=daBordo(Math.max(-1,Math.min(1,X/V.w))); F[presa.i].a=F[presa.i].p+1e-9;
    avvia();
  });
  function alza(e){
    if(!giu||e.pointerId!==giu.id)return;
    var g=giu; giu=null; fin.classList.remove('presa');
    if(presa){
      var o=g.orme, u=o[o.length-1], a=o[0]; for(var j=o.length-1;j>=0&&u.t-o[j].t<90;j--)a=o[j];
      var vx=u.t-a.t>8&&e.timeStamp-u.t<90?(u.x-a.x)/(u.t-a.t)*1000:0, i=presa.i, t=F[i].p;
      var gira=Math.abs(vx)>220?vx<0:t>.5;
      F[i].v=Math.max(-7,Math.min(7,-vx/V.w*.9)); F[i].a=gira?1:0; presa=null;
      cur=gira?Math.max(cur,i+1):Math.min(cur,i); etichetta(); avvia(); return;
    }
    if(g.mosso||e.type==='pointercancel')return;
    if(g.su){var c=CAP.filter(function(c){return c.id===g.su.getAttribute('data-cap');})[0]; vai(foglioDi(c.pag)); return;}
    var x=e.clientX, fuori=e.clientY<V.y-10||e.clientY>V.y+V.h+10||x<V.cx-(una?V.w/2:V.w)-14||x>V.cx+(una?V.w/2:V.w)+14;
    if(fuori)esci(); else vai(x<V.cx-(una?V.w*.18:0)?cur-1:cur+1);
  }
  scena.addEventListener('pointerup',alza); scena.addEventListener('pointercancel',alza);
  scena.addEventListener('click',function(e){var b=e.target.closest('.lb-vai'); if(b&&!e.detail){var c=CAP.filter(function(c){return c.id===b.getAttribute('data-cap');})[0]; vai(foglioDi(c.pag));}});
  /* col dito il focus arriverebbe sul capitolo dopo che la pagina è partita */
  scena.addEventListener('mousedown',function(e){if(e.target.closest('.lb-vai'))e.preventDefault();});
  /* col mouse, avvicinandosi al bordo il foglio si solleva appena */
  function solleva(e){
    if(e.pointerType!=='mouse'||fase!=='aperta'||una||presa||calmo.matches)return;
    var x=e.clientX-V.cx, su=e.clientY>V.y&&e.clientY<V.y+V.h, d=su&&x>V.w*.8&&x<V.w+8&&cur<n, s=su&&x<-V.w*.8&&x>-V.w-8&&cur>0;
    var m=false; F.forEach(function(f,i){var a=i<cur?1:0; if(d&&i===cur)a=.2; if(s&&i===cur-1)a=.8; if(f.a!==a&&(f.p===f.a||f.a===.2||f.a===.8)){f.a=a; m=true;}});
    if(m)avvia();
  }
  scena.addEventListener('pointerleave',function(e){if(fase==='aperta'&&!presa&&e.pointerType==='mouse'){F.forEach(function(f,i){if(f.a===.2||f.a===.8)f.a=i<cur?1:0;}); avvia();}});

  /* la pagina si è ricaricata a libro aperto, per esempio tornando da un'altra app */
  if(spinta())apri(history.state.scLibro);
})();
