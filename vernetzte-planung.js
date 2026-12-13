/* Vernetzte Unterrichtsplanung (nur Lehrkräfte)
   Eigene Seite #vup: dieselbe Ansicht und dieselben Daten wie die Unterrichtsbibliothek.
   Auf den Themenseiten steht unter „Schüleransicht ansehen“ zusätzlich der Lehrplanbezug.
   Quelle: LehrplanPLUS, Fachoberschule, Pädagogik/Psychologie 12 (S), PDF-Auszug vom 13.12.2026. */
(function(){
 var TITEL="Vernetzte Unterrichtsplanung";
 var LB={
  1:"Entwicklung als lebensumfassenden, multifaktoriell beeinflussten Prozess begreifen und pädagogisch gestalten",
  2:"Persönlichkeit und Identität beschreiben, erklären und reflektieren",
  3:"Aufgaben und Arbeitsfelder Sozialer Arbeit professionell einordnen",
  4:"In sozialen Beziehungen empathisch und zielführend kommunizieren und interagieren"
 };
 var S="Die Schülerinnen und Schüler ";
 var K={
  merkmale:"beschreiben Merkmale von Entwicklung anhand von Lebenssituationen, um zu verstehen, dass Entwicklungsverläufe multifaktoriell beeinflusst und individuell gestaltbar sind.",
  bedingungen:"erläutern Entwicklungsbedingungen und deren Zusammenspiel anhand verschiedener Lebenssituationen. Sie analysieren entwicklungsfördernde und entwicklungshemmende Erziehungseinflüsse.",
  psychoanalyse:"erklären die psychosexuelle Entwicklung und die Persönlichkeitsentwicklung aus psychoanalytischer Sicht und leiten daraus Konsequenzen für eine entwicklungs- und persönlichkeitsfördernde Erziehung ab. Die Grenzen des Erklärungswertes dieser Theorie zeigen sie kritisch auf.",
  bindung:"beobachten und reflektieren (auch eigene) Bindungsstile und setzen sich mit frühpädagogischen Ansätzen zur Förderung gelungener Bindung auseinander. Vor diesem Hintergrund gestalten sie Beziehungen verantwortungsvoll.",
  lebensspanne:"leiten auf der Grundlage der Entwicklungsanforderungen eines Lebensabschnittes aus der Perspektive der Lebensspannentheorie Handlungskonsequenzen für die bewusste Führung des persönlichen Lebens und die pädagogische Gestaltung beruflicher Situationen ab.",
  resilienz:"verdeutlichen die Bedeutung der Vulnerabilität und Resilienz in Erziehungs- und Alltagssituationen. Sie reflektieren Entwicklungseinflüsse in ihrer eigenen Biografie, ihren aktuellen Lebensentwürfen sowie ihr individuelles Risikoverhalten, um ggf. anstehende Verhaltensänderungen zur Stärkung ihrer Widerstandkraft eigenverantwortlich einzuleiten.",
  persoenlichkeit:"erkennen und verdeutlichen Stabilität, Veränderbarkeit und Einzigartigkeit als zentrale Merkmale der Persönlichkeitspsychologie. Sie reflektieren in Bezug auf die eigene Persönlichkeit charakteristische Muster des Denkens, Fühlens und Handelns.",
  bigfive:"erfassen mithilfe der fünf Dimensionen („Big Five“) die Strukturen von Persönlichkeit, um deren Relevanz für das Erleben und Verhalten in verschiedenen Bereichen des Lebens zu deuten.",
  theorien:"beschreiben und erklären „Persönlichkeit“ mithilfe der personenzentrierten Theorie und der sozialkognitiven Theorie. Ausgehend von der personenzentrierten Theorie sind sie sich darüber im Klaren, dass die Bildung des Selbstkonzepts in Zusammenhang mit Rückmeldungen durch Bezugspersonen sowie der Bewältigung von Erfahrungen steht und erkennen die Relevanz dieser Theorie für Erziehung, Beratung und Therapie. Sie reflektieren ihr eigenes Selbst und Selbstkonzept und leiten daraus Ziele für ihre eigene Lebensgestaltung ab. Auf der Grundlage der sozialkognitiven Theorie erkennen sie die Veränderbarkeit ihrer Selbstwirksamkeitserwartungen, um im Sinne der Selbstregulation eigenverantwortlich zu handeln.",
  marcia:"verdeutlichen das Identitätsmodell nach Marcia anhand eines Bereichs der Identitätsentwicklung, um mögliche Chancen und Probleme in der eigenen Persönlichkeitsfindung zu erfassen.",
  bewusstsein:"reflektieren den Zusammenhang von Bewusstsein, Selbstreflexion und Identität, um die eigene Identitätsfindung als Konstruktion und Prozess von individuellen Entscheidungen zu verstehen.",
  berufsfeld:"informieren sich im Berufsfeld Soziale Arbeit, um eigene Arbeits- und Studienmöglichkeiten zu reflektieren. Sie unterscheiden Aufgabenbereiche Sozialer Arbeit, sind sich deren Bedeutung innerhalb unserer Gesellschaft bewusst und verdeutlichen diese an ausgewählten Lebenssituationen.",
  einzelhilfe:"entwickeln für psychosoziale Problemstellungen ein Handlungskonzept im Sinne der Einzelhilfe und zeigen dadurch Modifikationsmöglichkeiten für das Erleben und Verhalten der Beteiligten auf.",
  lifemodel:"erläutern auf der Grundlage einer ökosozialen Theorie Austausch- und Anpassungsprozesse zwischen Menschen und deren verschiedenen Umwelten, um auch die Bedeutung von beispielsweise wirtschaftlichen und politischen Einflussfaktoren im Rahmen Sozialer Arbeit zu reflektieren und einzuschätzen. Sie nutzen Ressourcen und Möglichkeiten des Copings in verschiedenen Bereichen ihrer Lebensgestaltung im Sinne gelingender Selbststeuerung.",
  lebenswelt:"verdeutlichen die Arbeitsweisen Sozialer Arbeit aus der Perspektive der Lebensweltorientierung und erfassen dabei, dass die Berücksichtigung der individuellen Lebensverhältnisse und Betrachtungsweisen bei der Bewältigung unterschiedlicher Problemsituationen relevant sind.",
  prozesse:"verdeutlichen zwischenmenschliche Kommunikations- und Interaktionsprozesse anhand alltäglicher, beruflicher und schulischer Situationen. Hierbei verstehen sie Kommunikation als Grundlage menschlicher Kultur und sind sich der Funktionen von Kommunikation bewusst.",
  watzlawick:"analysieren Situationen aus unterschiedlichen Lebensbereichen auf der Basis der Kommunikationstheorie nach Paul Watzlawick, um so grundlegende Zusammenhänge kommunikativer Prozesse aufzuzeigen.",
  stoerungen:"sind sensibilisiert für die Entstehung von Kommunikationsstörungen und erklären diese an konkreten Situationen im Privatleben sowie in Schule und Beruf mithilfe der Theorie nach Watzlawick.",
  strategien:"leiten auf der Grundlage dieser Theorie Strategien zur Vermeidung von Kommunikationsstörungen, Konflikten und Missverständnissen ab. Sie zeigen in Kommunikationssituationen Techniken gelungener Kommunikation auf, um Konfliktgespräche erfolgreich zu führen.",
  empathie:"nehmen eine empathische Grundhaltung ein und gestalten mithilfe von Kommunikationstechniken soziale Beziehungen möglichst störungsfrei. Dabei reflektieren sie das eigene kommunikative Verhalten kritisch vor dem theoretischen Hintergrund.",
  kultur:"wenden ein situations- und personenangemessenes Gesprächsverhalten unter Berücksichtigung kulturbedingter Unterschiede in der Kommunikation an. Dadurch kommunizieren und handeln sie in interkulturellen Situationen verständnisvoll.",
  digital:"sind sensibilisiert für ihr kommunikatives Handeln im Kontext von digitalen Medien und daraus resultierenden Gefährdungen. Sie gehen mit dem Informationsaustausch in digitalen Medien kompetent und verantwortungsbewusst um."
 };
 var FREUD="Psychoanalytische Entwicklungstheorie nach Freud: ";
 var ROG="Personenzentrierte Theorie nach Rogers: ";
 var RALLE=ROG+"Aktualisierungstendenz, Selbstaktualisierung, organismischer Bewertungsprozess, Bewertungsbedingungen, Selbst, Selbstkonzept (Real- und Idealselbst), Kongruenzen und Inkongruenzen (zwischen Selbstkonzept und Erfahrung sowie Ideal- und Realselbst), Wahrnehmungsverzerrung und Wahrnehmungsverleugnung, Selbstachtung";
 var KONZ="Verhaltensorientiertes Konzept im Sinne der Einzelhilfe auf der Grundlage einer geeigneten Lerntheorie; Schritte des Vorgehens: Analyse, Planung, Verhaltensmodifikation, Evaluation";
 var LM="Annahmen und Begriffe des Life Models nach Germain/Gitterman: ";
 var TH="Lebensweltorientierte Soziale Arbeit nach Thiersch: ";
 var WG="Grundlagen der Kommunikationstheorie nach Watzlawick und Mitarbeitern";
 var GK="Gelungene Kommunikation auf der Grundlage der Kommunikationstheorie nach Watzlawick und Mitarbeitern";
 var KS="Entstehen von Kommunikationsstörungen beim ";
 /* je Thema: [Lernbereich, Kompetenzen, Inhalte] */
 var T={
  t12_1_1:[1,["merkmale","bedingungen"],["Merkmale des Begriffs Entwicklung","Bedingungen der Entwicklung: Anlage, Umwelt, Selbststeuerung und deren Wechselwirkungsprozesse"]],
  t12_1_2:[1,["psychoanalyse"],[FREUD+"topografisches Modell, Trieblehre, Persönlichkeitsentwicklung (Instanzenmodell)"]],
  t12_1_3:[1,["psychoanalyse"],[FREUD+"psychosexuelle und Persönlichkeitsentwicklung (Instanzenmodell)"]],
  t12_1_4:[1,["psychoanalyse"],[FREUD+"Abwehr als Ich-Funktion zur Bewältigung von Angst (Verdrängung, Projektion, Fixierung, Regression, Identifikation)"]],
  t12_1_5:[1,["psychoanalyse"],["Kritische Würdigung des Erklärungswertes der psychoanalytischen Theorie, z. B. mangelnde empirische Überprüfbarkeit der psychosexuellen Entwicklung"]],
  t12_1_6:[1,["bindung"],["Die sozialemotionale Entwicklung: Bindungsbegriff und Phasen der Bindungsentwicklung"]],
  t12_1_6t:[1,["bindung"],["Die sozialemotionale Entwicklung: Bindungstypologie"]],
  t12_1_6b:[1,["bindung"],["Frühpädagogische Überlegungen zur Förderung gelungener Bindung"]],
  t12_1_7:[1,["bindung"],["Primäre und sekundäre Bindungsbeziehungen (Jugend und Erwachsenenalter nach Ahnert)"]],
  t12_1_8:[1,["bindung"],["Frühpädagogische Überlegungen zur Förderung gelungener Bindung"]],
  t12_1_9:[1,["lebensspanne"],["Typische Entwicklungsanforderungen in der Lebensspanne (Baltes) aus einem der folgenden Bereiche: Jugend, ca. 11 bis 18 Jahre (z. B. Herausbildung der sozialen Fähigkeiten des moralischen Urteilens in den Kontexten von Freundeskreis und Bildungsinstitutionen), frühes Erwachsenenalter, ca. 18 bis 28 Jahre (z. B. Entfaltung der personalen Struktur von Selbst und Persönlichkeit)"]],
  t12_1_10:[1,["resilienz"],["Vulnerabilität und Resilienz: Schutzfaktoren, wie z. B. soziale Unterstützung, positive Peerkontakte, Selbstwertgefühl und Selbstwirksamkeitserwartungen"]],
  t12_2_01:[2,["persoenlichkeit"],["Begriff Persönlichkeitspsychologie, zentrale Merkmale des Begriffs Persönlichkeit (Stabilität, Veränderbarkeit, Einzigartigkeit)"]],
  t12_2_02:[2,["bigfive"],["Persönlichkeitsstruktur: Auszüge aus Persönlichkeitsinventaren"]],
  t12_2_04:[2,["bigfive"],["Persönlichkeitsstruktur: Persönlichkeitseigenschaften und Verhaltensdispositionen („Big Five“ nach Costa, Mc Crae, Auszüge aus Persönlichkeitsinventaren)"]],
  t12_2_05:[2,["theorien"],[ROG+"Aktualisierungstendenz"]],
  t12_2_08:[2,["theorien"],[ROG+"Selbst, Selbstkonzept (Real- und Idealselbst)"]],
  t12_2_09:[2,["theorien"],[ROG+"Bewertungsbedingungen, Selbst, Selbstkonzept, Selbstachtung"]],
  t12_2_10:[2,["theorien"],["Sozialkognitive Theorie nach Bandura: Überzeugungen, Selbstwirksamkeits-, Ergebnis- und Kompetenzerwartungen, Selbstregulation (Self-Evaluative- und Self-Efficacy-Mechanismen)"]],
  t12_2_11:[2,["marcia","bewusstsein"],["Identitätsfindung: Begriff Identität, Identitätsmodell nach Marcia (diffuse Identität, übernommene Identität, Moratorium, erarbeitete Identität) an einem Beispiel aus dem Jugendalter, wie z. B. sexuelle, ethnische oder berufliche Identität"]],
  t12_2_12:[2,["theorien"],[ROG+"Selbstkonzept, Wahrnehmungsverzerrung und Wahrnehmungsverleugnung"]],
  t12_2_13:[2,["theorien"],[ROG+"Selbstaktualisierung, organismischer Bewertungsprozess"]],
  t12_2_14:[2,["theorien"],[ROG+"Kongruenzen und Inkongruenzen (zwischen Selbstkonzept und Erfahrung sowie Ideal- und Realselbst)"]],
  t12_2_15:[2,["theorien"],[ROG+"Selbstkonzept, Wahrnehmungsverzerrung und Wahrnehmungsverleugnung, Selbstachtung"]],
  t12_2_16:[2,["theorien"],[ROG+"Kongruenzen und Inkongruenzen, Wahrnehmungsverzerrung und Wahrnehmungsverleugnung"]],
  t12_2_17:[2,["theorien"],[ROG+"Bewertungsbedingungen, Selbstachtung"]],
  t12_2_18:[2,["theorien"],[RALLE]],
  t12_2_19:[2,["theorien"],[RALLE]],
  t12_3_01:[3,["berufsfeld"],["Aufgabenbereiche Sozialer Arbeit: Sozialhilfe, Gesundheits- und Altenhilfe, Kinder- und Jugendhilfe"]],
  t12_3_02:[3,["berufsfeld"],["Aufgabenbereiche Sozialer Arbeit: Sozialhilfe, Gesundheits- und Altenhilfe, Kinder- und Jugendhilfe"]],
  t12_3_03:[3,["einzelhilfe"],[KONZ]],t12_3_04:[3,["einzelhilfe"],[KONZ]],t12_3_05:[3,["einzelhilfe"],[KONZ]],
  t12_3_06:[3,["einzelhilfe"],[KONZ]],t12_3_07:[3,["einzelhilfe"],[KONZ]],t12_3_08:[3,["einzelhilfe"],[KONZ]],
  t12_3_09:[3,["lifemodel"],[LM+"Ökologie, Transaktion"]],
  t12_3_10:[3,["lifemodel"],[LM+"Anpassung"]],
  t12_3_11:[3,["lifemodel"],[LM+"Habitat, Nische"]],
  t12_3_12:[3,["lifemodel"],[LM+"Lebens-Stress, Coping, Ressourcen"]],
  t12_3_13:[3,["lifemodel"],[LM+"Ökologie, Transaktion, Anpassung, Habitat, Nische, Lebens-Stress, Coping, Ressourcen"]],
  t12_3_14:[3,["lifemodel"],[LM+"Ökologie, Transaktion, Anpassung, Habitat, Nische, Lebens-Stress, Coping, Ressourcen"]],
  t12_3_15:[3,["lifemodel"],[LM+"Ökologie, Transaktion, Anpassung, Habitat, Nische, Lebens-Stress, Coping, Ressourcen"]],
  t12_3_16:[3,["lebenswelt"],[TH+"Begriff Lebenswelt, Dimensionen der Analyse der Lebenswelt (erfahrene Zeit, erfahrener Raum, soziale Bezüge, Bewältigungsaufgaben, Hilfe zur Selbsthilfe, gesellschaftliche Bedingungen)"]],
  t12_3_17:[3,["lebenswelt"],[TH+"Struktur- und Handlungsmaximen Sozialer Arbeit (Prävention, Alltagsnähe, Regionalisierung/Dezentralisierung, Integration, Partizipation, Vernetzung)"]],
  t12_4_01:[4,["prozesse"],["Begriffe soziale Kommunikation und soziale Interaktion"]],
  t12_4_02:[4,["prozesse"],["Begriffe soziale Kommunikation und soziale Interaktion",GK]],
  t12_4_03:[4,["prozesse"],["Organon-Modell nach Bühler"]],
  t12_4_04:[4,["watzlawick","stoerungen"],[WG,KS+"1. Axiom (Abweisung, widerwillige Annahme, Entwertung, Symptom als Kommunikation)"]],
  t12_4_05:[4,["watzlawick","stoerungen"],[WG,KS+"2. Axiom (Uneinigkeit auf der Inhalts-, oder Beziehungsebene, Konfusion zwischen den beiden Aspekten, unterschiedliche Ich- und Du-Definitionen, Beziehungsblindheit)"]],
  t12_4_06:[4,["watzlawick","stoerungen"],[WG,KS+"3. Axiom (widersprüchliche Interpunktion von Ereignisabfolgen, selbsterfüllende Prophezeiung, Ausüben von Druck und Zwang)"]],
  t12_4_07:[4,["watzlawick","stoerungen"],[WG,KS+"4. Axiom (Mehrdeutigkeit von digitaler und analoger Modalität, Überwiegen einer Modalität, Nicht-Übereinstimmung von digitaler und analoger Modalität)"]],
  t12_4_08:[4,["watzlawick","stoerungen"],[WG,KS+"5. Axiom (symmetrische Eskalation, starre Komplementarität)"]],
  t12_4_09:[4,["watzlawick","stoerungen"],[WG,GK]],
  t12_4_10:[4,["strategien","empathie"],["Kommunikationstechniken: Metakommunikation, Ich-Botschaften"]],
  t12_4_11:[4,["strategien","empathie"],["Kommunikationstechniken: aktives Zuhören, Feedback"]],
  t12_4_12:[4,["kultur"],["Besonderheiten und Missverständnisse in der Kommunikation aufgrund von kulturspezifischen Unterschieden, wie z. B. Werte und Normen (u. a. Gleichbehandlung der Frau), sprachliche Besonderheiten (unterschiedliche verbale und nonverbale Codes), Aussehen, Kultur in Sprache (u. a. Begrüßungsrituale, Körperkontakt, Nähe und Distanz)"]],
  t12_4_13:[4,["digital"],["Besonderheiten des Kommunikationsverlaufs bei der Nutzung von digitalen Medien, z. B. von Internetforen, sozialen Netzwerken, Chatrooms","Mögliche Gefährdungen, z. B. Datenmissbrauch, Missbrauch der Anonymität (Cybermobbing), Vernachlässigen realer Beziehungen"]]
 };
 function li(a){return a.map(function(x){return"<li>"+x+"</li>"}).join("")}
 function box(id){
  var d=T[id];if(!d)return"";
  return'<section class="vup-lp" aria-label="Lehrplanbezug"><div class="vup-lp-k"><b>Lehrplanbezug · LehrplanPLUS FOS 12</b><small>Lernbereich '+d[0]+": "+LB[d[0]]+'</small></div><div class="vup-lp-s"><div><h4>Inhalte</h4><ul>'+li(d[2])+'</ul></div><div><h4>Kompetenzerwartungen</h4><p>'+S+"…</p><ul>"+li(d[1].map(function(k){return K[k]}))+"</ul></div></div></section>";
 }
 function css(){
  if(document.getElementById("vupCss"))return;
  var s=document.createElement("style");s.id="vupCss";
  s.textContent=".vup-lp{margin-top:14px;background:#fff;border:1px solid var(--line,#dce7ef);border-left:6px solid var(--c,#3A8FD4);border-radius:14px;padding:14px 16px;text-align:left;color:var(--ink,#17384f)}.vup-lp-k b{display:block;color:var(--t,#075a9d);font-size:14px}.vup-lp-k small{display:block;letter-spacing:0;margin-top:2px;color:var(--muted,#6c8190);font-size:12.5px}.vup-lp-s{display:grid;grid-template-columns:1fr 1fr;gap:6px 24px;margin-top:10px}.vup-lp h4{margin:0 0 4px;font-size:13px}.vup-lp p{margin:0 0 2px;font-size:13px;color:var(--muted,#6c8190)}.vup-lp ul{margin:0;padding-left:18px;font-size:13.5px;line-height:1.5}.vup-lp li{margin-bottom:4px}@media(max-width:800px){.vup-lp-s{grid-template-columns:1fr}}";
  document.head.appendChild(s);
 }
 function baue(html,fn){var t=document.createElement("template");t.innerHTML=html;fn(t.content);return t.innerHTML}

 var V=window.LXVUP={
  aktiv:false,
  /* merkt sich, ob man sich gerade in der Vernetzten Unterrichtsplanung bewegt */
  route:function(seite){
   if(seite==="vup")V.aktiv=true;
   else if(/^(news|start|unterricht|lk-unterricht|lk-inhalte|lk-planung|wochenauftrag|live|lernstaende|kw-checkouts|team|pp-auftraege)$/.test(seite))V.aktiv=false;
  },
  uebersicht:function(html){
   return baue(html,function(w){
    var h=w.querySelector(".page-head h1");if(h)h.textContent=TITEL;
   });
  },
  thema:function(html,id){
   css();
   return baue(html,function(w){
    var z=w.querySelector('button[data-kw="wand"]');if(z)z.textContent="← "+TITEL;
    var kopf=w.querySelector("header.kw-kopf"),lp=box(id);if(!kopf||!lp)return;
    var akt=kopf.querySelector(".kw-aktionen");
    if(akt)akt.insertAdjacentHTML("afterend",lp);else kopf.insertAdjacentHTML("beforeend",lp);
   });
  }
 };
 document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest("a.nav-link,a.brand");
  if(a&&a.getAttribute("data-page")!=="vup")V.aktiv=false;
 },true);
})();
