"use strict";
/* Erklärtafel: Big Five am Beispiel (fiktive Schülerin Mia). Alle Daten kommen aus praxis-bigfive/daten.js und berufe.js. */
const MIA={O:5.5,C:2.9,E:4.1,A:5.7,N:4.9};
const anteil=m=>(m-1)/6,zone=m=>m<3.4?0:m>4.6?2:1;
const ZONE=["niedrig","mittel","hoch"],komma=n=>n.toFixed(1).replace(".",",");
const GEW={"++":2,"+":1,"○":0,"−−":2,"−":1},SYM={"++":"●●","+":"●","○":"–","−−":"●●","−":"●"};
const FA=k=>FAKTOREN.find(F=>F.k===k);
function passung(b){let s=0,g=0;"OCEAN".split("").forEach((k,i)=>{const w=GEW[b[2][i]]||0,m=MIA[k],f=k==="N"?(4-m)/3:(m-4)/3;s+=w*f;g+=w});return g?s/g:0}
const ZP=p=>p>=0.25?"deckt sich weitgehend":p>-0.1?"deckt sich teilweise":"deckt sich weniger";
const LISTE=BERUFE.map(b=>({b,p:passung(b)})).sort((x,y)=>y.p-x.p||x.b[1].localeCompare(y.b[1],"de"));
const platz=name=>LISTE.findIndex(x=>x.b[1].startsWith(name))+1;
const beruf=name=>LISTE.find(x=>x.b[1].startsWith(name));
let rk=0;const R=(html)=>{rk++;return `<div class="r" data-r="${rk}">${html}</div>`};
const chip=k=>`<i class="fk" style="--f:${FA(k).farbe}">${k}</i>`;
const miaText={
 O:"Mia probiert gern Neues aus und beschäftigt sich mit Ideen und Eindrücken.",
 C:"Mia geht Dinge locker und spontan an. Planen und Ordnung gehören nicht zu ihren Stärken.",
 E:"Mia ist mal gesellig, mal lieber für sich, je nach Situation.",
 A:"Mia geht auf andere zu, hilft gern und sucht Einigung statt Streit.",
 N:"Mia nimmt Stimmungen und Belastungen stark wahr. Neurotizismus hoch heißt: emotional eher labil, sie ist sensibel."};
function waage(k){const F=FA(k),m=MIA[k],z=zone(m);
 return R(`<div class="waage" style="--f:${F.farbe}"><div class="wname"><b>${F.name}</b>${z===1?"dazwischen":ZONE[z]}</div><div class="wmitte"><span class="wl${z===0?" an":""}">${F.p[0]}</span><div class="linie"><i style="left:${anteil(m)*100}%"></i></div><span class="wr${z===2?" an":""}">${F.p[1]}</span></div><div class="wtext">${miaText[k]}</div></div>`)}
