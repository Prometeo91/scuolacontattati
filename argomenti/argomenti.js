/* ARGOMENTI DELLE LEZIONI — indice alfabetico e ricerca, costruiti da
   lezioni.js: niente scritto a mano, un tema aggiunto a una lezione compare
   qui da solo. Un tema presente in più lezioni è una voce sola con più
   rimandi. La ricerca ignora maiuscole e accenti e vuole tutte le parole
   scritte («spirito santo» trova «7 Doni dello Spirito Santo»). */
(function(){
  if(typeof L1==='undefined')return;
  var EN=document.documentElement.lang==='en';
  var T=EN?{
    anno:function(n){return 'Year '+n;}, lez:'lesson', esp:'Experiential seminars',
    voci:function(n){return n+' topics';},
    trovati:function(n,q){return n===1?'1 topic for “'+q+'”':n+' topics for “'+q+'”';},
    anni:function(n){return n===7?', in\u00a0all\u00a07\u00a0years':n===1?', in\u00a0one\u00a0year\u00a0only':', in\u00a0'+n+'\u00a0years\u00a0out\u00a0of\u00a07';}, nAnni:function(n){return n+' years';},
    nessuno:function(q){return 'No topic contains “'+q+'”.';}, forse:'Did you mean ', o:' or ',
    inProgramma:'upcoming', anche:'Also mentioned in the description of these lessons',
    mesi:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    home:'../index.html'
  }:{
    anno:function(n){return n+'° anno';}, lez:'lezione', esp:'Seminari esperienziali',
    voci:function(n){return n+' argomenti';},
    trovati:function(n,q){return n===1?'1 tema per «'+q+'»':n+' temi per «'+q+'»';},
    anni:function(n){return n===7?', in tutti e\u00a07\u00a0gli\u00a0anni':n===1?', in\u00a0un\u00a0anno\u00a0solo':', in\u00a0'+n+'\u00a0anni\u00a0su\u00a07';}, nAnni:function(n){return n+' anni';},
    nessuno:function(q){return 'Nessun tema contiene «'+q+'».';}, forse:'Forse cercavi ', o:' o ',
    inProgramma:'in programma', anche:'Se ne parla anche nella descrizione di queste lezioni',
    mesi:['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'],
    home:'../index.html'
  };
  function loc(l){ return EN&&l.en?l.en:l; }
  function piano(s){ return s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[’‘]/g,"'").toLowerCase(); }
  /* una parola cercata vale solo a inizio di parola: «ego» non deve trovare «legge» */
  function inizioParola(p,i){ return i===0||!/[a-z0-9]/.test(p.charAt(i-1)); }
  function posizioni(p,w){
    var out=[],i=0;
    while((i=p.indexOf(w,i))>=0){ if(inizioParola(p,i))out.push(i); i++; }
    return out;
  }
  function contiene(p,w){ return posizioni(p,w).length>0; }
  function tutte(p,parole){ return parole.every(function(w){return contiene(p,w);}); }
  function esc(s){ return s.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  /* Chiave d'ordine: senza articolo iniziale e senza il numero che lo segue
     («I 3 Veleni» sta alla V). Le leggi restano tutte alla L, ordinate per
     il loro nome: «Legge del Ritmo» dopo «Legge di Precedenza». */
  var ART=EN?/^(the|a|an)\s+/:/^(il|lo|la|i|gli|le|un|una|uno)\s+|^(l|un)'\s*/;
  var LEGGE=EN?/^laws?\s+(of\s+(the\s+)?)?/:/^legg[ei]\s+((del|della|dello|delle|dei|degli|di|d)\b'?\s*|dell'\s*)?/;
  function chiave(t){
    var k=piano(t).replace(/^[«"'(\s]+/,'').replace(ART,'').replace(/^\d+\s+/,'');
    var m=k.match(LEGGE);
    if(m)k=(EN?'law ':'legge ')+k.slice(m[0].length);
    return k;
  }

  var oggi=new Date();oggi.setHours(0,0,0,0);
  var lezioni=[];
  [L1,L2,L3,L4,L5,L6,L7].forEach(function(a,i){
    a.forEach(function(l){ if(l.titolo) lezioni.push({l:l,anno:i+1}); });
  });
  if(typeof LESP!=='undefined') LESP.forEach(function(l){ lezioni.push({l:l,anno:'esp'}); });

  var voci={}, elenco=[];
  lezioni.forEach(function(x,n){
    (loc(x.l).temi||[]).forEach(function(t,i){
      t=t.trim(); var id=piano(t);
      if(!voci[id]){ voci[id]={t:t,k:chiave(t),p:id,rif:[],posti:[]}; elenco.push(voci[id]); }
      if(voci[id].rif.indexOf(x)<0) voci[id].rif.push(x);
      voci[id].posti.push(n+'-'+i);  /* lo stesso nelle due lingue: serve a lingua.js, perché l'alfabeto cambia l'ordine */
    });
  });
  /* un Collator solo: localeCompare con le opzioni ne crea uno a ogni confronto, e sul telefono erano tre decimi di secondo */
  var alfabeto=new Intl.Collator(EN?'en':'it',{numeric:true,sensitivity:'base'});
  elenco.sort(function(a,b){ return alfabeto.compare(a.k,b.k); });
  elenco.forEach(function(v){ var c=v.k.charAt(0).toUpperCase(); v.lettera=/[A-Z]/.test(c)?c:'#'; });

  /* la lezione nel calendario della home, già aperta: #anno-3-2 */
  function casa(x){ return T.home+'#anno-'+x.anno+(x.anno==='esp'?'':'-'+x.l.num); }
  function rimando(x){
    var l=x.l, a=document.createElement('a');
    a.className='arg-rif';
    a.href=casa(x);
    var dove=x.anno==='esp'?T.esp:T.anno(x.anno)+', '+T.lez+' '+l.num;
    var futura=l.day&&new Date(l.year,l.month-1,l.day)>oggi;
    a.innerHTML='<span class="arg-dove">'+esc(dove)+(futura?' · '+l.day+' '+T.mesi[l.month-1]+' '+l.year:'')+'</span>'
      +'<span class="arg-titolo">'+esc(loc(l).titolo)+'</span>';
    return a;
  }

  function evidenzia(t,parole){
    if(!parole.length)return esc(t);
    /* le posizioni si cercano nel testo senza accenti, che ha la stessa
       lunghezza dell'originale per le lettere latine */
    var p=piano(t), segni=new Array(t.length).fill(false);
    parole.forEach(function(w){
      posizioni(p,w).forEach(function(i){ for(var j=i;j<i+w.length;j++)segni[j]=true; });
    });
    var out='',dentro=false;
    for(var i=0;i<t.length;i++){
      if(segni[i]&&!dentro){out+='<mark>';dentro=true;}
      if(!segni[i]&&dentro){out+='</mark>';dentro=false;}
      out+=esc(t[i]);
    }
    return out+(dentro?'</mark>':'');
  }

  /* Parole scritte male: quando nessun tema e nessuna descrizione contiene la ricerca,
     si propongono al massimo due parole dell'indice a una o due lettere di distanza
     («gurdgieff»: Gurdjieff). La parola proposta trova sempre almeno un tema. */
  var dizionario={};
  elenco.forEach(function(v){v.t.split(/[^A-Za-zÀ-ÿ]+/).forEach(function(w){var p=piano(w);if(p.length>3&&!(p in dizionario))dizionario[p]=w;});});
  /* distanza fra ciò che si è scritto e la parola, o il suo inizio se si sta ancora scrivendo */
  function distanza(a,b){
    var r=[],i,j,su,t; for(j=0;j<=b.length;j++)r[j]=j;
    for(i=1;i<=a.length;i++){su=r[0];r[0]=i;for(j=1;j<=b.length;j++){t=r[j];r[j]=Math.min(r[j]+1,r[j-1]+1,su+(a[i-1]===b[j-1]?0:1));su=t;}}
    return {tutta:r[b.length],inizio:Math.min.apply(null,r)};
  }
  function vicineA(w){
    if(w.length<4)return [];
    var max=w.length<6?1:2, c=Object.keys(dizionario).map(function(p){var d=distanza(w,p);return {p:p,i:d.inizio,t:d.tutta,s:p[0]===w[0]?0:1};}).filter(function(x){return x.i<=1||x.t<=max&&!x.s;});  /* due lettere sbagliate solo se la parola è finita e l'iniziale è giusta: «parking» proponeva «Making» */
    c.sort(function(a,b){return a.i-b.i||a.t-b.t||a.s-b.s;});
    return c.filter(function(x){return x.i===c[0].i&&x.t<=c[0].t+1;}).slice(0,2).map(function(x){return x.p;});
  }
  /* le lettere che cambiano: quelle fuori dalla sequenza comune più lunga */
  function segnate(a,b){
    var m=[],i,j,buone={}; for(i=0;i<=a.length;i++){m[i]=[];for(j=0;j<=b.length;j++)m[i][j]=i&&j?(a[i-1]===b[j-1]?m[i-1][j-1]+1:Math.max(m[i-1][j],m[i][j-1])):0;}
    for(i=a.length,j=b.length;i&&j;){if(a[i-1]===b[j-1]){buones(j-1);i--;j--;}else if(m[i-1][j]>=m[i][j-1])i--;else j--;}
    function buones(k){buone[k]=1;}
    return dizionario[b].split('').map(function(x,k){return buone[k]?esc(x):'<b>'+esc(x)+'</b>';}).join('');
  }

  var lista=document.getElementById('arg-lista'), lettere=document.getElementById('arg-lettere');
  var conto=document.getElementById('arg-conto'), descBox=document.getElementById('arg-desc');
  var q=document.getElementById('arg-q');

  /* La spirale (spirale.js): una ricerca di almeno due lettere accende i temi
     trovati; accanto si legge il tema scelto, o le parole da cui cominciare */
  var letto=document.querySelector('.arg-s-testo'), ritorni=document.getElementById('arg-ritorni'), scheda=document.getElementById('arg-scelto'), togli=document.getElementById('arg-togli');
  /* una ricerca breve non va a capo a metà nel conteggio */
  function intera(t){t=t.trim();return t.length<24?t.replace(/ /g,'\u00a0'):t;}
  function anniDi(parole){
    var a={}; elenco.forEach(function(v){if(tutte(v.p,parole))v.rif.forEach(function(x){if(x.anno!=='esp')a[x.anno]=1;});});
    return Object.keys(a).length;
  }
  function scrivi(q){
    ritorni.hidden=!!q; scheda.hidden=!q; if(!q)return;
    var l=q.x.l, a=scheda.querySelector('.arg-s-lezione');
    scheda.querySelector('.arg-s-dove').textContent=T.anno(q.x.anno)+', '+T.lez+' '+l.num;
    scheda.querySelector('.arg-s-tema').textContent=q.t;
    a.textContent=loc(l).titolo; a.href=casa(q.x);
    scheda.querySelectorAll('button').forEach(function(b){b.disabled=!spirale.vicino(+b.dataset.passo);});
  }
  var spirale=window.scSpiraleTemi&&scSpiraleTemi(lezioni.filter(function(x){return x.anno!=='esp';}),{
    temi:function(x){return (loc(x.l).temi||[]).map(function(t){return t.trim();});}, scelto:scrivi
  });
  if(spirale){
    scheda.addEventListener('click',function(e){
      var b=e.target.closest('button'), n=b&&spirale.vicino(+b.dataset.passo); if(!n)return;
      /* il lettore di schermo legge il tema solo quando lo si cambia da qui:
         durante la ricerca parla già il conteggio */
      letto.setAttribute('aria-live','polite'); spirale.scegli(n);
      if(b.disabled)scheda.querySelector('button:not(:disabled)').focus();
    });
    var ul=document.getElementById('arg-parole');
    ul.getAttribute('data-parole').split(/,\s*/).map(function(p){return {p:p,n:anniDi([piano(p)])};})
      .sort(function(a,b){return b.n-a.n;}).forEach(function(x){
        var li=document.createElement('li');
        li.innerHTML='<button type="button"><span>'+esc(x.p)+'</span> <small>'+T.nAnni(x.n)+'</small></button>';
        li.firstChild.addEventListener('click',function(){q.value=x.p.toLowerCase(); aggiorna(); scheda.querySelector('button:not(:disabled)').focus({preventScroll:true});});
        ul.appendChild(li);
      });
  } else document.getElementById('arg-mappa').classList.add('senza-spirale');
  function mostra(testo,subito){
    var parole=piano(testo).split(/\s+/).filter(Boolean);
    if(spirale){
      letto.removeAttribute('aria-live');
      var accesi=spirale.cerca(parole.join('').length>1?function(t){return tutte(piano(t),parole);}:null,subito);
      scrivi(accesi.indexOf(spirale.ora())>=0?spirale.ora():accesi[0]||null);
    }
    togli.hidden=!testo;
    var trovate=parole.length?elenco.filter(function(v){ return tutte(v.p,parole); }):elenco;
    var frag=document.createDocumentFragment(), corrente=null, ul=null, presenti={};
    trovate.forEach(function(v){
      if(v.lettera!==corrente){
        corrente=v.lettera; presenti[corrente]=true;
        var h=document.createElement('h2'); h.className='arg-gruppo'; h.id='lettera-'+(corrente==='#'?'num':corrente);
        h.textContent=corrente; frag.appendChild(h);
        ul=document.createElement('ul'); ul.className='arg-voci'; frag.appendChild(ul);
      }
      var li=document.createElement('li'); li.setAttribute('data-chiave',v.posti.join(' '));
      li.innerHTML='<span class="arg-tema">'+evidenzia(v.t,parole)+'</span>';
      var r=document.createElement('span'); r.className='arg-rifs';
      v.rif.forEach(function(x){ r.appendChild(rimando(x)); });
      li.appendChild(r); ul.appendChild(li);
    });
    lista.innerHTML=''; lista.appendChild(frag); disegnaIlResto();

    /* Barra delle lettere: solo senza ricerca, perché con pochi risultati
       non serve e le lettere vuote confondono */
    lettere.hidden=!!parole.length;
    if(!parole.length&&!lettere.childNodes.length){
      'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(function(c){
        var el;
        if(presenti[c]){ el=document.createElement('a'); el.href='#lettera-'+c; }
        else { el=document.createElement('span'); el.setAttribute('aria-hidden','true'); }
        el.textContent=c; lettere.appendChild(el);
      });
    }

    conto.textContent=parole.length?(trovate.length?T.trovati(trovate.length,intera(testo))+(anniDi(parole)?T.anni(anniDi(parole)):''):T.nessuno(intera(testo))):T.voci(elenco.length);

    var vicine=[];
    /* Lezioni che ne parlano nella descrizione o nel titolo, senza averlo
       fra i temi: un secondo elenco, più breve */
    descBox.innerHTML=''; descBox.hidden=true;
    if(parole.length){
      var gia=[]; trovate.forEach(function(v){ gia=gia.concat(v.rif); });
      var altre=lezioni.filter(function(x){
        if(gia.indexOf(x)>=0)return false;
        var L=loc(x.l), s=piano((L.titolo||'')+' '+(L.sottotitolo||'')+' '+(L.desc||'').replace(/<[^>]+>/g,''));
        return tutte(s,parole);
      });
      if(altre.length){
        var h=document.createElement('h2'); h.className='arg-gruppo arg-gruppo-desc'; h.textContent=T.anche;
        var u=document.createElement('ul'); u.className='arg-voci';
        altre.forEach(function(x){ var li=document.createElement('li'); li.appendChild(rimando(x)); u.appendChild(li); });
        descBox.appendChild(h); descBox.appendChild(u); descBox.hidden=false;
      }
      if(!trovate.length&&!altre.length){
        var storte=parole.filter(function(w){return !elenco.some(function(v){return contiene(v.p,w);});});
        if(storte.length===1)vicine=vicineA(storte[0]).map(function(p){return {p:p,frase:parole.map(function(w){return w===storte[0]?p:w;})};}).filter(function(x){return elenco.some(function(v){return tutte(v.p,x.frase);});});
        if(vicine.length){
          conto.appendChild(document.createTextNode(' '+T.forse));
          vicine.forEach(function(x,i){
            if(i)conto.appendChild(document.createTextNode(T.o));
            var b=document.createElement('button'); b.type='button'; b.innerHTML=segnate(storte[0],x.p); b.setAttribute('aria-label',dizionario[x.p]);
            b.addEventListener('click',function(){q.value=x.frase.join(' '); aggiorna(); (scheda.querySelector('button:not(:disabled)')||togli).focus({preventScroll:true});});  /* non il campo: sul telefono riaprirebbe la tastiera sopra la spirale */
            conto.appendChild(b);
          });
          conto.appendChild(document.createTextNode('?'));
        }
      }
    }
  }

  /* Le voci lontane non si disegnano subito (argomenti.css): qui si disegnano a trenta
     per volta, quando il browser è libero, così in pochi secondi le altezze sono tutte
     vere. Safari non tiene ferma la pagina se cambia l'altezza di ciò che sta sopra: lì si
     disegnano tutte insieme, subito dopo l'apertura. Una ricerca nuova ricomincia da capo. */
  var turno=0;
  function disegnaIlResto(){
    var mio=++turno, voci=lista.querySelectorAll('li'), i=0, libero=window.requestIdleCallback||function(f){setTimeout(f,30);};
    var passo=window.CSS&&CSS.supports('overflow-anchor','auto')?30:voci.length;
    function altre(){
      if(mio!==turno)return;
      for(var n=0;n<passo&&i<voci.length;n++)voci[i++].classList.add('vista');
      if(i<voci.length)requestAnimationFrame(function(){libero(altre);});
    }
    libero(altre);
  }

  /* La riga delle lettere resta sotto la barra (argomenti.css): qui si segna quella in cui
     ci si trova e, dove la riga è più larga dello schermo, la si tiene al centro */
  var attesa=0;
  function segna(){
    attesa=0;
    if(lettere.hidden)return;
    var limite=lettere.getBoundingClientRect().bottom+24, ora=null, gruppi=lista.querySelectorAll('.arg-gruppo');
    for(var i=0;i<gruppi.length&&gruppi[i].getBoundingClientRect().top<=limite;i++)ora=gruppi[i];
    var prima=lettere.querySelector('[aria-current]'), a=ora&&lettere.querySelector('a[href="#'+ora.id+'"]');
    if(a===prima)return;
    if(prima)prima.removeAttribute('aria-current');
    if(a)a.setAttribute('aria-current','true');
    if(lettere.scrollWidth>lettere.clientWidth)lettere.scrollLeft=a?a.offsetLeft-(lettere.clientWidth-a.offsetWidth)/2:0;
  }
  function risegna(){ if(!attesa)attesa=requestAnimationFrame(segna); }
  addEventListener('scroll',risegna,{passive:true});
  addEventListener('resize',risegna);

  /* Cambiando lingua la ricerca resta: «legge» diventa «law». La traduzione viene dai
     temi stessi: fra quelli trovati nell'altra lingua, la parola (o le due parole di
     seguito) che qui ritrova gli stessi temi e pochi altri. Se la scelta è incerta, come
     quando il tema è uno solo, si riparte dall'elenco intero. */
  function traduci(testo){
    var parole=piano(testo).split(/\s+/).filter(Boolean), qui=[], di={}, n=0;
    lezioni.forEach(function(x){
      var altri=(EN?x.l:x.l.en||x.l).temi||[];
      (loc(x.l).temi||[]).forEach(function(t,i){
        var c=tutte(piano(altri[i]||''),parole), p=piano(t); qui.push([p,c]); if(!c)return; n++;
        var w=p.split(/[^a-z0-9']+/).filter(function(s){return s.length>1;}), viste={};
        w.concat(w.slice(1).map(function(s,j){return w[j]+' '+s;})).forEach(function(s){if(!viste[s]){viste[s]=1; di[s]=(di[s]||0)+1;}});
      });
    });
    if(qui.some(function(t){return t[1]&&tutte(t[0],parole);}))return testo;  /* karma, chakra… */
    var S=Object.keys(di).sort(function(a,b){return di[b]-di[a];}).slice(0,60).map(function(s){
      var P=s.split(' '), giuste=0, tante=0;
      qui.forEach(function(t){if(tutte(t[0],P)){tante++; if(t[1])giuste++;}});
      return {s:s,v:2*giuste/(n+tante)};
    }).sort(function(a,b){return b.v-a.v;});
    /* a pari merito: una parola sola, o le due che stanno insieme («holy spirit») */
    S=S.filter(function(x){return x.v>0.5&&x.v===S[0].v;}).map(function(x){return x.s;});
    var sole=S.filter(function(s){return s.indexOf(' ')<0;});
    return sole.length===1?sole[0]:sole.length===2&&S.filter(function(s){return s===sole.join(' ')||s===sole[1]+' '+sole[0];})[0]||'';
  }

  /* ?q=spirito+santo nell'URL: la ricerca si può mandare a qualcuno */
  var iniziale='';
  try{ iniziale=new URLSearchParams(location.search).get('q')||''; }catch(e){}
  if(window.SC_LINGUA&&SC_LINGUA.q) iniziale=traduci(SC_LINGUA.q);
  q.value=iniziale;
  /* tornando indietro o ricaricando il browser rimette la pagina allo stesso pixel: le
     altezze devono essere vere da subito. Un #ancora e il cambio di lingua hanno già .cv-off */
  var arrivo=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
  if(arrivo&&arrivo.type!=='navigate')document.documentElement.classList.add('cv-off');
  mostra(iniziale,true);
  document.documentElement.classList.remove('arg-attesa');  /* vedi lo script in <head> */
  var timer;
  function indirizzo(){
    try{
      var u=new URL(location.href);
      if(q.value.trim())u.searchParams.set('q',q.value.trim()); else u.searchParams.delete('q');
      history.replaceState(history.state,'',u.pathname+u.search);
    }catch(e){}
  }
  function aggiorna(){ clearTimeout(timer); document.documentElement.classList.remove('cv-off'); mostra(q.value); risegna(); indirizzo(); }
  if(window.SC_LINGUA)indirizzo();
  q.addEventListener('input',function(){clearTimeout(timer); timer=setTimeout(aggiorna,120);});
  /* Invio chiude la tastiera del telefono: sotto c'è la spirale */
  q.addEventListener('keydown',function(e){if(e.key==='Enter'&&conto.querySelector('button')){conto.querySelector('button').click();return;} if(e.key==='Enter'&&matchMedia('(pointer: coarse)').matches)q.blur();});
  togli.addEventListener('click',function(){q.value=''; aggiorna(); q.focus();});
})();
