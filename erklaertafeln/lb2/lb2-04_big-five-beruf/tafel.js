"use strict";
/* Erklärtafel: Beispiel Beruf (fiktive Schülerin Gabi). Daten aus praxis-bigfive/daten.js und berufe.js. */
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
const gabiText={
 O:"Gabi probiert gern Neues aus und beschäftigt sich mit Ideen und Eindrücken.",
 C:"Gabi geht Dinge locker und spontan an. Planen und Ordnung gehören nicht zu ihren Stärken.",
 E:"Gabi ist mal gesellig, mal lieber für sich, je nach Situation.",
 A:"Gabi geht auf andere zu, hilft gern und sucht Einigung statt Streit.",
 N:"Gabi nimmt Stimmungen und Belastungen stark wahr. Neurotizismus hoch heißt: emotional eher labil, sie ist sensibel."};
function waage(k){const F=FA(k),m=MIA[k],z=zone(m);
 return R(`<div class="waage" style="--f:${F.farbe}"><div class="wname"><b>${F.name}</b>${z===1?"dazwischen":ZONE[z]}</div><div class="wmitte"><span class="wl${z===0?" an":""}">${F.p[0]}</span><div class="linie"><i style="left:${anteil(m)*100}%"></i></div><span class="wr${z===2?" an":""}">${F.p[1]}</span></div><div class="wtext">${gabiText[k]}</div></div>`)}