const BEDARF={O:{"++":"hohe Offenheit besonders günstig","+":"eher hohe Offenheit günstig","○":"wenig entscheidend"},C:{"++":"hohe Gewissenhaftigkeit besonders günstig","+":"eher hohe Gewissenhaftigkeit günstig","○":"wenig entscheidend"},E:{"++":"hohe Extraversion besonders günstig","+":"eher hohe Extraversion günstig","○":"wenig entscheidend"},A:{"++":"hohe Verträglichkeit besonders günstig","+":"eher hohe Verträglichkeit günstig","○":"wenig entscheidend"},N:{"−−":"niedriger Neurotizismus besonders wichtig","−":"eher niedriger Neurotizismus günstig","○":"wenig entscheidend"}};
function urteil(k,sym){const w=GEW[sym];if(!w)return ["neu","spielt kaum eine Rolle"];const z=zone(MIA[k]),gut=k==="N"?2-z:z;return gut===2?["ok","passt"]:gut===1?["teils","teils"]:["ab","weicht ab"]}
function berufFolie(name,untertitel,fazit,kopfFarbe){
 rk=0;const x=beruf(name),b=x.b,p=platz(name);
 const zeilen="OCEAN".split("").map((k,i)=>{const s=b[2][i],[c,t]=urteil(k,s),z=zone(MIA[k]);
  return R(`<tr><th scope="row"><span style="--f:${FA(k).farbe}">${chip(k)}</span>${FA(k).name}</th><td>${SYM[s]} ${BEDARF[k][s]}</td><td>${ZONE[z]}${k==="N"?" (emotional eher labil)":""}</td><td><span class="v ${c}">${t}</span></td></tr>`).replace('<div class="r"','<tbody class="r"').replace("</div>","</tbody>")});
 return {n:rk+1,html:`<h1>${b[1]}</h1><p class="lead">${untertitel}</p>
 <div class="karte"><span class="nr">Platz ${p} von 50</span> <b>${ZP(x.p)}</b> · Darauf kommt es an: ${b[3]}</div>
 <table><colgroup><col style="width:27%"><col style="width:36%"><col style="width:20%"><col style="width:17%"></colgroup><thead><tr><th>Faktor</th><th>Was der Beruf häufig günstig findet</th><th>Mia</th><th>Urteil</th></tr></thead>${zeilen.join("")}</table>
 ${R(`<div class="kasten ${kopfFarbe||""}"><b>Erklärung:</b> ${fazit}</div>`)}`};
}
const PERS=[
 {n:"Sabine Hofer",w:"47 · Erzieherin, Igelgruppe",f:"#2a9d6f",p:[1,4,2,2,1]},
 {n:"Jonas Ebner",w:"24 · Erzieher, 2 Jahre im Beruf",f:"#e8892b",p:[4,1,3,3,2]},
 {n:"Leyla Demir",w:"35 · Kinderpflegerin, Teilzeit",f:"#2f7fc1",p:[2,3,1,4,3]},
 {n:"Markus Brandl",w:"52 · Erzieher, Bärengruppe",f:"#d64550",p:[0,2,4,0,0]},
 {n:"Nina Kraus",w:"29 · Erzieherin, 3 Jahre im Haus",f:"#8a5a9e",p:[3,2,2,3,1]}];
