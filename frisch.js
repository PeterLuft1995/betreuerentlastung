/* Auffrischung Dezember 2026: Bewegung beim Scrollen. Ohne JavaScript bleibt alles sichtbar. */
(function(){"use strict";
if(window.__frisch||!("IntersectionObserver"in window))return;window.__frisch=1;
var d=document,H=d.documentElement,ruhig=matchMedia("(prefers-reduced-motion:reduce)").matches;
function start(){
 if(ruhig)return;H.classList.add("fr-js");
 var h=d.querySelector("h1");
 if(h&&!h.querySelector(".fr-w")){var n=0;(function geh(k){[].slice.call(k.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.data.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}var s=d.createElement("span");s.className="fr-w";s.style.setProperty("--i",Math.min(n++,14));s.textContent=w;f.append(s)});k.replaceChild(f,c)}else if(c.nodeType===1&&c.tagName!=="BR")geh(c)})})(h);setTimeout(function(){h.querySelectorAll('.fr-w').forEach(function(s){s.replaceWith(s.textContent)});h.normalize()},2600)}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);t.classList.add("fr-da");setTimeout(function(){t.classList.remove("fr-ein","fr-da","fr-li","fr-re","fr-gr");if(t.dataset.fh)t.classList.add("fr-hub")},1700)})},{rootMargin:"99999px 0px 14% 0px"});
 var KARTEN=".card,.price,.step,.tile,.pcard,.topic-card,.value-card,.calc-card,.rcard,.gn-story,.ref";
 var REST="section h2,section .lead,.section-head p,.extras,.calc,.cmp-wrap,.trustgrid>*,.about,.ribbon,.faq>div,.faq-item,.mrab,.gn-energy-box,.quiz-widget,.refchart,.reel";
 function rein(w){var zahl=new Map();
  w.querySelectorAll(KARTEN+","+REST).forEach(function(e){if(e.dataset.fr||e.closest(".hero,header,footer,form,dialog,[hidden]")||(e.parentElement&&e.parentElement.closest(".fr-ein")))return;e.dataset.fr=1;
   if(e.getBoundingClientRect().top<innerHeight*.8&&scrollY<10&&!e.closest(".fr-immer"))return;
   var i=zahl.get(e.parentElement)||0;zahl.set(e.parentElement,i+1);var k=e.matches(KARTEN);e.style.setProperty("--fi",k?i%4:0);
   e.classList.add("fr-ein");if(k){e.dataset.fh=1;var j=i%4;e.classList.add(j===0?"fr-li":j===3?"fr-re":"fr-gr")}else if(e.tagName==="H2")e.classList.add("fr-li");io.observe(e)})}
 rein(d);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(x){if(x.nodeType===1&&x.parentElement&&!x.closest(".fr-w"))rein(x.parentElement)})})}).observe(d.querySelector("main")||d.body,{childList:true,subtree:true});
 var w=d.createElement("div");w.className="fr-weg";w.setAttribute("aria-hidden","true");d.body.append(w);var tief=[].slice.call(d.querySelectorAll("[data-fr-tief]")),an=0;
 function mal(){an=0;var y=scrollY,m=H.scrollHeight-innerHeight;w.style.transform="scaleX("+(m>0?Math.min(1,y/m):0)+")";if(y<innerHeight*1.3)tief.forEach(function(g){g.style.transform="translateY("+(y*g.dataset.frTief).toFixed(1)+"px)"})}
 addEventListener("scroll",function(){if(!an)an=requestAnimationFrame(mal)},{passive:true});mal();
 addEventListener("beforeprint",function(){d.querySelectorAll(".fr-ein").forEach(function(e){e.classList.add("fr-da")})});
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})();
