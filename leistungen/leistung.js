/* Leistungsseiten betreuerentlastung.de – Muster live anpassen (alle Daten erfunden) */
(function(){
"use strict";
const $ = s => document.querySelector(s), L = document.body.dataset.l, out = $("#muster");
if (!out) return;
const v = id => { const e = document.getElementById(id); if (!e) return ""; return e.type === "checkbox" ? e.checked : e.value; };
const eur = n => n.toLocaleString("de-DE", {minimumFractionDigits:2, maximumFractionDigits:2}) + " €";
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"})[c]);
const heute = "15.01.2027";
const B = {name:"Max Mustermann", geb:"01.04.1951", az:"3 XVII 123/24", gericht:"Amtsgericht Musterstadt – Betreuungsgericht", gAdr:"Gerichtsplatz 1, 12345 Musterstadt", adr:"Lindenweg 7, 12345 Musterstadt"};
function absender(){ return esc(v("c-name") || "Petra Beispiel") + " · Berufsbetreuerin · " + esc(v("c-anschrift") || "Musterstraße 1, 12345 Musterstadt"); }
function kopf(empf, extra){ return '<div class="absender">' + absender() + '</div><div class="kopf"><div>' + empf + '</div><div class="rechts">' + (extra || "") + "Musterstadt, " + heute + "</div></div>"; }
function gerichtKopf(){ return kopf(B.gericht.replace(" – ", "<br>") + "<br>" + B.gAdr, "Az.: " + B.az + "<br>"); }
function unterschrift(){ const n = esc(v("c-name") || "Petra Beispiel");
  return '<div class="unterschrift">' + (v("c-sig") ? '<div class="sig">' + n + "</div>" : '<div style="height:34px"></div>') + '<div class="linie">' + n + ", Berufsbetreuerin" + (v("c-sig") ? " (Unterschrift eingesetzt)" : "") + "</div></div>"; }
function fuss(extra){ const f = v("c-format"); return '<div class="fuss">Muster mit erfundenen Daten · Lieferung als ' + (f === "pdf" ? "PDF" : f === "word" ? "Word-Datei (.docx)" : "Word-Datei und PDF") + (extra ? " · " + extra : "") + "</div>"; }
const betr = () => "Betreuungssache " + B.name + ", geb. " + B.geb;

/* ---------- Rechnungslegung ---------- */
const RL_EIN = [["Altersrente DRV", 9861.60], ["Pflegegeld Pflegekasse (Pflegegrad 2)", 4164.00], ["Wohngeld", 2400.00], ["Erstattung Krankenkasse", 59.20]];
const RL_AUS = [["Miete inkl. Nebenkosten", 6600.00], ["Lebensmittel und Einkäufe (Karte)", 3200.00], ["Barauszahlungen an den Betreuten", 2400.00], ["Pflegedienst (Eigenanteil)", 1380.00], ["Strom (Abschläge)", 1032.00], ["Telefon und Internet", 359.88], ["Versicherungen", 186.40], ["Zuzahlungen Apotheke", 96.50], ["Sonstiges (Kleidung, Friseur u. a.)", 540.00]];
const RL_BUCH = [["02.01.", "Miete Januar – Wohnbau Musterstadt", -550.00], ["02.01.", "Strom-Abschlag Stadtwerke", -86.00], ["03.01.", "Barauszahlung an Herrn Mustermann", -200.00], ["15.01.", "Pflegedienst Sonnenschein – Eigenanteil", -115.00], ["30.01.", "Altersrente DRV", 821.80], ["30.01.", "Pflegegeld Pflegekasse", 347.00], ["31.01.", "Wohngeld Landkreis", 200.00], ["04.02.", "Einkauf Supermarkt (Karte)", -61.34], ["12.02.", "Zuzahlung Apotheke", -10.00], ["20.02.", "Erstattung Krankenkasse", 59.20]];
function rl(){
  const zr = v("rl-zr") === "jahr" ? ["01.01.2026", "31.12.2026"] : ["01.07.2025", "30.06.2026"], anf = 4812.36;
  const sE = RL_EIN.reduce((a, b) => a + b[1], 0), sA = RL_AUS.reduce((a, b) => a + b[1], 0), end = anf + sE - sA;
  const bn = i => v("rl-nr") === "konto" ? "K1-" + String(i).padStart(3, "0") : "B-" + String(i).padStart(3, "0");
  let h = gerichtKopf() + '<div class="betreff">' + betr() + "<br>Rechnungslegung nach § 1865 BGB für die Zeit vom " + zr[0] + " bis " + zr[1] + "</div>";
  h += "<h4>1. Übersicht</h4><table><tr><th>Position</th><th class='z'>Betrag</th></tr><tr><td>Anfangsbestand am " + zr[0] + "</td><td class='z'>" + eur(anf) + "</td></tr><tr><td>+ Einnahmen</td><td class='z'>" + eur(sE) + "</td></tr><tr><td>– Ausgaben</td><td class='z'>" + eur(sA) + "</td></tr><tr class='summe'><td>Endbestand am " + zr[1] + "</td><td class='z'>" + eur(end) + "</td></tr></table>";
  if (v("rl-konten")) h += "<h4>2. Kontenübersicht</h4><table><tr><th>Konto</th><th class='z'>Anfang</th><th class='z'>Ende</th><th>Nachweis</th></tr><tr><td>Girokonto Sparkasse Musterstadt (…4711)</td><td class='z'>" + eur(anf) + "</td><td class='z'>" + eur(end) + "</td><td>Kontoauszüge " + bn(1) + " bis " + bn(214) + "</td></tr></table>";
  const n = v("rl-konten") ? 3 : 2;
  if (v("rl-glied") === "chrono"){
    h += "<h4>" + n + ". Einnahmen und Ausgaben (zeitlich geordnet)</h4><table><tr><th>Datum</th><th>Buchung</th><th class='z'>Betrag</th><th>Beleg</th></tr>";
    RL_BUCH.forEach((b, i) => h += "<tr><td>" + b[0] + "</td><td>" + b[1] + "</td><td class='z'>" + eur(b[2]) + "</td><td>" + bn(i + 1) + "</td></tr>");
    h += "<tr><td colspan='4' style='text-align:center;color:#666'>… weitere 204 Buchungen bis " + zr[1] + "</td></tr></table>";
  } else {
    h += "<h4>" + n + ". Einnahmen nach Art</h4><table><tr><th>Art</th><th class='z'>Betrag</th><th>Belege</th></tr>";
    RL_EIN.forEach((e, i) => h += "<tr><td>" + e[0] + "</td><td class='z'>" + eur(e[1]) + "</td><td>" + bn(5 + i * 12) + " ff.</td></tr>");
    h += "<tr class='summe'><td>Summe Einnahmen</td><td class='z'>" + eur(sE) + "</td><td></td></tr></table><h4>" + (n + 1) + ". Ausgaben nach Art</h4><table><tr><th>Art</th><th class='z'>Betrag</th><th>Belege</th></tr>";
    RL_AUS.forEach((e, i) => h += "<tr><td>" + e[0] + "</td><td class='z'>" + eur(e[1]) + "</td><td>" + bn(1 + i * 9) + " ff.</td></tr>");
    h += "<tr class='summe'><td>Summe Ausgaben</td><td class='z'>" + eur(sA) + "</td><td></td></tr></table>";
  }
  if (v("rl-bar")) h += "<p><b>Bargeld:</b> Die 24 Barauszahlungen (zusammen " + eur(2400) + ") sind auf einem Gesamtbeleg für den Berichtszeitraum aufgeführt und von Herrn Mustermann abgezeichnet (Beleg " + bn(215) + ").</p>";
  h += "<p>Der Endbestand stimmt mit dem Kontoauszug vom " + zr[1] + " überein. Die Belege sind nach " + (v("rl-nr") === "konto" ? "Konto und Auszug" : "fortlaufender Nummer") + " geordnet beigefügt.</p>";
  return h + unterschrift() + fuss("Anlagen: Belegverzeichnis, Kontoauszüge" + (v("rl-bar") ? ", Gesamtbeleg Bargeld" : ""));
}

/* ---------- Jahresbericht ---------- */
function jb(){
  const ich = v("jb-pers") === "ich", st = v("jb-stil") === "stich", wir = (a, b) => ich ? a : b;
  const absatz = (lang, kurz) => st ? "<ul>" + kurz.map(x => "<li>" + x + "</li>").join("") + "</ul>" : "<p>" + lang + "</p>";
  let h = gerichtKopf() + '<div class="betreff">' + betr() + "<br>Jahresbericht nach § 1863 Abs. 3 BGB für die Zeit vom 01.07.2025 bis 30.06.2026</div>";
  h += "<h4>1. Persönliche Kontakte</h4>" + absatz(wir("Ich habe Herrn Mustermann im Berichtszeitraum sechsmal persönlich in seiner Wohnung besucht, zuletzt am 12.06.2026. Dazu kamen 14 Telefonate.", "Im Berichtszeitraum fanden sechs persönliche Besuche in der Wohnung des Betreuten statt, zuletzt am 12.06.2026, sowie 14 Telefonate."), ["6 persönliche Besuche in der Wohnung, zuletzt 12.06.2026", "14 Telefonate"]);
  h += "<h4>2. Persönliche und gesundheitliche Situation</h4>" + absatz("Herr Mustermann lebt weiterhin allein in seiner Mietwohnung. Der Pflegedienst kommt zweimal täglich. Seit März 2026 ist Pflegegrad 2 anerkannt. Die Mobilität hat leicht abgenommen; ein Rollator wurde verordnet.", ["lebt allein in der Mietwohnung", "Pflegedienst 2× täglich", "Pflegegrad 2 seit 03/2026", "Rollator verordnet"]);
  if (v("jb-kreise")){
    h += "<h4>3. Erledigte Angelegenheiten je Aufgabenkreis</h4><h5>Vermögenssorge</h5>" + absatz("Die laufenden Zahlungen wurden pünktlich geleistet. Wohngeld wurde weiterbewilligt. Schulden bestehen keine.", ["Zahlungen pünktlich", "Wohngeld weiterbewilligt", "keine Schulden"]);
    h += "<h5>Gesundheitssorge</h5>" + absatz(wir("Ich habe den Antrag auf Pflegegrad gestellt und die Begutachtung begleitet. Die Zuzahlungsbefreiung für 2026 liegt vor.", "Der Antrag auf Pflegegrad wurde gestellt, die Begutachtung begleitet. Die Zuzahlungsbefreiung 2026 liegt vor."), ["Pflegegrad beantragt, Begutachtung begleitet", "Zuzahlungsbefreiung 2026"]);
    h += "<h5>Vertretung gegenüber Behörden</h5>" + absatz("Die Befreiung vom Rundfunkbeitrag wurde verlängert.", ["Rundfunkbeitrag-Befreiung verlängert"]);
  }
  let n = v("jb-kreise") ? 4 : 3;
  if (v("jb-wunsch")) h += "<h4>" + (n++) + ". Wünsche des Betreuten</h4>" + absatz("Herr Mustermann möchte so lange wie möglich in seiner Wohnung bleiben. Er wünscht sich einen Platz in der Tagespflege an zwei Tagen pro Woche.", ["möchte in der Wohnung bleiben", "wünscht Tagespflege an 2 Tagen/Woche"]);
  if (v("jb-ausblick")) h += "<h4>" + (n++) + ". Ausblick und Erforderlichkeit</h4>" + absatz(wir("Die Betreuung ist im bisherigen Umfang weiter erforderlich. Im nächsten Jahr werde ich die Tagespflege beantragen.", "Die Betreuung ist im bisherigen Umfang weiter erforderlich. Für das nächste Jahr ist die Beantragung der Tagespflege geplant."), ["Betreuung weiter erforderlich, Umfang unverändert", "geplant: Antrag Tagespflege"]);
  return h + unterschrift() + fuss(st ? "Stichpunkt-Fassung" : "ausführliche Fassung");
}

/* ---------- Vermögensverzeichnis ---------- */
function vv(){
  const d = v("vv-tag") ? v("vv-tag").split("-").reverse().join(".") : "01.10.2026";
  const k = [["Girokonto Sparkasse Musterstadt (…4711)", 1243.17], ["Sparbuch Volksbank Musterstadt", 3050.00], ["Bargeld beim Betreuten (lt. Angabe)", 60.00]], sk = k.reduce((a, b) => a + b[1], 0);
  const s = [["Stromnachzahlung Stadtwerke", 312.40], ["Ratenkredit Musterbank (Restschuld)", 2150.00]], ss = s.reduce((a, b) => a + b[1], 0);
  let h = gerichtKopf() + '<div class="betreff">' + betr() + "<br>Vermögensverzeichnis nach § 1835 BGB zum Stichtag " + d + "</div>";
  const tab = (titel, rows, sum) => v("vv-form") === "liste" ? "<h4>" + titel + "</h4><ul>" + rows.map(r => "<li>" + r[0] + ": <b>" + eur(r[1]) + "</b></li>").join("") + "</ul><p><b>Summe: " + eur(sum) + "</b></p>" : "<h4>" + titel + "</h4><table><tr><th>Bezeichnung</th><th class='z'>Wert am " + d + "</th></tr>" + rows.map(r => "<tr><td>" + r[0] + "</td><td class='z'>" + eur(r[1]) + "</td></tr>").join("") + "<tr class='summe'><td>Summe</td><td class='z'>" + eur(sum) + "</td></tr></table>";
  h += tab("1. Guthaben und Bargeld", k, sk) + "<h4>2. Sachwerte</h4><p>Hausrat ohne nennenswerten Verkehrswert. Kein Grundbesitz, kein Fahrzeug.</p>";
  let n = 3;
  if (v("vv-schuld")) h += tab((n++) + ". Verbindlichkeiten", s, ss);
  if (v("vv-ein")) h += "<h4>" + (n++) + ". Regelmäßige Einkünfte (monatlich)</h4><table><tr><th>Art</th><th class='z'>Betrag</th></tr><tr><td>Altersrente DRV</td><td class='z'>" + eur(821.80) + "</td></tr><tr><td>Wohngeld</td><td class='z'>" + eur(200) + "</td></tr></table>";
  h += "<h4>" + (n++) + ". Ergebnis</h4><p>Reinvermögen am Stichtag: <b>" + eur(v("vv-schuld") ? sk - ss : sk) + "</b>" + (v("vv-schuld") ? " (Guthaben " + eur(sk) + " abzüglich Verbindlichkeiten " + eur(ss) + ")" : "") + ".</p>";
  if (v("vv-ab")) h += "<h4>Anfangsbericht (§ 1863 Abs. 1 BGB)</h4><p>Bei Übernahme der Betreuung lebte Herr Mustermann allein, die Post war seit Monaten ungeöffnet. Vorrangig waren die Sicherung der Wohnung, die Klärung der Stromschuld und der Antrag auf Wohngeld. Ziel ist, dass Herr Mustermann mit Unterstützung des Pflegedienstes in seiner Wohnung bleiben kann – so wünscht er es sich.</p>";
  return h + unterschrift() + fuss("Anlagen: Kontoauszüge zum Stichtag");
}

/* ---------- Anträge ---------- */
const ANT = {
  wbg: {an:"Landratsamt Musterkreis<br>Sozialamt – Grundsicherung<br>Amtsstraße 3<br>12345 Musterstadt", z:"Ihr Zeichen: GS-4711", b:"Weiterbewilligungsantrag Grundsicherung im Alter (SGB XII) für " + "Max Mustermann, geb. 01.04.1951", t:"der Bewilligungszeitraum endet am 31.03.2027. Für Herrn Mustermann beantrage ich die Weiterbewilligung der Grundsicherung im Alter ab dem 01.04.2027. Die Verhältnisse haben sich gegenüber dem letzten Antrag nur bei der Rente geändert (Rentenanpassung zum 01.07.2026).", a:["Weiterbewilligungsantrag (Vordruck) – ausgefüllt", "Kontoauszüge der letzten 3 Monate", "Rentenanpassungsmitteilung 2026", "Mietbescheinigung / Nebenkostenabrechnung", "Betreuerausweis"]},
  wg: {an:"Stadt Musterstadt<br>Wohngeldstelle<br>Rathausplatz 1<br>12345 Musterstadt", z:"Wohngeld-Nr. W-2024-0815", b:"Weiterleistungsantrag Wohngeld (Mietzuschuss) für Max Mustermann, geb. 01.04.1951", t:"für Herrn Mustermann beantrage ich die Weiterleistung des Wohngelds ab dem 01.03.2027. Die Miete ist unverändert, die Rente hat sich zum 01.07.2026 erhöht.", a:["Weiterleistungsantrag (Vordruck) – ausgefüllt", "Rentenanpassungsmitteilung 2026", "Mietbescheinigung des Vermieters", "Betreuerausweis"]},
  hzp: {an:"Landratsamt Musterkreis<br>Sozialamt – Hilfe zur Pflege<br>Amtsstraße 3<br>12345 Musterstadt", z:"", b:"Antrag auf Hilfe zur Pflege (§§ 61 ff. SGB XII) für Max Mustermann, geb. 01.04.1951", t:"Herr Mustermann ist seit März 2026 in Pflegegrad 2 eingestuft. Die Kosten des Pflegedienstes übersteigen die Leistungen der Pflegekasse; Einkommen und Vermögen reichen zur Deckung nicht aus. Ich beantrage daher Hilfe zur Pflege ab Antragseingang.", a:["Antrag (Vordruck) mit Anlage Einkommen und Vermögen", "Bescheid der Pflegekasse über Pflegegrad 2", "Kostenvoranschlag Pflegedienst", "Kontoauszüge der letzten 3 Monate", "Betreuerausweis"]},
  rf: {an:"ARD ZDF Deutschlandradio<br>Beitragsservice<br>50656 Köln", z:"Beitragsnummer 123 456 789", b:"Antrag auf Befreiung von der Rundfunkbeitragspflicht – Max Mustermann, geb. 01.04.1951", t:"Herr Mustermann bezieht Grundsicherung im Alter. Ich beantrage die Befreiung von der Rundfunkbeitragspflicht für die Dauer des Leistungsbezugs. Der Bescheid ist beigefügt.", a:["Bescheid über Grundsicherung (Kopie)", "Betreuerausweis"]}
};
function antrag(){
  const a = ANT[v("an-art")] || ANT.wbg, wege = {email:"per E-Mail", ebo:"über das elektronische Bürger- und Organisationenpostfach (eBO)", fax:"per Fax"};
  let h = kopf(a.an, (a.z ? a.z + "<br>" : "")) + '<div class="betreff">' + a.b + "</div><p>Sehr geehrte Damen und Herren,</p><p>als gerichtlich bestellte Betreuerin (Amtsgericht Musterstadt, Az. " + B.az + ") vertrete ich Herrn Mustermann in diesem Bereich. " + a.t + "</p>";
  if (v("an-frist")) h += "<p>Bitte bestätigen Sie den Eingang. Sollten Unterlagen fehlen, bitte ich um kurze Nachricht innerhalb von 14 Tagen, damit keine Lücke in der Leistung entsteht.</p>";
  h += "<p>Für Rückfragen erreichen Sie mich unter der unten genannten Nummer.</p><p>Mit freundlichen Grüßen</p>" + unterschrift();
  if (v("an-anl")) h += "<h5>Anlagen</h5><ul>" + a.a.map(x => "<li>" + x + "</li>").join("") + "</ul>";
  return h + fuss("Versand " + wege[v("an-weg")] + " durch Sie");
}

/* ---------- Anschreiben ---------- */
const EMPF = {kasse:"AOK Musterland<br>Postfach 10 20 30<br>12345 Musterstadt", drv:"Deutsche Rentenversicherung Musterland<br>Postfach 99<br>12345 Musterstadt", heim:"Seniorenzentrum Am Park<br>Verwaltung<br>Parkallee 2<br>12345 Musterstadt", bank:"Sparkasse Musterstadt<br>Betreuungskonten<br>Marktplatz 5<br>12345 Musterstadt"};
const ZEICH = {kasse:"Versichertennummer A123456789", drv:"Versicherungsnummer 12 010451 M 123", heim:"Bewohner-Nr. 2024-17", bank:"Konto DE.. …4711"};
function anschreiben(){
  const e = v("as-empf"), an = v("as-anl"), ton = v("as-ton");
  const T = {
    anf:{b:"Anforderung von Unterlagen", t:{kasse:"bitte senden Sie mir eine Bescheinigung über die im Jahr 2026 geleisteten Zuzahlungen sowie die Mitgliedsbescheinigung.", drv:"bitte senden Sie mir eine aktuelle Rentenbescheinigung (Rentenanpassung 2026) zu.", heim:"bitte senden Sie mir die Heimkostenabrechnungen für Januar bis Juni 2026 sowie die Belege über das Barbetragskonto.", bank:"bitte senden Sie mir die Kontoauszüge vom 01.07.2025 bis 30.06.2026 als PDF sowie eine Jahreszinsbescheinigung."}[e]},
    anz:{b:"Anzeige der Betreuung", t:"ich wurde vom Amtsgericht Musterstadt (Az. " + B.az + ") zur Betreuerin von Herrn Mustermann bestellt. Bitte richten Sie Schreiben in den Angelegenheiten meines Aufgabenkreises künftig an mich. Eine Kopie des Betreuerausweises füge ich bei."},
    adr:{b:"Mitteilung einer Adressänderung", t:"Herr Mustermann ist zum 01.12.2026 umgezogen. Die neue Anschrift lautet: Lindenweg 7, 12345 Musterstadt. Bitte ändern Sie Ihre Unterlagen entsprechend."}
  }[an];
  const text = typeof T.t === "string" ? T.t : T.t;
  const anrede = ton === "freundlich" ? "<p>Sehr geehrte Damen und Herren,</p><p>vielen Dank für Ihre bisherige Unterstützung. " : "<p>Sehr geehrte Damen und Herren,</p><p>";
  let h = kopf(EMPF[e], ZEICH[e] + "<br>") + '<div class="betreff">' + T.b + " – Max Mustermann, geb. 01.04.1951</div>" + anrede + "als gerichtlich bestellte Betreuerin vertrete ich Herrn Mustermann. " + text.charAt(0).toUpperCase() + text.slice(1) + "</p>";
  if (ton === "nachdruck") h += "<p>Ich hatte diese Unterlagen bereits am 01.12.2026 angefordert. Bitte senden Sie sie mir <b>bis spätestens 29.01.2027</b> zu, da ich sie für einen gerichtlichen Bericht benötige.</p>";
  if (ton === "freundlich") h += "<p>Gerne können Sie mir die Unterlagen auch per E-Mail schicken. Bei Fragen rufen Sie mich einfach an.</p>";
  h += "<p>Mit freundlichen Grüßen</p>" + unterschrift() + "<h5>Anlage</h5><ul><li>Betreuerausweis (Kopie)</li></ul>";
  return h + fuss("Versand " + ({email:"per E-Mail", fax:"per Fax", brief:"per Brief über Simplefax", ebo:"per eBO"})[v("as-weg")] + " – durch Sie oder auf Wunsch als Bote");
}

/* ---------- Vergütungsantrag ---------- */
const VBVG = {"1":{nm:{st:[233,115], an:[325,192]}, m:{st:[208,98], an:[247,144]}}, "2":{nm:{st:[305,155], an:[427,250]}, m:{st:[275,130], an:[324,190]}}};
function verguetung(){
  const s = v("vg-stufe"), mit = v("vg-mittel") === "m", wo = v("vg-wohn"), ab13 = v("vg-dauer") === "ab13";
  const p = VBVG[s][mit ? "m" : "nm"][wo][ab13 ? 1 : 0], nr = s + "." + (mit ? 2 : 1) + "." + (wo === "st" ? 1 : 2) + "." + (ab13 ? 2 : 1);
  const mon = ["Oktober 2026", "November 2026", "Dezember 2026"], sum = p * 3;
  let h = gerichtKopf() + '<div class="betreff">' + betr() + "<br>Antrag auf Festsetzung der Vergütung nach §§ 7 ff. VBVG für die Zeit vom 01.10.2026 bis 31.12.2026</div>";
  h += "<p>Ich beantrage, meine Vergütung für den genannten Zeitraum festzusetzen " + (mit ? "und aus der <b>Staatskasse</b> zu zahlen, da Herr Mustermann mittellos ist (§ 1880 BGB)." : "und aus dem <b>Vermögen des Betreuten</b> zu entnehmen bzw. gegen ihn festzusetzen.") + "</p>";
  h += "<table><tr><th>Grundlage</th><th>Angabe</th></tr><tr><td>Vergütungsstufe (§ 8 Abs. 2 VBVG)</td><td>Stufe " + s + (s === "2" ? " – Hochschulabschluss" : "") + "</td></tr><tr><td>Bestellt seit</td><td>" + (ab13 ? "15.03.2024 – ab dem 13. Monat" : "15.03.2026 – in den ersten 12 Monaten") + "</td></tr><tr><td>Gewöhnlicher Aufenthalt</td><td>" + (wo === "st" ? "stationäre Einrichtung" : "andere Wohnform (eigene Wohnung)") + "</td></tr><tr><td>Vermögensstatus zum Monatsende</td><td>" + (mit ? "mittellos" : "nicht mittellos") + "</td></tr></table>";
  h += "<table><tr><th>Monat</th><th>Fallpauschale (Anlage zu § 8 Abs. 1 VBVG)</th><th class='z'>Betrag</th></tr>" + mon.map(m => "<tr><td>" + m + "</td><td>Nr. " + nr + "</td><td class='z'>" + eur(p) + "</td></tr>").join("") + "<tr class='summe'><td colspan='2'>Summe</td><td class='z'>" + eur(sum) + "</td></tr></table>";
  if (v("vg-konto")) h += "<p>Bitte zahlen Sie den Betrag auf mein Konto bei der Musterbank, IBAN DE00 0000 0000 0000 0000 00.</p>";
  h += "<p>Die Angaben zum Aufenthalt und zum Vermögensstatus beziehen sich jeweils auf das Monatsende (§ 9 Abs. 4 VBVG).</p>";
  return h + unterschrift() + fuss("Pauschalen nach VBVG in der Fassung ab 01.01.2026");
}

/* ---------- Stammblatt ---------- */
function stammblatt(){
  const blk = (id, t, rows) => v(id) ? "<h5>" + t + "</h5><table>" + rows.map(r => "<tr><td style='width:42%'>" + r[0] + "</td><td>" + r[1] + "</td></tr>").join("") + "</table>" : "";
  let h = '<div class="absender">' + absender() + "</div><h4 style='margin-top:0'>Stammblatt – " + B.name + "</h4><p style='margin:0 0 6px'>Stand: " + heute + " · Az. " + B.az + " · " + B.gericht + "</p>";
  h += "<table><tr><td style='width:42%'>Geburtsdatum</td><td>" + B.geb + "</td></tr><tr><td>Anschrift</td><td>" + B.adr + "</td></tr><tr><td>Aufgabenkreise</td><td>Vermögenssorge, Gesundheitssorge, Behörden, Wohnungsangelegenheiten</td></tr><tr><td>Überprüfung der Betreuung</td><td>bis 14.03.2031</td></tr></table>";
  h += blk("sb-nr", "Kennnummern", [["Rentenversicherung", "12 010451 M 123"], ["Krankenkasse (AOK Musterland)", "A123456789"], ["Steuer-ID", "12 345 678 901"], ["Grundsicherung (Sozialamt)", "GS-4711"]]);
  h += blk("sb-kontakt", "Kontakte", [["Pflegedienst Sonnenschein", "01234 56789 · Frau Sommer"], ["Hausarzt Dr. Beispiel", "01234 11111"], ["Vermieter Wohnbau Musterstadt", "01234 22222"], ["Tochter Anna Mustermann", "0170 0000000"]]);
  h += blk("sb-frist", "Fristen und Laufzeiten", [["Jahresbericht + Rechnungslegung", "jährlich bis 30.09."], ["Grundsicherung bewilligt bis", "31.03.2027 – Weiterbewilligung ab Mitte Februar"], ["Wohngeld bis", "28.02.2027"], ["Zuzahlungsbefreiung", "gilt für 2027 – neu beantragen im Dezember"]]);
  h += blk("sb-konto", "Konten und Verträge", [["Girokonto", "Sparkasse Musterstadt …4711 (Online-Banking)"], ["Strom", "Stadtwerke Musterstadt, Abschlag 86 €"], ["Versicherungen", "Haftpflicht, Hausrat (Muster-Versicherung)"]]);
  h += blk("sb-ges", "Gesundheit (nur Organisatorisches)", [["Pflegegrad", "2 seit 03/2026"], ["Medikamente", "über Apotheke am Markt, Lieferung"], ["Patientenverfügung", "liegt vor, Kopie in der Akte"]]);
  return h + fuss(v("sb-layout") === "eins" ? "auf eine Seite gekürzt" : "ausführliche Fassung");
}

/* ---------- Energiekosten-Check ---------- */
function energie(){
  const kwh = Math.max(500, +v("en-kwh") || 1800), ap = (+v("en-ap") || 39) / 100, gp = +v("en-gp") || 14.9;
  const alt = kwh * ap + gp * 12;
  const T = [["Beispieltarif A", .285, 12.5, 12, false, true], ["Beispieltarif B (Ökostrom)", .299, 11.9, 12, true, true], ["Beispieltarif C", .272, 14.9, 24, false, false]]
    .filter(t => (!v("en-oeko") || t[4]) && (!v("en-lz") || t[3] <= 12) && (!v("en-garantie") || t[5]))
    .map(t => ({n:t[0], k:kwh * t[1] + t[2] * 12, lz:t[3], oe:t[4], g:t[5], ap:t[1], gp:t[2]})).sort((a, b) => a.k - b.k);
  let h = '<div class="absender">' + absender() + "</div><h4 style='margin-top:0'>Energiekosten-Check Strom – " + B.name + "</h4><p>Grundlage: Jahresabrechnung Stadtwerke Musterstadt, Verbrauch <b>" + kwh.toLocaleString("de-DE") + " kWh</b> im Jahr. Aktuell: " + (ap * 100).toLocaleString("de-DE") + " ct/kWh und " + eur(gp) + " Grundpreis im Monat = <b>" + eur(alt) + " im Jahr</b>.</p>";
  if (!T.length) h += "<p><b>Mit diesen Vorgaben gibt es im Beispiel keinen passenden Tarif.</b> In der Praxis sage ich Ihnen das genauso offen – dann bleibt der Vertrag, wie er ist.</p>";
  else { h += "<table><tr><th>Tarif</th><th class='z'>Arbeitspreis</th><th class='z'>Grundpreis/Monat</th><th>Laufzeit</th><th class='z'>Kosten/Jahr</th><th class='z'>Ersparnis</th></tr>";
    T.forEach(t => h += "<tr><td>" + t.n + (t.g ? "<br><small>Preisgarantie 12 Monate</small>" : "") + "</td><td class='z'>" + (t.ap * 100).toLocaleString("de-DE", {minimumFractionDigits:1}) + " ct</td><td class='z'>" + eur(t.gp) + "</td><td>" + t.lz + " Monate</td><td class='z'>" + eur(t.k) + "</td><td class='z'>" + (alt - t.k > 0 ? eur(alt - t.k) : "–") + "</td></tr>");
    h += "</table>"; const b = T[0], sp = alt - b.k;
    h += sp > 30 ? "<p><b>Empfehlung zur Entscheidung durch Sie:</b> Wechsel zu „" + b.n + "“ spart Herrn Mustermann etwa <b>" + eur(sp) + " im Jahr</b>. " + (v("en-ziel") === "wechsel" ? "Den Wechselauftrag habe ich vorbereitet – er braucht nur Ihre Unterschrift; die Kündigung beim alten Versorger übernimmt der neue." : "Auf Ihren Wunsch bereite ich den Wechsel vor.") + "</p>" : "<p>Der aktuelle Tarif ist im Vergleich günstig – ein Wechsel lohnt sich derzeit nicht.</p>"; }
  return h + "<p style='font-size:12px;color:#555'>Beispielwerte zur Veranschaulichung, keine echten Angebote. Sie entscheiden in jedem Fall selbst.</p>" + fuss();
}

const R = {rl, jb, vv, antrag, anschreiben, verguetung, stammblatt, energie};
let alt = "";
function zeichne(markieren){
  const html = '<span class="muster-stempel">MUSTER</span>' + R[L]();
  out.innerHTML = html;
  if (markieren && alt){ /* geänderte Absätze kurz hervorheben */
    const vorher = new Set(alt); out.querySelectorAll("p,li,tr,h4,h5,.betreff,.unterschrift").forEach(e => { if (!vorher.has(e.textContent)) { e.classList.add("mark"); setTimeout(() => e.classList.remove("mark"), 1400); } }); }
  alt = [...out.querySelectorAll("p,li,tr,h4,h5,.betreff,.unterschrift")].map(e => e.textContent);
  try { localStorage.setItem("be-muster-" + L, JSON.stringify(werte())); } catch(e){}
}
const felder = () => [...document.querySelectorAll(".panel input, .panel select")];
function werte(){ const o = {}; felder().forEach(e => o[e.id] = e.type === "checkbox" ? e.checked : e.value); return o; }
try { const w = JSON.parse(localStorage.getItem("be-muster-" + L) || localStorage.getItem("be-muster-allg") || "{}"); felder().forEach(e => { if (w[e.id] === undefined) return; if (e.type === "checkbox") e.checked = w[e.id]; else e.value = w[e.id]; }); } catch(e){}
felder().forEach(e => e.addEventListener(e.tagName === "SELECT" || e.type === "checkbox" || e.type === "date" ? "change" : "input", () => { zeichne(true); if (/^c-/.test(e.id)) try { const a = JSON.parse(localStorage.getItem("be-muster-allg") || "{}"); a[e.id] = e.type === "checkbox" ? e.checked : e.value; localStorage.setItem("be-muster-allg", JSON.stringify(a)); } catch(x){} }));
zeichne(false);
function vorgabenText(){ const z = [document.querySelector("h1").textContent.trim() + " – meine Vorgaben:"];
  felder().forEach(e => { if (/^c-(name|anschrift)$/.test(e.id)) return; const lab = e.closest("label") || document.querySelector("label[for='" + e.id + "']"); const fs = e.closest("fieldset"), leg = fs && fs.querySelector("legend") ? fs.querySelector("legend").textContent.trim() : "";
    if (e.type === "checkbox") z.push("• " + (lab ? lab.textContent.trim() : e.id) + ": " + (e.checked ? "ja" : "nein"));
    else if (e.tagName === "SELECT") z.push("• " + (leg || e.id) + ": " + e.options[e.selectedIndex].text);
    else if (e.value) z.push("• " + (leg || e.id) + ": " + e.value); });
  return z.join("\n"); }
const kop = $("#vorgaben-kopieren"); if (kop) kop.onclick = () => { const t = vorgabenText(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { kop.textContent = "✓ Kopiert"; setTimeout(() => kop.textContent = "📋 Vorgaben kopieren", 2000); }, () => alert(t)); };
const anf = $("#vorgaben-anfragen"); if (anf) anf.onclick = () => { try { localStorage.setItem("be-vorgaben", vorgabenText()); } catch(e){} };
const dr = $("#muster-drucken"); if (dr) dr.onclick = () => window.print();
const zu = $("#muster-zurueck"); if (zu) zu.onclick = () => { try { localStorage.removeItem("be-muster-" + L); } catch(e){} location.reload(); };
})();