const FAK5=["Offenheit","Gewissenhaftigkeit","Extraversion","Verträglichkeit","Neurotizismus"],STUFE=["sehr niedrig","niedrig","mittel","hoch","sehr hoch"];
const karte=x=>`<article class="person" style="--p:${x.f}"><h3>${x.n}</h3><div class="w">${x.w}</div><div class="bal">${FAK5.map((f,i)=>`<span class="l">${f.slice(0,5)}.</span><span class="zellen">${[0,1,2,3,4].map(j=>`<i class="${j<=x.p[i]?"an":""}"></i>`).join("")}</span><span class="t">${STUFE[x.p[i]]}</span>`).join("")}</div></article>`;
function einsatz(kopf,aufgabe,person,zeilen,grenze,warum){
 rk=0;const rows=zeilen.map(z=>R(`<tr><th scope="row">${z[0]}</th><td>${z[1]}</td><td>${z[2]}</td></tr>`).replace('<div class="r"','<tbody class="r"').replace("</div>","</tbody>")).join("");
 return {n:rk+3,html:`<h1>${kopf}</h1><div class="karte"><b>${aufgabe}</b></div>
 ${R(`<p class="ziel"><span class="pfeil">→</span> ${person}</p>`)}
 <table class="tk"><colgroup><col style="width:24%"><col style="width:38%"><col style="width:38%"></colgroup><thead><tr><th>Profil</th><th>Was das bedeutet</th><th>Beleg aus dem Fall</th></tr></thead>${rows}</table>
 ${R(`<div class="kasten gelb"><b>Grenze:</b> ${grenze}</div>`)}
 ${R(`<div class="kasten"><b>Warum nicht jemand anderes?</b> ${warum}</div>`)}`};
}
const FOLIEN=[];
/* 1 Titel */
rk=0;FOLIEN.push({n:3,html:`<h1>Big Five am Beispiel: Mias Profil, Berufe und ein Kita-Team</h1>
<div class="karte mia"><div class="av">M</div><div><b>Mia, 17, Schülerin der 12. Klasse (erfunden).</b><br>Sie hat den Big-Five-Test gemacht: 30 Aussagen, jeweils auf einer Skala von 1 bis 7.</div></div>
${R(`<div class="karte"><h2>Unser Weg</h2><div class="drei"><div><b>1 Profil lesen</b><br>Was sagen die fünf Linien über Mia?</div><div><b>2 Berufe abgleichen</b><br>Welche Berufe decken sich mit ihrem Profil, und warum?</div><div><b>3 Im Team einsetzen</b><br>Wer macht in der Kita was, und warum?</div></div></div>`)}
${R(`<div class="kasten"><b>Wichtig:</b> Ein Profil beschreibt, es bewertet nicht. Beide Enden einer Linie sind gleich viel wert.</div>`)}`});
/* 2 Profil */
rk=0;FOLIEN.push({n:6,html:`<h1>Mias Big-Five-Profil</h1><p class="lead">Fünf Faktoren, jeweils eine Linie zwischen zwei Polen. Der Punkt zeigt, wo Mia liegt.</p>${"OCEAN".split("").map(waage).join("")}${R(`<div class="kasten">Das ist Mias <b>Selbstbeschreibung</b> im Fragebogen. Wie andere sie erleben, kann davon abweichen.</div>`)}`});
/* 3 Ergebnis */
rk=0;FOLIEN.push({n:3,html:`<h1>Mias Ergebnis in der Tabelle</h1><p class="lead">So sieht Mia ihr Ergebnis zum Übertragen ins Arbeitsblatt (Aufgabe 1).</p>
<table><thead><tr><th>Faktor</th><th>Ausprägung</th><th>Testwert</th></tr></thead><tbody>${"OCEAN".split("").map(k=>{const F=FA(k),m=MIA[k],z=zone(m);return `<tr><th scope="row"><span style="--f:${F.farbe}">${chip(k)}</span>${F.name}<small>${F.text[z]}</small></th><td><b>${ZONE[z]}</b></td><td>${komma(m)} von 7</td></tr>`}).join("")}</tbody></table>
${R(`<div class="kasten"><b>So liest du die Tabelle:</b> Testwert 1 bis 7. Je höher, desto stärker ist der Faktor ausgeprägt. Bei Neurotizismus heißt niedrig: emotional eher stabil, hoch: emotional eher labil.</div>`)}
${R(`<div class="kasten gelb"><b>Dein Auftrag:</b> Kreuze in deinem Arbeitsblatt für jeden Faktor hoch, mittel oder niedrig an, so wie hier für Mia.</div>`)}`});
/* 4 Berufe */
rk=0;const beste=LISTE.slice(0,10);
FOLIEN.push({n:3,html:`<h1>Welche Berufe decken sich mit Mias Profil?</h1><p class="lead">Mia: <b>Offenheit hoch · Gewissenhaftigkeit niedrig · Extraversion mittel · Verträglichkeit hoch · Neurotizismus hoch</b></p>
<div class="kasten"><b>So liest du die Liste:</b> Die Punkte zeigen, wie wichtig ein Merkmal im Beruf ist (●● besonders, ● eher, – wenig). Bei N steht ● für niedrigen Neurotizismus, also emotionale Stabilität.</div>
${R(`<div class="berufe">${beste.slice(0,4).map((x,i)=>bk(x,i)).join("")}</div>`)}
${R(`<div class="berufe">${beste.slice(4,10).map((x,i)=>bk(x,i+4)).join("")}</div>`)}`});
function bk({b,p},i){return `<div class="beruf"><div class="bk"><span class="bn">${i+1}</span><div><b>${b[1]}</b><small>${b[0]}</small></div><span class="bz">${ZP(p)}</span></div><div class="bm">${"OCEAN".split("").map((k,j)=>`<span class="bf${b[2][j]==="○"?" aus0":""}" style="--f:${FA(k).farbe}"><i>${k}</i>${SYM[b[2][j]]}</span>`).join("")}<span class="bh">${b[3]}</span></div></div>`}
/* 5-7 Berufe erklärt */
FOLIEN.push(berufFolie("Musiktherapeut/in","Platz 1: Hier passt vieles. Schauen wir, warum.","Offenheit und Verträglichkeit sind Mias starke Seiten und im Beruf besonders günstig. Gewissenhaftigkeit spielt kaum eine Rolle, deshalb stört Mias lockerer Stil hier wenig. Die Abweichung steckt im Neurotizismus: Der Beruf findet emotionale Stabilität günstig, Mia ist sensibel. Das kann Einfühlung stärken, verlangt aber Abgrenzung."));
FOLIEN.push(berufFolie("Erzieher/in in der Kita","Platz 7: Ein Beruf aus unserem Praxisfeld. Hier zeigt sich Passung und Abweichung zugleich.","Wärme und Ideen für Spiel und Förderung (Verträglichkeit, Offenheit) bringt Mia mit. Weniger passt ihr lockerer Umgang mit Planung: Beobachtungsbögen und Dokumentation verlangen Verlässlichkeit. Das lässt sich lernen oder im Team ausgleichen, es bleibt eine Tendenz und kein Ausschluss."));
FOLIEN.push(berufFolie("Kita-Leitung","Platz 33: Nur Offenheit und Verträglichkeit decken sich. Heißt das, dass Mia es nicht kann?","Die Leitung braucht Organisation, Führung und Elterngespräche: Gewissenhaftigkeit und Extraversion besonders, dazu emotionale Stabilität. Genau dort weicht Mia ab: Gewissenhaftigkeit niedrig, Extraversion nur mittel, Neurotizismus hoch. Das ist eine Tendenz. Menschen mit anderen Profilen leiten Kitas erfolgreich, etwa mit guter Organisation im Team und Unterstützung.","gelb"));
/* 8 Grenzen */
rk=0;FOLIEN.push({n:5,html:`<h1>Was der Abgleich kann und was nicht</h1>
${R(`<div class="karte"><b>1 Selbstbeschreibung.</b> Das Profil kommt aus Mias Antworten im Fragebogen. Sie kann sich anders einschätzen, als andere sie sehen.</div>`)}
${R(`<div class="karte"><b>2 Tendenz statt Eignung.</b> Die Berufeliste zeigt, welche Ausprägungen sich häufig günstig auswirken. Sie ist keine Eignungsdiagnose.</div>`)}
${R(`<div class="karte"><b>3 Weitere Faktoren.</b> Interessen, Fähigkeiten, Werte, Erfahrung und Rahmenbedingungen zählen für die Berufswahl mindestens genauso.</div>`)}
${R(`<div class="karte"><b>4 Profile verändern sich.</b> Persönlichkeit ist relativ konstant, aber veränderlich, und Mia kann Schwächen im Beruf ausgleichen.</div>`)}
${R(`<div class="kasten gelb"><b>Für deine Aufgabe 4:</b> Beurteile, wie aussagekräftig der Abgleich für deine Berufswahl ist, und nutze diese vier Punkte.</div>`)}`});
/* 9 Team */
rk=0;FOLIEN.push({n:3,html:`<h1>Du bist Chef/in des Kita-Teams: Wer macht was?</h1><p class="lead">Ihr leitet ab Montag die Kita „Wiesenzwerge“. Fünf Personen, drei Aufgaben.</p>
<div class="team">${PERS.map(karte).join("")}</div>
${R(`<div class="drei"><div class="karte"><b>A Elternabend</b><br>40 Eltern im Januar: begrüßen, moderieren, Fragen und Kritik aufnehmen.</div><div class="karte"><b>B Eingewöhnung</b><br>Vier Krippenkinder (1 bis 2 Jahre): feinfühlige Bezugsperson über mehrere Wochen.</div><div class="karte"><b>C Dokumentation</b><br>Bögen für 40 Kinder pünktlich und vollständig, Überblick behalten, an Fristen erinnern.</div></div>`)}
${R(`<div class="kasten"><i>„Ein Profil sagt, was wahrscheinlich ist, nicht was sicher ist.“</i> (Frau Keller)</div>`)}`});
/* 10-12 Einsatz */
FOLIEN.push(einsatz("A Elternabend: Markus Brandl","40 Eltern im Januar: begrüßen, moderieren, Fragen und Kritik aufnehmen.","Markus Brandl moderiert den Elternabend.",
 [["Extraversion sehr hoch","Spricht gern und viel, hat keine Scheu vor großen Gruppen.","Spricht Eltern am Gartenzaun an, redet in Sitzungen am meisten."],
  ["Neurotizismus sehr niedrig","Emotional sehr stabil, bleibt unter Druck gelassen.","Nimmt Elternbeschwerden gelassen."]],
 "Markus hat niedrige Verträglichkeit. Sein „Das ist doch Unsinn.“ könnte bei Kritik von Eltern hart wirken. Absicherung: Nina (Verträglichkeit hoch) übernimmt die Fragerunde mit, vorher werden Formulierungen abgesprochen.",
 "Leyla ist wenig extravertiert und emotional eher labil, sie schläft vor Elternabenden schlecht. Die große Bühne würde sie belasten."));