const BEDARF={O:{"++":"hohe Offenheit besonders günstig","+":"eher hohe Offenheit günstig","○":"wenig entscheidend"},C:{"++":"hohe Gewissenhaftigkeit besonders günstig","+":"eher hohe Gewissenhaftigkeit günstig","○":"wenig entscheidend"},E:{"++":"hohe Extraversion besonders günstig","+":"eher hohe Extraversion günstig","○":"wenig entscheidend"},A:{"++":"hohe Verträglichkeit besonders günstig","+":"eher hohe Verträglichkeit günstig","○":"wenig entscheidend"},N:{"−−":"niedriger Neurotizismus besonders wichtig","−":"eher niedriger Neurotizismus günstig","○":"wenig entscheidend"}};
function urteil(k,sym){const w=GEW[sym];if(!w)return ["neu","spielt kaum eine Rolle"];const z=zone(MIA[k]),gut=k==="N"?2-z:z;return gut===2?["ok","passt"]:gut===1?["teils","teils"]:["ab","weicht ab"]}
function berufFolie(name,untertitel,fazit,kopfFarbe){
 rk=0;const x=beruf(name),b=x.b,p=platz(name);
 const zeilen="OCEAN".split("").map((k,i)=>{const s=b[2][i],[c,t]=urteil(k,s),z=zone(MIA[k]);
  return R(`<tr><th scope="row"><span style="--f:${FA(k).farbe}">${chip(k)}</span>${FA(k).name}</th><td>${SYM[s]} ${BEDARF[k][s]}</td><td>${ZONE[z]}${k==="N"?" (emotional eher labil)":""}</td><td><span class="v ${c}">${t}</span></td></tr>`).replace('<div class="r"','<tbody class="r"').replace("</div>","</tbody>")});
 return {n:rk+1,html:`<h1>${b[1]}</h1><p class="lead">${untertitel}</p>
 <div class="karte"><span class="nr">Platz ${p} von 50</span> <b>${ZP(x.p)}</b> · Darauf kommt es an: ${b[3]}</div>
 <table><colgroup><col style="width:27%"><col style="width:36%"><col style="width:20%"><col style="width:17%"></colgroup><thead><tr><th>Faktor</th><th>Was der Beruf häufig günstig findet</th><th>Gabi</th><th>Urteil</th></tr></thead>${zeilen.join("")}</table>
 ${R(`<div class="kasten ${kopfFarbe||""}"><b>Erklärung:</b> ${fazit}</div>`)}`};
}
const FOLIEN=[];
/* 1 Titel */
rk=0;FOLIEN.push({n:3,html:`<h1>Beispiel Beruf: Gabis Profil und passende Berufe</h1>
<div class="karte gabi"><div class="av">G</div><div><b>Gabi, 17, Schülerin der 12. Klasse (erfunden).</b><br>Sie hat den Big-Five-Test gemacht: 30 Aussagen, jeweils auf einer Skala von 1 bis 7.</div></div>
${R(`<div class="karte"><h2>Unser Weg</h2><div class="drei"><div><b>1 Profil lesen</b><br>Was sagen die fünf Linien über Gabi?</div><div><b>2 Berufe abgleichen</b><br>Welche Berufe decken sich mit ihrem Profil, und warum?</div><div><b>3 Grenzen kennen</b><br>Was kann der Abgleich, und was nicht?</div></div></div>`)}
${R(`<div class="kasten"><b>Wichtig:</b> Ein Profil beschreibt, es bewertet nicht. Beide Enden einer Linie sind gleich viel wert.</div>`)}`});
/* 2 Profil */
rk=0;FOLIEN.push({n:6,html:`<h1>Gabis Big-Five-Profil</h1><p class="lead">Fünf Faktoren, jeweils eine Linie zwischen zwei Polen. Der Punkt zeigt, wo Gabi liegt.</p>${"OCEAN".split("").map(waage).join("")}${R(`<div class="kasten">Das ist Gabis <b>Selbstbeschreibung</b> im Fragebogen. Wie andere sie erleben, kann davon abweichen.</div>`)}`});
/* 3 Ergebnis */
rk=0;FOLIEN.push({n:3,html:`<h1>Gabis Ergebnis in der Tabelle</h1><p class="lead">So sieht Gabi ihr Ergebnis zum Übertragen ins Arbeitsblatt (Aufgabe 1).</p>
<table><thead><tr><th>Faktor</th><th>Ausprägung</th><th>Testwert</th></tr></thead><tbody>${"OCEAN".split("").map(k=>{const F=FA(k),m=MIA[k],z=zone(m);return `<tr><th scope="row"><span style="--f:${F.farbe}">${chip(k)}</span>${F.name}<small>${F.text[z]}</small></th><td><b>${ZONE[z]}</b></td><td>${komma(m)} von 7</td></tr>`}).join("")}</tbody></table>
${R(`<div class="kasten"><b>So liest du die Tabelle:</b> Testwert 1 bis 7. Je höher, desto stärker ist der Faktor ausgeprägt. Bei Neurotizismus heißt niedrig: emotional eher stabil, hoch: emotional eher labil.</div>`)}
${R(`<div class="kasten gelb"><b>Dein Auftrag:</b> Kreuze in deinem Arbeitsblatt für jeden Faktor hoch, mittel oder niedrig an, so wie hier für Gabi.</div>`)}`});
/* 4 Berufe */
rk=0;const beste=LISTE.slice(0,10);
FOLIEN.push({n:3,html:`<h1>Welche Berufe decken sich mit Gabis Profil?</h1><p class="lead">Gabi: <b>Offenheit hoch · Gewissenhaftigkeit niedrig · Extraversion mittel · Verträglichkeit hoch · Neurotizismus hoch</b></p>
<div class="kasten"><b>So liest du die Liste:</b> Die Punkte zeigen, wie wichtig ein Merkmal im Beruf ist (●● besonders, ● eher, – wenig). Bei N steht ● für niedrigen Neurotizismus, also emotionale Stabilität.</div>
${R(`<div class="berufe">${beste.slice(0,4).map((x,i)=>bk(x,i)).join("")}</div>`)}
${R(`<div class="berufe">${beste.slice(4,10).map((x,i)=>bk(x,i+4)).join("")}</div>`)}`});
function bk({b,p},i){return `<div class="beruf"><div class="bk"><span class="bn">${i+1}</span><div><b>${b[1]}</b><small>${b[0]}</small></div><span class="bz">${ZP(p)}</span></div><div class="bm">${"OCEAN".split("").map((k,j)=>`<span class="bf${b[2][j]==="○"?" aus0":""}" style="--f:${FA(k).farbe}"><i>${k}</i>${SYM[b[2][j]]}</span>`).join("")}<span class="bh">${b[3]}</span></div></div>`}
/* 5-7 Berufe erklärt */
FOLIEN.push(berufFolie("Musiktherapeut/in","Platz 1: Hier passt vieles. Schauen wir, warum.","Offenheit und Verträglichkeit sind Gabis starke Seiten und im Beruf besonders günstig. Gewissenhaftigkeit spielt kaum eine Rolle, deshalb stört Gabis lockerer Stil hier wenig. Die Abweichung steckt im Neurotizismus: Der Beruf findet emotionale Stabilität günstig, Gabi ist sensibel. Das kann Einfühlung stärken, verlangt aber Abgrenzung."));
FOLIEN.push(berufFolie("Erzieher/in in der Kita","Platz 7: Ein Beruf aus unserem Praxisfeld. Hier zeigt sich Passung und Abweichung zugleich.","Wärme und Ideen für Spiel und Förderung (Verträglichkeit, Offenheit) bringt Gabi mit. Weniger passt ihr lockerer Umgang mit Planung: Beobachtungsbögen und Dokumentation verlangen Verlässlichkeit. Das lässt sich lernen oder im Team ausgleichen, es bleibt eine Tendenz und kein Ausschluss."));
FOLIEN.push(berufFolie("Kita-Leitung","Platz 33: Nur Offenheit und Verträglichkeit decken sich. Heißt das, dass Gabi es nicht kann?","Die Leitung braucht Organisation, Führung und Elterngespräche: Gewissenhaftigkeit und Extraversion besonders, dazu emotionale Stabilität. Genau dort weicht Gabi ab: Gewissenhaftigkeit niedrig, Extraversion nur mittel, Neurotizismus hoch. Das ist eine Tendenz. Menschen mit anderen Profilen leiten Kitas erfolgreich, etwa mit guter Organisation im Team und Unterstützung.","gelb"));
/* 8 Grenzen */
rk=0;FOLIEN.push({n:5,html:`<h1>Was der Abgleich kann und was nicht</h1>
${R(`<div class="karte"><b>1 Selbstbeschreibung.</b> Das Profil kommt aus Gabis Antworten im Fragebogen. Sie kann sich anders einschätzen, als andere sie sehen.</div>`)}
${R(`<div class="karte"><b>2 Tendenz statt Eignung.</b> Die Berufeliste zeigt, welche Ausprägungen sich häufig günstig auswirken. Sie ist keine Eignungsdiagnose.</div>`)}
${R(`<div class="karte"><b>3 Weitere Faktoren.</b> Interessen, Fähigkeiten, Werte, Erfahrung und Rahmenbedingungen zählen für die Berufswahl mindestens genauso.</div>`)}
${R(`<div class="karte"><b>4 Profile verändern sich.</b> Persönlichkeit ist relativ konstant, aber veränderlich, und Gabi kann Schwächen im Beruf ausgleichen.</div>`)}
${R(`<div class="kasten gelb"><b>Für deine Aufgabe 4:</b> Beurteile, wie aussagekräftig der Abgleich für deine Berufswahl ist, und nutze diese vier Punkte.</div>`)}`});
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
/* von der Beamer-Ansicht aufgerufen: Schritt direkt anzeigen (0-basiert) */
function show(i){k=Math.max(0,Math.min(SCHRITTE.length-1,Number(i)||0));zeige()}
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
