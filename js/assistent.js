/* KI-Assistent für betreuerentlastung.de – Einbinden: <script src="js/assistent.js" defer></script> */
(function(){
"use strict";
if (window.__beAssistent) return; window.__beAssistent = true;
const API = "https://be-assistent.peter-luft.workers.dev/api/assist";
const CFG = {farbe:"#0a4db0", akzent:"#fdba74", titel:"Fragen zu Betreuerentlastung?",
  hallo:"Hallo! Ich bin der KI-Assistent von Betreuerentlastung. Fragen Sie mich zu Leistungen, Preisen, Ablauf, Testwoche und Datenschutz. Bitte keine Namen oder Daten Ihrer Betreuten eingeben.",
  fragen:["Was kostet eine Rechnungslegung?","Wie kann ich das testen?","Wie läuft ein Auftrag ab?","Wie ist das mit dem Datenschutz?"], ds:(location.pathname.includes("/leistungen/")?"../":"")+"datenschutz.html#ki-assistent"};
const css = `
.gha-knopf{position:fixed;right:16px;bottom:16px;z-index:9998;background:${CFG.farbe};color:#fff;border:0;border-radius:999px;padding:12px 16px;font:700 15px/1 system-ui,Arial,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25);cursor:pointer;display:flex;gap:8px;align-items:center}
.gha-knopf b{background:${CFG.akzent};color:#0B1F45;border-radius:999px;padding:2px 7px;font-size:11px}
.gha-fenster{position:fixed;right:16px;bottom:16px;z-index:9999;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 90px));background:#fff;border-radius:16px;box-shadow:0 18px 50px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden;font:15px/1.45 system-ui,Arial,sans-serif;color:#0B1F45}
.gha-fenster[hidden],.gha-knopf[hidden]{display:none}
.gha-kopf{background:${CFG.farbe};color:#fff;padding:12px 14px;display:flex;align-items:center;gap:8px}.gha-kopf strong{flex:1}.gha-kopf small{display:block;font-weight:400;opacity:.85;font-size:11px}
.gha-kopf button{background:none;border:0;color:#fff;font-size:22px;cursor:pointer;line-height:1}
.gha-verlauf{flex:1;overflow:auto;padding:12px;background:#F1F5F9;display:flex;flex-direction:column;gap:8px}
.gha-m{max-width:86%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}.gha-m.ki{background:#fff;border:1px solid #E2E8F0;align-self:flex-start;border-bottom-left-radius:4px}.gha-m.ki{position:relative;padding-right:38px}.gha-vor{position:absolute;right:6px;bottom:6px;width:28px;height:28px;border:0;border-radius:50%;background:#EEF2F7;cursor:pointer;font-size:14px;line-height:28px;padding:0}.gha-vor.an{background:#FDE7D8}.gha-auto{background:transparent;border:0;font-size:18px;cursor:pointer;margin-left:auto;color:inherit}.gha-m.du{background:${CFG.farbe};color:#fff;align-self:flex-end;border-bottom-right-radius:4px}
.gha-m a{color:inherit;text-decoration:underline}.gha-tippt{opacity:.6;font-style:italic}
.gha-chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px;background:#F1F5F9}.gha-chips button{border:1px solid ${CFG.farbe};color:${CFG.farbe};background:#fff;border-radius:999px;padding:5px 10px;font-size:13px;cursor:pointer}
.gha-form{display:flex;gap:6px;padding:10px;border-top:1px solid #E2E8F0}.gha-form textarea{flex:1;resize:none;border:1px solid #CBD5E1;border-radius:10px;padding:9px 10px;font:inherit;height:42px;max-height:110px}
.gha-form button{background:${CFG.farbe};color:#fff;border:0;border-radius:10px;padding:0 14px;font-weight:700;cursor:pointer}
.gha-fuss{font-size:11px;color:#64748B;padding:0 12px 8px}.gha-fuss a{color:#64748B}
@media print{.gha-knopf,.gha-fenster{display:none!important}}`;
const st = document.createElement("style"); st.textContent = css; document.head.append(st);
const knopf = document.createElement("button"); knopf.type = "button"; knopf.className = "gha-knopf"; knopf.setAttribute("aria-label", "KI-Assistent öffnen"); knopf.innerHTML = "💬 Fragen? <b>KI</b>";
const win = document.createElement("div"); win.className = "gha-fenster"; win.hidden = true; win.setAttribute("role", "dialog"); win.setAttribute("aria-label", CFG.titel);
win.innerHTML = `<div class="gha-kopf"><span>🤖</span><strong>${CFG.titel}<small>KI-Assistent · automatische Antworten, ohne Gewähr</small></strong><button type="button" class="gha-auto" aria-label="Antworten automatisch vorlesen" title="Antworten automatisch vorlesen">🔈</button><button type="button" aria-label="Schließen">×</button></div>
<div class="gha-verlauf" aria-live="polite"></div><div class="gha-chips"></div>
<form class="gha-form"><textarea rows="1" maxlength="1000" placeholder="Ihre Frage …" aria-label="Frage"></textarea><button type="submit" aria-label="Senden">➤</button></form>
<div class="gha-fuss">Antworten erstellt eine KI und können Fehler enthalten – keine Rechtsberatung. Bitte keine Daten von Betreuten eingeben. <a href="${CFG.ds}" target="_blank" rel="noopener">Datenschutz</a></div>`;
function einbauen(){ if (!knopf.isConnected) document.body.append(knopf, win); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", einbauen); else einbauen();
const verlauf = win.querySelector(".gha-verlauf"), chips = win.querySelector(".gha-chips"), form = win.querySelector("form"), ta = form.querySelector("textarea");
let msgs = []; try { msgs = JSON.parse(sessionStorage.getItem("be-assistent") || "[]"); } catch(e){}
const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function md(t){ let h = esc(t); const mails = []; h = h.replace(/[\w.+-]+@[\w-]+\.[\w.]*\w/g, m => { mails.push(m); return "\u0000" + (mails.length - 1) + "\u0000"; });
  h = h.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|\n)[-*] /g, "$1• ");
  h = h.replace(/(https?:\/\/[^\s<)]+|(?:www\.)?betreuerentlastung\.de(?:\/[^\s<),]*)?)/g, m => { const c = m.replace(/[.,]$/, ""); const u = c.startsWith("http") ? c : "https://" + c; return `<a href="${u}" target="_blank" rel="noopener">${c}</a>` + m.slice(c.length); });
  return h.replace(/\u0000(\d+)\u0000/g, (_, i) => `<a href="mailto:${mails[i]}">${mails[i]}</a>`); }