FOLIEN.push(einsatz("B Eingewöhnung: Leyla Demir","Vier Krippenkinder (1 bis 2 Jahre): feinfühlige Bezugsperson über mehrere Wochen.","Leyla Demir begleitet die Eingewöhnung.",
 [["Verträglichkeit sehr hoch","Einfühlsam und rücksichtsvoll, achtet auf die Bedürfnisse anderer.","Im Zweiergespräch aufmerksam und herzlich, springt für Kollegen ein."],
  ["Gewissenhaftigkeit hoch","Verlässlich: Kleine Kinder brauchen feste Abläufe und eine Person, auf die sie zählen können.","Springt für Kollegen ein."],
  ["Extraversion niedrig","Ruhig und ohne Drängen: Das Kind bestimmt das Tempo.","Sagt in Teamsitzungen kaum etwas, im Zweiergespräch herzlich."]],
 "Leyla hat hohen Neurotizismus (emotional eher labil). Mehrere Wochen Verantwortung können belasten. Absicherung: Rückhalt im Team, kleine Gruppe, nicht zusätzlich den Elternabend. Alternative als zweite Bezugsperson: Nina (Verträglichkeit hoch, Neurotizismus niedrig).",
 "Markus hat niedrige Verträglichkeit und sehr hohe Extraversion: Er könnte Kinder eher überrollen, als ihnen Zeit zu lassen. Jonas hat niedrige Gewissenhaftigkeit: Feste Abläufe über Wochen sind nicht seine Stärke (Bögen zum dritten Mal zu spät)."));
