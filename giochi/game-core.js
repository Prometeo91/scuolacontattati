/* ============================================================
   GAME CORE — utility e chrome condivisi da TUTTI gli engine
   dei giochi (engine.js, journey-engine.js, rpg-engine.js,
   adv-engine.js). Va caricato prima dell'engine.
   Un bug corretto qui è corretto per tutti i giochi.

   Uso:  const C = window.GameCore(I);   // I = oggetto i18n {STR, makeT}
         C.onLangChange = function(){ ...re-render della schermata... };
         C.init(function(){ ...primo render... });
   ============================================================ */
(function(){
"use strict";
const LS_LANG="sc-lang", LS_THEME="sctema3";

/* La lingua può arrivare nel link (?lang=en dalle pagine inglesi, ?lang=it
   da quelle italiane): vale come scelta anche se il gioco si apre in una
   nuova scheda o da un link condiviso, dove il clic che la salvava non
   c'è. Poi si toglie dall'indirizzo: se si cambia lingua nel gioco e si
   ricarica, deve valere la scelta fatta lì. */
try{
  const u=new URL(location.href),q=u.searchParams.get("lang");
  if(q==="en"||q==="it"){
    localStorage.setItem(LS_LANG,q);
    u.searchParams.delete("lang");
    history.replaceState(history.state,"",u.pathname+u.search+u.hash);
  }
}catch(e){}

/* Service worker: i giochi visitati restano disponibili offline */
if('serviceWorker' in navigator){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('/sw.js').catch(()=>{});});
}

window.GameCore=function(I){
  /* storage sicuro: con i cookie bloccati localStorage lancia SecurityError */
  function lsGet(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function lsSet(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function getLang(){return lsGet(LS_LANG)==="en"?"en":"it";}
  const t=I.makeT(getLang);
  function L(o){if(!o)return"";const l=getLang();return o[l]!=null?o[l]:o.it;}
  function frag(h){const d=document.createElement("div");d.innerHTML=h.trim();return d.firstElementChild;}
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));}
  function nl2br(s){return esc(s).replace(/\n/g,"<br>");}
  let app;
  function mount(n){app.innerHTML="";app.appendChild(n);}

  /* ── Tema ── */
  function isLight(){return document.documentElement.getAttribute("data-theme")==="light";}
  const _soleSvg='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="10" cy="10" r="3.5"/><line x1="10" y1="2.5" x2="10" y2="4.5"/><line x1="10" y1="15.5" x2="10" y2="17.5"/><line x1="2.5" y1="10" x2="4.5" y2="10"/><line x1="15.5" y1="10" x2="17.5" y2="10"/><line x1="4.7" y1="4.7" x2="6.1" y2="6.1"/><line x1="13.9" y1="13.9" x2="15.3" y2="15.3"/><line x1="4.7" y1="15.3" x2="6.1" y2="13.9"/><line x1="13.9" y1="6.1" x2="15.3" y2="4.7"/></svg>';
  const _lunaSvg='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14.3 13.5A6.5 6.5 0 0 1 6.5 5.7 6.5 6.5 0 1 0 14.3 13.5z"/></svg>';
  function updateThemeBtn(){const btn=document.getElementById("themeToggle");if(!btn)return;const light=isLight();btn.querySelector(".ico").innerHTML=light?_lunaSvg:_soleSvg;const lbl=light?t("themeDark"):t("themeLight");btn.querySelector(".lbl").textContent=lbl;btn.setAttribute("aria-label",lbl);}
  function toggleTheme(){const meta=document.getElementById("metaThemeColor");if(isLight()){document.documentElement.removeAttribute("data-theme");lsSet(LS_THEME,"dark");if(meta)meta.content="#0d0b1a";}else{document.documentElement.setAttribute("data-theme","light");lsSet(LS_THEME,"light");if(meta)meta.content="#f5f0e8";}updateThemeBtn();}

  /* ── Rimandi al sito, nella lingua scelta ── */
  /* «Giochi» porta alla pagina dei giochi, che ha sostituito la sezione della home */
  function siteHref(hash){if(hash==="#giochi")return getLang()==="en"?"../en/giochi/":"../giochi/";return(getLang()==="en"?"../en/index.html":"../index.html")+hash;}
  /* riga in fondo alle schermate finali: chi arriva da un link condiviso trova la Scuola */
  function schoolNote(){
    const en=getLang()==="en";
    return frag(`<p class="school-note">${en?"These themes are studied on the path of the Scuola ContattaTi, in Bari.":"Questi temi si studiano nel percorso della Scuola ContattaTi, a Bari."}<br><a href="${siteHref("#insegnamenti")}">${en?"Discover the School's path":"Scopri il percorso della Scuola"}</a></p>`);
  }

  /* ── Lingua + intestazione pagina ── */
  function updateChrome(){
    const lang=getLang();
    document.querySelectorAll(".lang-pill button").forEach(b=>{const on=b.dataset.lang===lang;b.classList.toggle("active",on);b.setAttribute("aria-pressed",on?"true":"false");});
    document.getElementById("brandSchool").textContent=L(I.STR.school);
    const gl=document.getElementById("gamesLink");if(gl){gl.textContent=lang==="en"?"Games":"Giochi";gl.href=siteHref("#giochi");}
    const bl=document.getElementById("brandLink");if(bl){bl.setAttribute("title",L(I.STR.backToSite));bl.href=siteHref("");}
    updateThemeBtn();document.title=L(I.STR.gameTitle)+" · "+L(I.STR.school);
  }
  function setLang(lang){
    lsSet(LS_LANG,lang);document.documentElement.setAttribute("lang",lang);updateChrome();
    if(core.onLangChange)core.onLangChange();
  }

  const core={
    getLang,t,L,frag,esc,nl2br,mount,siteHref,schoolNote,
    onLangChange:null,
    init(firstRender){
      function boot(){
        app=document.getElementById("app");
        document.documentElement.setAttribute("lang",getLang());
        document.querySelectorAll(".lang-pill button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));
        const tt=document.getElementById("themeToggle");if(tt)tt.addEventListener("click",()=>{if(window.SC_TRAMONTO)SC_TRAMONTO(isLight(),toggleTheme);else toggleTheme();});
        updateChrome();
        firstRender();
      }
      /* I motori chiamano init come ultima istruzione, in fondo alla pagina: si parte
         subito, così l'emblema c'è già quando la pagina compare (passaggio.js) */
      if(document.readyState==="loading"&&!document.getElementById("app"))document.addEventListener("DOMContentLoaded",boot);else boot();
    }
  };
  return core;
};
})();