function vorlesen(text, knopf){ if (!("speechSynthesis" in window)) return; const an = knopf && knopf.classList.contains("an"); speechSynthesis.cancel(); document.querySelectorAll(".gha-vor.an").forEach(b => { b.classList.remove("an"); b.textContent = "🔊"; }); if (an) return;
  const u = new SpeechSynthesisUtterance(String(text).replace(/[*_#>`]/g, "").replace(/https?:\/\/\S+/g, "")); u.lang = "de-DE"; u.rate = .98;
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith("de")); const v = vs.find(v => /natural|online|neural/i.test(v.name)) || vs[0]; if (v) u.voice = v;
  if (knopf) { knopf.classList.add("an"); knopf.textContent = "⏹"; u.onend = u.onerror = () => { knopf.classList.remove("an"); knopf.textContent = "🔊"; }; }
  speechSynthesis.speak(u); }
function bubble(role, text){ const d = document.createElement("div"); d.className = "gha-m " + (role === "user" ? "du" : "ki"); d.innerHTML = role === "user" ? esc(text) : md(text);
  if (role !== "user" && text && text !== "…" && "speechSynthesis" in window) { const b = document.createElement("button"); b.type = "button"; b.className = "gha-vor"; b.textContent = "🔊"; b.title = "Vorlesen"; b.setAttribute("aria-label", "Antwort vorlesen"); b.onclick = () => vorlesen(text, b); d.append(b); }
  verlauf.append(d); verlauf.scrollTop = verlauf.scrollHeight; return d; }
function render(){ verlauf.innerHTML = ""; bubble("assistant", CFG.hallo); msgs.forEach(m => bubble(m.role, m.content));
  chips.innerHTML = ""; if (!msgs.length) CFG.fragen.forEach(f => { const b = document.createElement("button"); b.type = "button"; b.textContent = f; b.onclick = () => senden(f); chips.append(b); }); }
let busy = false;
async function senden(text){
  text = (text || "").trim(); if (!text || busy) return; busy = true; ta.value = "";
  msgs.push({role:"user", content:text}); render(); const t = bubble("assistant", "…"); t.classList.add("gha-tippt"); t.textContent = "schreibt …";
  let a; try { const r = await fetch(API, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({messages: msgs.slice(-8)})}); const j = await r.json(); a = j.antwort || j.fehler || "Das hat leider nicht geklappt."; }
  catch(e){ a = "Keine Verbindung zum Assistenten. Schreiben Sie gern an info@betreuerentlastung.de oder rufen Sie an: 03683 6539243."; }
  msgs.push({role:"assistant", content:a}); try { sessionStorage.setItem("be-assistent", JSON.stringify(msgs.slice(-20))); } catch(e){}
  busy = false; render();
  let auto = false; try { auto = localStorage.getItem("be-vorlesen") === "1"; } catch(e){}
  if (auto) { const bs = verlauf.querySelectorAll(".gha-vor"); vorlesen(a, bs[bs.length - 1]); }
}
window.beAssistentOeffnen = () => { win.hidden = false; knopf.hidden = true; render(); setTimeout(() => ta.focus(), 50); };
knopf.onclick = window.beAssistentOeffnen;
(function(){ const a = win.querySelector(".gha-auto"); if (!("speechSynthesis" in window)) { a.hidden = true; return; } const setz = on => { a.textContent = on ? "🔊" : "🔈"; a.classList.toggle("an", on); a.title = on ? "Automatisch vorlesen: an" : "Automatisch vorlesen: aus"; };
  let on = false; try { on = localStorage.getItem("be-vorlesen") === "1"; } catch(e){} setz(on);
  a.onclick = () => { on = !on; try { localStorage.setItem("be-vorlesen", on ? "1" : "0"); } catch(e){} setz(on); if (!on) speechSynthesis.cancel(); }; })();
win.querySelector(".gha-kopf button:last-child").onclick = () => { win.hidden = true; knopf.hidden = false; if ("speechSynthesis" in window) speechSynthesis.cancel(); };
form.onsubmit = e => { e.preventDefault(); senden(ta.value); };
ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); senden(ta.value); } });
})();