FOLIEN.push(einsatz("C Dokumentation: Sabine Hofer","Bögen für 40 Kinder pünktlich und vollständig, Überblick behalten, an Fristen erinnern.","Sabine Hofer übernimmt die Dokumentation.",
 [["Gewissenhaftigkeit sehr hoch","Plant, ordnet und hält Fristen zuverlässig ein.","Bögen und Dienstpläne immer vor dem Termin fertig, Ordner sauber beschriftet."],
  ["Neurotizismus niedrig","Emotional stabil, bleibt auch bei Zeitdruck ruhig.","Blieb beim Wasserschaden ruhig."]],
 "Sabine hat niedrige Offenheit („Das haben wir immer so gemacht.“). Bei einem neuen Bogenformat ist mit Widerstand zu rechnen. Absicherung: Neuerungen früh erklären und den Nutzen zeigen.",
 "Jonas hat niedrige Gewissenhaftigkeit: Er gibt die Beobachtungsbögen zum dritten Mal zu spät ab. Nina ist unter Stress „auf den letzten Drücker“."));
/* 13 Jonas und Nina */
rk=0;FOLIEN.push({n:3,html:`<h1>Und Jonas und Nina?</h1><p class="lead">Wer bei den drei Aufgaben nicht an erster Stelle steht, hat trotzdem Stärken, die das Team braucht.</p>
${R(`<div class="karte" style="border-left:.35em solid #e8892b"><b>Jonas Ebner</b><br>Offenheit sehr hoch, Extraversion hoch, Verträglichkeit hoch: Er bringt Ideen und Schwung (Waldtag, Experimente). Einsatz: Projekte und Programmideen, zum Beispiel ein Aktionsteil beim Elternabend. Nicht: Fristen und Dokumentation allein.</div>`)}
${R(`<div class="karte" style="border-left:.35em solid #8a5a9e"><b>Nina Kraus</b><br>Offenheit hoch, Verträglichkeit hoch, Neurotizismus niedrig: Sie hört beiden Seiten zu und bringt Fachwissen aus Fortbildungen mit. Einsatz: Co-Moderation beim Elternabend, Vermittlung bei Konflikten, zweite Bezugsperson in der Eingewöhnung. Nicht: Aufgaben mit engen Fristen allein, denn unter Stress wird sie oft erst spät fertig.</div>`)}
${R(`<div class="kasten"><b>Merke:</b> Man setzt Menschen nicht nur dort ein, wo sie am besten passen, sondern sichert auch ihre Grenzen ab.</div>`)}`});
/* 14 Teamkarte */
rk=0;FOLIEN.push({n:3,html:`<h1>Die Teamkarte auf einen Blick</h1>
<table class="tk"><colgroup><col style="width:24%"><col style="width:38%"><col style="width:38%"></colgroup><thead><tr><th>Aufgabe</th><th>Wer?</th><th>Begründung in Kürze</th></tr></thead><tbody>
<tr><td><b>A</b> Elternabend</td><td>Markus</td><td>Extraversion sehr hoch, Neurotizismus sehr niedrig. Grenze: niedrige Verträglichkeit, Nina hilft bei den Fragen.</td></tr>
<tr><td><b>B</b> Eingewöhnung</td><td>Leyla</td><td>Verträglichkeit sehr hoch, Gewissenhaftigkeit hoch, ruhig. Grenze: hoher Neurotizismus, Rückhalt im Team.</td></tr>
<tr><td><b>C</b> Dokumentation</td><td>Sabine</td><td>Gewissenhaftigkeit sehr hoch, Neurotizismus niedrig. Grenze: niedrige Offenheit bei Neuem.</td></tr></tbody></table>
${R(`<div class="kasten gelb"><b>Tipp für eure Karte:</b> Verhalten beschreiben, keine Schubladen: „Die Bögen fehlen seit drei Wochen“ statt „Du bist unzuverlässig“.</div>`)}
${R(`<div class="kasten"><b>Eure Abgabe:</b> Teamkarte und ein Kurzvortrag in 2 Minuten. Begründet die Zuordnung und nennt eine Grenze eurer Einschätzung.</div>`)}`});
/* Steuerung: eine Tafelseite zeigt die Folien von..bis (data-folien am body), Schritte werden fortlaufend gezählt */
const $=s=>document.querySelector(s);
const GR=(document.body.dataset.folien||("1-"+FOLIEN.length)).split("-").map(Number);
const EMBED=/embed/.test(location.hash);
if(EMBED)document.body.classList.add("embed");
const maxR=f=>{const m=f.html.match(/data-r="(\d+)"/g);return m?Math.max(...m.map(x=>+x.replace(/\D/g,""))):0};
const SCHRITTE=[];
for(let i=GR[0]-1;i<=GR[1]-1;i++)for(let s=0;s<=maxR(FOLIEN[i]);s++)SCHRITTE.push([i,s]);
let k=0;
function zeige(){
 const [fi,st]=SCHRITTE[k],f=FOLIEN[fi],neuFolie=$("#folie").dataset.fi!==String(fi);
 if(neuFolie){$("#folie").innerHTML=f.html;$("#folie").dataset.fi=fi;$("#folie").scrollTop=0;
  $("#kopf").textContent=(f.html.match(/<h1>(.*?)<\/h1>/)||[0,"Big Five am Beispiel"])[1]}
 $("#folie").querySelectorAll(".r").forEach(e=>e.classList.toggle("an",+e.dataset.r<=st));
 $("#punkte").innerHTML=SCHRITTE.map((_,i)=>`<i class="${i===k?"an":""}"></i>`).join("");
 $("#stepcount").textContent=`${k+1} / ${SCHRITTE.length}`;
 $("#next").disabled=k>=SCHRITTE.length-1;
 $("#zu").disabled=k<=0;
}
function weiter(){if(k<SCHRITTE.length-1){k++;zeige()}}
function zurueck(){if(k>0){k--;zeige()}}
$("#next").addEventListener("click",weiter);$("#zu").addEventListener("click",zurueck);
document.addEventListener("keydown",e=>{
 if(e.defaultPrevented)return;
 const tag=e.target&&e.target.tagName;
 if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
 const btn=tag==="BUTTON";
 if(["ArrowRight","PageDown"].includes(e.key)||((e.key===" "||e.key==="Enter")&&!btn)){e.preventDefault();weiter()}
 else if(["ArrowLeft","PageUp","Backspace"].includes(e.key)){e.preventDefault();zurueck()}});
$("#folie").addEventListener("click",e=>{if(!e.target.closest("a,button"))weiter()});
zeige();
