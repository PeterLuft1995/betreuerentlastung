/* Betreuerentlastung – Mini-Angebot im Auftragszettel (31.12.2026).
   Liest die angetippten Stapel, zeigt Einzelpreise, Summe und das passende Abo. */
(function(){"use strict";
var sz=document.getElementById("szene3d");if(!sz)return;
var hz=sz.querySelector(".hz");if(!hz)return;
var L={
 rl:{n:"Rechnungslegung mit Belegverzeichnis",p:129,m:12},
 jb:{n:"Jahresbericht-Entwurf",p:69,m:6},
 vv:{n:"Vermögensverzeichnis mit Anfangsbericht",p:119,m:6},
 an:{n:"Antrag mit Anlagen",p:49,m:3},
 br:{n:"Anschreiben an eine Stelle",p:19,m:1},
 vg:{n:"Vergütungsantrag",p:19,m:1}
};
var REIHE=["rl","jb","vv","an","br","vg"];
var ABO={1:25,2:32},BASIS_VS={1:12,2:15},BASIS_OHNE={1:5,2:6};
var css=document.createElement("style");
css.textContent=
"@media(min-width:1081px){.sz .hg{grid-template-columns:236px minmax(0,1fr) 300px!important}}"+
".sz .hz li .ap{margin-left:auto;white-space:nowrap;font-weight:700;color:#0e4a3a;font-variant-numeric:tabular-nums}"+
".sz .hz li .ap+b{margin-left:8px}"+
".ang{margin-top:10px;border-top:2px solid #0e4a3a;padding-top:10px;font-size:14px;color:#10192b}"+
".ang .z{display:flex;justify-content:space-between;gap:10px;padding:2px 0}"+
".ang .z.s{font-size:17px;font-weight:800;color:#0e4a3a}"+
".ang .z.r{color:#1e8a5d;font-weight:700}"+
".ang .abo{margin-top:10px;background:#eef4ea;border:1.5px solid #9fc4a9;border-radius:12px;padding:10px 12px}"+
".ang .abo b{color:#0e4a3a}"+
".ang .abo small{display:block;color:#56657e;margin-top:3px;line-height:1.35}"+
".ang .k{font-size:12px;color:#56657e;margin:8px 0 0;line-height:1.35}"+
".sz .hz .ang a{margin-top:10px}"+
".ang .z span:last-child{font-variant-numeric:tabular-nums;white-space:nowrap}"+
"@keyframes angein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"+
".ang{animation:angein .35s ease}"+
"@media(prefers-reduced-motion:reduce){.ang{animation:none}}";
document.head.appendChild(css);
var box=document.createElement("div");box.className="ang";box.hidden=true;box.setAttribute("aria-live","polite");
hz.appendChild(box);
function eur(x){return x.toLocaleString("de-DE")+" €"}
function stufe(){var b=document.querySelector(".stufen button.on");return b&&b.dataset.s==="2"?2:1}
function gewaehlt(){return REIHE.filter(function(k){var b=sz.querySelector('.hk [data-k="'+k+'"]');return b&&b.getAttribute("aria-pressed")==="true"})}
function preiseInListe(){
 hz.querySelectorAll("ul li[data-z]").forEach(function(li){
  var k=li.dataset.z;if(!L[k]||li.querySelector(".ap"))return;
  var s=document.createElement("span");s.className="ap";s.textContent=eur(L[k].p);
  var b=li.querySelector("b");li.insertBefore(s,b||null);
 });
}
function mal(){
 preiseInListe();
 var g=gewaehlt();
 if(!g.length){box.hidden=true;box.innerHTML="";return}
 var summe=0;g.forEach(function(k){summe+=L[k].p});
 var paket=g.indexOf("rl")>-1&&g.indexOf("jb")>-1?29:0;
 var mon=Math.max.apply(null,g.map(function(k){return L[k].m}));
 var st=stufe(),je=ABO[st],aboSumme=je*mon;
 var monText=mon===1?"1 Monat":mon+" Monaten";
 var h='<div class="z"><span>Einzelpreise zusammen</span><span>'+eur(summe)+'</span></div>';
 if(paket)h+='<div class="z r"><span>Paketpreis RL + Jahresbericht</span><span>− '+eur(paket)+'</span></div>';
 h+='<div class="z s"><span>Ihr Angebot je Betreutem</span><span>'+eur(summe-paket)+'</span></div>';
 h+='<div class="abo">Oder im <b>Abo Rundum</b>: ab <b>'+monText+'</b> für <b>'+eur(aboSumme)+'</b> je Akte ('+eur(je)+' im Monat, Stufe '+st+')'+
   '<small>'+(mon===12?'Bei 12 Monaten ist alles enthalten. Die Rechnungslegung gibt es im Abo nur mit 12 Monaten.':'Damit ist Ihre Auswahl freigeschaltet.')+'</small></div>';
 var nurBasis=g.every(function(k){return k==="rl"||k==="jb"||k==="vg"});
 if(nurBasis){var mitVS=g.indexOf("rl")>-1,bj=(mitVS?BASIS_VS:BASIS_OHNE)[st];
  h+='<div class="abo">Am günstigsten im <b>Abo Basis</b> '+(mitVS?'mit':'ohne')+' Vermögenssorge: <b>'+eur(bj*12)+'</b> im Jahr je Akte ('+eur(bj)+' im Monat, 12 Monate)'+
   '<small>Enthält '+(mitVS?'Rechnungslegung, ':'')+'Jahresbericht und alle Vergütungsanträge – Laufzeit immer 12 Monate.</small></div>'}
 h+='<p class="k">Unverbindlich, Endpreise (§ 19 UStG), unter Vorbehalt. Jedes weitere Konto bei der Rechnungslegung + 15 €.</p>';
 h+='<a href="#kontakt" class="ang-los">Dieses Angebot anfragen</a>';
 box.innerHTML=h;box.hidden=false;
 box.querySelector(".ang-los").addEventListener("click",function(){
  var f=document.getElementById("anfrage");if(!f)return;
  var t=f.querySelector('textarea[name="Nachricht"]'),sel=f.querySelector('select[name="Leistung"]');
  var zeilen=g.map(function(k){return "– "+L[k].n+" ("+eur(L[k].p)+")"});
  if(t)t.value="Angebot aus dem Auftragszettel (Stufe "+st+"):\n"+zeilen.join("\n")+(paket?"\n– Paketpreis RL + Jahresbericht (− "+eur(paket)+")":"")+"\nSumme je Betreutem: "+eur(summe-paket)+"\nAlternative: Abo Rundum ab "+monText+" für "+eur(aboSumme)+" je Akte.\n";
  if(sel&&mon===12&&g.length>=4){for(var i=0;i<sel.options.length;i++)if(/Rundum/.test(sel.options[i].text))sel.selectedIndex=i}
  else if(sel&&g.length===1){for(var j=0;j<sel.options.length;j++)if(sel.options[j].text.indexOf(L[g[0]].n.split(" ")[0])===0)sel.selectedIndex=j}
 });
}
new MutationObserver(mal).observe(hz.querySelector("ul")||hz,{childList:true,subtree:true});
sz.querySelectorAll(".hk [data-k]").forEach(function(b){new MutationObserver(mal).observe(b,{attributes:true,attributeFilter:["aria-pressed"]})});
document.querySelectorAll(".stufen button").forEach(function(b){b.addEventListener("click",function(){setTimeout(mal,0)})});
mal();
})();
