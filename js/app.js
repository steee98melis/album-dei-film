{
const PER = 16, RATIO = 1.47, KEY = "albumfilm.v2";
const DECS = [1900,1910,1920,1930,1940,1950,1960,1970,1980,1990,2000,2010,2020];
const NAMES = {1900:"Primo Novecento",1910:"Anni Dieci",1920:"Anni Venti",1930:"Anni Trenta",1940:"Anni Quaranta",1950:"Anni Cinquanta",1960:"Anni Sessanta",1970:"Anni Settanta",1980:"Anni Ottanta",1990:"Anni Novanta",2000:"Anni Duemila",2010:"Anni Dieci del Duemila",2020:"Anni Venti del Duemila"};
// in ordine di arrivo (decide i numeri); tutte escono dalle bustine
// i film sono in js/films.js (FILMS) insieme alle miniature (THUMBS)
// bustine: composte a caso al momento dell'arrivo dei poster, con una regola di equilibrio:
// al massimo una leggendaria per bustina e mai bustine fatte solo di rare o leggendarie (in futuro: "god pack" speciali)
const BUSTINE = [
  ["onda", "totoro", "steamboat"],
  ["2001", "perfectdays", "digimon"],
  ["metropolis", "grease", "sorpasso"],
  ["spiderman", "biancaneve", "wargame"],
  ["dbz", "godzilla", "boyhood"],
  ["kingkong", "goonies", "donnie"],
  ["walle", "pulp", "alien"],
  ["fantasia", "wildrobot", "bladerunner"],
  ["dune", "kane", "gigante"],
  ["pinocchio", "spirited", "coco"],
  ["taxi", "bttf", "toystory"],
  ["akira", "vacanze", "perfectblue"],
  ["nosferatu", "dolcevita", "madmax"],
  ["starwars", "caligari", "insideout"],
  ["gertie", "conuts", "frankenstein"],
  ["casablanca", "spiderverse", "giungla"],
  ["ladri", "dragontrainer", "broly"],
  ["psyco", "airone", "cenerentola"],
  ["settesamurai", "oz", "gatto2"],
  ["padrino", "buono", "insideout2"],
  ["incredibili", "ponyo", "nemo"],
  ["parasite", "barbie", "carica101"],
  ["porco", "superhero", "eeaao"],
  ["frozen", "releone", "ghostbusters"],
  ["ratatouille", "howl", "roma"],
  ["ssj", "kiki", "kungfupanda"],
  ["monello", "soul", "dragontrainer2"],
  ["toystory3", "squalo", "shrek"],
  ["lilli", "shining", "matrix"],
  ["dumbo", "zootropolis", "sirenetta"],
  ["lalaland", "jumanji", "up"],
  ["mammaaereo", "tempimoderni", "laputa"],
  ["madagascar", "mononoke", "battagliadei"],
  ["cabiria", "viale", "aladdin"],
  ["ottoemezzo", "alice", "fantozzi"],
  ["viaggioluna", "silenzio", "cars"],
  ["jazzsinger", "kaguya", "forrest"],
  ["jurassic", "lastrada", "lilo"],
  ["potemkin", "ghostshell", "peterpan"],
  ["rashomon", "sialzailvento", "titanic"],
  ["west", "fauno", "bugslife"],
  ["et", "finoallultimo", "mulan"],
  ["lucciole", "arancia", "pirati"],
  ["umbertod", "antz", "bambi"],
  ["settimosigillo", "cinemaparadiso", "stecchino"],
  ["400colpi", "bellabestia", "harrypotter"],
  ["lawrence", "interstellar", "aristogatti"],
  ["amarcord", "principeegitto", "cooler"],
  ["apocalypse", "toystory2", "predatori"],
  ["nausicaa", "monsters", "robinhood"],
  ["terminator2", "bellaaddormentata", "avatar"],
  ["vitaebella", "mediterraneo", "inception"],
  ["signoreanelli", "android13", "shrek2"],
  ["incontri", "transformers", "capamerica"],
  ["millennium", "ironman", "avengers"],
  ["cagliostro", "ran", "pompoko"],
  ["duel", "paprika", "guardiani"],
  ["vitelloni", "endgame", "pioggia"],
  ["oppenheimer", "sharktale", "thewild"],
  ["cignonero", "armageddon", "deepimpact"],
  ["kimba", "nadia", "atlantis"],
  ["terminator", "pirana", "pokemon"],
  ["horus", "pokemon2", "amazingspider2"],
  ["yamada", "tokyogodfathers", "homecoming"],
  ["paranoia", "pokemon3", "antman"],
  ["ultimacrociata", "marypoppins", "magnificisette"],
  ["stangata", "truman", "laguna"],
  ["tarzan", "luca", "paddington"],
  ["robinhood38", "mummia", "standbyme"],
  ["tiffany", "rebecca", "hercules"],
  ["ralph", "dracula", "infinitywar"],
  ["piangere", "tempiomaledetto", "rapunzel"],
  ["basil", "godzillaminusone", "uccelli"],
  ["storiainfinita", "biancabernie", "diecicomandamenti"],
  ["aliens", "uomoinvisibile", "edward"],
  ["guerramondi", "follieimperatore", "blackpanther"],
  ["guardieladri", "jedi", "moglievacanza"],
  ["coraline", "nightmare", "spadaroccia"],
  ["madmax79", "hook", "arsenico"],
  ["bluesbrothers", "principessasposa", "bighero6"],
  ["goldfinger", "batmanbegins", "gremlins"],
  ["brancaleone", "diehard", "elemental"],
  ["ladrobagdad", "westsidestory", "americanoroma"],
  ["grandefuga", "gulliver", "paneamore"],
  ["doncamillo", "pianetaproibito", "ventimila"],
  ["clayface", "intolerance", "goodfellas"],
  ["aurora", "vertigo", "fanny"],
  ["uomomacchina", "finestracortile", "persona"],
  ["lucicitta", "qualcunopiace", "padrino2"],
  ["viacolvento", "avventura", "toro"],
  ["vitameravigliosa", "gattopardo", "laureato"],
  ["terzouomo", "sentieri", "algeri"],
  ["viaggiotokyo", "rublev", "miifan"],
  ["dbzforte", "bardock", "gt100"],
  ["coolerritorno", "trunks", "cammino"],
  ["bojack", "biobroly", "resurrezionef"],
  ["tuttiinsieme", "kungfupanda2", "arrabbiamo"], ["zivago", "troppocattivi", "ricomincio"], ["pianetaselvaggio", "karatekid", "5leggende"], ["butch", "galline", "brian"], ["indovina", "spirit", "febbresabato"], ["trinita", "kungfupanda3", "aereopazzo"], ["taron", "troppocattivi2", "kungfupanda4"],
  ["polpette", "rainman", "casinoroyale"], ["sestosenso", "eraglaciale", "notteesamioggi"], ["sisteract", "quintoelemento", "juno"], ["diavoloprada", "nomerosa", "hungergames"], ["babe", "hpazkaban", "topgun"], ["bebop", "anastasia", "prettywoman"], ["pocahontas", "independence", "bebopfilm"], ["ghost", "bolt", "ciclone"], ["dirtydancing", "spiderman2", "hpdoni1"], ["quasiamici", "attimo", "oceans11"], ["doubtfire", "robocop", "spacejam"], ["mammamia", "cattivissimo", "hpdoni2"], ["gobbo", "nottemuseo", "mib"],
  ["notteesami", "perfetti", "oceania"],
  ["farfromhome", "thor3", "clonewars2008"], ["amazingspider", "deadpoolwolverine", "solo"], ["brandnewday", "wicked", "lastjedi"], ["encanto", "nowayhome", "riseskywalker"], ["wonka", "sing2", "clones"],
  ["mario2023", "hobbit1", "mandalorian"], ["it1990", "glassonion", "xmenwolverine"], ["deadpool", "knivesout", "wicked2"], ["it2017", "thor", "deadpool2"], ["sith", "thor2", "hobbit2"],
  ["thor4", "spiderman3", "menace"], ["mariogalaxy", "mandogrogu", "oceania2"], ["sing", "fabbricacioccolato", "wolverine2"], ["rogueone", "forceawakens", "it2"], ["red", "hobbit3", "mario1993"],
  ["across", "willywonka", "logan"], ["dune2", "topgunmav", "slamdunk"], ["yoju", "dogman", "clonewars"],
  ["pinocchiodalo", "hanabi", "cityofgod"], ["fugascimmie", "amelie", "notorious"], ["esorcista", "fiammapeccato", "ritrattofiamme"], ["endeva", "profondorosso", "stalker"], ["hulot", "accadde", "lasciamientrare"], ["senso", "mucchio", "nge"], ["ancoradomani", "furore", "benhur"], ["pinocchiozemeckis", "spietati", "brazil"], ["amicimiei2", "tram", "stanzafiglio"], ["altrafaccia", "filmrosso", "amicimiei"], ["revolution", "grandebellezza", "cielosopraberlino"], ["nottidicabiria", "fragole", "fightclub"], ["flow", "getout", "warscimmie"], ["eva2", "filmbianco", "eternalsunshine"], ["julesjim", "ryan", "atalante"], ["gladiatore", "memento", "regnoscimmie"], ["vitealtri", "budapest", "pinocchiogarrone"], ["disprezzo", "klaus", "kwai"], ["trainspotting", "gomorra", "pugno"], ["freaks", "pinocchiocomencini", "eva1"], ["albascimmie", "frenchconnection", "fargo"], ["scarpetterosse", "evadeathtrue", "postino"], ["seven", "lacosa", "appartamento"], ["divorzio", "dittatore", "zonainteresse"], ["cosagiusta", "mezzogiorno", "gladiatore2"], ["planetburton", "frankjr", "pinocchiodeltoro"], ["tigredragone", "intrigo", "cacciatore"], ["rocco", "evadeathrebirth", "quietplace"], ["annie", "quietplace2", "eva301"], ["lezionipiano", "socialnetwork", "pianetascimmie"], ["frontedelporto", "solitiignoti", "eva3"], ["kraven", "barrylyndon", "vellutoblu"], ["filmblu", "amicimiei3", "drivemycar"], ["nocountry", "evacontroeva", "yojimbo"], ["rapacita", "yourname", "ciociara"], ["iene", "videodrome", "falcomalta"]
];

// rarità (esperimento): comune, rara, leggendaria
const RARITY = {"avatar":"myth", "oppenheimer":"rare", "cignonero":"rare", "kimba":"rare", "cagliostro":"rare", "duel":"rare", "vitelloni":"rare", "ran":"rare", "paprika":"rare", "endgame":"rare", "incontri":"leg", "millennium":"rare", "ironman":"myth", "avengers":"rare", "viaggioluna":"myth", "jazzsinger":"myth", "jurassic":"myth", "potemkin":"myth", "rashomon":"leg", "west":"leg", "et":"leg", "lucciole":"leg", "umbertod":"rare", "lastrada":"rare", "settimosigillo":"rare", "400colpi":"rare", "finoallultimo":"myth", "lawrence":"rare", "arancia":"rare", "amarcord":"rare", "apocalypse":"rare", "nausicaa":"rare", "cinemaparadiso":"rare", "bellabestia":"rare", "silenzio":"rare", "terminator2":"myth", "ghostshell":"rare", "vitaebella":"rare", "antz":"rare", "principeegitto":"rare", "signoreanelli":"leg", "fauno":"rare", "sialzailvento":"rare", "kaguya":"rare", "interstellar":"rare", "steamboat":"myth", "biancaneve":"myth", "kane":"myth", "2001":"myth", "starwars":"myth", "toystory":"myth", "gertie":"leg", "nosferatu":"leg", "metropolis":"leg", "kingkong":"leg", "settesamurai":"leg", "godzilla":"leg", "psyco":"leg", "padrino":"leg", "akira":"leg", "pulp":"leg", "spirited":"leg", "spiderverse":"myth", "caligari":"leg", "oz":"leg", "ladri":"leg", "dolcevita":"leg", "bladerunner":"leg", "cabiria":"myth", "roma":"leg", "ottoemezzo":"leg", "squalo":"myth", "matrix":"leg", "parasite":"myth", "pinocchio":"rare", "casablanca":"rare", "totoro":"leg", "frankenstein":"rare", "carica101":"rare", "sirenetta":"rare", "fantozzi":"rare", "gigante":"rare", "digimon":"rare", "wargame":"rare", "donnie":"rare", "boyhood":"rare", "sorpasso":"rare", "perfectblue":"rare", "taxi":"rare", "alien":"rare", "fantasia":"myth", "buono":"rare", "dragontrainer":"rare", "airone":"rare", "monello":"rare", "tempimoderni":"rare", "viale":"rare", "shining":"rare", "releone":"rare", "mononoke":"rare", "shrek":"myth", "howl":"rare", "eeaao":"rare", "terminator":"rare", "horus":"rare", "yamada":"rare", "tokyogodfathers":"rare", "paranoia":"rare", "intolerance":"leg", "aurora":"leg", "uomomacchina":"leg", "lucicitta":"leg", "viacolvento":"leg", "vitameravigliosa":"leg", "terzouomo":"leg", "viaggiotokyo":"leg", "finestracortile":"leg", "sentieri":"leg", "vertigo":"leg", "qualcunopiace":"leg", "avventura":"leg", "gattopardo":"leg", "rublev":"leg", "algeri":"leg", "persona":"leg", "laureato":"leg", "padrino2":"leg", "toro":"leg", "fanny":"leg", "goodfellas":"leg", "bardock":"rare", "trunks":"rare", "dbz":"rare", "conuts":"rare", "pianetaselvaggio":"rare", "across":"leg", "willywonka":"rare", "logan":"rare", "dune2":"rare", "topgunmav":"rare", "slamdunk":"rare", "yoju":"rare", "clonewars":"rare", "seven":"rare", "flow":"rare", "zonainteresse":"rare", "ancoradomani":"rare", "pinocchiodeltoro":"rare", "pinocchiocomencini":"rare", "drivemycar":"rare", "ritrattofiamme":"rare", "klaus":"rare", "getout":"rare", "yourname":"rare", "budapest":"rare", "grandebellezza":"rare", "socialnetwork":"rare", "lasciamientrare":"rare", "gomorra":"rare", "nocountry":"rare", "tigredragone":"rare", "gladiatore":"rare", "fightclub":"rare", "ryan":"leg", "eva301":"rare", "evadeathrebirth":"rare", "nge":"leg", "endeva":"rare", "memento":"rare", "amelie":"rare", "vitealtri":"rare", "eternalsunshine":"rare", "cityofgod":"rare", "stanzafiglio":"rare", "hanabi":"rare", "trainspotting":"rare", "fargo":"rare", "postino":"rare", "filmblu":"rare", "filmbianco":"rare", "filmrosso":"rare", "lezionipiano":"rare", "iene":"rare", "spietati":"rare", "cosagiusta":"rare", "cielosopraberlino":"rare", "vellutoblu":"rare", "brazil":"rare", "videodrome":"rare", "lacosa":"rare", "stalker":"leg", "cacciatore":"rare", "annie":"rare", "profondorosso":"rare", "barrylyndon":"leg", "amicimiei":"rare", "frankjr":"rare", "esorcista":"myth", "frenchconnection":"rare", "mucchio":"rare", "pianetascimmie":"leg", "pugno":"leg", "disprezzo":"rare", "julesjim":"rare", "yojimbo":"rare", "divorzio":"rare", "rocco":"rare", "ciociara":"rare", "appartamento":"leg", "intrigo":"leg", "benhur":"myth", "solitiignoti":"rare", "nottidicabiria":"rare", "fragole":"leg", "kwai":"leg", "senso":"rare", "frontedelporto":"leg", "hulot":"rare", "mezzogiorno":"rare", "tram":"leg", "evacontroeva":"leg", "scarpetterosse":"rare", "notorious":"rare", "fiammapeccato":"rare", "dittatore":"leg", "furore":"rare", "atalante":"rare", "accadde":"leg", "freaks":"myth", "rapacita":"leg"};
const RN = {com:"Comune", rare:"Rara", leg:"Leggendaria", myth:"Mitica"};
const LEGLIKE = r => r === "leg" || r === "myth";
FILMS.forEach(f => f.r = RARITY[f.id] || "com");
const rc = f => f.r === "com" ? "" : " r-" + f.r;
// simboli: rombo per le rare, statuetta dorata per le leggendarie
const OSCAR = `<svg class="rko" viewBox="0 0 8 14" aria-hidden="true"><use href="#oscar"/></svg>`;
// stella dorata per le mitiche
const MSTAR = `<svg class="rkm" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0l1.5 4.5L12 6l-4.5 1.5L6 12l-1.5-4.5L0 6l4.5-1.5z"/></svg>`;
const FILMICO = `<svg class="filmico" viewBox="0 0 16 12" aria-hidden="true"><rect x=".7" y=".7" width="14.6" height="10.6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="4.4" y="3.2" width="7.2" height="5.6" rx=".6" fill="currentColor" opacity=".85"/><g fill="currentColor"><rect x="1.8" y="2.2" width="1.3" height="1.3" rx=".3"/><rect x="1.8" y="5.35" width="1.3" height="1.3" rx=".3"/><rect x="1.8" y="8.5" width="1.3" height="1.3" rx=".3"/><rect x="12.9" y="2.2" width="1.3" height="1.3" rx=".3"/><rect x="12.9" y="5.35" width="1.3" height="1.3" rx=".3"/><rect x="12.9" y="8.5" width="1.3" height="1.3" rx=".3"/></g></svg>`;
const rgCap = d => `<div class="cap capn"><span>R${d.r}</span><span class="cyr rgnf" title="${d.nf} film diretti">${FILMICO}${d.nf}</span></div>`;
const rk = f => f.r === "myth" ? MSTAR : f.r === "leg" ? OSCAR : f.r === "rare" ? `<i class="rk rare"></i>` : `<i class="rk com"></i>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const pad = n => String(n).padStart(3,"0");
const decOf = y => Math.floor(y/10)*10;
// avanti veloce: ogni attesa e animazione in corso si può chiudere subito con un tocco
const RUN = new Set(), WAITS = new Set();
let FAST = false;
const wait = ms => new Promise(r => { if (RM() || FAST) return r(); const o = {r}; o.t = setTimeout(() => { WAITS.delete(o); r(); }, ms); WAITS.add(o); });
function skipAnims(){ WAITS.forEach(o => { clearTimeout(o.t); o.r(); }); WAITS.clear(); [...RUN].forEach(a => { try { a.finish(); } catch(e) {} }); }
const RM = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);
// animazioni fluide con la Web Animations API
function anim(el, kf, dur, ease = "cubic-bezier(.22,.8,.24,1)", delay = 0){
  const q = RM() || FAST;
  if (q) {
    // senza animazione: applica subito lo stato finale
    el.getAnimations().forEach(x => { if (!(window.CSSAnimation && x instanceof CSSAnimation)) x.cancel(); }); RUN.forEach(x => { if (x.effect && x.effect.target === el) RUN.delete(x); });
    const last = kf[kf.length - 1]; for (const k in last) if (k !== "offset" && k !== "easing") el.style[k] = last[k];
    el._a = null; return Promise.resolve();
  }
  const a = el.animate(kf, {duration: q ? 1 : dur, easing: ease, delay: q ? 0 : delay, fill: "forwards"});
  const prev = el._a; el._a = a; RUN.add(a);
  // a fine animazione fissa i valori sull'elemento: le animazioni successive non riportano indietro filtri o posizioni
  return a.finished.then(() => { RUN.delete(a); try { a.commitStyles(); } catch(e) {} if (prev && prev !== a) prev.cancel(); }).catch(() => RUN.delete(a));
}

const byDec = {};
DECS.forEach(d => byDec[d] = []);
FILMS.forEach(f => { f.dec = decOf(f.y); const a = byDec[f.dec]; if (a) a.push(f); });
// ogni decennio ha almeno PER caselle, e cresce a gruppi di 4 lasciando sempre qualche posto libero
const CAP = {}, OFF = {}; let TOTAL = 0;
// dentro ogni decennio le carte seguono sempre l'ordine di uscita, anche quando se ne aggiungono di nuove
DECS.forEach(d => byDec[d].sort((x, y) => x.y - y.y || x.t.localeCompare(y.t, "it")));
DECS.forEach(d => { CAP[d] = Math.max(PER, Math.ceil((byDec[d].length + 4)/4)*4); OFF[d] = TOTAL; TOTAL += CAP[d]; byDec[d].forEach((f, k) => f.n = OFF[d] + k + 1); });
const byId = id => FILMS.find(f => f.id === id);
const PACKS = BUSTINE.filter(b => b.length === 3).map(b => b.map(byId)).filter(p => p.every(f => f && f.n));
// le bustine fisse di una volta: quelle dei box dei decenni si aggiungono in coda solo per il tempo dell'apertura
const OLDN = PACKS.length;
const boxN = () => { try { return +localStorage.getItem("albumfilm.boxn") || 0; } catch(e) { return 0; } };
// le figurine di partenza valgono come bustine già aperte
const BASE_PACKS = Math.floor(FILMS.filter(f => f.base).length / 3);
const WAITN = BUSTINE.filter(b => b.length < 3).reduce((s,b) => s + b.length, 0);

let placedS = new Set(), seen = new Set(), drawer = new Set();
try { const s = JSON.parse(localStorage.getItem(KEY) || "{}");
  (s.drawer || []).forEach(id => drawer.add(id));
  (s.placed || s.opened || []).forEach(id => { placedS.add(id); seen.add(id); });
  (s.seen || []).forEach(id => seen.add(id)); } catch(e) {}
let lkDeb = null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({placed:[...placedS], seen:[...seen], drawer:[...drawer]})); } catch(e) {} clearTimeout(lkDeb); lkDeb = setTimeout(() => { try { checkLinks(); } catch(e) {} }, 500); };
// prova una tantum: rimette nella sua bustina la carta di Digimon Adventure e le due compagne, per vedere la nuova animazione
try { if (!localStorage.getItem("albumfilm.prova-fx-26")) { const ids = ["harrypotter","hpazkaban","hpdoni1","hpdoni2","spiderman","spiderman2","amazingspider2","homecoming"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  try { const prev = JSON.parse(localStorage.getItem("albumfilm.lkreset") || "[]"); localStorage.setItem("albumfilm.lkreset", JSON.stringify([...new Set([...prev, ...out])])); } catch(e) {}
  for (let n = 1; n <= 26; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-25")) { const out = new Set(); BUSTINE.filter(x => x.length === 3).slice(-14).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  localStorage.setItem("albumfilm.lkreset", JSON.stringify([...out])); // i collegamenti di queste carte tornano da scoprire
  for (let n = 1; n <= 25; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-24")) { const ids = ["intolerance","aurora","uomomacchina","lucicitta","viacolvento","vitameravigliosa","terzouomo","viaggiotokyo"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 24; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-23")) { const ids = ["pokemon","pokemon2","pokemon3","amazingspider2","homecoming","antman","horus","yamada","paranoia","tokyogodfathers","pirana","terminator"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 23; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-22")) { const ids = ["kaguya","lucciole","antz","godzilla","oz","steamboat","matrix","starwars"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  localStorage.setItem("albumfilm.links", "[]");
  for (let n = 1; n <= 22; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-21")) { const ids = ["kaguya","lucciole","antz","godzilla","oz","steamboat","matrix","starwars"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  localStorage.setItem("albumfilm.links", "[]");
  for (let n = 1; n <= 21; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-20")) { const ids = ["west"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 20; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-19")) { const ids = ["jurassic","west"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 19; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-18")) { const ids = ["viaggioluna","jazzsinger","jurassic","potemkin","rashomon","west","et","lucciole"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 18; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-17")) { const ids = ["viaggioluna","jazzsinger","jurassic","potemkin","rashomon","west","et","lucciole"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 17; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-16")) { const out = new Set(); BUSTINE.filter(x => x.some(id => RARITY[id] === "leg")).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 16; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-15")) { const ids = ["gertie", "cabiria", "caligari", "oz", "roma", "ladri", "dolcevita", "ottoemezzo", "squalo", "bladerunner", "matrix", "parasite", "steamboat", "biancaneve", "kane", "2001", "starwars", "toystory", "nosferatu", "metropolis", "kingkong", "godzilla", "settesamurai", "psyco", "padrino", "akira", "pulp", "spirited", "spiderverse", "pinocchio", "casablanca", "totoro", "digimon", "dbz"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  for (let n = 1; n <= 15; n++) localStorage.setItem("albumfilm.prova-fx-" + n, "1"); localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-14")) { const ids = ["totoro"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-14","albumfilm.prova-fx-13","albumfilm.prova-fx-12","albumfilm.prova-fx-11","albumfilm.prova-fx-10","albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-13")) { const ids = ["totoro"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-13","albumfilm.prova-fx-12","albumfilm.prova-fx-11","albumfilm.prova-fx-10","albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-12")) { const ids = ["settesamurai","totoro"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-12","albumfilm.prova-fx-11","albumfilm.prova-fx-10","albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-11")) { seen.clear(); placedS.clear(); drawer.clear(); save(); localStorage.removeItem("albumfilm.temi");
  ["albumfilm.prova-fx-11","albumfilm.prova-fx-10","albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-10")) { seen.clear(); placedS.clear(); drawer.clear(); save(); localStorage.removeItem("albumfilm.temi");
  ["albumfilm.prova-fx-10","albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-9")) { const ids = ["totoro"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-9","albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-8")) { const ids = ["pinocchio","totoro","settesamurai"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-8","albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-7")) { const ids = ["pinocchio","casablanca","settesamurai","psyco","padrino","starwars","totoro"]; const out = new Set(); BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { out.add(id); seen.delete(id); placedS.delete(id); drawer.delete(id); })); save();
  try { const t = JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").filter(k => !out.has(k.split(":")[1])); localStorage.setItem("albumfilm.temi", JSON.stringify(t)); } catch(e) {}
  ["albumfilm.prova-fx-7","albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-6")) { const ids = ["biancaneve","2001","spiderverse"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); ["albumfilm.prova-fx-6","albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-5")) { const ids = ["biancaneve","2001","spiderverse"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); ["albumfilm.prova-fx-5","albumfilm.prova-fx-4","albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1","albumfilm.prova-digimon-2"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-4")) { const ids = ["nosferatu","kane","akira","toystory","spirited"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); localStorage.setItem("albumfilm.prova-fx-4", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-3")) { const ids = ["kingkong","godzilla","pulp"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); ["albumfilm.prova-fx-3","albumfilm.prova-fx-2","albumfilm.prova-fx-1"].forEach(k => localStorage.setItem(k, "1")); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-2")) { const ids = ["dbz","steamboat","kingkong","metropolis","godzilla","pulp"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); localStorage.setItem("albumfilm.prova-fx-2", "1"); localStorage.setItem("albumfilm.prova-fx-1", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-fx-1")) { const ids = ["dbz","steamboat","kingkong","gertie","metropolis","godzilla","pulp"]; BUSTINE.filter(x => x.some(id => ids.includes(id))).forEach(pb => pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); })); save(); localStorage.setItem("albumfilm.prova-fx-1", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-digimon-2")) { const pb = BUSTINE.find(x => x.includes("digimon")); if (pb) { pb.forEach(id => { seen.delete(id); placedS.delete(id); drawer.delete(id); }); save(); } localStorage.setItem("albumfilm.prova-digimon-2", "1"); } } catch(e) {}
const placed = f => f.base || placedS.has(f.id);
const packOut = p => p.every(f => seen.has(f.id));
const trayFilms = () => FILMS.filter(f => !f.base && f.n && seen.has(f.id) && !placedS.has(f.id) && !drawer.has(f.id));
// il cassetto: figurine trovate di film non ancora visti
const drawerFilms = () => FILMS.filter(f => f.n && drawer.has(f.id) && !placed(f));
// nella mano le carte stanno nell'ordine in cui sono uscite; a richiesta si ordinano per numero
let traySorted = false;
const trayOrder = () => { const seenOrder = [...seen]; const t = trayFilms(); return traySorted ? t.sort((a,b) => a.n - b.n) : t.sort((a,b) => seenOrder.indexOf(a.id) - seenOrder.indexOf(b.id)); };

// bordi pinzati: onde fitte e regolari
function wave(top, bot, n, a, steps = 6){
  const pts = [], N = n*steps;
  for (let j = 0; j <= N; j++) pts.push(`${(j/N*100).toFixed(2)}% ${top ? (a*(1-Math.cos(2*Math.PI*j/steps))/2).toFixed(3) : 0}%`);
  for (let j = N; j >= 0; j--) pts.push(`${(j/N*100).toFixed(2)}% ${bot ? (100 - a*(1-Math.cos(2*Math.PI*j/steps))/2).toFixed(3) : 100}%`);
  return `polygon(${pts.join(",")})`;
}
const rs = document.documentElement.style;
rs.setProperty("--zz", wave(true, true, 18, 1.5));
rs.setProperty("--zzo", wave(true, true, 34, .8));
rs.setProperty("--zzt", wave(true, false, 34, 6.6));
rs.setProperty("--zzb", wave(false, true, 34, .9));

// decoro: perforazioni da pellicola 35mm ai lati, cornice sottile come un fotogramma, banda da ciak sotto il titolo
const bagHTML = (lbl, top = true, bot = true, extra = "") => `<span class="bag">${top ? '<span class="crimp t"></span>' : ""}${bot ? '<span class="crimp b"></span>' : ""}${lbl ? `<span class="perf l"></span><span class="perf r"></span><span class="frm"></span><span class="lbl"><span class="l1">Album</span><span class="l2">dei film</span><span class="clap"></span>${extra}</span>` : ""}</span>`;
const ringHTML = k => `<svg class="ring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" class="tr"/><circle cx="20" cy="20" r="16" class="pr" style="stroke-dashoffset:${(100.53*(1-k/3)).toFixed(2)}"/></svg>`;
// miniature: tutte in pochi "fogli" (atlas/aN.jpg) per non superare il limite di file; 10 colonne, fino a 8 righe

const thumbBg = f => { const t = THUMBS[f.img]; if (!t) return ""; const [a, c, r, rows] = t;
  return `background-image:url(atlas/a${a}.jpg);background-size:1000% ${rows*100}%;background-position:${(c/9*100).toFixed(3)}% ${rows > 1 ? (r/(rows - 1)*100).toFixed(3) : 0}%`; };
// nelle griglie bastano le miniature leggere; il poster grande si carica solo in primo piano, sopra la miniatura
const pic = (f, big) => `<div class="pic">${THUMBS[f.img] ? `<i class="th" role="img" aria-label="Poster di ${esc(f.t)}" style="${thumbBg(f)}"></i>` : `<img src="${esc(f.img)}" alt="Poster di ${esc(f.t)}" loading="${big ? "eager" : "lazy"}" decoding="async">`}${big ? `<img src="${esc(f.img)}" alt="" decoding="async"${f.fit ? ` style="object-fit:${esc(f.fit)}"` : ""}>` : ""}</div>`;
// segno "esordio" sul retro delle carte che sono il primo film di un regista con la sua carta
const ffBadge = f => { try { return DIRS.some(d => rgFF(d) === f) ? '<span class="ffb" title="Primo film del regista"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9l7.1-.6z"/><text x="12" y="15.6" text-anchor="middle">1</text></svg>Esordio</span>' : ""; } catch(e) { return ""; } };
const backHTML = f => `<div class="in"><div class="top"><span>N. ${pad(f.n)}</span><span>${NAMES[f.dec]}</span></div><h3>${esc(f.t)}</h3>${f.o !== f.t ? `<p class="orig">${esc(f.o)}</p>` : ""}<dl><dt>Anno</dt><dd>${f.y}</dd><dt>Regia</dt><dd>${ffBadge(f) ? `<span class="ffr"><span>${esc(f.d)}</span>${ffBadge(f)}</span>` : esc(f.d)}</dd><dt>Paese</dt><dd>${esc(f.p)}</dd><dt>Genere</dt><dd>${esc(f.g)}</dd><dt>Rarità</dt><dd>${rk(f)}${RN[f.r]}</dd></dl><p class="why">${esc(f.why)}</p><p class="ctx">${esc(f.ctx)}</p></div>`;
const filledSlot = f => `<button class="card${rc(f)}" type="button" data-id="${esc(f.id)}" aria-label="${esc(f.t)}, ${f.y}: apri la figurina">${pic(f)}</button><div class="cap capn"><span title="${RN[f.r]}">${rk(f)}<em>N.</em>&nbsp;${pad(f.n)}</span><span class="cyr">${f.y}</span></div>`;
const ghostSlot = f => `<div class="empty ghost" data-n="${f.n}" data-id="${esc(f.id)}" aria-label="Casella ${f.n}: ${esc(f.t)}, nel cassetto"><div class="pic"><img src="${esc(f.img)}" alt="" loading="lazy"><b>${pad(f.n)}</b></div></div><div class="cap"><span class="nc">nel cassetto</span><span>${pad(f.n)}</span></div>`;
const slotHTML = (f, n) => f && placed(f) ? filledSlot(f) : f && drawer.has(f.id) ? ghostSlot(f) : emptySlot(n);
// casella vuota: le comuni restano semplici, rare/leggendarie/mitiche hanno una cornice tratteggiata a tema
const ERN = {rare:"Rara", leg:"Leggendaria", myth:"Mitica"}, ERG = {rare:"erRare", leg:"erLeg", myth:"erMyth"};
const erFrame = r => `<svg class="erfr" preserveAspectRatio="none" viewBox="0 0 100 147" aria-hidden="true"><rect x="0" y="0" width="100" height="147" rx="1" stroke="url(#${ERG[r]})"/>${r === "myth" ? `<rect class="in" x="5" y="5" width="90" height="137" stroke="url(#${ERG[r]})"/>` : ""}</svg>`;
const emptySlot = n => { const f = FILMS.find(x => x.n === n), r = f && ERN[f.r] ? f.r : "";
  return `<div class="empty${r ? " er er-" + r : ""}" data-n="${n}" aria-label="Casella ${n} vuota${r ? ", " + ERN[r].toLowerCase() : ""}"><div class="pic">${r ? erFrame(r) : ""}<b>${pad(n)}</b>${r ? `<small>${ERN[r]}</small>` : ""}</div></div><div class="cap"></div>`; };
document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="erRare" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a7b0b9"/><stop offset=".35" stop-color="#eef0f2"/><stop offset=".6" stop-color="#7f8994"/><stop offset="1" stop-color="#cfd4d9"/></linearGradient>
<linearGradient id="erLeg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8fc8"/><stop offset=".28" stop-color="#7fd0ff"/><stop offset=".52" stop-color="#9fe88a"/><stop offset=".76" stop-color="#ffd86a"/><stop offset="1" stop-color="#c49aff"/></linearGradient>
<linearGradient id="erMyth" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a87512"/><stop offset=".3" stop-color="#f0c45a"/><stop offset=".5" stop-color="#fff2c0"/><stop offset=".7" stop-color="#d39a32"/><stop offset="1" stop-color="#8f600e"/></linearGradient></defs></svg>`);

function bump(id, v, b){ const el = $(id); if (el.textContent === String(v)) return; el.textContent = v; if (b) { el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } }
function stats(b){
  const c = FILMS.filter(f => f.n && placed(f)).length;
  bump("sCards", c, b); bump("sPacks", PACKS.slice(0, OLDN).filter(packOut).length + BASE_PACKS + boxN(), b); bump("sPct", Math.round(c/TOTAL*100) + "%", b); $("sRing").style.setProperty("--p", (c/TOTAL*100).toFixed(1));
  $("sCardsL").textContent = `figurine su ${TOTAL}`;
  const pl = FILMS.filter(f => f.n && placed(f)), cnt = r => pl.filter(f => f.r === r).length;
  bump("rMyth", cnt("myth"), b); bump("rLeg", cnt("leg"), b); bump("rRare", cnt("rare"), b); bump("rCom", cnt("com"), b);
  const dn = drawerFilms().length; $("nBadge").textContent = dn; $("nBadge").hidden = !dn;
  try { temiBadge(); } catch(e) {}
  try { const n = rgHand().length, rb = $("rgBadge"); rb.hidden = !n; rb.textContent = n ? n : ""; } catch(e) {}
  try { bump("rLinks", LINKS.filter(lkDone).length + "/" + LINKS.length, b); } catch(e) {}
}
let active = DECS[0];
// scorre solo la dorsale in orizzontale, mai la pagina
const setActive = d => { active = d; const sp = $("spine"); sp.querySelectorAll(".dec").forEach(b => { const on = b.dataset.d == d; if (b.getAttribute("aria-pressed") !== String(on)) b.setAttribute("aria-pressed", on);
  if (on && sp.scrollWidth > sp.clientWidth) { const x = b.offsetLeft - (sp.clientWidth - b.offsetWidth)/2; if (Math.abs(sp.scrollLeft - x) > 4) sp.scrollTo({left:x, behavior:"smooth"}); } }); };
const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) setActive(+e.target.id.slice(1)); }); }, {rootMargin:"-30% 0px -60% 0px"});
function renderSpine(){
  $("spine").innerHTML = DECS.map(d => {
    const c = byDec[d].filter(placed).length;
    return `<button class="dec${c === CAP[d] ? " full" : ""}" type="button" data-d="${d}" aria-pressed="false" aria-label="${NAMES[d]}, ${c} su ${CAP[d]}"><span class="lab">${d}</span><span class="bar"><i style="width:${(c/CAP[d]*100).toFixed(1)}%"></i></span><span class="cnt">${c}<small>/${CAP[d]}</small></span></button>`;
  }).join("");
  setActive(active);
}
function renderAlbum(){
  $("album").innerHTML = DECS.map((d,di) => {
    const slots = Array.from({length:CAP[d]}, (_,k) => { const n = OFF[d] + k + 1, f = byDec[d][k];
      return `<div class="slot" id="s${n}">${slotHTML(f, n)}</div>`; }).join("");
    return `<section class="page" id="d${d}"><div class="hd"><h2>${NAMES[d]}</h2><span class="yrs">${d}–${d+9}</span></div><div class="grid">${slots}</div></section>`;
  }).join("");
  document.querySelectorAll("section.page").forEach(s => io.observe(s));
}
function renderShelf(){
  // le bustine fisse non ci sono più: in edicola si prendono dai box dei decenni
  const av = [];
  // oltre le 5 bustine si raggruppano in mazzetti da 5, che si aprono tutti insieme
  const one = o => `<button class="pack" type="button" data-p="${o.i}" aria-label="Apri una bustina">${bagHTML(true)}</button>`;
  let h = "";
  let spk = []; try { spk = specialPacks(); } catch(e) {}
  let shq = []; try { shq = shPacks(); } catch(e) {}
  const kparts = [spk.length && (spk.length === 1 ? "1 bustina speciale" : spk.length + " bustine speciali"), shq.length && (shq.length === 1 ? "1 di corti" : shq.length + " di corti"), (spk.length || shq.length) && av.length && av.length + " normal" + (av.length === 1 ? "e" : "i")].filter(Boolean);
  const ktxt = kparts.length ? kparts.join(kparts.length > 2 ? ", " : " e ").replace(/, ([^,]*)$/, " e $1") : "Scegli un decennio", ktot = av.length + spk.length + shq.length;
  if (true) { const shut = false; h = shut ? `<button class="kioskbtn shut" id="bKiosk" type="button" aria-label="Edicola chiusa">${KIOSK}<span class="ksh"><i></i><b>Chiuso</b></span><span class="kl"><b>Edicola</b><small>Nessuna bustina per ora</small></span></button>` : `<button class="kioskbtn${spk.length || shq.length ? " hasspec" : ""}" id="bKiosk" type="button" aria-label="Apri l'edicola: ${ktot} bustine">${KIOSK}<span class="kl"><b>Edicola</b><small>${ktxt}</small></span>${ktot ? `<em class="gcount">${ktot}</em>` : ""}</button>`; }
  else if (false) {}
  else if (false) { const full = Math.floor(av.length/5);
    for (let k = 0; k < full; k++) { const grp = av.slice(k*5, k*5 + 5); h += `<button class="pack grp" type="button" data-ps="${grp.map(o => o.i).join(",")}" aria-label="Apri un gruppo di 5 bustine"><span class="gb b2">${bagHTML(true)}</span><span class="gb b1">${bagHTML(true)}</span>${bagHTML(true)}<em class="gcount">×5</em></button>`; }
    h += av.slice(full*5).map(one).join("");
  } else h = av.map(one).join("");
  if (false && WAITN) h += `<div class="pack wait" role="img" aria-label="Bustina in preparazione: ${WAITN} figurine su 3">${bagHTML(true, true, true, ringHTML(WAITN))}</div><p class="wcap">In preparazione: si apre quando arrivano 3 figurine.</p>`;
  const sh = $("shelf");
  sh.innerHTML = h ? `<div class="srow"><p class="slabel">${ktot ? `Hai ${ktot} bustin${ktot===1?"a":"e"} da aprire` : "Nessuna bustina da aprire"}</p>${av.length > 1 && av.length <= 5 && !spk.length && !shq.length ? `<button class="tbtn" id="bOpenAll" type="button">Apri tutte</button>` : ""}</div>${h}` : "";
  sh.hidden = !h;
}
$("spine").addEventListener("click", e => { const b = e.target.closest(".dec"); if (!b) return; if (AMODE !== "film") setAMode("film"); $("d"+b.dataset.d).scrollIntoView({behavior:"smooth"}); });
$("atabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setAMode(b.dataset.m); });

/* ---------- primo piano di una figurina ---------- */
const stage = $("stage"), big = $("big"), flip = $("flip"), ffront = $("ffront"), fback = $("fback");
let src = null, vbusy = false;
const EASE = "transform .6s cubic-bezier(.2,.8,.2,1)";
function layout(){
  const vw = innerWidth, vh = innerHeight;
  const W = Math.round(Math.min(400, vw*0.86, (vh-110)/RATIO)), H = Math.round(W*RATIO);
  const L = Math.round((vw-W)/2), T = Math.max(12, Math.round((vh-74-H)/2));
  Object.assign(big.style, {width:W+"px", height:H+"px", left:L+"px", top:T+"px"});
  return {W, L, T};
}
function toSrc(){ const r = src.getBoundingClientRect(), b = layout(); return `translate(${r.left-b.L}px,${r.top-b.T}px) scale(${r.width/b.W})`; }
function openCard(btn){
  if (vbusy) return;
  const f = byId(btn.dataset.id); if (!f) return;
  src = btn;
  ffront.innerHTML = `<div class="card${rc(f)}" aria-hidden="true">${pic(f, true)}</div>`;
  fback.innerHTML = backHTML(f); fback.querySelector(".in")?.insertAdjacentHTML("beforeend", linksHTML(f));
  flip.classList.remove("turned");
  $("badd").hidden = !(drawer.has(f.id) && !placed(f));
  $("bplay").hidden = $("breplay").hidden = $("bunseen").hidden = !placed(f);
  stage.hidden = false;
  big.style.transition = "none"; big.style.transform = toSrc();
  src.style.visibility = "hidden";
  big.getBoundingClientRect();
  big.style.transition = EASE; big.style.transform = "none";
  stage.classList.add("on");
  flip.focus({preventScroll:true});
}
function closeCard(){
  if (!src || vbusy) return;
  vbusy = true;
  flip.classList.remove("turned");
  big.style.transition = EASE; big.style.transform = toSrc();
  stage.classList.remove("on");
  setTimeout(() => { stage.hidden = true; src.style.visibility = ""; src.focus({preventScroll:true}); src = null; vbusy = false; }, RM() ? 0 : 620);
}
// la carta si gira ogni volta che la tocchi; toccando fuori si chiude
function turnCard(){ const t = flip.classList.toggle("turned"); if (t) fback.querySelector(".in").scrollTop = 0; }
flip.addEventListener("click", e => { const l = e.target.closest(".lk"); if (l) { e.stopPropagation(); if (l.classList.contains("on")) openStory(l.dataset.lk); return; } turnCard(); });
flip.tabIndex = 0; flip.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); turnCard(); } });
stage.addEventListener("click", e => { if (!e.target.closest("#flip, .ctrl button")) closeCard(); });
// errore: la carta non era stata vista; torna nel cassetto e la casella diventa fantasma
$("bunseen").addEventListener("click", () => { if (!src || vbusy) return; const f = byId(src.dataset.id); closeCard(); setTimeout(() => { placedS.delete(f.id); drawer.add(f.id); save(); const sl = renderSlotOf(f); if (sl) anim(sl, [{opacity:0, transform:"scale(.96)"},{opacity:1, transform:"scale(1)"}], 600, "ease-out"); renderSpine(); stats(true); refreshView(); }, RM() ? 0 : 640); });
// rivedi l'animazione con cui la carta entra nell'album
$("bplay").addEventListener("click", () => { if (!src || vbusy) return; const id = src.dataset.id; closeCard(); setTimeout(() => openDemo(id, true), RM() ? 0 : 640); });
$("breplay").addEventListener("click", () => { if (!src || vbusy) return; const id = src.dataset.id; closeCard(); setTimeout(() => replayInsert(id), RM() ? 0 : 640); });
// dal cassetto: la carta torna in mano, si chiude il primo piano e si resta nel cassetto
$("badd").addEventListener("click", () => { if (!src || vbusy) return; const id = src.dataset.id; closeCard(); setTimeout(() => backToHand(id), RM() ? 0 : 640); });

/* ---------- apertura delle bustine (una o tutte insieme) ---------- */
const pk = $("pk"), area = $("pkArea"), hint = $("pkHint"), dots3 = $("pkDots"), bLater = $("pkLater");
let S = null;
function geo(){
  const vw = innerWidth, vh = innerHeight;
  const W = Math.round(Math.min(330, vw*0.74, (vh-190)/RATIO)), H = Math.round(W*RATIO);
  const cy = Math.round(Math.max(H/2 + 46, (vh - 70)/2));
  return {vw, vh, W, H, cx:Math.round(vw/2), cy, PW:Math.round(W*1.1), PH:Math.round(H*1.1)};
}
// pila: si vedono al massimo tre carte, le altre aspettano nascoste dietro
const stackT = i => { const k = Math.min(i, 2); return `translate(0px,${-k*16}px) scale(${1 - k*.045})`; };
const stackF = i => i ? "brightness(.42) blur(1.5px) grayscale(1)" : "brightness(1) blur(0px) grayscale(0)";
const stackO = i => i > 2 ? 0 : 1;
// più bustine si mettono in fila al centro, rimpicciolite quanto basta per stare nello schermo
let LAY = {n:1, s:1, step:0};
const packX = k => (k - (LAY.n - 1)/2) * LAY.step;
const packRot = k => LAY.n > 1 ? (k % 2 ? 2.5 : -2.5) : 0;
// con 3 o più bustine si mettono in fila una dietro l'altra, come un mazzo
const qOff = k => Math.min(k, 6);
const packPos = k => LAY.queue ? `translate(${qOff(k)*9}px,${-qOff(k)*12}px) rotate(0deg) scale(${LAY.s*(1 - qOff(k)*.035)})` : `translate(${packX(k)}px,0px) rotate(${packRot(k)}deg) scale(${LAY.s})`;
const setHint = t => { hint.style.opacity = t ? 1 : 0; if (t) hint.textContent = t; };
// sotto la carta: la sua rarità, con il simbolo
const rarTag = f => `<span class="rtag r-${f.r}">${f.r === "com" ? '<i class="rk com"></i>' : f.r === "rare" ? '<i class="rk rare"></i>' : f.r === "leg" ? OSCAR : MSTAR}${RN[f.r]}</span>`;
const setRar = f => { hint.style.opacity = 1; hint.innerHTML = rarTag(f); };
function setDots(){ const n = S.cards.length; dots3.innerHTML = n <= 6 ? S.cards.map((c,i) => `<i class="${i < S.step ? "on" : ""}"></i>`).join("") : `<span class="cnt">${Math.min(S.step + 1, n)} / ${n}</span>`; }
const packHTML = (k, g) => `<div class="opk" data-k="${k}"${k ? "" : ' id="opk"'} role="button" tabindex="${k ? -1 : 0}" aria-label="Strappa la bustina" style="left:${g.cx-g.PW/2}px;top:${g.cy-g.PH/2}px;width:${g.PW}px;height:${g.PH}px;--ph:${g.PH}px;z-index:40"><div class="fl"><div class="tilt"><div class="tear">${bagHTML(false, true, false)}</div><div class="body">${bagHTML(true, false, true)}</div><div class="gloss"></div></div></div></div>`;
function openPacks(list){
  if (S || !list.length) return;
  const g = geo(), n = list.length, gap = 18;
  const sc = Math.min(1, (g.vw*.94 - gap*(n-1)) / (n*g.PW));
  const multi = n > 1;
  LAY = multi ? {n:1, s:Math.min(1, (g.vh*.62)/g.PH), step:0, multi:n} : {n, s:sc, step:g.PW*sc + gap};
  S = {g, state:"intro", step:0, busy:true, packs:[], cards:[], btns:list.map(o => o.btn)};
  let html = multi ? packHTML(0, g).replace('<div class="fl">', `<div class="fl"><div class="mstack">${Array.from({length:Math.min(4, n - 1)}, (_, i) => `<span class="ms" style="--i:${i + 1}">${bagHTML(true)}</span>`).join("")}</div>`).replace(/<\/div><\/div><\/div>$/, `</div></div><em class="mcount">×${n}</em></div>`) : list.map((o,k) => packHTML(k, g)).join(""), c = 0;
  list.forEach(o => PACKS[o.i].forEach(f => { html += `<div class="pc" data-c="${c++}" style="left:${g.cx-g.W/2}px;top:${g.cy-g.H/2}px;width:${g.W}px;height:${g.H}px"><div class="flip"><div class="face"><div class="card${rc(f)}">${pic(f, true)}</div></div><div class="face back">${backHTML(f)}</div></div></div>`; }));
  area.innerHTML = html;
  S.packs = (multi ? [list[0]] : list).map((o,k) => ({el: area.querySelector(`.opk[data-k="${k}"]`), btn:o.btn, from:o.from, t:packPos(k)}));
  if (LAY.queue) S.packs.forEach((p,k) => { p.el.style.zIndex = 60 - Math.min(k, 50); if (k > 6) p.el.style.display = "none"; });
  c = 0;
  S.cards = list.flatMap((o,k0) => PACKS[o.i].map(f => { const k = multi ? 0 : k0, el = area.querySelector(`.pc[data-c="${c}"]`), idx = c++; el.style.opacity = 0; el.style.zIndex = 30 - Math.min(idx, 25); el.style.filter = stackF(idx); const t = `translate(${packX(k)}px,${g.H*.06*LAY.s}px) scale(${.96*LAY.s})`; el.style.transform = t; return {f, el, fl: el.querySelector(".flip"), pack:k, t}; }));
  // oltre le 25 carte lo z-index è uguale per tutte: l'ordine nel DOM decide, quindi le carte successive vanno messe prima
  S.cards.forEach(c => area.prepend(c.el));
  // su iPhone troppe carte con filtri e poster finiscono la memoria: si disegnano solo le prime tre della pila
  S.cards.forEach((c,i) => { if (i > 2) c.el.style.display = "none"; });
  dots3.style.top = (g.cy + g.H/2 + 18) + "px"; dots3.style.opacity = 0;
  hint.style.top = (g.cy + g.H/2 + 34) + "px";
  pk.hidden = false; bLater.hidden = false; $("pkSkip").hidden = false;
  requestAnimationFrame(() => pk.classList.add("on"));
  S.btns.forEach(b => b && (b.style.visibility = "hidden"));
  Promise.all(S.packs.map((p,k) => { const r = p.from || p.btn.getBoundingClientRect();
    return anim(p.el, [{transform:`translate(${r.left + r.width/2 - g.cx}px,${r.top + r.height/2 - g.cy}px) rotate(0deg) scale(${r.width/g.PW})`},{transform:p.t}], 750, "cubic-bezier(.2,.85,.25,1)", k*90); }))
    .then(() => { if (S) S.busy = false; });
  setHint(list.length > 1 ? `Tocca per aprire tutte e ${list.length} le bustine` : "Tocca la bustina per aprirla");
  const opk = $("opk"); opk.focus({preventScroll:true});
  // la plastica segue il puntatore
  opk.addEventListener("pointermove", e => { if (!S || S.state !== "intro") return; const b = opk.getBoundingClientRect(), nx = (e.clientX-b.left)/b.width - .5, ny = (e.clientY-b.top)/b.height - .5;
    const t = opk.querySelector(".tilt"); t.style.setProperty("--rx", (nx*10).toFixed(2)+"deg"); t.style.setProperty("--ry", (-ny*8).toFixed(2)+"deg"); t.querySelector(".gloss").style.setProperty("--gx", (50 + nx*80).toFixed(1)+"%"); });
  opk.addEventListener("pointerleave", () => { const t = opk.querySelector(".tilt"); t.style.setProperty("--rx","0deg"); t.style.setProperty("--ry","0deg"); });
}
// strappo: tutte le bustine si aprono insieme, poi le carte si raccolgono in un'unica pila
// strappo in sequenza: la fila di bustine scende in basso e si apre una alla volta, le carte salgono a formare la pila
async function tearQueue(){
  S.state = "tearing"; S.busy = true; bLater.hidden = true;
  setHint("");
  S.cards.forEach(c => seen.add(c.f.id)); save();
  const g = S.g, n = S.packs.length, QS = Math.min(.55, LAY.s*.6);
  const qy = Math.min(g.H/2 + g.PH*QS/2 + 6, g.vh - g.cy - g.PH*QS/2 - 14);
  const posQ = (k, cur) => { const o = Math.min(k - cur, 6); return `translate(${o*8}px,${qy - o*10}px) rotate(0deg) scale(${QS*(1 - o*.04)})`; };
  S.packs.forEach(p => { const t = p.el.querySelector(".tilt"); t.style.setProperty("--rx","0deg"); t.style.setProperty("--ry","0deg"); p.el.querySelector(".fl").style.animation = "none"; p.el.querySelector(".gloss").style.opacity = 0; });
  // la fila scende in basso per lasciare spazio alla pila
  await Promise.all(S.packs.map((p,k) => { const to = posQ(k, 0); const pr = anim(p.el, [{transform:p.t},{transform:to}], 520, "cubic-bezier(.3,.8,.3,1)", Math.min(k, 6)*25); p.t = to; return pr; }));
  const flights = [];
  for (let k = 0; k < n; k++) {
    const p = S.packs[k], f = Math.max(.32, 1 - k*.08);
    await anim(p.el.querySelector(".fl"), [{transform:"rotate(0)"},{transform:"rotate(-2deg)"},{transform:"rotate(1.6deg)"},{transform:"rotate(0)"}], 200*f, "ease-in-out");
    anim(p.el.querySelector(".tear"), [{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(18%,-50%) rotate(-6deg)",opacity:1,offset:.3},{transform:"translate(80%,-200%) rotate(30deg)",opacity:0}], 650*f, "cubic-bezier(.45,.05,.3,1)");
    await wait(160*f);
    S.cards.filter(c => c.pack === k).forEach((c, j) => {
      const i = S.cards.indexOf(c), from = `translate(0px,${qy - g.PH*QS*.2}px) scale(${QS*.85})`, to = stackT(i);
      if (i > 2) { c.t = to; return; }
      c.el.style.opacity = 1; c.el.style.zIndex = 30 - Math.min(i, 25);
      flights.push(anim(c.el, [{transform:from, filter:stackF(0), opacity:1},{transform:`translate(0px,${-g.H*.12}px) scale(1.04)`, filter:stackF(0), opacity:1, offset:.55},{transform:to, filter:stackF(i), opacity:(i === 0 && hasFx(c)) ? 0 : stackO(i)}], 620*f, "cubic-bezier(.25,.8,.3,1)", j*70*f).then(() => { c.el.style.zIndex = 30 - Math.min(i, 25); }));
      c.t = to;
    });
    // la bustina vuota cade via e la fila avanza
    anim(p.el.querySelector(".body"), [{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(0,${g.PH*.7}px) rotate(8deg)`,opacity:0}], 420*f, "cubic-bezier(.55,0,.75,.2)", 120*f).then(() => p.el.remove());
    S.packs.slice(k + 1).forEach((q, m) => { const kk = k + 1 + m, to = posQ(kk, k + 1); if (kk - k - 1 > 6) { q.t = to; return; } q.el.style.display = ""; anim(q.el, [{transform:q.t},{transform:to}], 300*f, "cubic-bezier(.3,.8,.3,1)", 60*f); q.t = to; });
    await wait(300*f);
  }
  await Promise.all(flights);
  S.cards.forEach((c,i) => { c.el.style.zIndex = 30 - Math.min(i, 25); });
  FAST = false;
  S.state = "front"; S.busy = false;
  setDots(); dots3.style.opacity = 1;
  if (hasFx(S.cards[0])) S.cards.slice(1).forEach(o => o.el.style.visibility = "hidden");
  frontHint(S.cards[0]);
}
async function tearAll(){
  if (!S || S.state !== "intro" || S.busy) return;
  if (LAY.queue) return tearQueue();
  S.state = "tearing"; S.busy = true; bLater.hidden = true;
  setHint(S.packs.length > 1 ? "Tocca per andare avanti veloce" : "");
  S.cards.forEach(c => seen.add(c.f.id)); save();
  const g = S.g, sc = LAY.s, rise = Math.max(0, Math.min(g.H*.22, (g.cy - g.H*sc/2 - 44)/sc));
  S.packs.forEach(p => { const tilt = p.el.querySelector(".tilt"); tilt.style.setProperty("--rx","0deg"); tilt.style.setProperty("--ry","0deg"); p.el.querySelector(".fl").style.animation = "none"; p.el.querySelector(".gloss").style.opacity = 0; });
  if (LAY.multi) { const p0 = S.packs[0].el; p0.querySelectorAll(".ms").forEach((m, i) => anim(m, [{transform:getComputedStyle(m).transform, opacity:1},{transform:"translate(0,0) rotate(0)", opacity:0}], 300, "cubic-bezier(.5,0,.7,.4)", i*30)); const mc = p0.querySelector(".mcount"); if (mc) anim(mc, [{transform:"scale(1)", opacity:1},{transform:"scale(1.4)", opacity:0}], 300, "ease-in"); await wait(260); }
  await Promise.all(S.packs.map((p,k) => anim(p.el.querySelector(".fl"), [{transform:"rotate(0)"},{transform:"rotate(-1.6deg)"},{transform:"rotate(1.4deg)"},{transform:"rotate(-.6deg)"},{transform:"rotate(0)"}], 340, "ease-in-out", k*30)));
  S.packs.forEach((p,k) => anim(p.el.querySelector(".tear"), [{transform:"translate(0,0) rotate(0)",opacity:1},{transform:"translate(14%,-40%) rotate(-5deg)",opacity:1,offset:.3},{transform:"translate(75%,-190%) rotate(30deg)",opacity:0}], 900, "cubic-bezier(.45,.05,.3,1)", k*50));
  await wait(380);
  S.cards.forEach(c => c.el.style.opacity = 1);
  // le carte salgono poco e le bustine scendono: tutto resta dentro lo schermo
  S.packs.forEach((p,k) => anim(p.el, [{transform:p.t},{transform:`translate(${packX(k)}px,${g.H*.42*sc}px) rotate(0deg) scale(${sc})`}], 900, "cubic-bezier(.3,.7,.25,1)", k*40));
  await Promise.all(S.cards.map(c => { const j = Math.min(2, S.cards.filter(o => o.pack === c.pack).indexOf(c)); const to = `translate(${packX(c.pack)}px,${(-rise - j*16)*sc}px) scale(${(1 - j*.045)*sc})`; const pr = anim(c.el, [{transform:c.t},{transform:to}], 900, "cubic-bezier(.25,.85,.3,1)", (2-j)*80 + c.pack*40); c.t = to; return pr; }));
  S.packs.forEach((p,k) => { p.el.style.zIndex = 1; anim(p.el.querySelector(".body"), [{transform:"translate(0,0) rotate(0)",opacity:1},{transform:`translate(0,${g.PH*.85}px) rotate(6deg)`,opacity:0}], 700, "cubic-bezier(.55,0,.75,.2)", k*40).then(() => p.el.remove()); });
  await Promise.all(S.cards.map((c,i) => { const to = stackT(i); const pr = anim(c.el, [{transform:c.t, filter:stackF(i), opacity:1},{transform:to, filter:stackF(i), opacity:(i === 0 && hasFx(c)) ? 0 : stackO(i)}], 900, "cubic-bezier(.22,.9,.25,1)", 140 + Math.min(i,14)*45); c.t = to; return pr; }));
  FAST = false;
  S.state = "front"; S.busy = false;
  setDots(); dots3.style.opacity = 1;
  if (hasFx(S.cards[0])) S.cards.slice(1).forEach(o => o.el.style.visibility = "hidden");
  frontHint(S.cards[0]);
}
async function advance(){
  if (!S || S.busy) return;
  const c = S.cards[S.step]; if (!c) return;
  if (S.state === "front") {
    S.busy = true;
    c.fl.querySelector(".in").scrollTop = 0;
    anim(c.el, [{transform:c.t},{transform:c.t + " scale(1.06)", offset:.45},{transform:c.t}], 900, "cubic-bezier(.3,.7,.2,1)");
    await anim(c.fl, [{transform:"rotateY(0deg)"},{transform:"rotateY(180deg)"}], 900, "cubic-bezier(.3,.7,.2,1)");
    S.state = "back"; S.busy = false;
    setRar(S.cards[S.step].f);
  } else if (S.state === "back") {
    S.busy = true; setHint("");
    S.step++; setDots(); clearTimeout(S.holdT);
    // se anche la carta dopo ha un'animazione sua, lo sfondo resta finché non parte la nuova (niente lampo chiaro in mezzo)
    if (!(S.cards[S.step] && hasFx(S.cards[S.step]))) clearFx();
    anim(c.el, [{transform:c.t, opacity:1},{transform:`translate(0px,${S.g.vh*.55}px) scale(.32) rotate(7deg)`, opacity:0}], 700, "cubic-bezier(.55,0,.75,.3)").then(() => c.el.remove());
    const rest = S.cards.slice(S.step);
    rest.slice(0, 3).forEach(o => { if (o.el.style.display === "none") { o.el.style.display = ""; o.el.style.opacity = 0; o.el.style.filter = stackF(3); o.el.style.transform = stackT(2); o.t = stackT(2); } });
    if (rest.length && hasFx(rest[0])) rest.slice(1).forEach(o => o.el.style.visibility = "hidden");
    if (!rest.length) { await wait(450); return finishReveal(); }
    await wait(140);
    await Promise.all(rest.map((o,k) => { const to = stackT(k); const pr = anim(o.el, [{transform:o.t, filter:stackF(k+1), opacity:stackO(k+1)},{transform:to, filter:stackF(k), opacity:(k === 0 && hasFx(o)) ? 0 : stackO(k)}], 700, "cubic-bezier(.22,.9,.25,1)", Math.min(k,3)*60); o.t = to; return pr; }));
    S.state = "front"; S.busy = false;
    frontHint(rest[0]);
  }
}
// una carta rara o leggendaria si annuncia con un bagliore
function frontHint(c){
  const card = c.el.querySelector(".face .card");
  // carte con un'animazione tutta loro
  if (hasFx(c)) {
    // durante l'animazione speciale le carte dietro restano nascoste, così non si intravedono
    const others = S.cards.slice(S.step + 1), st = S.step, ss = S; others.forEach(o => o.el.style.visibility = "hidden");
    // il timer vale solo finché si resta su questa carta: se si passa avanti prima, non deve scoprire le carte dietro alla successiva
    clearTimeout(S.holdT); S.holdT = setTimeout(() => { if (S !== ss || S.step !== st) return; others.forEach(o => { if (o.el.isConnected) o.el.style.visibility = ""; }); }, FXC[c.f.id].hold || 1800);
    c.el.getAnimations().forEach(a => { try { a.commitStyles(); } catch(e) {} a.cancel(); }); c.el._a = null;
    c.el.style.opacity = 1; c.el.style.visibility = ""; clearFx(); FXC[c.f.id].reveal(c); if (c.f.r === "myth") mythMark(); setRar(c.f); return; }
  if (c.f.r === "leg") { anim(card, [{boxShadow:"0 0 0 0 rgba(214,190,255,0)"},{boxShadow:"0 0 70px 12px rgba(214,190,255,.85)", offset:.35},{boxShadow:"0 0 30px 2px rgba(214,190,255,.45)"}], 1400, "ease-out"); legend(c); }
  if (c.f.r === "myth") { anim(card, [{boxShadow:"0 0 0 0 rgba(255,210,110,0)"},{boxShadow:"0 0 90px 18px rgba(255,210,110,.95)", offset:.35},{boxShadow:"0 0 40px 4px rgba(255,210,110,.55)"}], 1600, "ease-out"); legend(c); }
  if (c.f.r === "rare") anim(card, [{boxShadow:"0 0 0 0 rgba(255,250,252,0)"},{boxShadow:"0 0 46px 6px rgba(255,250,252,.9)", offset:.35},{boxShadow:"0 0 16px 0 rgba(255,250,252,.45)"}], 1200, "ease-out");
  setRar(c.f);
}
/* festa per le leggendarie: sfondo che si scurisce, raggi di luce che girano, un'onda, scintille e la scritta con la statuetta */
const PAL = ["#ff9fcf","#9fdcff","#b2ffa3","#ffe382","#cfa6ff","#fff4d6"], GOLD = ["#ffe08a","#f6c453","#fff4cf","#e0a93a","#ffd76e","#fffbe8"];
// sigillo della carta mitica: lampo dorato e scritta, sopra qualsiasi animazione dedicata
function mythMark(){
  if (RM()) return;
  const g = S.g, m = document.createElement("div"); m.className = "mmark";
  m.innerHTML = `<div class="mflash"></div>`;
  pk.appendChild(m);
  m.firstElementChild.animate([{opacity:.95},{opacity:0}], {duration:1000, easing:"ease-out", fill:"forwards"});
  setTimeout(() => m.remove(), 1100);
}
function legend(c){
  const g = S.g; clearFx();
  const M = c.f.r === "myth";
  pk.classList.add("legend"); pk.classList.toggle("mythic", M);
  const fx = document.createElement("div"); fx.className = "fx";
  const R = Math.round(g.W*2.4);
  fx.innerHTML = `<div class="rays" style="left:${g.cx-R/2}px;top:${g.cy-R/2}px;width:${R}px;height:${R}px"></div><div class="wave" style="left:${g.cx-g.W*.6}px;top:${g.cy-g.W*.6}px;width:${g.W*1.2}px;height:${g.W*1.2}px"></div>`;
  if (M && !RM()) { const fl = document.createElement("div"); fl.className = "mflash"; fx.appendChild(fl); fl.animate([{opacity:.95},{opacity:0}], {duration:900, easing:"ease-out", fill:"forwards"}); const ring = document.createElement("div"); ring.className = "mring"; Object.assign(ring.style, {left:(g.cx - g.W*.75)+"px", top:(g.cy - g.W*.75)+"px", width:(g.W*1.5)+"px", height:(g.W*1.5)+"px"}); fx.appendChild(ring); ring.animate([{opacity:1, transform:"scale(.3)"},{opacity:0, transform:"scale(3.4)"}], {duration:1500, delay:150, easing:"cubic-bezier(.1,.7,.3,1)", fill:"forwards"}); }
  area.prepend(fx); S.fx = fx;
  const rays = fx.querySelector(".rays");
  anim(rays, [{opacity:0, transform:"scale(.4) rotate(0deg)"},{opacity:1, transform:"scale(1) rotate(40deg)"}], 1200, "cubic-bezier(.2,.8,.2,1)").then(() => { if (rays.isConnected && !RM()) rays.animate([{transform:"scale(1) rotate(40deg)"},{transform:"scale(1) rotate(400deg)"}], {duration:30000, iterations:Infinity}); });
  anim(fx.querySelector(".wave"), [{opacity:.9, transform:"scale(.5)"},{opacity:0, transform:"scale(2.6)"}], 1100, "cubic-bezier(.15,.7,.3,1)");
  anim(c.el, [{transform:c.t},{transform:c.t + " scale(1.07) rotate(-2deg)", offset:.35},{transform:c.t + " scale(.99) rotate(1deg)", offset:.7},{transform:c.t}], 1000, "cubic-bezier(.3,.7,.2,1)");
  if (RM()) return;
  for (let k = 0; k < (M ? 44 : 26); k++) {
    const d = document.createElement("i"), a = Math.random()*Math.PI*2, r = g.W*(.55 + Math.random()*.6), s = 3 + Math.random()*5;
    const col = M ? GOLD[k % GOLD.length] : PAL[k % PAL.length];
    Object.assign(d.style, {left:g.cx+"px", top:g.cy+"px", width:s+"px", height:s+"px", background:col, color:col});
    d.className = "spark"; fx.appendChild(d);
    const dx = Math.cos(a)*r, dy = Math.sin(a)*r;
    d.animate([{transform:"translate(-50%,-50%) scale(.2)", opacity:0},{transform:`translate(calc(-50% + ${dx*.7}px),calc(-50% + ${dy*.7}px)) scale(1)`, opacity:1, offset:.35},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy + 40}px)) scale(.4)`, opacity:0}], {duration:1200 + Math.random()*700, delay:Math.random()*220, easing:"cubic-bezier(.2,.7,.3,1)", fill:"forwards"});
  }
}
function clearFx(){ pk.classList.remove("mythic"); if (S && S.fx) { const fx = S.fx; S.fx = null; [fx, ...(fx._extra || [])].forEach(e => { e.style.transition = "opacity .4s"; e.style.opacity = 0; setTimeout(() => e.remove(), 450); }); } pk.classList.remove(...THEMES); }
async function finishReveal(){
  clearFx(); FAST = false; $("pkSkip").hidden = true;
  dots3.style.opacity = 0;
  pk.classList.remove("on");
  await wait(480);
  const demo = S && S.demo, rp = S && S.replay;
  pk.hidden = true; area.innerHTML = ""; S = null;
  if (rp) return;
  if (demo) return demoInsert(demo);
  renderShelf(); stats(true);
  showTray(true);
  setTimeout(checkLinks, 700);
}
/* ---------- animazioni personalizzate per singole carte ---------- */
const DCOL = ["#5dffc0","#3fd8ff","#a8ffe6","#2affa0"];
// pioggia di codice: caratteri esadecimali che cadono come nel mondo digitale
function digiRain(cv){
  const ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  const W = cv.clientWidth, H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.scale(dpr, dpr);
  const fs = 16, cols = Math.ceil(W/fs), drops = Array.from({length:cols}, () => Math.random()*-40), sp = drops.map(() => .25 + Math.random()*.6), chars = "0123456789ABCDEF<>/+=";
  const t0 = performance.now();
  const tick = now => {
    if (!cv.isConnected) return;
    const k = Math.max(.25, 1 - (now - t0)/3200);
    ctx.fillStyle = "rgba(3,20,24,.16)"; ctx.fillRect(0, 0, W, H);
    ctx.font = `${fs}px VT323, ui-monospace, monospace`;
    for (let i = 0; i < cols; i++) {
      if (Math.random() > k + .1) continue;
      const y = drops[i]*fs;
      ctx.fillStyle = Math.random() < .08 ? "#e8fff7" : DCOL[i % DCOL.length];
      ctx.globalAlpha = .35 + .5*k; ctx.fillText(chars[Math.random()*chars.length | 0], i*fs, y); ctx.globalAlpha = 1;
      drops[i] += sp[i]; if (y > H && Math.random() > .975) drops[i] = Math.random()*-20;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
// la carta si compone a blocchi di pixel, con una linea di scansione che la percorre
function materialize(card, dur){
  const pix = document.createElement("div"); pix.className = "pix";
  pix.innerHTML = Array.from({length:96}, () => "<i></i>").join("");
  const scan = document.createElement("div"); scan.className = "scan";
  card.appendChild(pix); card.appendChild(scan);
  [...pix.children].forEach((b,k) => { const row = Math.floor(k/8); b.animate([{opacity:1},{opacity:1, offset:.6},{opacity:0}], {duration:220, delay:row/12*dur*.7 + Math.random()*dur*.25, fill:"forwards", easing:"steps(3)"}); });
  scan.animate([{transform:"translateY(-100%)", opacity:1},{transform:"translateY(620%)", opacity:1, offset:.9},{transform:"translateY(620%)", opacity:0}], {duration:dur, easing:"linear", fill:"forwards"});
  card.animate([{transform:"translate(0,0)", filter:"hue-rotate(0deg) saturate(1)"},{transform:"translate(-3px,1px)", filter:"hue-rotate(60deg) saturate(1.6)", offset:.08},{transform:"translate(3px,-1px)", filter:"hue-rotate(-40deg) saturate(1.4)", offset:.14},{transform:"translate(0,0)", filter:"hue-rotate(0deg) saturate(1)", offset:.2},{transform:"translate(2px,0)", filter:"hue-rotate(30deg)", offset:.86},{transform:"translate(0,0)", filter:"hue-rotate(0deg) saturate(1)"}], {duration:dur + 200, easing:"linear"});
  setTimeout(() => { pix.remove(); scan.remove(); }, dur + 400);
}
async function typeText(el, txt, ms = 38){ for (let i = 1; i <= txt.length; i++) { if (!el.isConnected) return; el.textContent = txt.slice(0, i); await new Promise(r => setTimeout(r, ms)); } }
const FXC = {
  digimon: {
    reveal(c){
      const g = S.g; clearFx();
      pk.classList.add("digital");
      const fx = document.createElement("div"); fx.className = "fx";
      fx.innerHTML = `<canvas class="drain"></canvas><div class="dfloor"></div><p class="dtitle" style="top:${Math.max(6, g.cy - g.H/2 - 50)}px"><span></span></p>`;
      area.prepend(fx); S.fx = fx;
      digiRain(fx.querySelector("canvas"));
      materialize(c.el.querySelector(".face .card"), 1500);
      const sp = fx.querySelector(".dtitle span");
      typeText(sp, "Accesso al mondo digitale").then(() => new Promise(r => setTimeout(r, 900))).then(() => typeText(sp, "Digimon Adventure · 1999", 30));
    },
    async insert(f, ti, slot){
      const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect();
      ti.style.visibility = "hidden";
      slot.firstElementChild.classList.add("dload");
      // la figurina si scompone in pixel che volano nella casella come dati in trasferimento
      const N = 56, sx = scrollX, sy = scrollY;
      for (let k = 0; k < N; k++) {
        const d = document.createElement("i"), c = DCOL[k % DCOL.length], sz = 4 + Math.random()*5;
        const x0 = r0.left + Math.random()*r0.width + sx, y0 = r0.top + Math.random()*r0.height + sy;
        const x1 = r1.left + 6 + Math.random()*(r1.width - 12) + sx, y1 = r1.top + 6 + Math.random()*(r1.height - 12) + sy;
        Object.assign(d.style, {left:x0+"px", top:y0+"px", width:sz+"px", height:sz+"px", background:c, color:c});
        d.className = "dbit"; document.body.appendChild(d);
        const mx = (x1 - x0)*.5 + (Math.random() - .5)*160, my = (y1 - y0)*.5 - 80 - Math.random()*120;
        d.animate([{transform:"translate(0,0) scale(.4)", opacity:0},{transform:"translate(0,0) scale(1)", opacity:1, offset:.12},{transform:`translate(${mx}px,${my}px) scale(1.2)`, opacity:1, offset:.55},{transform:`translate(${x1 - x0}px,${y1 - y0}px) scale(.5)`, opacity:.2}], {duration:850 + Math.random()*350, delay:Math.random()*380, easing:"cubic-bezier(.45,.05,.35,1)", fill:"forwards"}).finished.then(() => d.remove());
      }
      await new Promise(r => setTimeout(r, 1250));
      slot.innerHTML = filledSlot(f);
      materialize(slot.querySelector(".card"), 1000);
      const ring = document.createElement("div"); ring.className = "hitring";
      const w = r1.width*1.1, cx = r1.left + r1.width/2 + sx, cy = r1.top + r1.height/2 + sy;
      Object.assign(ring.style, {left:(cx - w/2)+"px", top:(cy - w/2)+"px", width:w+"px", height:w+"px", borderColor:"#3fd8ff", boxShadow:"0 0 24px rgba(63,216,255,.8)", borderRadius:"0"});
      document.body.appendChild(ring);
      ring.animate([{transform:"scale(.6)", opacity:.9},{transform:"scale(1.7)", opacity:0}], {duration:800, easing:"cubic-bezier(.1,.7,.3,1)", fill:"forwards"}).finished.then(() => ring.remove());
      await new Promise(r => setTimeout(r, 1050));
    }
  }
};
/* ---------- altre animazioni personalizzate ---------- */
const THEMES = ["legend","digital","fx-dbz","fx-steam","fx-kong","fx-gertie","fx-metro","fx-godz","fx-pulp"];
const mk = (parent, cls, css = {}, html = "") => { const e = document.createElement("div"); e.className = cls; Object.assign(e.style, css); if (html) e.innerHTML = html; if (parent._extra && /^ftitle\b/.test(cls)) { e.style.zIndex = 200; area.appendChild(e); parent._extra.push(e); } else parent.appendChild(e); return e; };
const loopFx = (fx, ms, fn) => { const id = setInterval(() => { if (!fx.isConnected) return clearInterval(id); fn(); }, ms); };
const rnd = (a, b) => a + Math.random()*(b - a);
// elemento sulla pagina (coordinate del documento), si rimuove da solo a fine animazione
const dp = (cls, x, y, css, kf, o) => { const e = document.createElement("div"); e.className = cls; Object.assign(e.style, {left:x+"px", top:y+"px"}, css); document.body.appendChild(e); e.animate(kf, Object.assign({fill:"forwards"}, o)).finished.then(() => e.remove()); return e; };
function fxStart(theme, title, tcls = ""){
  const g = S.g; clearFx(); pk.classList.add(theme);
  const fx = document.createElement("div"); fx.className = "fx"; area.prepend(fx); S.fx = fx; fx._extra = [];
  if (title) { const p = mk(fx, "ftitle " + tcls, {top:Math.max(6, g.cy - g.H/2 - 54) + "px"}); p.textContent = title; p.animate([{opacity:0, transform:"translateY(10px) scale(.9)"},{opacity:1, transform:"none"}], {duration:700, delay:300, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"backwards"}); }
  return fx;
}
const pageShake = (amp, dur) => $("album").animate([0,1,2,3,4,5].map(i => ({transform: i === 5 ? "translate(0,0)" : `translate(${(i%2 ? -1 : 1)*amp*(1 - i/5)}px,${(i%2 ? 1 : -.6)*amp*(1 - i/5)}px)`})), {duration:dur, easing:"ease-out"});
// volo generico dalla mano alla casella, con scia e impatto personalizzabili
async function flyIn(f, ti, slot, o){
  const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect();
  ti.style.visibility = "hidden";
  const fly = document.createElement("div"); fly.className = "fly";
  Object.assign(fly.style, {left:(r1.left + scrollX)+"px", top:(r1.top + scrollY)+"px", width:r1.width+"px"});
  fly.innerHTML = `<div class="card${rc(f)}">${pic(f)}</div>`; document.body.appendChild(fly);
  const P = {dx:(r0.left + r0.width/2) - (r1.left + r1.width/2), dy:(r0.top + r0.height/2) - (r1.top + r1.height/2), s0:r0.width/r1.width, w:r1.width, h:r1.height, cx:r1.left + r1.width/2 + scrollX, cy:r1.top + r1.height/2 + scrollY, x:r1.left + scrollX, y:r1.top + scrollY};
  let tid = 0;
  if (o.decorate) o.decorate(fly);
  if (o.trail) tid = setInterval(() => { const b = fly.getBoundingClientRect(); o.trail(b.left + b.width/2 + scrollX, b.top + b.height/2 + scrollY, b.width); }, o.every || 60);
  if (o.onHit) setTimeout(() => o.onHit(P), o.dur*(o.hit || .85));
  await fly.animate(o.kf(P), {duration:o.dur, easing:o.ease || "linear", fill:"forwards"}).finished;
  clearInterval(tid);
  slot.innerHTML = filledSlot(f); fly.remove();
  if (o.after) await o.after(P, slot);
  return P;
}
const arc = (P, lift = 80, sc = 1.25, rot = -5) => [
  {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},
  {transform:`translate(${P.dx*.4}px,${P.dy*.4 - lift}px) scale(${sc}) rotate(${rot}deg)`, offset:.5},
  {transform:"translate(0px,-12px) scale(1.08) rotate(1deg)", offset:.8},
  {transform:"translate(0px,0px) scale(.96) rotate(0deg)", offset:.9},
  {transform:"translate(0px,0px) scale(1) rotate(0deg)"}];
const wait2 = ms => new Promise(r => setTimeout(r, ms));
const BIPLANE = `<svg viewBox="0 0 60 26" aria-hidden="true"><g fill="currentColor"><path d="M6 13Q4 10 9 10L44 11Q52 11 54 13Q52 15 44 15L9 16Q4 16 6 13Z"/><rect x="17" y="3" width="23" height="2.6" rx="1.2"/><rect x="17" y="20.5" width="23" height="2.6" rx="1.2"/><rect x="22" y="5" width="1.4" height="16"/><rect x="34" y="5" width="1.4" height="16"/><path d="M5 13 0 6.5h3.4L9 11.6Z"/><rect class="prop" x="55" y="6" width="1.8" height="14" rx=".9"/></g></svg>`;
const TOWER = `<svg viewBox="0 0 40 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill="currentColor" d="M19.4 0h1.2v14h1.6v8h2v10h3v12h4v96H8V44h4V32h3V22h2v-8h2.4z"/><g fill="rgba(255,214,120,.55)"><rect x="12" y="50" width="2" height="3"/><rect x="18" y="60" width="2" height="3"/><rect x="24" y="48" width="2" height="3"/><rect x="14" y="74" width="2" height="3"/><rect x="26" y="82" width="2" height="3"/><rect x="20" y="96" width="2" height="3"/><rect x="11" y="110" width="2" height="3"/><rect x="27" y="118" width="2" height="3"/></g></svg>`;
const NOTES = ["♪","♫","♬","♩"];
Object.assign(FXC, {
  // Dragon Ball Z: l'aura dorata che divampa attorno alla carta
  dbz: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-dbz", "Aura al massimo!", "t-dbz");
      const au = mk(fx, "aura", {left:(g.cx - g.W*.75)+"px", top:(g.cy - g.H*.72)+"px", width:(g.W*1.5)+"px", height:(g.H*1.4)+"px"});
      au.animate([{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1.05)"},{opacity:.85, transform:"scale(1)"}], {duration:700, fill:"forwards"});
      au.animate([{transform:"scaleY(1) scaleX(1)"},{transform:"scaleY(1.06) scaleX(.97)"},{transform:"scaleY(.98) scaleX(1.02)"},{transform:"scaleY(1) scaleX(1)"}], {duration:260, iterations:Infinity, composite:"add"});
      loopFx(fx, 45, () => { const x = g.cx + rnd(-g.W*.62, g.W*.62), y = g.cy + rnd(-g.H*.1, g.H*.55), s = rnd(10, 26), e = mk(fx, "flame", {left:x+"px", top:y+"px", width:s+"px", height:s*2.2+"px"});
        e.animate([{transform:"translate(-50%,0) scale(.6)", opacity:0},{transform:"translate(-50%,-30px) scale(1)", opacity:.95, offset:.25},{transform:`translate(-50%,${-g.H*rnd(.5,.9)}px) scale(.3)`, opacity:0}], {duration:rnd(600, 950), easing:"cubic-bezier(.3,.6,.4,1)", fill:"forwards"}).finished.then(() => e.remove()); });
      loopFx(fx, 120, () => { const x = g.cx + rnd(-g.W*.9, g.W*.9), e = mk(fx, "streak", {left:x+"px", top:(g.cy + g.H*.6)+"px", height:rnd(40, 90)+"px"});
        e.animate([{transform:"translateY(0)", opacity:0},{opacity:.9, offset:.2},{transform:`translateY(${-g.H*1.3}px)`, opacity:0}], {duration:rnd(450, 700), easing:"ease-in", fill:"forwards"}).finished.then(() => e.remove()); });
      const card = c.el.querySelector(".face .card");
      card.animate([{boxShadow:"0 0 0 0 rgba(255,214,80,0)"},{boxShadow:"0 0 60px 14px rgba(255,214,80,.9)", offset:.3},{boxShadow:"0 0 26px 4px rgba(255,190,60,.6)"}], {duration:1400, fill:"forwards"});
      c.el.animate([0,1,2,3,4,5,6].map(i => ({transform:`${c.t} translate(${i === 6 ? 0 : rnd(-4,4)}px,${i === 6 ? 0 : rnd(-3,3)}px)`})), {duration:500, easing:"linear"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, every:35, ease:"cubic-bezier(.4,.1,.3,1)",
      kf: P => arc(P, 110, 1.35, -3),
      trail: (x, y, w) => { const s = rnd(8, 18); dp("flame", x + rnd(-w*.4, w*.4), y + rnd(-10, 30), {width:s+"px", height:s*2+"px", zIndex:29}, [{transform:"translate(-50%,0) scale(1)", opacity:.9},{transform:`translate(-50%,${-rnd(40,90)}px) scale(.2)`, opacity:0}], {duration:rnd(450, 700), easing:"ease-out"}); },
      onHit: P => { pageShake(6, 420);
        dp("hitring", P.cx - P.w*.6, P.cy - P.w*.6, {width:P.w*1.2+"px", height:P.w*1.2+"px", borderColor:"#ffd24d", boxShadow:"0 0 30px rgba(255,200,60,.8)"}, [{transform:"scale(.4)", opacity:1},{transform:"scale(2.6)", opacity:0}], {duration:700, easing:"cubic-bezier(.1,.7,.3,1)"});
        for (let k = 0; k < 16; k++) { const a = k/16*360; dp("ray", P.cx, P.cy, {transform:`rotate(${a}deg)`}, [{transform:`rotate(${a}deg) translateY(-${P.w*.4}px) scaleY(.2)`, opacity:1},{transform:`rotate(${a}deg) translateY(-${P.w*1.3}px) scaleY(1)`, opacity:0}], {duration:600, easing:"cubic-bezier(.1,.7,.3,1)"}); } },
      after: async (P) => { const au = dp("aura", P.x - P.w*.25, P.y - P.h*.18, {width:P.w*1.5+"px", height:P.h*1.35+"px", zIndex:0, position:"absolute"}, [{opacity:.95},{opacity:.7, offset:.5},{opacity:0}], {duration:1100}); au.style.zIndex = 1; } })
  },
  // Steamboat Willie: pellicola d'epoca, linee che tremano come disegnate a mano e note musicali
  steamboat: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-steam", "♪ Steamboat Willie · 1928", "t-steam");
      mk(fx, "grain");
      loopFx(fx, 140, () => { if (Math.random() < .5) { const e = mk(fx, "scratch", {left:rnd(5, 95)+"%"}); e.animate([{opacity:.0},{opacity:.6},{opacity:0}], {duration:rnd(120, 260), fill:"forwards"}).finished.then(() => e.remove()); }
        const d = mk(fx, "dust", {left:rnd(0, 100)+"%", top:rnd(0, 100)+"%", width:rnd(2, 5)+"px", height:rnd(2, 5)+"px"}); d.animate([{opacity:.7},{opacity:0}], {duration:180, fill:"forwards"}).finished.then(() => d.remove()); });
      loopFx(fx, 260, () => { const n = mk(fx, "note", {left:(g.cx + rnd(-g.W*.9, g.W*.9))+"px", top:(g.cy + g.H*.45)+"px", fontSize:rnd(22, 38)+"px"}); n.textContent = NOTES[Math.random()*4 | 0];
        const sw = rnd(20, 40); n.animate([{transform:"translate(0,0) rotate(-10deg)", opacity:0},{transform:`translate(${sw}px,-${g.H*.3}px) rotate(10deg)`, opacity:1, offset:.3},{transform:`translate(-${sw}px,-${g.H*.65}px) rotate(-12deg)`, opacity:1, offset:.7},{transform:`translate(${sw*.5}px,-${g.H}px) rotate(8deg)`, opacity:0}], {duration:rnd(2200, 3000), easing:"linear", fill:"forwards"}).finished.then(() => n.remove()); });
      const sk = mk(fx, "sketch", {left:(g.cx - g.W/2 - 10)+"px", top:(g.cy - g.H/2 - 10)+"px", width:(g.W + 20)+"px", height:(g.H + 20)+"px"}, `<svg viewBox="0 0 100 147" preserveAspectRatio="none"><path pathLength="1" d="M3 4 Q50 1 97 3 Q99 70 97 144 Q50 146 3 143 Q1 70 3 4Z"/><path pathLength="1" d="M5 2 Q50 5 95 5 Q97 73 95 145 Q50 143 5 145 Q3 73 5 2Z"/></svg>`);
      sk.querySelectorAll("path").forEach((p, k) => p.animate([{strokeDashoffset:1},{strokeDashoffset:0}], {duration:900, delay:k*250, easing:"ease-out", fill:"forwards"}));
      sk.animate([{transform:"translate(0,0)"},{transform:"translate(1px,-1px)"},{transform:"translate(-1px,1px)"}], {duration:240, iterations:Infinity, easing:"steps(1)"});
      const card = c.el.querySelector(".face .card");
      card.animate([{filter:"sepia(.6) contrast(1.2) brightness(1.15)", opacity:.2},{filter:"sepia(.3) contrast(1.1) brightness(1.05)", opacity:1, offset:.5},{filter:"none", opacity:1}], {duration:1200});
      c.el.animate([{transform:c.t},{transform:`${c.t} scale(1.04,.95)`},{transform:`${c.t} scale(.97,1.04)`},{transform:c.t}], {duration:500, iterations:3, easing:"ease-in-out"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, every:150,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},
        {transform:`translate(${P.dx*.66}px,${P.dy*.66 - 90}px) scale(1.15,1.2) rotate(-6deg)`, offset:.2, easing:"ease-in"},
        {transform:`translate(${P.dx*.45}px,${P.dy*.45}px) scale(1.2,.9) rotate(0deg)`, offset:.36, easing:"ease-out"},
        {transform:`translate(${P.dx*.25}px,${P.dy*.25 - 70}px) scale(1.1,1.15) rotate(6deg)`, offset:.54, easing:"ease-in"},
        {transform:`translate(${P.dx*.1}px,${P.dy*.1}px) scale(1.15,.9) rotate(0deg)`, offset:.68, easing:"ease-out"},
        {transform:"translate(0px,-40px) scale(1,1.1) rotate(-3deg)", offset:.82, easing:"ease-in"},
        {transform:"translate(0px,0px) scale(1.08,.9) rotate(0deg)", offset:.92},
        {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y) => { const n = dp("note page", x + rnd(-20, 20), y, {fontSize:rnd(18, 28)+"px"}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-30,30)}px,-70px) rotate(${rnd(-20,20)}deg)`, opacity:0}], {duration:1100, easing:"ease-out"}); n.textContent = NOTES[Math.random()*4 | 0]; },
      onHit: P => { for (let k = 0; k < 7; k++) { const a = rnd(-160, -20)*Math.PI/180, r = rnd(60, 120), n = dp("note page", P.cx, P.y, {fontSize:rnd(20, 32)+"px"}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:0},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(1)`, opacity:1, offset:.4},{transform:`translate(calc(-50% + ${Math.cos(a)*r*1.2}px),calc(-50% + ${Math.sin(a)*r*1.2 - 30}px)) scale(.8)`, opacity:0}], {duration:1200, easing:"ease-out"}); n.textContent = NOTES[k % 4]; }
        for (let k = 0; k < 3; k++) dp("puff", P.x + P.w*.25 + k*12, P.y - 4, {width:(22 + k*8)+"px", height:(22 + k*8)+"px"}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:.9},{transform:`translate(-50%,calc(-50% - ${50 + k*20}px)) scale(1)`, opacity:0}], {duration:900, delay:k*120, easing:"ease-out"}); },
      after: async (P, slot) => { slot.querySelector(".card").animate([{transform:"rotate(0)"},{transform:"rotate(-1.2deg)"},{transform:"rotate(1deg)"},{transform:"rotate(-.6deg)"},{transform:"rotate(0)"}], {duration:600, easing:"steps(4)"}); } })
  },
  // King Kong: la torre di New York e i biplani del 1933 che girano attorno
  kingkong: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-kong", "New York, 1933", "t-kong");
      const tw = mk(fx, "tower", {left:(g.cx - g.H*.35)+"px", top:(g.cy - g.H*.95)+"px", width:(g.H*.7)+"px", height:(g.H*1.75)+"px"}, TOWER);
      tw.animate([{transform:"translateY(40px)", opacity:0},{transform:"translateY(0)", opacity:1}], {duration:900, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"});
      for (let k = 0; k < 4; k++) {
        const p = mk(fx, "plane", {left:g.cx+"px", top:g.cy+"px", width:"64px"}, BIPLANE), R = g.W*rnd(.75, 1.05), ry = R*.42, dir = k % 2 ? -1 : 1, y0 = rnd(-g.H*.35, g.H*.15);
        const kf = Array.from({length:13}, (_,i) => { const a = i/12*Math.PI*2*dir + k; const x = Math.cos(a)*R, y = Math.sin(a)*ry + y0; const back = Math.sin(a) < 0; return {transform:`translate(${x - 32}px,${y}px) scaleX(${Math.cos(a + Math.PI/2*dir) > 0 ? 1 : -1}) scale(${back ? .7 : 1.05})`, zIndex: back ? 1 : 60}; });
        p.animate(kf, {duration:rnd(4200, 6000), iterations:Infinity, delay:-k*900});
      }
      loopFx(fx, 900, () => { const e = mk(fx, "cloud", {left:"-20%", top:rnd(5, 70)+"%", width:rnd(120, 260)+"px", height:rnd(26, 50)+"px"}); e.animate([{transform:"translateX(0)"},{transform:`translateX(${g.vw*1.5}px)`}], {duration:rnd(7000, 11000), easing:"linear", fill:"forwards"}).finished.then(() => e.remove()); });
      c.el.animate([{transform:c.t},{transform:`${c.t} translateY(-6px)`, offset:.3},{transform:`${c.t} translateY(3px)`, offset:.45},{transform:c.t}], {duration:700, easing:"ease-out"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.4,.1,.3,1)",
      kf: P => arc(P, 90, 1.25, -4),
      onHit: P => { pageShake(4, 300); dp("hitring", P.cx - P.w*.55, P.cy - P.w*.55, {width:P.w*1.1+"px", height:P.w*1.1+"px", borderColor:"#7d8aa3"}, [{transform:"scale(.5)", opacity:.9},{transform:"scale(1.9)", opacity:0}], {duration:650}); },
      after: async (P) => {
        for (let k = 0; k < 3; k++) {
          const y = P.y + P.h*(.15 + k*.3), x0 = scrollX - 80, x1 = scrollX + innerWidth + 80, pl = dp("plane page", x0, y, {width:"70px"}, [{transform:"translate(0,0) rotate(-4deg)"},{transform:`translate(${(x1 - x0)/2}px,-30px) rotate(3deg)`, offset:.5},{transform:`translate(${x1 - x0}px,-10px) rotate(-2deg)`}], {duration:1800, delay:k*260, easing:"linear"});
          pl.innerHTML = BIPLANE;
          const tid = setInterval(() => { if (!pl.isConnected) return clearInterval(tid); const b = pl.getBoundingClientRect(); if (b.left < -40) return; dp("tracer", b.left + scrollX, b.top + b.height/2 + scrollY, {}, [{opacity:.8},{opacity:0}], {duration:700}); }, 60);
        }
      } })
  },
  // Gertie: il sipario e il tendalino del teatro di vaudeville
  gertie: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-gertie", "Signore e signori… Gertie!", "t-gertie");
      mk(fx, "spot", {left:(g.cx - g.W*1.1)+"px", top:(g.cy - g.H*.9)+"px", width:(g.W*2.2)+"px", height:(g.H*1.9)+"px"}).animate([{opacity:0},{opacity:1}], {duration:900, delay:500, fill:"backwards"});
      const L = mk(fx, "curt l"), R = mk(fx, "curt r");
      [L, R].forEach(e => e.animate([{transform:"scaleX(1)"},{transform:"scaleX(1)", offset:.25},{transform:"scaleX(.16)"}], {duration:1700, easing:"cubic-bezier(.6,0,.2,1)", fill:"forwards"}));
      mk(fx, "valance").animate([{transform:"translateY(-100%)"},{transform:"translateY(0)"}], {duration:600, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"forwards"});
      loopFx(fx, 70, () => { if (fx._n > 50) return; fx._n = (fx._n || 0) + 1; const e = mk(fx, "confetto", {left:rnd(10, 90)+"%", top:"-10px", background:["#e9c46a","#f4e3b0","#c1121f"][Math.random()*3 | 0]}); e.animate([{transform:`translate(0,0) rotate(0)`},{transform:`translate(${rnd(-60,60)}px,${g.vh*1.05}px) rotate(${rnd(200,720)}deg)`}], {duration:rnd(2200, 3600), easing:"cubic-bezier(.3,.2,.6,1)", fill:"forwards"}).finished.then(() => e.remove()); });
      c.el.animate([{transform:`${c.t} scale(.92)`, opacity:.0},{transform:`${c.t} scale(.92)`, opacity:0, offset:.35},{transform:`${c.t} scale(1.03)`, opacity:1, offset:.75},{transform:c.t, opacity:1}], {duration:1500, easing:"ease-out"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, ease:"cubic-bezier(.4,.1,.3,1)",
      kf: P => arc(P, 80, 1.2, -4),
      after: async (P) => {
        const st = dp("mini-stage", P.x - 4, P.y - 4, {width:(P.w + 8)+"px", height:(P.h + 8)+"px"}, [{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:1700});
        st.innerHTML = `<div class="curt l"></div><div class="curt r"></div><div class="valance"></div>`;
        st.querySelectorAll(".curt").forEach(e => e.animate([{transform:"scaleX(1)"},{transform:"scaleX(1)", offset:.2},{transform:"scaleX(.12)"}], {duration:1100, easing:"cubic-bezier(.6,0,.2,1)", fill:"forwards"}));
        for (let k = 0; k < 18; k++) dp("confetto page", P.cx + rnd(-P.w*.5, P.w*.5), P.y - 10, {background:["#e9c46a","#c1121f","#f4e3b0"][k % 3]}, [{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-60,60)}px,${rnd(P.h*.6, P.h*1.3)}px) rotate(${rnd(180,540)}deg)`, opacity:0}], {duration:rnd(1200, 1900), delay:600, easing:"cubic-bezier(.3,.2,.6,1)"});
        await wait2(900);
      } })
  },
  // Metropolis: fasci di riflettori dorati che incrociano il cielo
  metropolis: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-metro", "Metropolis · 1927", "t-metro");
      [-.8, -.35, .35, .8, 0].forEach((p, k) => { const b = mk(fx, "beam", {left:(g.cx + p*g.W*1.2 - 80)+"px", height:(g.vh*1.3)+"px"}); const a = k % 2 ? 1 : -1;
        b.animate([{transform:`rotate(${a*28}deg)`, opacity:0},{transform:`rotate(${a*28}deg)`, opacity:1, offset:.15},{transform:`rotate(${-a*24}deg)`, opacity:1}], {duration:rnd(2600, 3800), direction:"alternate", iterations:Infinity, easing:"ease-in-out", delay:-k*500}); });
      mk(fx, "deco", {left:(g.cx - g.W)+"px", top:(g.cy - g.H*.8)+"px", width:(g.W*2)+"px", height:(g.H*1.6)+"px"}).animate([{opacity:0, transform:"scale(.8)"},{opacity:1, transform:"scale(1)"}], {duration:1200, easing:"ease-out", fill:"forwards"});
      const card = c.el.querySelector(".face .card");
      card.animate([{filter:"brightness(2.2) sepia(1) saturate(2)", boxShadow:"0 0 0 0 rgba(255,210,110,0)"},{filter:"brightness(1.3) sepia(.4)", boxShadow:"0 0 70px 10px rgba(255,210,110,.75)", offset:.4},{filter:"none", boxShadow:"0 0 26px 2px rgba(255,210,110,.4)"}], {duration:1600, fill:"forwards"});
    },
    insert: (f, ti, slot) => {
      const beams = [0, 1].map(k => { const e = document.createElement("div"); e.className = "beam fixed"; Object.assign(e.style, {left:(k ? innerWidth - 60 : -100)+"px", height:(innerHeight*1.4)+"px"}); document.body.appendChild(e); return e; });
      const aim = () => { const s = slot.getBoundingClientRect(); beams.forEach((e, k) => { const bx = k ? innerWidth - 20 : 20, by = innerHeight, a = Math.atan2((s.left + s.width/2) - bx, by - (s.top + s.height/2))*180/Math.PI; e.animate([{transform:`rotate(${k ? -50 : 50}deg)`, opacity:0},{transform:`rotate(${a}deg)`, opacity:1}], {duration:900, easing:"cubic-bezier(.3,.7,.2,1)", fill:"forwards"}); }); };
      aim();
      return flyIn(f, ti, slot, {dur:1200, ease:"cubic-bezier(.4,.1,.3,1)",
        kf: P => arc(P, 80, 1.25, -4),
        onHit: P => { dp("goldflash", P.cx - P.w, P.cy - P.w, {width:P.w*2+"px", height:P.w*2+"px"}, [{transform:"scale(.3)", opacity:1},{transform:"scale(1.4)", opacity:0}], {duration:800, easing:"ease-out"}); },
        after: async () => { await wait2(500); beams.forEach(e => e.animate([{opacity:1},{opacity:0}], {duration:600, fill:"forwards"}).finished.then(() => e.remove())); } });
    }
  },
  // Godzilla: la città di notte che crolla sotto i passi del mostro
  godzilla: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-godz", "ゴジラ · 1954", "t-godz");
      mk(fx, "fireglow");
      const n = Math.max(10, Math.round(g.vw/70)), blds = [];
      for (let k = 0; k < n; k++) { const w = rnd(46, 90), h = rnd(g.vh*.14, g.vh*.42), x = k/n*g.vw + rnd(-10, 10); blds.push(mk(fx, "bld", {left:x+"px", width:w+"px", height:h+"px"})); }
      const card = c.el;
      card.animate([{transform:`${c.t} translateY(-${g.vh*.6}px)`},{transform:`${c.t} translateY(-${g.vh*.6}px)`, offset:.15, easing:"cubic-bezier(.7,0,1,.6)"},{transform:`${c.t} translateY(10px) scale(1.02,.96)`, offset:.45},{transform:c.t}], {duration:1100});
      setTimeout(() => { if (!fx.isConnected) return; pk.animate([0,1,2,3,4,5,6].map(i => ({transform: i === 6 ? "none" : `translate(${rnd(-12,12)*(1 - i/6)}px,${rnd(-10,10)*(1 - i/6)}px)`})), {duration:600});
        blds.forEach((b, k) => { const bx = b.offsetLeft + b.offsetWidth/2, d = Math.abs(bx - g.cx); if (d > g.vw*.42 && Math.random() < .5) return;
          setTimeout(() => { if (!b.isConnected) return; b.animate([{transform:"translateY(0) rotate(0)"},{transform:`translateY(${b.offsetHeight*.75}px) rotate(${rnd(-14,14)}deg)`, filter:"brightness(.5)"}], {duration:rnd(900, 1500), easing:"cubic-bezier(.5,0,.8,.6)", fill:"forwards"});
            for (let j = 0; j < 8; j++) { const e = mk(fx, "debris", {left:(bx + rnd(-20,20))+"px", top:(g.vh - b.offsetHeight + rnd(0, 30))+"px", width:rnd(4,10)+"px", height:rnd(4,10)+"px"}); e.animate([{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-90,90)}px,${rnd(-120,-40)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-140,140)}px,${rnd(80,220)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(1000, 1600), easing:"cubic-bezier(.3,.6,.6,1)", fill:"forwards"}).finished.then(() => e.remove()); }
          }, d*.9 + rnd(0, 200)); });
      }, 500);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1600,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.2,.8,.3,1)"},
        {transform:`translate(0px,-230px) scale(1.5) rotate(-3deg)`, offset:.45, easing:"ease-in-out"},
        {transform:`translate(0px,-250px) scale(1.55) rotate(2deg)`, offset:.66, easing:"cubic-bezier(.8,0,1,.6)"},
        {transform:"translate(0px,0px) scale(1.04,.86) rotate(0deg)", offset:.8, easing:"cubic-bezier(.2,.9,.3,1)"},
        {transform:"translate(0px,0px) scale(.98,1.03) rotate(0deg)", offset:.9},
        {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      hit:.8,
      onHit: P => { pageShake(14, 650);
        [...document.querySelectorAll(".slot")].forEach(o => { const b = o.getBoundingClientRect(), vx = (b.left + b.width/2 + scrollX) - P.cx, vy = (b.top + b.height/2 + scrollY) - P.cy, d = Math.hypot(vx, vy) || 1; if (d > 700 || d < 5) return; const m = Math.max(2, 22 - d/30); o.animate([{transform:"none"},{transform:`translate(${vx/d*m}px,${vy/d*m + 6}px) rotate(${rnd(-4,4)}deg)`, offset:.2},{transform:"none"}], {duration:700, easing:"cubic-bezier(.2,.8,.3,1)"}); });
        for (let k = 0; k < 4; k++) dp("dust", P.cx + rnd(-P.w*.5, P.w*.5), P.y + P.h, {width:"70px", height:"70px", zIndex:31}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:.7},{transform:`translate(calc(-50% + ${rnd(-120,120)}px),calc(-50% - ${rnd(10,60)}px)) scale(2.2)`, opacity:0}], {duration:1200, easing:"ease-out"});
        for (let k = 0; k < 28; k++) dp("debris page", P.cx + rnd(-P.w*.5, P.w*.5), P.y + P.h*rnd(.6, 1), {width:rnd(4,11)+"px", height:rnd(4,11)+"px"}, [{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-160,160)}px,${rnd(-150,-50)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-220,220)}px,${rnd(60,200)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(900, 1500), easing:"cubic-bezier(.3,.6,.6,1)"}); } })
  },
  // Pulp Fiction: la valigetta che si apre e la sua luce dorata, poi la carta entra ballando il twist
  pulp: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-pulp", "Pulp Fiction · 1994", "t-pulp");
      const cw = g.W*1.05, ch = g.W*.62, cy = g.cy + g.H*.32;
      const glow = mk(fx, "caseglow", {left:(g.cx - g.W*1.2)+"px", top:(cy - g.H*1.4)+"px", width:(g.W*2.4)+"px", height:(g.H*1.5)+"px"});
      const cs = mk(fx, "case", {left:(g.cx - cw/2)+"px", top:(cy - ch*.15)+"px", width:cw+"px", height:ch+"px"}, `<div class="lid"></div><i class="latch a"></i><i class="latch b"></i><i class="handle"></i>`);
      cs.style.zIndex = 40;
      cs.querySelector(".lid").animate([{transform:"rotateX(0deg)"},{transform:"rotateX(0deg)", offset:.3},{transform:"rotateX(-115deg)"}], {duration:900, easing:"cubic-bezier(.5,0,.2,1)", fill:"forwards"});
      glow.animate([{opacity:0, transform:"scaleY(.3)"},{opacity:0, offset:.3},{opacity:1, transform:"scaleY(1)"}], {duration:1100, easing:"ease-out", fill:"forwards"});
      cs.animate([{opacity:1, transform:"translateY(0)"},{opacity:1, offset:.7},{opacity:0, transform:"translateY(60px)"}], {duration:2600, fill:"forwards"});
      c.el.animate([{transform:`translate(0px,${g.H*.42}px) scale(.35)`, filter:"brightness(1.8) sepia(.6)"},{transform:`translate(0px,${g.H*.42}px) scale(.35)`, filter:"brightness(1.8) sepia(.6)", offset:.3},{transform:`${c.t} translateY(-10px)`, filter:"brightness(1.2) sepia(.2)", offset:.75},{transform:c.t, filter:"brightness(1) sepia(0)"}], {duration:1600, easing:"cubic-bezier(.3,.7,.2,1)"});
      loopFx(fx, 90, () => { const e = mk(fx, "goldmote", {left:(g.cx + rnd(-cw*.4, cw*.4))+"px", top:cy+"px"}); e.animate([{transform:"translate(0,0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-40,40)}px,${-rnd(g.H*.4, g.H)}px)`, opacity:0}], {duration:rnd(1400, 2200), easing:"ease-out", fill:"forwards"}).finished.then(() => e.remove()); });
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, every:70,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},
        {transform:`translate(${P.dx*.8}px,${P.dy*.8 - 60}px) scale(1.15) rotate(-14deg)`, offset:.15},
        {transform:`translate(${P.dx*.62}px,${P.dy*.62 - 90}px) scale(1.2) rotate(14deg)`, offset:.3},
        {transform:`translate(${P.dx*.45}px,${P.dy*.45 - 100}px) scale(1.25) rotate(-14deg)`, offset:.45},
        {transform:`translate(${P.dx*.28}px,${P.dy*.28 - 90}px) scale(1.25) rotate(14deg)`, offset:.6},
        {transform:`translate(${P.dx*.1}px,${P.dy*.1 - 50}px) scale(1.15) rotate(-8deg)`, offset:.75},
        {transform:"translate(0px,0px) scale(.96) rotate(0deg)", offset:.9},
        {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y, w) => dp("goldmote page", x + rnd(-w*.4, w*.4), y + rnd(-20, 20), {}, [{opacity:1, transform:"scale(1)"},{opacity:0, transform:`translateY(${rnd(-30,-60)}px) scale(.3)`}], {duration:800, easing:"ease-out"}),
      onHit: P => { dp("goldflash", P.cx - P.w*1.1, P.cy - P.w*1.1, {width:P.w*2.2+"px", height:P.w*2.2+"px"}, [{transform:"scale(.3)", opacity:1},{transform:"scale(1.3)", opacity:0}], {duration:900, easing:"ease-out"}); } })
  }
});
/* ---------- animazioni personalizzate, seconda versione ---------- */
const hasFx = c => !!(FXC[c.f.id] && FXC[c.f.id].reveal) && !RM();
const PLANE = `<svg viewBox="0 0 120 52" aria-hidden="true"><path d="M18 27 5 13l8-1 13 11z" fill="#3c4250"/><ellipse cx="17" cy="28" rx="11" ry="2.2" fill="#2e333e"/><path d="M16 27c0-4 6-6 16-6l56 1c9 0 16 2 19 5-3 3-10 5-19 5l-56 1c-10 0-16-2-16-6z" fill="#5b6270"/><path d="m32 22 56 .5c7 .1 13 1.5 16 3H32z" fill="#7f8796"/><rect x="100" y="21.5" width="8" height="11" rx="3" fill="#2a2e37"/><path d="M52 21c2-6 12-6 14 0z" fill="#1d2027"/><circle cx="59" cy="16.6" r="2.8" fill="#7a5a3a"/><rect x="34" y="5" width="48" height="5" rx="2.5" fill="#6b7280"/><rect x="34" y="5" width="48" height="2" rx="1" fill="#9aa2b0"/><rect x="37" y="33" width="42" height="4.5" rx="2.2" fill="#4b515d"/><g stroke="#262a33" stroke-width="1.3"><path d="M44 10v23M72 10v23M54 33l-4 11M64 33l4 11"/><path d="m44 10 28 23M72 10 44 33" stroke-width=".5"/></g><circle cx="50" cy="45" r="4" fill="#1d2027"/><circle cx="68" cy="45" r="4" fill="#1d2027"/><circle cx="50" cy="45" r="1.4" fill="#6b7280"/><circle cx="68" cy="45" r="1.4" fill="#6b7280"/><ellipse class="prop" cx="110" cy="27" rx="1.8" ry="13" fill="rgba(210,215,225,.55)"/><rect x="107.5" y="25.5" width="3" height="3" rx="1" fill="#2a2e37"/></svg>`;
const EMPIRE = `<svg viewBox="0 0 80 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill="#0a0f1a" d="M39.2 0h1.6v26h2v14h3v10h4v16h3v20h4v22h4v192H18V108h4V86h4V66h3V50h4V40h3V26h3.2z"/><g fill="rgba(255,214,130,.6)"><rect x="34" y="72" width="2" height="3"/><rect x="44" y="80" width="2" height="3"/><rect x="30" y="96" width="2" height="3"/><rect x="48" y="104" width="2" height="3"/><rect x="26" y="126" width="2" height="3"/><rect x="38" y="140" width="2" height="3"/><rect x="54" y="150" width="2" height="3"/><rect x="22" y="170" width="2" height="3"/><rect x="44" y="186" width="2" height="3"/><rect x="30" y="210" width="2" height="3"/><rect x="56" y="230" width="2" height="3"/><rect x="36" y="252" width="2" height="3"/><rect x="24" y="270" width="2" height="3"/><rect x="50" y="280" width="2" height="3"/></g><circle cx="40" cy="1" r="1.6" fill="#ff5a4a"/></svg>`;
// traiettoria di un aereo: onda attraverso lo schermo, con il muso che segue la direzione
function planeKF(W, dir, y0, amp, ph, pw){
  const pts = Array.from({length:25}, (_,i) => { const t = i/24, x = -pw + t*(W + pw*2); return [dir > 0 ? x : W - x, y0 + Math.sin(t*Math.PI*2.2 + ph)*amp]; });
  return pts.map((p,i) => { const q = pts[Math.min(i+1, 24)], r = pts[Math.max(i-1, 0)], ang = Math.atan2(q[1] - r[1], q[0] - r[0])*180/Math.PI, th = dir > 0 ? ang : 180 - ang;
    return {transform:`translate(${p[0] - pw/2}px,${p[1] - pw*.22}px) scaleX(${dir > 0 ? 1 : -1}) rotate(${dir > 0 ? th : th - 360}deg)`}; });
}
function bldCanvas(w, h){
  const cv = document.createElement("canvas"), d = Math.min(2, devicePixelRatio || 1); cv.width = w*d; cv.height = h*d; cv.style.width = w+"px"; cv.style.height = h+"px";
  const x = cv.getContext("2d"); x.scale(d, d);
  const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#251c1e"); gr.addColorStop(1, "#0d0a0b"); x.fillStyle = gr; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(255,120,60,.25)"; x.fillRect(0, 0, w, 2);
  for (let yy = 9; yy < h - 6; yy += 12) for (let xx = 5; xx < w - 7; xx += 9) {
    if (Math.random() < .36) { x.fillStyle = `rgba(255,${185 + Math.random()*45 | 0},${80 + Math.random()*70 | 0},${.55 + Math.random()*.4})`; } else x.fillStyle = "rgba(255,255,255,.035)";
    x.fillRect(xx, yy, 5, 7);
  }
  return cv;
}
const DISCO = ["#ff2e88","#ffd400","#21c7ff","#9b5cff","#ff7a1a","#2bff9e"];
Object.assign(FXC, {
  steamboat: {
    hold: 2600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-steam", "", "");
      mk(fx, "grain");
      loopFx(fx, 140, () => { if (Math.random() < .5) { const e = mk(fx, "scratch", {left:rnd(5, 95)+"%"}); e.animate([{opacity:0},{opacity:.6},{opacity:0}], {duration:rnd(120, 260), fill:"forwards"}).finished.then(() => e.remove()); }
        const d = mk(fx, "dust", {left:rnd(0, 100)+"%", top:rnd(0, 100)+"%", width:rnd(2, 5)+"px", height:rnd(2, 5)+"px"}); d.animate([{opacity:.7},{opacity:0}], {duration:180, fill:"forwards"}).finished.then(() => d.remove()); });
      // conto alla rovescia da pellicola d'epoca
      const L = g.W*.9, ld = mk(fx, "leader", {left:(g.cx - L/2)+"px", top:(g.cy - L/2)+"px", width:L+"px", height:L+"px"}, `<i class="sweep"></i><i class="cross"></i><b>3</b>`);
      ld.querySelector(".sweep").animate([{transform:"rotate(0deg)"},{transform:"rotate(360deg)"}], {duration:420, iterations:3, easing:"linear"});
      const num = ld.querySelector("b"); setTimeout(() => num.textContent = "2", 420); setTimeout(() => num.textContent = "1", 840);
      ld.animate([{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:1350, fill:"forwards"});
      // la carta si apre con l'iride, come nei cartoni dell'epoca
      c.el.style.opacity = 0;
      setTimeout(() => { if (!fx.isConnected) return; c.el.style.opacity = 1;
        c.el.querySelector(".face .card").animate([{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(80% at 50% 50%)"}], {duration:700, easing:"cubic-bezier(.5,0,.2,1)"});
        const t = mk(fx, "ftitle t-steam frame", {top:Math.max(6, g.cy - g.H/2 - 58)+"px"}); t.textContent = "♪ Steamboat Willie · 1928";
        t.animate([{opacity:0, transform:"translateX(-50%) scale(.8)"},{opacity:1, transform:"translateX(-50%) scale(1)"}], {duration:500, easing:"cubic-bezier(.2,1.3,.3,1)", fill:"forwards"});
        c.el.animate([{transform:c.t},{transform:`${c.t} scale(1.04,.95) rotate(-1deg)`},{transform:`${c.t} scale(.97,1.04) rotate(1deg)`},{transform:c.t}], {duration:520, iterations:Infinity, easing:"ease-in-out", delay:600});
        // pentagramma che ondeggia, con le note che lo percorrono
        const st = mk(fx, "staff", {top:(g.cy + g.H*.22)+"px"}, `<svg viewBox="0 0 800 60" preserveAspectRatio="none"><g>${[0,1,2,3,4].map(i => `<path d="M0 ${10 + i*10} Q100 ${i*10} 200 ${10 + i*10} T400 ${10 + i*10} T600 ${10 + i*10} T800 ${10 + i*10}"/>`).join("")}</g></svg>`);
        st.animate([{transform:"translateX(0)"},{transform:"translateX(-25%)"}], {duration:2400, iterations:Infinity, easing:"linear"});
        st.animate([{opacity:0},{opacity:1}], {duration:500, fill:"forwards"});
        loopFx(fx, 240, () => { const n = mk(fx, "note", {left:(g.vw + 20)+"px", top:(g.cy + g.H*.22 + rnd(-6, 40))+"px", fontSize:rnd(24, 36)+"px"}); n.textContent = NOTES[Math.random()*4 | 0];
          n.animate([{transform:"translate(0,0)"},{transform:`translate(${-g.vw*.5}px,-22px)`, offset:.5},{transform:`translate(${-g.vw - 60}px,0)`}], {duration:4200, easing:"linear", fill:"forwards"}).finished.then(() => n.remove());
          n.animate([{marginTop:"0px"},{marginTop:"-14px"},{marginTop:"0px"}], {duration:520, iterations:Infinity, easing:"ease-in-out"}); });
        // sbuffi di vapore dai fumaioli
        loopFx(fx, 520, () => { [-.28, .28].forEach(k => { const p = mk(fx, "puff", {left:(g.cx + k*g.W)+"px", top:(g.cy - g.H/2)+"px", width:"26px", height:"26px", zIndex:70}); p.animate([{transform:"translate(-50%,-50%) scale(.3)", opacity:.95},{transform:`translate(-50%,calc(-50% - 70px)) scale(1.4)`, opacity:0}], {duration:1100, easing:"ease-out", fill:"forwards"}).finished.then(() => p.remove()); }); });
      }, 1250);
    },
    insert: FXC.steamboat.insert
  },
  kingkong: {
    reveal(c){
      const g = S.g, fx = fxStart("fx-kong", "New York, 1933", "t-kong");
      const th = Math.min(g.vh*.86, g.vh - 10), tw = mk(fx, "tower", {left:(g.cx - th*.135)+"px", bottom:"0", top:"auto", width:(th*.27)+"px", height:th+"px"}, EMPIRE);
      tw.animate([{transform:"translateY(60px)", opacity:0},{transform:"translateY(0)", opacity:1}], {duration:1000, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"});
      [[-26, 2600], [24, 3400]].forEach(([a, d], k) => { const b = mk(fx, "beam sl", {left:(g.cx + (k ? 1 : -1)*g.W*.9 - 60)+"px", height:(g.vh*1.2)+"px", width:"120px"}); b.animate([{transform:`rotate(${a}deg)`},{transform:`rotate(${-a*.6}deg)`}], {duration:d, direction:"alternate", iterations:Infinity, easing:"ease-in-out"}); });
      loopFx(fx, 900, () => { const e = mk(fx, "cloud", {left:"-20%", top:rnd(5, 60)+"%", width:rnd(140, 280)+"px", height:rnd(26, 50)+"px"}); e.animate([{transform:"translateX(0)"},{transform:`translateX(${g.vw*1.5}px)`}], {duration:rnd(7000, 11000), easing:"linear", fill:"forwards"}).finished.then(() => e.remove()); });
      const pw = Math.max(90, Math.min(130, g.W*.38));
      for (let k = 0; k < 4; k++) { const p = mk(fx, "plane2", {left:"0", top:"0", width:pw+"px", zIndex: k % 2 ? 60 : 3}, PLANE); const dir = k % 2 ? -1 : 1, y0 = g.vh*(.12 + k*.1), amp = rnd(20, 50);
        p.animate(planeKF(g.vw, dir, y0, amp, rnd(0, 6), pw), {duration:rnd(4600, 6200), iterations:Infinity, delay:-k*1300, easing:"linear"});
        if (k % 2 === 0) p.style.filter = "brightness(.75) blur(.4px)"; }
      c.el.animate([{transform:c.t},{transform:`${c.t} translateY(-6px)`, offset:.3},{transform:`${c.t} translateY(3px)`, offset:.45},{transform:c.t}], {duration:700, easing:"ease-out"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.4,.1,.3,1)",
      kf: P => arc(P, 90, 1.25, -4),
      onHit: P => { pageShake(4, 300); dp("hitring", P.cx - P.w*.55, P.cy - P.w*.55, {width:P.w*1.1+"px", height:P.w*1.1+"px", borderColor:"#7d8aa3"}, [{transform:"scale(.5)", opacity:.9},{transform:"scale(1.9)", opacity:0}], {duration:650}); },
      after: async (P) => {
        const pw = 110;
        for (let k = 0; k < 3; k++) {
          const dir = k % 2 ? -1 : 1, kf = planeKF(innerWidth, dir, P.y - scrollY + P.h*(.1 + k*.35), 26, k*2, pw).map(fr => ({transform:fr.transform.replace(/translate\(([-\d.]+)px,([-\d.]+)px\)/, (m, a, b) => `translate(${+a + scrollX}px,${+b + scrollY}px)`)}));
          const pl = dp("plane2 page", 0, 0, {width:pw+"px"}, kf, {duration:2200, delay:k*350, easing:"linear"}); pl.innerHTML = PLANE;
          const tid = setInterval(() => { if (!pl.isConnected) return clearInterval(tid); const b = pl.getBoundingClientRect(); if (b.right < 0 || b.left > innerWidth) return; dp("tracer", b.left + b.width/2 + scrollX, b.top + b.height/2 + scrollY, {}, [{opacity:.7},{opacity:0}], {duration:600}); }, 50);
        }
      } })
  },
  godzilla: {
    hold: 2400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-godz", "ゴジラ · 1954", "t-godz");
      mk(fx, "fireglow");
      const n = Math.max(10, Math.round(g.vw/62)), blds = [];
      for (let k = 0; k < n; k++) { const w = Math.round(rnd(48, 92)), h = Math.round(rnd(g.vh*.16, g.vh*.44)), x = k/n*g.vw + rnd(-12, 12); const cv = bldCanvas(w, h); cv.className = "bld2"; Object.assign(cv.style, {left:x+"px"}); fx.appendChild(cv); blds.push(cv); }
      c.el.animate([{transform:`${c.t} translateY(-${g.vh*.65}px)`},{transform:`${c.t} translateY(-${g.vh*.65}px)`, offset:.15, easing:"cubic-bezier(.7,0,1,.6)"},{transform:`${c.t} translateY(10px) scale(1.02,.96)`, offset:.45},{transform:c.t}], {duration:1100});
      const shake = (a, d) => pk.animate([0,1,2,3,4,5,6].map(i => ({transform: i === 6 ? "none" : `translate(${rnd(-a,a)*(1 - i/6)}px,${rnd(-a,a)*(1 - i/6)}px)`})), {duration:d});
      const collapse = (b, delay) => setTimeout(() => { if (!b.isConnected || b._down) return; b._down = 1; const bx = b.offsetLeft + b.offsetWidth/2, top = g.vh - b.offsetHeight;
        b.animate([{transform:"translateY(0) rotate(0)", filter:"brightness(1)"},{transform:`translateY(${b.offsetHeight*.8}px) rotate(${rnd(-14,14)}deg)`, filter:"brightness(.4)"}], {duration:rnd(900, 1400), easing:"cubic-bezier(.5,0,.8,.6)", fill:"forwards"});
        const ex = mk(fx, "boom", {left:bx+"px", top:top+"px"}); ex.animate([{transform:"translate(-50%,-50%) scale(.2)", opacity:1},{transform:"translate(-50%,-50%) scale(1.6)", opacity:0}], {duration:700, easing:"ease-out", fill:"forwards"}).finished.then(() => ex.remove());
        for (let j = 0; j < 9; j++) { const e = mk(fx, "debris", {left:(bx + rnd(-20,20))+"px", top:(top + rnd(0, 30))+"px", width:rnd(4,10)+"px", height:rnd(4,10)+"px"}); e.animate([{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-90,90)}px,${rnd(-130,-40)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-140,140)}px,${rnd(80,220)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(1000, 1600), easing:"cubic-bezier(.3,.6,.6,1)", fill:"forwards"}).finished.then(() => e.remove()); }
      }, delay);
      setTimeout(() => { if (!fx.isConnected) return; shake(12, 600);
        blds.forEach(b => { const d = Math.abs(b.offsetLeft + b.offsetWidth/2 - g.cx); if (d < g.vw*.14) collapse(b, d*1.2 + rnd(0, 120)); }); }, 500);
      // il soffio atomico: un raggio azzurro che attraversa la città da sinistra
      setTimeout(() => { if (!fx.isConnected) return;
        const by = g.vh*.66, bm = mk(fx, "atomic", {left:"-4%", top:by+"px", width:(g.vw*1.15)+"px"});
        mk(fx, "blueflash").animate([{opacity:0},{opacity:.55, offset:.2},{opacity:0}], {duration:1500, fill:"forwards"});
        bm.animate([{transform:"rotate(-6deg) scaleX(0)", opacity:1},{transform:"rotate(-3deg) scaleX(1)", opacity:1, offset:.45},{transform:"rotate(2deg) scaleX(1)", opacity:1, offset:.8},{transform:"rotate(3deg) scaleX(1)", opacity:0}], {duration:1500, easing:"ease-out", fill:"forwards"});
        shake(7, 1200);
        blds.forEach(b => { const bx = b.offsetLeft + b.offsetWidth/2; if (g.vh - b.offsetHeight < by + 40) collapse(b, 200 + bx/g.vw*600); });
      }, 900);
    },
    insert: (f, ti, slot) => {
      let beam = null;
      return flyIn(f, ti, slot, {dur:1700,
        kf: P => [
          {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.2,.8,.3,1)"},
          {transform:"translate(0px,-230px) scale(1.5) rotate(-3deg)", offset:.4, easing:"ease-in-out"},
          {transform:"translate(0px,-250px) scale(1.55) rotate(2deg)", offset:.68, easing:"cubic-bezier(.8,0,1,.6)"},
          {transform:"translate(0px,0px) scale(1.04,.86) rotate(0deg)", offset:.8, easing:"cubic-bezier(.2,.9,.3,1)"},
          {transform:"translate(0px,0px) scale(.98,1.03) rotate(0deg)", offset:.9},
          {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
        hit:.8,
        onHit: P => { if (beam) beam.remove(); pageShake(14, 650);
          dp("blueflash page", scrollX, scrollY, {width:innerWidth+"px", height:innerHeight+"px"}, [{opacity:.45},{opacity:0}], {duration:500});
          [...document.querySelectorAll(".slot")].forEach(o => { const b = o.getBoundingClientRect(), vx = (b.left + b.width/2 + scrollX) - P.cx, vy = (b.top + b.height/2 + scrollY) - P.cy, d = Math.hypot(vx, vy) || 1; if (d > 700 || d < 5) return; const m = Math.max(2, 22 - d/30); o.animate([{transform:"none"},{transform:`translate(${vx/d*m}px,${vy/d*m + 6}px) rotate(${rnd(-4,4)}deg)`, offset:.2},{transform:"none"}], {duration:700, easing:"cubic-bezier(.2,.8,.3,1)"}); });
          for (let k = 0; k < 4; k++) dp("dust", P.cx + rnd(-P.w*.5, P.w*.5), P.y + P.h, {width:"70px", height:"70px", zIndex:31}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:.7},{transform:`translate(calc(-50% + ${rnd(-120,120)}px),calc(-50% - ${rnd(10,60)}px)) scale(2.2)`, opacity:0}], {duration:1200, easing:"ease-out"});
          for (let k = 0; k < 28; k++) dp("debris page", P.cx + rnd(-P.w*.5, P.w*.5), P.y + P.h*rnd(.6, 1), {width:rnd(4,11)+"px", height:rnd(4,11)+"px"}, [{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-160,160)}px,${rnd(-150,-50)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-220,220)}px,${rnd(60,200)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(900, 1500), easing:"cubic-bezier(.3,.6,.6,1)"}); },
        trail: (() => { let fired = false, t0 = performance.now(); return (x, y) => { if (fired || performance.now() - t0 < 700) return; fired = true;
          // mentre la carta è sospesa, il soffio atomico parte dall'angolo e la colpisce
          const vx = x - scrollX, vy = y - scrollY, ox = -20, oy = innerHeight + 20, len = Math.hypot(vx - ox, vy - oy), ang = Math.atan2(vy - oy, vx - ox)*180/Math.PI;
          beam = document.createElement("div"); beam.className = "atomic fixed"; Object.assign(beam.style, {left:ox+"px", top:oy+"px", width:len+"px", transform:`rotate(${ang}deg) scaleX(0)`}); document.body.appendChild(beam);
          beam.animate([{transform:`rotate(${ang}deg) scaleX(0)`},{transform:`rotate(${ang}deg) scaleX(1)`, offset:.4},{transform:`rotate(${ang}deg) scaleX(1)`}], {duration:420, easing:"ease-out", fill:"forwards"}); }; })(),
        every:40 });
    }
  },
  pulp: {
    hold: 1900,
    reveal(c){
      const g = S.g, fx = fxStart("fx-pulp", "Pulp Fiction · 1994", "t-pulp");
      // pista da ballo luminosa in prospettiva
      const fl = mk(fx, "dfloor3"), cols = 10, rows = 6;
      fl.innerHTML = Array.from({length:cols*rows}, () => "<i></i>").join("");
      [...fl.children].forEach((t, k) => { const seq = Array.from({length:6}, () => DISCO[Math.random()*DISCO.length | 0]); t.animate(seq.map(cc => ({background:cc, boxShadow:`0 0 18px ${cc}`})), {duration:2400, iterations:Infinity, easing:"steps(6)", delay:-rnd(0, 2400)}); });
      // palla da discoteca e fasci colorati
      const ball = mk(fx, "dball", {left:(g.cx - 34)+"px", top:"-8px"});
      ball.animate([{backgroundPosition:"0 0, 0 0"},{backgroundPosition:"68px 0, 0 0"}], {duration:2000, iterations:Infinity, easing:"linear"});
      DISCO.slice(0, 5).forEach((cc, k) => { const b = mk(fx, "dbeam", {left:(g.cx - 70)+"px", height:(g.vh*1.2)+"px", background:`linear-gradient(${cc}aa, ${cc}00 85%)`}); const a = rnd(25, 55)*(k % 2 ? 1 : -1);
        b.animate([{transform:`rotate(${a}deg)`},{transform:`rotate(${-a}deg)`}], {duration:rnd(1600, 2600), direction:"alternate", iterations:Infinity, easing:"ease-in-out", delay:-k*400}); });
      loopFx(fx, 160, () => { const cc = DISCO[Math.random()*DISCO.length | 0], s = rnd(10, 26), e = mk(fx, "dspot", {left:rnd(0, 100)+"%", top:rnd(0, 90)+"%", width:s+"px", height:s+"px", background:cc, boxShadow:`0 0 14px ${cc}`}); e.animate([{opacity:0},{opacity:.9, offset:.3},{opacity:0, transform:`translate(${rnd(-60,60)}px,${rnd(-30,30)}px)`}], {duration:900, fill:"forwards"}).finished.then(() => e.remove()); });
      c.el.animate([{transform:`${c.t} translateY(${g.H*.3}px) scale(.6) rotate(0deg)`, opacity:0},{transform:`${c.t} translateY(${g.H*.15}px) scale(.8) rotate(-12deg)`, opacity:1, offset:.25},{transform:`${c.t} translateY(0px) scale(.95) rotate(12deg)`, offset:.5},{transform:`${c.t} rotate(-8deg)`, offset:.7},{transform:`${c.t} rotate(4deg)`, offset:.85},{transform:c.t}], {duration:1500, easing:"ease-in-out"});
      c.el.querySelector(".face .card").animate([{boxShadow:`0 0 0 0 ${DISCO[0]}00`},{boxShadow:`0 0 40px 6px ${DISCO[0]}aa`},{boxShadow:`0 0 40px 6px ${DISCO[2]}aa`},{boxShadow:`0 0 40px 6px ${DISCO[1]}aa`},{boxShadow:`0 0 24px 2px ${DISCO[3]}88`}], {duration:2400, fill:"forwards"});
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, every:55,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},
        {transform:`translate(${P.dx*.8}px,${P.dy*.8 - 60}px) scale(1.15) rotate(-14deg)`, offset:.15},
        {transform:`translate(${P.dx*.62}px,${P.dy*.62 - 90}px) scale(1.2) rotate(14deg)`, offset:.3},
        {transform:`translate(${P.dx*.45}px,${P.dy*.45 - 100}px) scale(1.25) rotate(-14deg)`, offset:.45},
        {transform:`translate(${P.dx*.28}px,${P.dy*.28 - 90}px) scale(1.25) rotate(14deg)`, offset:.6},
        {transform:`translate(${P.dx*.1}px,${P.dy*.1 - 50}px) scale(1.15) rotate(-8deg)`, offset:.75},
        {transform:"translate(0px,0px) scale(.96) rotate(0deg)", offset:.9},
        {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y, w) => { const cc = DISCO[Math.random()*DISCO.length | 0], s = rnd(8, 14); dp("dtile", x + rnd(-w*.5, w*.5), y + rnd(-20, 20), {width:s+"px", height:s+"px", background:cc, boxShadow:`0 0 12px ${cc}`}, [{opacity:1, transform:"translate(-50%,-50%) scale(1) rotate(0)"},{opacity:0, transform:`translate(-50%,-50%) translateY(${rnd(20,50)}px) scale(.4) rotate(45deg)`}], {duration:800, easing:"ease-out"}); },
      onHit: P => {
        const cols = 5, rows = 4, tw = P.w*1.9/cols, th = P.h*1.3/rows, x0 = P.cx - P.w*.95, y0 = P.cy - P.h*.65;
        for (let i = 0; i < cols*rows; i++) { const cc = DISCO[(i*7 + (Math.random()*3 | 0)) % DISCO.length]; dp("dtile", x0 + (i % cols)*tw, y0 + Math.floor(i/cols)*th, {width:(tw - 3)+"px", height:(th - 3)+"px", background:cc, boxShadow:`0 0 16px ${cc}`, zIndex:-1}, [{opacity:0},{opacity:.85, offset:.15},{opacity:.3, offset:.4},{opacity:.85, offset:.6},{opacity:0}], {duration:1300, delay:(i % cols + Math.floor(i/cols))*40, easing:"steps(5)"}); }
        dp("hitring", P.cx - P.w*.6, P.cy - P.w*.6, {width:P.w*1.2+"px", height:P.w*1.2+"px", borderColor:DISCO[0], boxShadow:`0 0 24px ${DISCO[3]}`}, [{transform:"scale(.4)", opacity:1},{transform:"scale(2.2)", opacity:0}], {duration:800, easing:"cubic-bezier(.1,.7,.3,1)"}); } })
  }
});
// Dragon Ball: si carica in mano, scatta come un lampo e arriva in un'esplosione di energia
FXC.dbz.insert = async (f, ti, slot) => {
  const tc = ti.querySelector(".tcard").getBoundingClientRect();
  const au = dp("aura", tc.left + scrollX - tc.width*.4, tc.top + scrollY - tc.height*.35, {width:tc.width*1.8+"px", height:tc.height*1.6+"px", position:"absolute", zIndex:29}, [{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1.1)", offset:.6},{opacity:0, transform:"scale(1.3)"}], {duration:700});
  ti.querySelector(".tcard").animate([0,1,2,3,4,5,6,7].map(i => ({transform: i === 7 ? "none" : `translate(${rnd(-3,3)}px,${rnd(-3,3)}px)`})), {duration:500});
  await wait2(480);
  let last = null;
  return flyIn(f, ti, slot, {dur:620, every:16, ease:"cubic-bezier(.75,0,.3,1)",
    kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, filter:"brightness(1.6) saturate(1.4)"},{transform:"translate(0px,0px) scale(1.12)", filter:"brightness(1.4)", offset:.85},{transform:"translate(0px,0px) scale(1)", filter:"brightness(1)"}],
    trail: (x, y, w) => { if (last) { const dx = x - last[0], dy = y - last[1], len = Math.hypot(dx, dy); if (len > 4) { const a = Math.atan2(dy, dx)*180/Math.PI;
      dp("zstreak", last[0], last[1], {width:(len + w*.6)+"px", transform:`rotate(${a}deg)`}, [{opacity:.95, transform:`rotate(${a}deg) scaleY(1)`},{opacity:0, transform:`rotate(${a}deg) scaleY(.2)`}], {duration:380, easing:"ease-out"});
      for (let k = 0; k < 2; k++) dp("flame", x + rnd(-w*.4, w*.4), y + rnd(-w*.5, w*.5), {width:"12px", height:"24px", zIndex:29}, [{transform:"translate(-50%,0) scale(1)", opacity:.9},{transform:`translate(-50%,${-rnd(30,60)}px) scale(.2)`, opacity:0}], {duration:500, easing:"ease-out"}); } } last = [x, y]; },
    hit:.85,
    onHit: P => { pageShake(9, 520);
      dp("goldflash", P.cx - P.w*1.3, P.cy - P.w*1.3, {width:P.w*2.6+"px", height:P.w*2.6+"px"}, [{transform:"scale(.2)", opacity:1},{transform:"scale(1.2)", opacity:0}], {duration:600, easing:"ease-out"});
      for (let r = 0; r < 2; r++) dp("hitring", P.cx - P.w*.6, P.cy - P.w*.6, {width:P.w*1.2+"px", height:P.w*1.2+"px", borderColor:"#ffd24d", borderWidth:"3px", boxShadow:"0 0 30px rgba(255,200,60,.9)"}, [{transform:"scale(.4)", opacity:1},{transform:`scale(${2.4 + r*.8})`, opacity:0}], {duration:700 + r*200, delay:r*120, easing:"cubic-bezier(.1,.7,.3,1)"});
      for (let k = 0; k < 22; k++) { const a = k/22*360 + rnd(-6, 6); dp("ray", P.cx, P.cy, {height:rnd(30, 60)+"px"}, [{transform:`rotate(${a}deg) translateY(-${P.w*.35}px) scaleY(.2)`, opacity:1},{transform:`rotate(${a}deg) translateY(-${P.w*rnd(1.2,1.8)}px) scaleY(1)`, opacity:0}], {duration:rnd(500, 750), easing:"cubic-bezier(.1,.7,.3,1)"}); } },
    after: async (P) => {
      // l'aura resta accesa per un attimo, con fiammelle e scariche elettriche
      const au2 = dp("aura", P.x - P.w*.3, P.y - P.h*.22, {width:P.w*1.6+"px", height:P.h*1.4+"px", position:"absolute", zIndex:1}, [{opacity:0},{opacity:.95, offset:.15},{opacity:.8, offset:.7},{opacity:0}], {duration:1500});
      const t0 = performance.now(), tid = setInterval(() => { if (performance.now() - t0 > 1200) return clearInterval(tid);
        dp("flame", P.x + rnd(0, P.w), P.y + P.h*rnd(.4, 1), {width:"14px", height:"30px", zIndex:29}, [{transform:"translate(-50%,0) scale(1)", opacity:.9},{transform:`translate(-50%,${-rnd(50, 110)}px) scale(.2)`, opacity:0}], {duration:700, easing:"ease-out"});
        if (Math.random() < .35) { const bx = P.x + rnd(-10, P.w + 10), by = P.y + rnd(0, P.h), pts = Array.from({length:6}, (_,i) => `${(i*7).toFixed(0)},${(i % 2 ? rnd(-6,-2) : rnd(2,6)).toFixed(0)}`).join(" "), z = dp("bolt", bx, by, {transform:`rotate(${rnd(0,360)}deg)`}, [{opacity:1},{opacity:0}], {duration:180, easing:"steps(2)"}); z.innerHTML = `<svg viewBox="-2 -8 40 16"><polyline points="${pts}"/></svg>`; }
      }, 60);
      await wait2(700);
    } });
};
// Metropolis: la pagina si abbassa nel buio e i riflettori dorati si stringono sulla casella
FXC.metropolis.insert = (f, ti, slot) => {
  const s = slot.getBoundingClientRect(), sx = s.left + s.width/2, sy = s.top + s.height/2;
  const dim = document.createElement("div"); dim.className = "mdim"; dim.style.background = `radial-gradient(circle at ${sx}px ${sy}px, transparent ${s.width*.75}px, rgba(8,6,2,.72) ${s.width*1.4}px)`; document.body.appendChild(dim);
  dim.animate([{opacity:0},{opacity:1}], {duration:500, fill:"forwards"});
  const beams = [.08, .3, .7, .92].map((px, k) => { const e = document.createElement("div"); e.className = "beam fixed2"; const bx = innerWidth*px, by = innerHeight + 10, len = Math.hypot(sx - bx, sy - by)*1.25;
    Object.assign(e.style, {left:(bx - 70)+"px", top:(by - len)+"px", height:len+"px"}); document.body.appendChild(e);
    const a = Math.atan2(sx - bx, by - sy)*180/Math.PI, a0 = a + (k < 2 ? -35 : 35);
    e.animate([{transform:`rotate(${a0}deg)`, opacity:0},{transform:`rotate(${a0}deg)`, opacity:1, offset:.2},{transform:`rotate(${a + (k % 2 ? 6 : -6)}deg)`, opacity:1, offset:.7},{transform:`rotate(${a}deg)`, opacity:1}], {duration:1300, easing:"cubic-bezier(.4,.1,.3,1)", fill:"forwards"});
    return e; });
  return flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.4,.1,.3,1)",
    kf: P => arc(P, 80, 1.25, -4),
    onHit: P => { dp("goldflash", P.cx - P.w*1.2, P.cy - P.w*1.2, {width:P.w*2.4+"px", height:P.w*2.4+"px"}, [{transform:"scale(.3)", opacity:1},{transform:"scale(1.4)", opacity:0}], {duration:900, easing:"ease-out"});
      const dr = dp("decoburst", P.cx - P.w*1.5, P.cy - P.w*1.5, {width:P.w*3+"px", height:P.w*3+"px"}, [{transform:"scale(.4) rotate(0deg)", opacity:0},{transform:"scale(1) rotate(10deg)", opacity:1, offset:.3},{transform:"scale(1.2) rotate(20deg)", opacity:0}], {duration:1600, easing:"ease-out"}); },
    after: async () => { await wait2(900); [dim, ...beams].forEach(e => e.animate([{opacity:1},{opacity:0}], {duration:700, fill:"forwards"}).finished.then(() => e.remove())); await wait2(300); } });
};
/* ---------- terza versione: King Kong, Godzilla ---------- */
const KSIL = PLANE.replace('<svg ', '<svg class="sil" ');
Object.assign(FXC, {
  // King Kong: New York in bianco e nero sotto la luna, Kong sale sul grattacielo e i biplani lo attaccano in picchiata
  kingkong: {
    hold: 2400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-kong", "New York, 1933", "t-kong");
      mk(fx, "kmoon", {left:(g.cx + g.W*.35)+"px", top:(g.cy - g.H*.62)+"px", width:(g.W*.9)+"px", height:(g.W*.9)+"px"});
      const sky = mk(fx, "kskyline"); sky.innerHTML = Array.from({length:22}, (_,i) => `<i style="left:${i/22*100}%;width:${rnd(3,6)}%;height:${rnd(10,34)}%"></i>`).join("");
      const th = Math.min(g.vh*.9, g.vh - 8); mk(fx, "tower ktower", {left:(g.cx - th*.135)+"px", bottom:"0", width:(th*.27)+"px", height:th+"px"}, EMPIRE);
      mk(fx, "kvig");
      loopFx(fx, 120, () => { if (Math.random() < .35) { const e = mk(fx, "scratch kscr", {left:rnd(3, 97)+"%"}); e.animate([{opacity:0},{opacity:.5},{opacity:0}], {duration:rnd(100, 220), fill:"forwards"}).finished.then(() => e.remove()); } });
      // la carta sale "arrampicandosi", a scatti
      c.el.animate([{transform:`${c.t} translateY(${g.H*.7}px)`, filter:"grayscale(1) contrast(1.2)"},{transform:`${c.t} translateY(${g.H*.5}px)`, offset:.18},{transform:`${c.t} translateY(${g.H*.5}px) rotate(-2deg)`, offset:.26},{transform:`${c.t} translateY(${g.H*.25}px)`, offset:.44},{transform:`${c.t} translateY(${g.H*.25}px) rotate(2deg)`, offset:.52},{transform:`${c.t} translateY(-8px)`, offset:.72, filter:"grayscale(.6) contrast(1.1)"},{transform:c.t, filter:"grayscale(0) contrast(1)"}], {duration:1500, easing:"cubic-bezier(.3,.6,.3,1)"});
      // e si batte il petto: due colpi con onde d'urto
      setTimeout(() => { if (!fx.isConnected) return;
        [0, 260].forEach(d => setTimeout(() => { if (!fx.isConnected) return; c.el.animate([{transform:c.t},{transform:`${c.t} scale(1.06)`},{transform:c.t}], {duration:220, easing:"ease-out"});
          const r = mk(fx, "kring", {left:(g.cx - g.W*.6)+"px", top:(g.cy - g.W*.6)+"px", width:(g.W*1.2)+"px", height:(g.W*1.2)+"px"}); r.animate([{transform:"scale(.6)", opacity:.8},{transform:"scale(2.2)", opacity:0}], {duration:800, easing:"cubic-bezier(.1,.7,.3,1)", fill:"forwards"}).finished.then(() => r.remove());
          pk.animate([0,1,2,3,4].map(i => ({transform: i === 4 ? "none" : `translate(${rnd(-6,6)}px,${rnd(-5,5)}px)`})), {duration:260}); }, d));
      }, 1500);
      // biplani in silhouette che attaccano in picchiata, con le raffiche delle mitragliatrici
      const pw = Math.max(70, Math.min(100, g.W*.3));
      const dive = k => { if (!fx.isConnected) return; const p = mk(fx, "kplane", {width:pw+"px", left:"0", top:"0"}, KSIL), dir = k % 2 ? -1 : 1;
        const sx = dir > 0 ? -pw : g.vw + pw, ex = dir > 0 ? g.vw + pw : -pw, sy = rnd(g.vh*.05, g.vh*.25), my = g.cy - g.H*rnd(.1, .35), mx = g.cx + dir*rnd(g.W*.6, g.W*.9), ey = rnd(g.vh*.05, g.vh*.3);
        const pts = Array.from({length:21}, (_,i) => { const t = i/20, u = 1 - t; return [u*u*sx + 2*u*t*mx + t*t*ex, u*u*sy + 2*u*t*my + t*t*ey]; });
        const kf = pts.map((q,i) => { const a = pts[Math.min(i+1,20)], b = pts[Math.max(i-1,0)], ang = Math.atan2(a[1] - b[1], a[0] - b[0])*180/Math.PI; return {transform:`translate(${q[0] - pw/2}px,${q[1] - pw*.22}px) scaleX(${dir}) rotate(${dir > 0 ? ang : 180 - ang - 360}deg)`}; });
        p.animate(kf, {duration:rnd(2200, 2900), easing:"linear", fill:"forwards"}).finished.then(() => p.remove());
        const t0 = performance.now(), tid = setInterval(() => { const el = performance.now() - t0; if (!p.isConnected || el > 1500) return clearInterval(tid); if (el < 500) return; const b = p.getBoundingClientRect(); const f = mk(fx, "kflash", {left:(dir > 0 ? b.right : b.left)+"px", top:(b.top + b.height/2)+"px"}); f.animate([{opacity:1},{opacity:0}], {duration:90, fill:"forwards"}).finished.then(() => f.remove()); }, 110);
      };
      [0, 1, 2, 3, 4, 5].forEach(k => setTimeout(() => dive(k), 600 + k*700));
      loopFx(fx, 4300, () => dive(Math.random()*2 | 0));
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, filter:"grayscale(1)", easing:"ease-out"},
        {transform:`translate(0px,${P.h*.9}px) scale(1)`, filter:"grayscale(1)", offset:.3, easing:"ease-in-out"},
        {transform:`translate(0px,${P.h*.55}px) rotate(-3deg)`, filter:"grayscale(.8)", offset:.45},
        {transform:`translate(0px,${P.h*.55}px) rotate(0deg)`, offset:.52, easing:"ease-in-out"},
        {transform:`translate(0px,${P.h*.2}px) rotate(3deg)`, filter:"grayscale(.4)", offset:.67},
        {transform:`translate(0px,${P.h*.2}px) rotate(0deg)`, offset:.74, easing:"ease-out"},
        {transform:"translate(0px,-10px) rotate(0deg)", filter:"grayscale(0)", offset:.9},
        {transform:"translate(0px,0px) rotate(0deg)", filter:"grayscale(0)"}],
      after: async (P, slot) => {
        const card = slot.querySelector(".card");
        for (const d of [0, 260]) { await wait2(d ? 260 : 0); card.animate([{transform:"scale(1)"},{transform:"scale(1.07)"},{transform:"scale(1)"}], {duration:220, easing:"ease-out"}); pageShake(5, 260);
          dp("hitring", P.cx - P.w*.55, P.cy - P.w*.55, {width:P.w*1.1+"px", height:P.w*1.1+"px", borderColor:"#2b2b2e", borderWidth:"2px"}, [{transform:"scale(.6)", opacity:.8},{transform:"scale(2)", opacity:0}], {duration:700, easing:"cubic-bezier(.1,.7,.3,1)"}); }
        for (let k = 0; k < 2; k++) { const pw = 80, dir = k ? -1 : 1, x0 = dir > 0 ? scrollX - pw : scrollX + innerWidth + pw, x1 = dir > 0 ? scrollX + innerWidth + pw : scrollX - pw, y = P.y - 30 + k*40;
          const pl = dp("kplane page", 0, 0, {width:pw+"px"}, [{transform:`translate(${x0}px,${y - 60}px) scaleX(${dir}) rotate(${dir > 0 ? 18 : -18}deg)`},{transform:`translate(${(x0 + x1)/2}px,${y}px) scaleX(${dir}) rotate(0deg)`, offset:.5},{transform:`translate(${x1}px,${y - 80}px) scaleX(${dir}) rotate(${dir > 0 ? -22 : 22}deg)`}], {duration:1600, delay:200 + k*300, easing:"linear"}); pl.innerHTML = KSIL; }
        await wait2(500);
      } })
  },
  godzilla: {
    hold: 2600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-godz", "ゴジラ · 1954", "t-godz");
      mk(fx, "fireglow");
      const n = Math.max(10, Math.round(g.vw/62)), blds = [];
      for (let k = 0; k < n; k++) { const w = Math.round(rnd(48, 92)), h = Math.round(rnd(g.vh*.16, g.vh*.44)), x = k/n*g.vw + rnd(-12, 12); const cv = bldCanvas(w, h); cv.className = "bld2"; cv.style.left = x+"px"; fx.appendChild(cv); blds.push(cv); }
      c.el.animate([{transform:`${c.t} translateY(-${g.vh*.65}px)`},{transform:`${c.t} translateY(-${g.vh*.65}px)`, offset:.15, easing:"cubic-bezier(.7,0,1,.6)"},{transform:`${c.t} translateY(10px) scale(1.02,.96)`, offset:.45},{transform:c.t}], {duration:1100});
      const shake = (a, d) => pk.animate([0,1,2,3,4,5,6].map(i => ({transform: i === 6 ? "none" : `translate(${rnd(-a,a)*(1 - i/6)}px,${rnd(-a,a)*(1 - i/6)}px)`})), {duration:d});
      const collapse = (b, delay) => setTimeout(() => { if (!b.isConnected || b._down) return; b._down = 1; const bx = b.offsetLeft + b.offsetWidth/2, top = g.vh - b.offsetHeight;
        b.animate([{transform:"translateY(0) rotate(0)", filter:"brightness(1)"},{transform:`translateY(${b.offsetHeight*.8}px) rotate(${rnd(-14,14)}deg)`, filter:"brightness(.4)"}], {duration:rnd(900, 1400), easing:"cubic-bezier(.5,0,.8,.6)", fill:"forwards"});
        const ex = mk(fx, "boom", {left:bx+"px", top:top+"px"}); ex.animate([{transform:"translate(-50%,-50%) scale(.2)", opacity:1},{transform:"translate(-50%,-50%) scale(1.6)", opacity:0}], {duration:700, easing:"ease-out", fill:"forwards"}).finished.then(() => ex.remove());
        for (let j = 0; j < 9; j++) { const e = mk(fx, "debris", {left:(bx + rnd(-20,20))+"px", top:(top + rnd(0, 30))+"px", width:rnd(4,10)+"px", height:rnd(4,10)+"px"}); e.animate([{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-90,90)}px,${rnd(-130,-40)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-140,140)}px,${rnd(80,220)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(1000, 1600), easing:"cubic-bezier(.3,.6,.6,1)", fill:"forwards"}).finished.then(() => e.remove()); }
      }, delay);
      setTimeout(() => { if (!fx.isConnected) return; shake(12, 600);
        blds.forEach(b => { const d = Math.abs(b.offsetLeft + b.offsetWidth/2 - g.cx); if (d < g.vw*.1) collapse(b, d*1.2 + rnd(0, 120)); }); }, 500);
      // il soffio atomico parte dalla carta e spazza la città verso il basso, da sinistra a destra
      setTimeout(() => { if (!fx.isConnected) return;
        const oy = g.cy - g.H*.2, len = Math.hypot(g.vw, g.vh), bm = mk(fx, "atomicv", {left:g.cx+"px", top:oy+"px", height:len+"px"});
        mk(fx, "blueflash", {background:`radial-gradient(ellipse at 50% ${(oy/g.vh*100).toFixed(0)}%,rgba(120,190,255,.55),transparent 60%)`}).animate([{opacity:0},{opacity:.6, offset:.15},{opacity:.3, offset:.7},{opacity:0}], {duration:1900, fill:"forwards"});
        const a0 = 62, a1 = -62, D = 1700;
        bm.animate([{transform:`rotate(${a0}deg) scaleY(0)`, opacity:1},{transform:`rotate(${a0}deg) scaleY(1)`, opacity:1, offset:.12},{transform:`rotate(${a1}deg) scaleY(1)`, opacity:1, offset:.88},{transform:`rotate(${a1}deg) scaleY(1)`, opacity:0}], {duration:D, easing:"linear", fill:"forwards"});
        c.el.querySelector(".face .card").animate([{boxShadow:"0 0 0 0 rgba(90,170,255,0)"},{boxShadow:"0 0 60px 14px rgba(90,170,255,.85)", offset:.2},{boxShadow:"0 0 50px 10px rgba(90,170,255,.7)", offset:.85},{boxShadow:"0 0 0 0 rgba(90,170,255,0)"}], {duration:D});
        shake(6, D);
        blds.forEach(b => { const bx = b.offsetLeft + b.offsetWidth/2, by = g.vh - b.offsetHeight*.6, ang = Math.atan2(g.cx - bx, by - oy)*180/Math.PI; if (ang > a0 || ang < a1) return; const t = (a0 - ang)/(a0 - a1); collapse(b, D*(.12 + t*.76)); });
      }, 1050);
    },
    // inserimento: pesantissimo, con la terra che si smuove (senza soffio)
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:2100,
      kf: P => [
        {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.3,.7,.4,1)"},
        {transform:"translate(0px,-200px) scale(1.5) rotate(-2deg)", offset:.42, easing:"ease-in-out"},
        {transform:"translate(0px,-230px) scale(1.58) rotate(1.5deg)", offset:.72, easing:"cubic-bezier(.9,0,1,.5)"},
        {transform:"translate(0px,6px) scale(1.07,.82) rotate(0deg)", offset:.82, easing:"cubic-bezier(.2,.9,.3,1)"},
        {transform:"translate(0px,0px) scale(.97,1.04) rotate(0deg)", offset:.91},
        {transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      hit:.82,
      onHit: P => { pageShake(20, 900);
        [...document.querySelectorAll(".slot")].forEach(o => { const b = o.getBoundingClientRect(), vx = (b.left + b.width/2 + scrollX) - P.cx, vy = (b.top + b.height/2 + scrollY) - P.cy, d = Math.hypot(vx, vy) || 1; if (d > 800 || d < 5) return; const m = Math.max(3, 28 - d/28);
          o.animate([{transform:"none"},{transform:`translate(${vx/d*m}px,${vy/d*m + 10}px) rotate(${rnd(-5,5)}deg)`, offset:.15},{transform:`translate(${-vx/d*m*.3}px,${-2}px) rotate(${rnd(-2,2)}deg)`, offset:.45},{transform:"none"}], {duration:900, easing:"cubic-bezier(.2,.8,.3,1)"}); });
        const cr = dp("cracks", P.cx - P.w*1.4, P.y + P.h - P.w*.5, {width:P.w*2.8+"px", height:P.w+"px"}, [{opacity:0, clipPath:"inset(0 50% 0 50%)"},{opacity:1, clipPath:"inset(0 0 0 0)", offset:.2},{opacity:1, offset:.75},{opacity:0}], {duration:1800, easing:"ease-out"});
        cr.innerHTML = `<svg viewBox="0 0 280 100" preserveAspectRatio="none"><path d="M140 50 L110 44 L92 52 L60 46 L40 55 L12 50 M140 50 L168 56 L190 47 L222 54 L250 46 L272 52 M110 44 L100 30 M190 47 L198 34 M92 52 L84 66 M222 54 L230 70"/></svg>`;
        for (let k = 0; k < 6; k++) dp("dust", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h, {width:"80px", height:"80px", zIndex:31}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:.75},{transform:`translate(calc(-50% + ${rnd(-150,150)}px),calc(-50% - ${rnd(10,70)}px)) scale(2.6)`, opacity:0}], {duration:1500, easing:"ease-out"});
        for (let k = 0; k < 34; k++) dp("debris page", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h*rnd(.7, 1), {width:rnd(4,12)+"px", height:rnd(4,12)+"px"}, [{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-170,170)}px,${rnd(-170,-50)}px) rotate(${rnd(90,360)}deg)`, opacity:1, offset:.4},{transform:`translate(${rnd(-240,240)}px,${rnd(60,220)}px) rotate(${rnd(360,720)}deg)`, opacity:0}], {duration:rnd(1000, 1700), easing:"cubic-bezier(.3,.6,.6,1)"}); } })
  }
});
/* ---------- animazioni dei nuovi leggendari ---------- */
// elemento sopra le carte (per esempio la scatola davanti alla carta), rimosso insieme agli effetti
const over = (fx, cls, css = {}, html = "") => { const e = mk(area, cls, css, html); e.style.position = "absolute"; e.style.zIndex = css.zIndex || 50; fx._extra.push(e); return e; };
const CLOUD = `<svg viewBox="0 0 120 60" aria-hidden="true"><path fill="#ffffff" d="M14 54c-9 0-13-6-10-12-1-9 7-14 15-12 1-11 12-17 22-12 5-10 20-12 28-4 9-6 22 0 23 11 11-1 18 8 14 16 5 6 0 13-8 13z"/><path fill="#d6ecfb" d="M10 50c8 3 92 3 100 0-1 3-4 4-6 4H16c-3 0-5-1-6-4z"/></svg>`;
THEMES.push("fx-nosf", "fx-kane", "fx-akira", "fx-toy", "fx-spirit");
const HAND = `<svg viewBox="0 0 120 200" aria-hidden="true"><path fill="currentColor" d="M52 200c-6-30-10-58-8-82-10-6-20-20-26-38-4-12-10-22-16-30 8 2 16 10 22 22 4 8 8 14 12 18-2-24-6-50-14-72 8 6 14 22 18 40 2 10 4 20 6 28 0-30 0-60-4-84 8 10 10 34 12 58l2 26c2-26 6-52 14-74 2 18-2 44-4 70l-2 18c6-18 14-36 24-50-2 16-10 36-16 54-4 12-6 22-6 32 10-6 22-6 30 0-12 2-22 10-28 22-4 10-6 24-6 38 0 14 2 28 4 42z"/></svg>`;
const HEADS = ["EDIZIONE STRAORDINARIA", "KANE CANDIDATO", "IL MAGNATE PARLA", "ULTIM'ORA"];
const newsHTML = h => `<div class="np"><div class="nph">THE INQUIRER</div><div class="npt">${h}</div><div class="npc"><i></i><i></i><i></i></div></div>`;
const SOOT = `<i class="eye"></i><i class="eye"></i>`;
Object.assign(FXC, {
  // Nosferatu: una porta ad arco nel buio si apre e la carta emerge dall'ombra, mentre la mano artigliata striscia sul muro
  nosferatu: {
    hold: 3000,
    // come nell'album: il buio si stringe attorno alla carta, l'ombra della mano artigliata la sfiora e la carta affiora dall'oscurità
    reveal(c){
      const g = S.g, fx = fxStart("fx-nosf", "", "");
      const dk = mk(fx, "ndark", {background:`radial-gradient(ellipse ${g.W*.95}px ${g.H*.75}px at ${g.cx}px ${g.cy}px, rgba(20,18,14,.15), rgba(0,0,0,.92) 70%, #000)`});
      dk.animate([{opacity:0},{opacity:1}], {duration:900, fill:"forwards"});
      mk(fx, "nflick");
      c.el.animate([{opacity:0, filter:"brightness(0) grayscale(1)", transform:`${c.t} scale(.9)`},{opacity:0, filter:"brightness(0) grayscale(1)", transform:`${c.t} scale(.9)`, offset:.25},{opacity:1, filter:"brightness(.3) grayscale(1)", transform:`${c.t} scale(.95)`, offset:.6},{opacity:1, filter:"brightness(1) grayscale(0)", transform:c.t}], {duration:3000, easing:"ease-out"});
      const hw = g.W*.95, hd = over(fx, "nhand ov", {left:(g.cx - g.W*1.4)+"px", top:(g.cy - g.H*.35)+"px", width:hw+"px", height:(hw*1.66)+"px", zIndex:55}, HAND);
      hd.animate([{transform:"translate(-80px,90px) rotate(-12deg)", opacity:0},{transform:"translate(0,20px) rotate(-4deg)", opacity:.8, offset:.35},{transform:`translate(${g.W*.55}px,-10px) rotate(6deg)`, opacity:.85, offset:.7},{transform:`translate(${g.W*.2}px,60px) rotate(-8deg)`, opacity:0}], {duration:3200, easing:"ease-in-out", fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-nosf", {top:Math.max(6, g.cy - g.H/2 - 60)+"px"}); t.textContent = "Nosferatu · 1922"; t.animate([{opacity:0},{opacity:1}], {duration:900, fill:"forwards"}); }, 1800);
    },
    async insert(f, ti, slot){
      const s = slot.getBoundingClientRect(), dark = document.createElement("div"); dark.className = "mdim"; dark.style.background = `radial-gradient(circle at ${s.left + s.width/2}px ${s.top + s.height/2}px, rgba(0,0,0,.25) ${s.width*.6}px, rgba(0,0,0,.82) ${s.width*1.6}px)`; document.body.appendChild(dark);
      dark.animate([{opacity:0},{opacity:1}], {duration:700, fill:"forwards"});
      ti.querySelector(".tcard").animate([{opacity:1, filter:"brightness(1)"},{opacity:0, filter:"brightness(0)"}], {duration:600, fill:"forwards"});
      const hand = document.createElement("div"); hand.className = "nhand fixed"; hand.innerHTML = HAND; const hw = s.width*1.1;
      Object.assign(hand.style, {width:hw+"px", height:(hw*1.66)+"px", left:(s.left - hw*1.5)+"px", top:(s.top - hw*.2)+"px"}); document.body.appendChild(hand);
      hand.animate([{transform:"translate(-120px,80px) rotate(-10deg)", opacity:0},{transform:"translate(0,0) rotate(0deg)", opacity:.8, offset:.5},{transform:"translate(30px,-20px) rotate(6deg)", opacity:.8, offset:.75},{transform:"translate(-60px,40px) rotate(-6deg)", opacity:0}], {duration:2600, easing:"ease-in-out", fill:"forwards"});
      await wait2(800);
      slot.innerHTML = filledSlot(f);
      slot.querySelector(".card").animate([{opacity:0, filter:"brightness(0) grayscale(1)", transform:"scale(.9)"},{opacity:1, filter:"brightness(.35) grayscale(1)", transform:"scale(.96)", offset:.5},{opacity:1, filter:"brightness(1) grayscale(0)", transform:"scale(1)"}], {duration:1800, easing:"ease-out"});
      await wait2(1700);
      dark.animate([{opacity:1},{opacity:0}], {duration:700, fill:"forwards"}).finished.then(() => dark.remove());
      setTimeout(() => hand.remove(), 400);
      await wait2(300);
    }
  },
  // Quarto potere: i giornali che girano verso lo schermo, i flash dei fotografi e il titolo battuto a macchina
  kane: {
    hold: 2600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-kane", "", "");
      mk(fx, "kgrain2");
      HEADS.slice(0, 3).forEach((h, k) => { const p = mk(fx, "npwrap", {left:(g.cx - g.W*.75)+"px", top:(g.cy - g.W*.55)+"px", width:(g.W*1.5)+"px", height:(g.W*1.1)+"px"}, newsHTML(h));
        p.animate([{transform:"rotate(0deg) scale(.05)", opacity:1},{transform:"rotate(720deg) scale(1)", opacity:1, offset:.55},{transform:"rotate(720deg) scale(1)", opacity:1, offset:.8},{transform:"rotate(720deg) scale(1.6)", opacity:0}], {duration:900, delay:k*600, easing:"cubic-bezier(.3,.6,.3,1)", fill:"both"}).finished.then(() => p.remove()); });
      c.el.style.opacity = 0;
      setTimeout(() => { if (!fx.isConnected) return; c.el.style.opacity = 1;
        c.el.animate([{transform:`${c.t} rotate(0deg) scale(.05)`},{transform:`${c.t} rotate(1080deg) scale(1.05)`, offset:.8},{transform:`${c.t} rotate(1080deg) scale(1)`}], {duration:1000, easing:"cubic-bezier(.3,.6,.3,1)"});
        c.el.querySelector(".face .card").animate([{filter:"grayscale(1) contrast(1.3)"},{filter:"grayscale(1) contrast(1.3)", offset:.7},{filter:"grayscale(0) contrast(1)"}], {duration:1600});
      }, 1800);
      const flash = () => { if (!fx.isConnected) return; const x = rnd(5, 95), y = rnd(55, 95), b = mk(fx, "bulb", {left:x+"%", top:y+"%"}); b.animate([{opacity:0, transform:"translate(-50%,-50%) scale(.3)"},{opacity:1, transform:"translate(-50%,-50%) scale(1)", offset:.15},{opacity:0, transform:"translate(-50%,-50%) scale(1.4)"}], {duration:600, fill:"forwards"}).finished.then(() => b.remove()); if (Math.random() < .35) mk(fx, "kflashall").animate([{opacity:.6},{opacity:0}], {duration:220, fill:"forwards"}).finished.then(e => {}); };
      for (let k = 0; k < 9; k++) setTimeout(flash, 2600 + k*rnd(140, 260));
      loopFx(fx, 900, flash);
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-kane", {top:Math.max(6, g.cy - g.H/2 - 56)+"px"}); typeText(t, "QUARTO POTERE · 1941", 55); }, 2700);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.3,.6,.3,1)",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, filter:"grayscale(1)"},{transform:`translate(${P.dx*.4}px,${P.dy*.4 - 60}px) scale(.7) rotate(540deg)`, filter:"grayscale(1)", offset:.45},{transform:"translate(0px,0px) scale(1.12) rotate(1080deg)", filter:"grayscale(.5)", offset:.85},{transform:"translate(0px,0px) scale(1) rotate(1080deg)", filter:"grayscale(0)"}],
      onHit: P => { for (let k = 0; k < 6; k++) dp("bulb page", P.cx + rnd(-P.w*1.2, P.w*1.2), P.cy + rnd(-P.h*.6, P.h*.6), {}, [{opacity:0, transform:"translate(-50%,-50%) scale(.3)"},{opacity:1, transform:"translate(-50%,-50%) scale(1)", offset:.15},{opacity:0, transform:"translate(-50%,-50%) scale(1.4)"}], {duration:600, delay:k*90});
        dp("kflashall page", scrollX, scrollY, {width:innerWidth+"px", height:innerHeight+"px"}, [{opacity:.7},{opacity:0}], {duration:300}); },
      after: async (P) => { const st = dp("stamp", P.cx, P.cy, {}, [{transform:"translate(-50%,-50%) rotate(-8deg) scale(1.8)", opacity:0},{transform:"translate(-50%,-50%) rotate(-8deg) scale(1)", opacity:1, offset:.2},{transform:"translate(-50%,-50%) rotate(-8deg) scale(1)", opacity:1, offset:.8},{transform:"translate(-50%,-50%) rotate(-8deg) scale(1)", opacity:0}], {duration:1500, easing:"cubic-bezier(.2,1.2,.3,1)"}); st.textContent = "ULTIM'ORA"; await wait2(600); } })
  },
  // Akira: Neo-Tokyo al neon, scie rosse della moto e la carta che arriva in derapata
  akira: {
    hold: 2400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-akira", "", "");
      const sky = mk(fx, "kskyline aky"); sky.innerHTML = Array.from({length:26}, (_,i) => `<i style="left:${i/26*100}%;width:${rnd(3,6)}%;height:${rnd(14,46)}%"></i>`).join("");
      const NE = [["ネオ東京", "#ff2d55"], ["ラーメン", "#27e7ff"], ["カプセル", "#ff4fd8"], ["健康", "#ffd400"], ["AKIRA", "#ff2d55"], ["バー", "#27e7ff"]];
      NE.forEach(([t, col], k) => { const n = mk(fx, "neon", {left:rnd(4, 86)+"%", top:rnd(6, 60)+"%", color:col, fontSize:rnd(18, 34)+"px", textShadow:`0 0 6px ${col},0 0 18px ${col},0 0 34px ${col}`}); n.textContent = t;
        n.animate([{opacity:0},{opacity:1, offset:.1},{opacity:.2, offset:.14},{opacity:1, offset:.2},{opacity:1, offset:.7},{opacity:.4, offset:.72},{opacity:1}], {duration:rnd(1800, 3200), delay:k*180, iterations:Infinity}); });
      loopFx(fx, 110, () => { const y = g.vh*rnd(.72, .96), e = mk(fx, "ltrail", {top:y+"px", width:rnd(120, 320)+"px", background:Math.random() < .75 ? "linear-gradient(90deg,transparent,#ff2d55,#ffe1e6)" : "linear-gradient(90deg,transparent,#27e7ff,#e8fdff)"}); e.animate([{transform:`translateX(-30vw)`},{transform:`translateX(130vw)`}], {duration:rnd(500, 900), easing:"linear", fill:"forwards"}).finished.then(() => e.remove()); });
      c.el.animate([{transform:`${c.t} translateX(-${g.vw*.8}px) rotate(-14deg)`},{transform:`${c.t} translateX(40px) rotate(6deg)`, offset:.55},{transform:`${c.t} translateX(-8px) rotate(-2deg)`, offset:.8},{transform:c.t}], {duration:1100, easing:"cubic-bezier(.2,.8,.3,1)"});
      const t0 = performance.now(), tid = setInterval(() => { if (!fx.isConnected || performance.now() - t0 > 650) return clearInterval(tid); const b = c.el.getBoundingClientRect(); for (let k = 0; k < 3; k++) { const e = mk(fx, "ltrail", {top:(b.top + b.height*rnd(.3, .9))+"px", left:(b.left - 260)+"px", width:"280px", background:"linear-gradient(90deg,transparent,#ff2d55,#fff)"}); e.animate([{opacity:1},{opacity:0}], {duration:420, fill:"forwards"}).finished.then(() => e.remove()); } }, 40);
      setTimeout(() => { if (!fx.isConnected) return;
        const sp = mk(fx, "psy", {left:g.cx+"px", top:g.cy+"px"}); sp.animate([{transform:"translate(-50%,-50%) scale(.1)", opacity:1},{transform:"translate(-50%,-50%) scale(1)", opacity:.9, offset:.4},{transform:"translate(-50%,-50%) scale(1.6)", opacity:0}], {duration:1200, easing:"cubic-bezier(.1,.7,.3,1)", fill:"forwards"});
        c.el.querySelector(".face .card").animate([{boxShadow:"0 0 0 0 rgba(255,45,85,0)"},{boxShadow:"0 0 30px 6px rgba(255,45,85,.9)"},{boxShadow:"0 0 22px 3px rgba(39,231,255,.7)"},{boxShadow:"0 0 26px 4px rgba(255,45,85,.7)"}], {duration:1800, fill:"forwards"});
        const t = mk(fx, "ftitle t-akira", {top:Math.max(6, g.cy - g.H/2 - 56)+"px"}); t.textContent = "アキラ · AKIRA · 1988"; t.animate([{opacity:0},{opacity:1, offset:.2},{opacity:.3, offset:.3},{opacity:1}], {duration:900, fill:"forwards"});
      }, 1050);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, every:30,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.4,0,.6,1)"},{transform:`translate(${-P.w*3}px,0px) scale(1) rotate(-12deg)`, offset:.45, easing:"cubic-bezier(.15,.8,.3,1)"},{transform:"translate(14px,0px) scale(1) rotate(5deg)", offset:.85},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (() => { let last = null, t0 = performance.now(); return (x, y, w) => { if (performance.now() - t0 < 1400*.45) { last = [x, y]; return; } if (last && Math.abs(x - last[0]) > 3) { for (let k = 0; k < 2; k++) dp("ltrail page", Math.min(x, last[0]) - w*.6, y + rnd(-w*.5, w*.6), {width:(Math.abs(x - last[0]) + w)+"px", background:"linear-gradient(90deg,transparent,#ff2d55,#ffd6de)"}, [{opacity:1},{opacity:0}], {duration:450}); } last = [x, y]; }; })(),
      onHit: P => { for (let k = 0; k < 18; k++) dp("spark2", P.x + rnd(0, P.w*.3), P.y + P.h*rnd(.7, 1), {}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${-rnd(30,110)}px,${rnd(-60,20)}px)`, opacity:0}], {duration:rnd(300, 600), easing:"ease-out"}); },
      after: async (P) => { const nf = dp("neonframe", P.x - 6, P.y - 6, {width:(P.w + 12)+"px", height:(P.h + 12)+"px"}, [{opacity:0},{opacity:1, offset:.1},{opacity:.2, offset:.15},{opacity:1, offset:.22},{opacity:1, offset:.8},{opacity:0}], {duration:1500}); await wait2(500); } })
  },
  // Toy Story: la carta è un giocattolo nella sua scatola, che si apre e la fa saltare fuori
  toystory: {
    hold: 2600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-toy", "", "");
      // carta da parati con le nuvole, come nella camera di Andy
      const wall = mk(fx, "twall"), cw = 290, rh = 200;
      for (let r = -1; r < Math.ceil(g.vh/rh) + 1; r++) for (let k = -1; k < Math.ceil(g.vw/cw) + 1; k++) mk(wall, "tcl", {left:(k*cw + (r % 2 ? cw/2 : 0) + rnd(-30, 30))+"px", top:(r*rh + rnd(-20, 20))+"px", width:rnd(100, 130)+"px"}, CLOUD);
      wall.animate([{transform:"translate(0,0)"},{transform:`translate(${cw/2}px,0)`}], {duration:14000, iterations:Infinity, easing:"linear"});
      // la scatola sta davanti alla carta: la carta sembra davvero dentro la confezione
      const bw = g.W*1.18, bh = g.H*1.14, top = g.cy - bh/2 + 8, side = bw*.08, bt = bh*.12, bb = bh*.17;
      const bx = over(fx, "tbox", {left:(g.cx - bw/2)+"px", top:top+"px", width:bw+"px", height:bh+"px", zIndex:55}, `<div class="tback"></div><div class="tframe" style="border-width:${bt}px ${side}px ${bb}px"><div class="twin2"><i class="tplastic"></i></div></div><div class="tlogo2">Album dei film</div><div class="tflap l"></div><div class="tflap r"></div>`);
      const card = c.el;
      card.animate([{transform:`${c.t} scale(.86)`},{transform:`${c.t} scale(.86)`, offset:.48},{transform:`${c.t} translateY(-${g.H*.14}px) scale(.97)`, offset:.66, easing:"ease-in-out"},{transform:`${c.t} translateY(-${g.H*.16}px) scale(1)`, offset:.8, easing:"cubic-bezier(.5,0,.6,1)"},{transform:`${c.t} translateY(6px) scale(1.03,.96)`, offset:.92},{transform:c.t}], {duration:2600});
      bx.animate([{transform:"rotate(0)"},{transform:"rotate(-2deg)", offset:.08},{transform:"rotate(2deg)", offset:.16},{transform:"rotate(-1.5deg)", offset:.24},{transform:"rotate(0)", offset:.32},{transform:"translateY(0) rotate(0)", offset:.5, opacity:1, easing:"cubic-bezier(.4,0,.6,1)"},{transform:`translateY(${g.H*.75}px) rotate(1deg)`, offset:.78, opacity:1, easing:"ease-in"},{transform:`translateY(${g.vh}px) rotate(8deg)`, opacity:1}], {duration:2600, fill:"forwards"});
      bx.querySelector(".tflap.l").animate([{transform:"rotateX(0deg)"},{transform:"rotateX(0deg)", offset:.35},{transform:"rotateX(-175deg)"}], {duration:1300, fill:"forwards", easing:"cubic-bezier(.5,0,.3,1)"});
      bx.querySelector(".tflap.r").animate([{transform:"rotateX(0deg)"},{transform:"rotateX(0deg)", offset:.42},{transform:"rotateX(-175deg)"}], {duration:1350, fill:"forwards", easing:"cubic-bezier(.5,0,.3,1)"});
      bx.querySelector(".tplastic").animate([{opacity:1},{opacity:1, offset:.7},{opacity:.4}], {duration:2000, fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return;
        for (let k = 0; k < 16; k++) { const a = rnd(0, Math.PI*2), r = g.W*rnd(.6, 1.1), s = mk(fx, "tstar", {left:g.cx+"px", top:(g.cy - g.H*.3)+"px", fontSize:rnd(16, 30)+"px", color:["#ffd400","#ffffff","#ff4d4d","#3aa0ff"][k % 4]}); s.textContent = "★";
          s.animate([{transform:"translate(-50%,-50%) scale(.2) rotate(0)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(1) rotate(${rnd(90,270)}deg)`, opacity:0}], {duration:rnd(900, 1300), easing:"cubic-bezier(.2,.7,.3,1)", fill:"forwards"}).finished.then(() => s.remove()); }
        const t = mk(fx, "ftitle t-toy", {top:Math.max(6, g.cy - g.H/2 - 58)+"px"}); t.textContent = "Toy Story · 1995"; t.animate([{opacity:0, transform:"translateX(-50%) scale(.5)"},{opacity:1, transform:"translateX(-50%) scale(1.1)", offset:.6},{opacity:1, transform:"translateX(-50%) scale(1)"}], {duration:600, easing:"cubic-bezier(.2,1.4,.3,1)", fill:"forwards"});
      }, 1950);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, every:70,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.5}px,${P.dy*.5 - 170}px) scale(1.3) rotate(-18deg)`, offset:.4},{transform:"translate(0px,-120px) scale(1.2) rotate(10deg)", offset:.62, easing:"ease-in"},{transform:"translate(0px,0px) scale(1.12,.85) rotate(0deg)", offset:.76, easing:"ease-out"},{transform:"translate(0px,-34px) scale(.95,1.08) rotate(0deg)", offset:.86, easing:"ease-in"},{transform:"translate(0px,0px) scale(1.04,.95) rotate(0deg)", offset:.94},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y) => { const s = dp("tstar page", x + rnd(-20, 20), y + rnd(-10, 20), {fontSize:rnd(14, 22)+"px", color:["#ffd400","#3aa0ff","#ff4d4d"][Math.random()*3 | 0]}, [{opacity:1, transform:"translate(-50%,-50%) scale(1) rotate(0)"},{opacity:0, transform:`translate(-50%,-50%) translateY(${rnd(20,50)}px) scale(.3) rotate(120deg)`}], {duration:900, easing:"ease-out"}); s.textContent = "★"; },
      hit:.76,
      onHit: P => { for (let k = 0; k < 12; k++) { const a = rnd(Math.PI*1.05, Math.PI*1.95), r = rnd(50, 110), s = dp("tstar page", P.cx, P.y + P.h, {fontSize:rnd(16, 26)+"px", color:["#ffd400","#3aa0ff","#ff4d4d","#ffffff"][k % 4]}, [{opacity:1, transform:"translate(-50%,-50%) scale(.3)"},{opacity:0, transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(1) rotate(${rnd(90,270)}deg)`}], {duration:900, easing:"cubic-bezier(.2,.7,.3,1)"}); s.textContent = "★"; } } })
  },
  // La città incantata: notte d'acqua, lanterne che salgono e i nerini del carbone che portano la carta
  spirited: {
    hold: 2600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-spirit", "", "");
      mk(fx, "swater");
      loopFx(fx, 260, () => { const s = rnd(16, 30), l = mk(fx, "lantern", {left:rnd(3, 97)+"%", top:(g.vh + 20)+"px", width:s+"px", height:(s*1.3)+"px"}); l.animate([{transform:"translate(0,0)", opacity:0},{opacity:1, offset:.15},{transform:`translate(${rnd(-40,40)}px,${-g.vh*rnd(.6, 1.1)}px)`, opacity:0}], {duration:rnd(5000, 8000), easing:"linear", fill:"forwards"}).finished.then(() => l.remove()); });
      for (let k = 0; k < 16; k++) { const tw = mk(fx, "twk", {left:rnd(0, 100)+"%", top:rnd(0, 55)+"%"}); tw.animate([{opacity:.1},{opacity:.9},{opacity:.1}], {duration:rnd(1500, 3000), delay:-rnd(0, 3000), iterations:Infinity}); }
      // i nerini spingono su la carta dal basso
      const sprites = Array.from({length:7}, (_,k) => { const s = mk(fx, "soot", {left:(g.cx - g.W*.42 + k*g.W*.14)+"px", top:(g.cy + g.H*.5 + g.H*.48)+"px"}, SOOT); s.style.zIndex = 40; return s; });
      sprites.forEach((s, k) => { s.animate([{transform:"translate(-50%,0)"},{transform:`translate(-50%,${-g.H*.48}px)`, offset:.6},{transform:`translate(-50%,${-g.H*.5}px)`, offset:.7},{transform:`translate(${(k - 3)*40 - 50}%,${g.vh*.2}px) scale(.6)`, opacity:0}], {duration:2400, delay:k*40, easing:"ease-in-out", fill:"forwards"}).finished.then(() => s.remove());
        s.animate([{marginTop:"0px"},{marginTop:"-6px"},{marginTop:"0px"}], {duration:220, iterations:10, delay:k*30}); });
      c.el.animate([{transform:`${c.t} translateY(${g.H*.48}px)`},{transform:`${c.t} translateY(${g.H*.48}px)`, offset:.05},{transform:`${c.t} translateY(4px)`, offset:.6},{transform:c.t}], {duration:2400, easing:"ease-in-out"});
      c.el.animate([0,1,2,3,4,5,6,7,8].map(i => ({transform:`${c.t} translateY(${i === 8 ? 0 : g.H*.48*(1 - i/8)}px) rotate(${i === 8 ? 0 : (i % 2 ? 1.5 : -1.5)}deg)`})), {duration:1500, easing:"linear"});
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-spirit", {top:Math.max(6, g.cy - g.H/2 - 56)+"px"}); t.textContent = "La città incantata · 2001"; t.animate([{opacity:0, filter:"blur(6px)"},{opacity:1, filter:"blur(0)"}], {duration:1100, fill:"forwards"}); }, 1500);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1800,
      decorate: fly => { for (let k = 0; k < 5; k++) { const s = document.createElement("div"); s.className = "soot carry"; s.innerHTML = SOOT; s.style.left = (12 + k*19)+"%"; fly.appendChild(s); s.animate([{marginTop:"0px"},{marginTop:"-5px"},{marginTop:"0px"}], {duration:200, iterations:Infinity, delay:k*40}); } },
      kf: P => { const fr = []; for (let i = 0; i <= 10; i++) { const t = i/10, u = 1 - t; fr.push({transform:`translate(${P.dx*u}px,${P.dy*u - Math.sin(t*Math.PI)*60 - (i % 2 ? 8 : 0)}px) scale(${P.s0 + (1 - P.s0)*Math.min(1, t*2.5)}) rotate(${i === 10 ? 0 : (i % 2 ? 2 : -2)}deg)`}); } return fr; },
      after: async (P) => {
        for (let k = 0; k < 6; k++) { const s = dp("soot page", P.x + P.w*(.15 + k*.14), P.y + P.h - 10, {}, [{transform:"translate(-50%,0) scale(1)", opacity:1},{transform:`translate(calc(-50% + ${(k - 2.5)*rnd(30,60)}px),${rnd(-40,-10)}px) scale(.9)`, opacity:1, offset:.4},{transform:`translate(calc(-50% + ${(k - 2.5)*rnd(90,160)}px),${rnd(20,60)}px) scale(.5)`, opacity:0}], {duration:1100, easing:"ease-out"}); s.innerHTML = SOOT; }
        dp("lglow", P.cx - P.w, P.cy - P.w, {width:P.w*2+"px", height:P.w*2+"px"}, [{opacity:0, transform:"scale(.5)"},{opacity:1, transform:"scale(1)", offset:.3},{opacity:0, transform:"scale(1.3)"}], {duration:1300, easing:"ease-out"});
        await wait2(500);
      } })
  }
});
/* ---------- Biancaneve, 2001, Spider-Verse ---------- */
THEMES.push("fx-snow", "fx-2001", "fx-spider");
const BIRD = `<svg viewBox="0 0 40 24" aria-hidden="true"><path fill="#cfe6f7" d="M10 14q4 5 14 3l-6-4z"/><ellipse cx="18" cy="13" rx="10" ry="5.4" fill="currentColor"/><circle cx="28" cy="10.5" r="4.6" fill="currentColor"/><path fill="#f2b84b" d="M32 9.6l4.4 1.6-4.4 1.4z"/><path fill="currentColor" d="M9.5 12.5L1 8.5l2.4 5L1 18z"/><circle cx="29.3" cy="9.6" r=".9" fill="#1b2430"/><path class="wing" fill="currentColor" d="M13 12q4-12 13-8-4 5-6 9z"/></svg>`;
const BUNNY = `<svg viewBox="0 0 44 36" aria-hidden="true"><g fill="currentColor"><ellipse cx="19" cy="25" rx="13" ry="9.5"/><circle cx="32" cy="17" r="6.5"/><ellipse cx="31" cy="6" rx="2.6" ry="7" transform="rotate(-12 31 6)"/><ellipse cx="35.5" cy="7" rx="2.4" ry="6.6" transform="rotate(10 35.5 7)"/><ellipse cx="26" cy="33" rx="5" ry="2.6"/></g><circle cx="6.5" cy="22" r="3.6" fill="#fff"/><ellipse cx="31" cy="6.5" rx="1" ry="4.4" fill="#f1b8bf" transform="rotate(-12 31 6.5)"/><circle cx="34.2" cy="16" r="1.1" fill="#2a2018"/><circle cx="38.2" cy="18.6" r=".9" fill="#d9888f"/></svg>`;
const DEER = `<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="currentColor"><ellipse cx="28" cy="34" rx="17" ry="8.5"/><path d="M38 31q6-10 9-20l6 2q-2 11-8 21z"/><ellipse cx="51" cy="12" rx="6.5" ry="4.4" transform="rotate(14 51 12)"/><path d="M46 8l-4-6 2.4-1 3.6 5zM50 7l1-7 2.4.4-.8 7z"/><rect x="14" y="38" width="3.2" height="22" rx="1.4"/><rect x="21" y="39" width="3.2" height="21" rx="1.4"/><rect x="33" y="39" width="3.2" height="21" rx="1.4"/><rect x="39" y="38" width="3.2" height="22" rx="1.4"/><path d="M11 31l-4-3 1 6z"/></g><g fill="#f6ead8" opacity=".85"><circle cx="20" cy="30" r="1.4"/><circle cx="26" cy="28.5" r="1.2"/><circle cx="32" cy="30" r="1.3"/><circle cx="24" cy="33" r="1.1"/></g><circle cx="53.5" cy="11" r="1" fill="#241a12"/><circle cx="57.4" cy="13.4" r="1.1" fill="#241a12"/></svg>`;
const APPLE = `<svg viewBox="0 0 40 46" aria-hidden="true"><defs><mask id="bite"><rect width="40" height="46" fill="#fff"/><circle cx="38" cy="25" r="6.5" fill="#000"/><circle cx="36" cy="33" r="4" fill="#000"/></mask><radialGradient id="ap" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#ff6b6b"/><stop offset=".5" stop-color="#d1121f"/><stop offset="1" stop-color="#6e0610"/></radialGradient></defs><path mask="url(#bite)" fill="url(#ap)" d="M20 13c-4-3-14-3-17 5-3 9 2 22 9 26 3 2 5 1 8 0 3 1 5 2 8 0 7-4 12-17 9-26-3-8-13-8-17-5z"/><ellipse cx="11" cy="21" rx="3" ry="5" fill="#fff" opacity=".35" transform="rotate(20 11 21)"/><path d="M20 14q0-6 3-10" stroke="#5a3a1c" stroke-width="2.2" fill="none" stroke-linecap="round"/><path fill="#4f9a3a" d="M22 7q6-6 13-3-5 7-13 3z"/></svg>`;
const SFX = ["THWIP!", "BZZT!", "ZAP!", "WHOOSH!"];
const PORTALS = [["#ff2d9a","#22e5ff","#7b2cff"],["#ff9ad5","#ffffff","#5ad0ff"],["#f5f5f5","#3a3a3a","#9a9a9a"],["#ff7a1a","#ffe14d","#ff2d55"]];
const HEXP = r => { const pts = []; for (let i = 0; i < 6; i++) { const a = Math.PI/3*i - Math.PI/2; pts.push((50 + r*Math.cos(a)).toFixed(1) + "," + (50 + r*Math.sin(a)).toFixed(1)); } return pts.join(" "); };
// portali esagonali come quelli di Spider-Man 2099: anelli esagonali concentrici che girano a velocità diverse
const portalHTML = p => `<svg class="vhex" viewBox="0 0 100 100" aria-hidden="true"><polygon points="${HEXP(44)}" fill="${p[2]}" opacity=".18"/><g class="h1"><polygon points="${HEXP(47)}" fill="none" stroke="${p[0]}" stroke-width="4.5"/></g><g class="h2"><polygon points="${HEXP(40)}" fill="none" stroke="${p[1]}" stroke-width="2.4" stroke-dasharray="14 5"/></g><g class="h3"><polygon points="${HEXP(33)}" fill="none" stroke="${p[2]}" stroke-width="3.2"/></g><g class="h4"><polygon points="${HEXP(25)}" fill="none" stroke="${p[0]}" stroke-width="1.6" stroke-dasharray="4 4"/></g><polygon points="${HEXP(19)}" fill="${p[1]}" opacity=".22"/></svg>`;
const stars = (parent, n, area = [0, 100]) => { for (let k = 0; k < n; k++) { const s = mk(parent, "ostar", {left:rnd(0, 100)+"%", top:rnd(area[0], area[1])+"%", width:rnd(1, 2.6)+"px"}); s.style.height = s.style.width; s.animate([{opacity:rnd(.2, .5)},{opacity:rnd(.7, 1)},{opacity:rnd(.2, .5)}], {duration:rnd(1500, 3500), delay:-rnd(0, 3000), iterations:Infinity}); } };
Object.assign(FXC, {
  // Biancaneve: il bosco al crepuscolo, lei canta e gli animali arrivano attirati dalla sua voce
  biancaneve: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-snow", "", "");
      mk(fx, "sforest");
      [[-2,34,1],[9,18,.6],[17,12,.45],[80,14,.5],[88,22,.7],[97,36,1]].forEach(([x, w, o]) => mk(fx, "strunk", {left:x+"%", width:w+"px", opacity:o}));
      mk(fx, "scanopy"); mk(fx, "sground");
      for (let k = 0; k < 4; k++) mk(fx, "sray", {left:(g.cx + (k - 1.5)*g.W*.45)+"px", height:(g.vh*1.2)+"px", transform:`rotate(${(k - 1.5)*7}deg)`}).animate([{opacity:.15},{opacity:.45},{opacity:.15}], {duration:rnd(2600, 4000), iterations:Infinity});
      loopFx(fx, 140, () => { const p = mk(fx, "spollen", {left:rnd(0, 100)+"%", top:rnd(10, 100)+"%"}); p.animate([{opacity:0, transform:"translate(0,0)"},{opacity:.9, offset:.4},{opacity:0, transform:`translate(${rnd(-30,30)}px,${rnd(-60,-20)}px)`}], {duration:rnd(2000, 3200), fill:"forwards"}).finished.then(() => p.remove()); });
      // la carta affiora con una luce calda, come la voce che riempie il bosco
      c.el.animate([{opacity:0, transform:`${c.t} translateY(20px) scale(.94)`, filter:"brightness(1.8) blur(6px)"},{opacity:1, transform:`${c.t} translateY(-6px) scale(1.01)`, filter:"brightness(1.2) blur(0)", offset:.55},{opacity:1, transform:c.t, filter:"brightness(1) blur(0)"}], {duration:1800, easing:"ease-out"});
      mk(fx, "sglow", {left:(g.cx - g.W*1.1)+"px", top:(g.cy - g.W*1.1)+"px", width:(g.W*2.2)+"px", height:(g.W*2.2)+"px"}).animate([{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1)"}], {duration:1600, fill:"forwards"});
      // note che escono dalla carta
      loopFx(fx, 260, () => { const left = Math.random() < .5, n = mk(fx, "snote", {left:(g.cx + (left ? -1 : 1)*g.W*rnd(.2, .5))+"px", top:(g.cy - g.H*rnd(.1, .4))+"px", fontSize:rnd(18, 30)+"px"}); n.textContent = NOTES[Math.random()*4 | 0];
        n.animate([{opacity:0, transform:"translate(0,0) rotate(0)"},{opacity:1, offset:.2},{opacity:0, transform:`translate(${(left ? -1 : 1)*rnd(60, 160)}px,${-rnd(80, 180)}px) rotate(${rnd(-30,30)}deg)`}], {duration:rnd(1800, 2600), easing:"ease-out", fill:"forwards"}).finished.then(() => n.remove()); });
      // uccellini: arrivano dai lati e si posano attorno alla carta
      const perch = [[-.52,-.5],[.5,-.52],[-.62,-.05],[.6,.08],[.15,-.62]];
      perch.forEach(([px, py], k) => { const fromL = px < 0, w = g.W*.22;
        const b = over(fx, "sbird", {left:(g.cx + px*g.W - w/2)+"px", top:(g.cy + py*g.H - w*.3)+"px", width:w+"px", zIndex:56}, `<div class="sbi${fromL ? "" : " flip"}">${BIRD}</div>`);
        const sx = (fromL ? -1 : 1)*(g.vw*.7), sy = -g.vh*rnd(.2, .45);
        b.animate([{transform:`translate(${sx}px,${sy}px)`, opacity:0},{transform:`translate(${sx*.4}px,${sy*.2 + 40}px)`, opacity:1, offset:.5},{transform:"translate(0,-14px)", offset:.85},{transform:"translate(0,0)"}], {duration:1700, delay:500 + k*180, easing:"cubic-bezier(.3,.6,.4,1)", fill:"backwards"});
        b.animate([{marginTop:"0px"},{marginTop:"-5px"},{marginTop:"0px"}], {duration:rnd(900, 1300), delay:2400 + k*180, iterations:Infinity});
        setTimeout(() => b.classList.add("rest"), 2200 + k*180); });
      // coniglietti seduti davanti alla carta e un cerbiatto che sbuca da dietro
      const fy = g.cy + g.H*.5;
      [[-1, .36, BUNNY, "sbun", 0, true], [1, .34, BUNNY, "sbun", 250, true], [-1, .5, DEER, "sdeer", 500, false]].forEach(([dir, off, svg, cls, d, front]) => { const deer = cls === "sdeer", w = deer ? g.W*.55 : g.W*.28, ex = g.cx + dir*g.W*off - w/2;
        const css = {left:ex+"px", top:(fy - w*(deer ? .92 : .8) + (deer ? -g.H*.12 : g.H*.04))+"px", width:w+"px"};
        const fl = deer ? dir < 0 : dir > 0, inner = `<div class="${fl ? "flip" : ""}">${svg}</div>`;
        const a = front ? over(fx, cls, Object.assign(css, {zIndex:57}), inner) : mk(fx, cls, css, inner);
        const dx = deer ? -dir*g.W*.45 : -dir*g.vw*.6, hops = deer ? 2 : 5, fr = [];
        for (let i = 0; i <= hops*2; i++) { const t = i/(hops*2); fr.push({transform:`translate(${dx*(1 - t)}px,${i % 2 ? (deer ? -4 : -26) : 0}px)`, opacity: deer ? Math.min(1, t*2) : 1}); }
        a.animate(fr, {duration:deer ? 1800 : 1500, delay:800 + d, easing:"ease-in-out", fill:"backwards"});
        if (!deer) setTimeout(() => a.animate([{transform:"scaleY(1)"},{transform:"scaleY(.92) translateY(2px)"},{transform:"scaleY(1)"}], {duration:600, iterations:Infinity, delay:rnd(0, 400)}), 2400 + d); });
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-snow", {top:Math.max(6, g.cy - g.H/2 - 58)+"px"}); t.textContent = "Biancaneve e i sette nani · 1937"; t.animate([{opacity:0, filter:"blur(5px)", transform:"translateY(8px)"},{opacity:1, filter:"blur(0)", transform:"none"}], {duration:1000, fill:"forwards"}); }, 1500);
    },
    // vola nell'album cantando; poi dalla carta cade la mela avvelenata: la carta si addormenta e si risveglia
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, every:90,
      kf: P => arc(P, 110, 1.2, -6),
      trail: (x, y) => { const n = dp("snote page", x + rnd(-24, 24), y + rnd(-10, 10), {fontSize:rnd(14, 22)+"px"}, [{opacity:1, transform:"translate(-50%,-50%)"},{opacity:0, transform:`translate(-50%,-50%) translate(${rnd(-30,30)}px,${-rnd(30,70)}px) rotate(${rnd(-30,30)}deg)`}], {duration:1100, easing:"ease-out"}); n.textContent = NOTES[Math.random()*4 | 0]; },
      after: async (P, slot) => {
        const card = slot.querySelector(".card"), aw = P.w*.36, ax = P.cx - aw/2, ay = P.y - aw*.5;
        const ap = dp("sapple", ax, ay, {width:aw+"px", height:(aw*1.15)+"px"},
          [{transform:"translateY(-30px) scale(.2) rotate(0deg)", opacity:0},
           {transform:"translateY(0) scale(1.1) rotate(-6deg)", opacity:1, offset:.12, easing:"ease-out"},
           {transform:"translateY(0) scale(1) rotate(6deg)", opacity:1, offset:.2},
           {transform:"translateY(0) scale(1) rotate(-4deg)", opacity:1, offset:.27, easing:"cubic-bezier(.55,0,1,.45)"},
           {transform:`translateY(${P.h*.95}px) scale(1) rotate(110deg)`, opacity:1, offset:.5, easing:"cubic-bezier(0,.55,.45,1)"},
           {transform:`translate(${P.w*.18}px,${P.h*.78}px) scale(1) rotate(170deg)`, opacity:1, offset:.6, easing:"cubic-bezier(.55,0,1,.45)"},
           {transform:`translate(${P.w*.34}px,${P.h*.95}px) scale(1) rotate(260deg)`, opacity:1, offset:.68},
           {transform:`translate(${P.w*1.4}px,${P.h*1.02}px) scale(1) rotate(560deg)`, opacity:0}], {duration:2400});
        ap.innerHTML = APPLE;
        // il morso: la carta si addormenta…
        await wait2(1150);
        card.animate([{filter:"grayscale(0) brightness(1)"},{filter:"grayscale(1) brightness(.7)", offset:.25},{filter:"grayscale(1) brightness(.7)", offset:.6},{filter:"grayscale(0) brightness(1.25)", offset:.8},{filter:"grayscale(0) brightness(1)"}], {duration:2100, easing:"ease-in-out"});
        await wait2(1250);
        // …e il bacio la risveglia
        const h = dp("sheart", P.cx, P.cy, {fontSize:(P.w*.35)+"px"}, [{opacity:0, transform:"translate(-50%,-50%) scale(.3)"},{opacity:1, transform:"translate(-50%,-50%) scale(1.15)", offset:.3},{opacity:0, transform:"translate(-50%,-50%) translateY(-60px) scale(.9)"}], {duration:1100, easing:"ease-out"}); h.textContent = "♥";
        for (let k = 0; k < 12; k++) { const a = rnd(0, Math.PI*2), r = rnd(P.w*.5, P.w*.9); dp("spark3", P.cx, P.cy, {}, [{opacity:1, transform:"translate(-50%,-50%) scale(1)"},{opacity:0, transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(.3)`}], {duration:rnd(700, 1000), easing:"ease-out"}); }
        await wait2(800);
      } })
  },
  // 2001: l'allineamento dei pianeti, il monolito che si alza e si trasforma nella carta, uno squarcio dello Star Gate
  "2001": {
    hold: 3300,
    reveal(c){
      const g = S.g, fx = fxStart("fx-2001", "", "");
      stars(fx, 90);
      const pw = Math.max(g.vw*1.7, 900), pl = mk(fx, "oplanet", {left:(g.cx - pw/2)+"px", top:(g.vh*.8)+"px", width:pw+"px", height:pw+"px"});
      pl.animate([{transform:"translateY(120px)"},{transform:"translateY(0)"}], {duration:1600, easing:"cubic-bezier(.2,.7,.3,1)", fill:"backwards"});
      const sun = mk(fx, "osun", {left:g.cx+"px", top:(g.vh*.8)+"px"});
      sun.animate([{transform:"translate(-50%,-50%) translateY(60px) scale(.3)", opacity:0},{transform:"translate(-50%,-50%) translateY(60px) scale(.3)", opacity:0, offset:.3},{transform:"translate(-50%,-50%) translateY(0) scale(1)", opacity:1, offset:.75},{transform:"translate(-50%,-50%) translateY(-6px) scale(1.05)", opacity:1}], {duration:2600, easing:"ease-out", fill:"forwards"});
      pl.animate([{boxShadow:"inset 0 3px 0 rgba(255,255,255,0), 0 0 0 rgba(255,240,200,0)"},{boxShadow:"inset 0 3px 0 rgba(255,255,255,0)", offset:.45},{boxShadow:"inset 0 3px 2px rgba(255,248,225,.9), 0 -8px 60px rgba(255,236,190,.55)"}], {duration:2600, fill:"forwards"});
      // il monolito: proporzioni 1 : 4 : 9
      const mh = g.H*1.02, mw = mh*4/9, mo = over(fx, "omono", {left:(g.cx - mw/2)+"px", top:(g.cy - mh/2)+"px", width:mw+"px", height:mh+"px", zIndex:55});
      mo.animate([{transform:"translateY(80px) perspective(800px) rotateY(0deg)", opacity:0},{transform:"translateY(0) perspective(800px) rotateY(0deg)", opacity:1, offset:.45},{transform:"translateY(0) perspective(800px) rotateY(0deg)", opacity:1, offset:.72},{transform:"translateY(0) perspective(800px) rotateY(90deg)", opacity:1, offset:.86},{transform:"translateY(0) perspective(800px) rotateY(90deg)", opacity:0}], {duration:2700, easing:"ease-in-out", fill:"forwards"});
      c.el.animate([{opacity:0, transform:`${c.t} perspective(900px) rotateY(-90deg)`},{opacity:0, transform:`${c.t} perspective(900px) rotateY(-90deg)`, offset:.8},{opacity:1, transform:`${c.t} perspective(900px) rotateY(-90deg)`, offset:.8001},{opacity:1, transform:`${c.t} perspective(900px) rotateY(0deg)`}], {duration:2900, easing:"ease-out"});
      // Star Gate: lampi di luce a fessura quando il monolito diventa la carta
      setTimeout(() => { if (!fx.isConnected) return;
        const sg = mk(fx, "ogate"); sg.animate([{opacity:0},{opacity:1, offset:.2},{opacity:.7, offset:.6},{opacity:0}], {duration:1400, fill:"forwards"}).finished.then(() => sg.remove());
        ["#ff3b6b","#ffb02e","#33e0ff","#8a5cff","#5cff9d","#ffffff"].forEach((col, k) => { for (let j = 0; j < 3; j++) { const top = j === 0, l = mk(fx, "oslit", {left:(top ? 0 : rnd(-5, 5))+"%", top:(g.cy + (j - 1)*g.H*.42 + rnd(-30, 30))+"px", background:`linear-gradient(90deg,transparent,${col},transparent)`}); l.animate([{transform:"scaleX(0)", opacity:0},{transform:"scaleX(1.4)", opacity:.9, offset:.4},{transform:"scaleX(2.2)", opacity:0}], {duration:rnd(500, 900), delay:k*70, easing:"ease-out", fill:"forwards"}).finished.then(() => l.remove()); } });
        mk(fx, "oflash").animate([{opacity:.8},{opacity:0}], {duration:600, fill:"forwards"});
      }, 2300);
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-2001", {top:Math.max(6, g.cy - g.H/2 - 52)+"px"}); t.textContent = "2001: Odissea nello spazio"; t.animate([{opacity:0, letterSpacing:".5em"},{opacity:1, letterSpacing:".24em"}], {duration:1400, easing:"ease-out", fill:"forwards"}); }, 2500);
    },
    // l'osso lanciato in aria che diventa astronave: la carta sale vorticando e poi attracca lenta, come al ritmo di un valzer
    async insert(f, ti, slot){
      const s = slot.getBoundingClientRect(), sp = document.createElement("div"); sp.className = "mdim ospace";
      sp.style.background = `radial-gradient(circle at ${s.left + s.width/2}px ${s.top + s.height/2}px, rgba(4,4,10,.55) ${s.width*.5}px, rgba(2,2,6,.94) ${s.width*1.8}px)`;
      document.body.appendChild(sp); stars(sp, 70);
      sp.animate([{opacity:0},{opacity:1}], {duration:600, fill:"forwards"});
      await flyIn(f, ti, slot, {dur:3000,
        kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.15,.75,.35,1)"},
                  {transform:`translate(${P.dx*.6}px,${Math.min(P.dy, 0)*.6 - 220}px) scale(.9) rotate(900deg)`, offset:.3, easing:"ease-in-out"},
                  {transform:`translate(${P.dx*.25}px,-90px) scale(1.15) rotate(1000deg)`, offset:.65, easing:"ease-in-out"},
                  {transform:"translate(0px,0px) scale(1) rotate(1080deg)"}],
        after: async (P) => {
          dp("osun page", P.cx, P.y, {}, [{transform:"translate(-50%,-50%) scale(.2)", opacity:0},{transform:"translate(-50%,-50%) scale(.9)", opacity:1, offset:.4},{transform:"translate(-50%,-50%) scale(1.1)", opacity:0}], {duration:1400, easing:"ease-out"});
          await wait2(900);
        } });
      sp.animate([{opacity:1},{opacity:0}], {duration:700, fill:"forwards"}).finished.then(() => sp.remove());
      await wait2(300);
    }
  },
  // Spider-Verse: retino a fumetti, portali di universi diversi che si aprono e la carta che arriva col glitch
  spiderverse: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("fx-spider", "", "");
      mk(fx, "vhalf"); mk(fx, "vhalf b");
      const spots = [[-.95,-.55],[.95,-.4],[-.85,.55],[.9,.6]];
      spots.forEach(([px, py], k) => { const s = g.W*rnd(.55, .8), p = mk(fx, "vportal", {left:(g.cx + px*g.W - s/2)+"px", top:(g.cy + py*g.H - s/2)+"px", width:s+"px", height:s+"px"}, portalHTML(PORTALS[k]));
        p.animate([{transform:"scale(0) rotate(0deg)", opacity:0},{transform:"scale(1.15) rotate(50deg)", opacity:1, offset:.6},{transform:"scale(1) rotate(30deg)", opacity:1}], {duration:800, delay:150 + k*220, easing:"cubic-bezier(.2,1.3,.3,1)", fill:"backwards"});
                p.animate([{opacity:1},{opacity:.3, offset:.5},{opacity:1}], {duration:160, delay:rnd(1000, 3000), iterations:3}); });
      const big = g.W*1.7, bp = mk(fx, "vportal main", {left:(g.cx - big/2)+"px", top:(g.cy - big/2)+"px", width:big+"px", height:big+"px"}, portalHTML(PORTALS[0]));
      bp.animate([{transform:"scale(0)", opacity:0},{transform:"scale(0)", opacity:0, offset:.3},{transform:"scale(1.1)", opacity:1, offset:.7},{transform:"scale(1)", opacity:.85}], {duration:1300, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"forwards"});
            // la carta esce dal portale: sdoppiamento dei colori e scatti come una stampa fuori registro
      c.el.animate([{opacity:0, transform:`${c.t} scale(.05) rotate(-200deg)`},{opacity:0, transform:`${c.t} scale(.05) rotate(-200deg)`, offset:.35},{opacity:1, transform:`${c.t} scale(1.12) rotate(6deg)`, offset:.72},{opacity:1, transform:`${c.t} translate(-6px,2px) scale(.98)`, offset:.8},{opacity:1, transform:`${c.t} translate(5px,-2px)`, offset:.86},{opacity:1, transform:c.t}], {duration:1700, easing:"cubic-bezier(.2,.8,.3,1)"});
      const face = c.el.querySelector(".face .card");
      face.animate([{filter:"drop-shadow(10px 0 0 rgba(255,0,170,.9)) drop-shadow(-10px 0 0 rgba(0,230,255,.9))"},{filter:"drop-shadow(10px 0 0 rgba(255,0,170,.9)) drop-shadow(-10px 0 0 rgba(0,230,255,.9))", offset:.5},{filter:"drop-shadow(-4px 0 0 rgba(255,0,170,.8)) drop-shadow(4px 0 0 rgba(0,230,255,.8))", offset:.7},{filter:"drop-shadow(2px 0 0 rgba(255,0,170,.6)) drop-shadow(-2px 0 0 rgba(0,230,255,.6))", offset:.85},{filter:"drop-shadow(0 0 0 rgba(255,0,170,0)) drop-shadow(0 0 0 rgba(0,230,255,0))"}], {duration:2200, easing:"steps(10)"});
      // fasce di glitch che attraversano la carta di tanto in tanto
      const gl = over(fx, "vglitch", {left:(g.cx - g.W/2)+"px", top:(g.cy - g.H/2)+"px", width:g.W+"px", height:g.H+"px", zIndex:56});
      loopFx(fx, 170, () => { if (Math.random() < .45) return; const b = mk(gl, "vbar", {top:rnd(0, 92)+"%", height:rnd(2, 9)+"%", background:["rgba(255,0,170,.55)","rgba(0,230,255,.55)","rgba(255,230,0,.5)"][Math.random()*3 | 0], left:rnd(-10, 20)+"%", width:rnd(40, 110)+"%"}); b.animate([{opacity:1, transform:"translateX(0)"},{opacity:1, transform:`translateX(${rnd(-20,20)}px)`, offset:.5},{opacity:0}], {duration:180, easing:"steps(3)", fill:"forwards"}).finished.then(() => b.remove()); });
      SFX.forEach((w, k) => setTimeout(() => { if (!fx.isConnected) return; const e = mk(fx, "vsfx", {left:rnd(6, 70)+"%", top:rnd(8, 80)+"%", transform:`rotate(${rnd(-14, 14)}deg)`}); e.textContent = w; e.animate([{scale:.2, opacity:0},{scale:1.2, opacity:1, offset:.25},{scale:1, opacity:1, offset:.7},{scale:1.1, opacity:0}], {duration:1100, easing:"cubic-bezier(.2,1.4,.3,1)", fill:"forwards"}).finished.then(() => e.remove()); }, 500 + k*480));
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-spider", {top:Math.max(6, g.cy - g.H/2 - 62)+"px"}); t.textContent = "Spider-Man: Un nuovo universo · 2018"; t.animate([{opacity:0, transform:"translateX(-50%) rotate(-3deg) scale(.4)"},{opacity:1, transform:"translateX(-50%) rotate(-3deg) scale(1.08)", offset:.6},{opacity:1, transform:"translateX(-50%) rotate(-3deg) scale(1)"}], {duration:550, easing:"cubic-bezier(.2,1.4,.3,1)", fill:"forwards"}); }, 1350);
    },
    // arriva appesa a una ragnatela, oscillando, si posa nel suo riquadro e solo allora va in glitch per un attimo
    async insert(f, ti, slot){
      const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect();
      const P = {w:r1.width, h:r1.height, x:r1.left + scrollX, y:r1.top + scrollY, cx:r1.left + r1.width/2 + scrollX, cy:r1.top + r1.height/2 + scrollY};
      const L = Math.max(260, r1.top + 90);
      // thwip: la carta schizza via dalla mano verso l'alto
      const tc = ti.querySelector(".tcard");
      await tc.animate([{transform:"translateY(0)", opacity:1},{transform:`translateY(${-innerHeight}px)`, opacity:1}], {duration:420, easing:"cubic-bezier(.5,0,.8,.4)", fill:"forwards"}).finished;
      ti.style.visibility = "hidden"; tc.getAnimations().forEach(x => x.cancel());
      const fly = document.createElement("div"); fly.className = "fly";
      Object.assign(fly.style, {left:P.x+"px", top:P.y+"px", width:P.w+"px"});
      fly.innerHTML = `<div class="vsw" style="transform-origin:50% ${-L}px"><i class="vweb" style="height:${L}px"></i><div class="card${rc(f)}">${pic(f)}</div></div>`;
      document.body.appendChild(fly);
      const sw = fly.firstElementChild, web = sw.querySelector(".vweb");
      fly.animate([{transform:"translateY(-30px)"},{transform:"translateY(8px)", offset:.7},{transform:"translateY(0)"}], {duration:1900, easing:"ease-out", fill:"forwards"});
      await sw.animate([{transform:"rotate(-58deg)", easing:"cubic-bezier(.35,0,.5,1)"},{transform:"rotate(26deg)", offset:.32, easing:"ease-in-out"},{transform:"rotate(-12deg)", offset:.56, easing:"ease-in-out"},{transform:"rotate(5deg)", offset:.76, easing:"ease-in-out"},{transform:"rotate(-1.5deg)", offset:.9, easing:"ease-in-out"},{transform:"rotate(0deg)"}], {duration:1900, fill:"forwards"}).finished;
      // la ragnatela si stacca e risale
      await web.animate([{transform:"scaleY(1)", opacity:1},{transform:"scaleY(0)", opacity:.4}], {duration:260, easing:"ease-in", fill:"forwards"}).finished;
      slot.innerHTML = filledSlot(f); fly.remove();
      await wait2(180);
        const card = slot.querySelector(".card");
        // copie della carta tagliate a fasce che scattano di lato, con i colori sfasati
        const box = dp("fly vgl", P.x, P.y, {width:P.w+"px", height:P.h+"px", zIndex:31}, [{opacity:1},{opacity:1, offset:.92},{opacity:0}], {duration:1500});
        const cuts = [[0, 78],[18, 62],[40, 44],[63, 22],[82, 6]];
        cuts.forEach(([t, b], k) => { const sl = document.createElement("div"); sl.className = "vslice"; sl.style.clipPath = `inset(${t}% 0 ${b}% 0)`; sl.innerHTML = `<div class="card${rc(f)}">${pic(f)}</div>`; box.appendChild(sl);
          const fr = []; for (let i = 0; i <= 10; i++) { const amp = (1 - i/10)*P.w*.22; fr.push({transform:`translateX(${i === 10 ? 0 : (Math.random() < .5 ? -1 : 1)*rnd(0, amp)}px)`, filter: i % 3 === 0 ? "hue-rotate(90deg) saturate(2)" : i % 3 === 1 ? "hue-rotate(-60deg) saturate(1.6)" : "none", opacity: i === 10 ? 0 : (Math.random() < .2 ? 0 : 1)}); }
          sl.animate(fr, {duration:1400, easing:"steps(1)", delay:k*20, fill:"forwards"}); });
        card.animate([0,1,2,3,4,5,6,7,8,9,10].map(i => { const a = (1 - i/10)*8; return {transform:`translate(${i === 10 ? 0 : rnd(-a, a)}px,${i === 10 ? 0 : rnd(-a/2, a/2)}px)`, filter:i === 10 ? "drop-shadow(0 0 0 transparent)" : `drop-shadow(${a}px 0 0 rgba(255,0,170,.85)) drop-shadow(${-a}px 0 0 rgba(0,230,255,.85))`}; }), {duration:1400, easing:"steps(1)"});
        const e = dp("vsfx page", P.cx, P.y - 10, {}, [{transform:"translate(-50%,-50%) rotate(-8deg) scale(.3)", opacity:0},{transform:"translate(-50%,-50%) rotate(-8deg) scale(1.15)", opacity:1, offset:.25},{transform:"translate(-50%,-50%) rotate(-8deg) scale(1)", opacity:1, offset:.75},{opacity:0, transform:"translate(-50%,-50%) rotate(-8deg) scale(1.1)"}], {duration:1300, easing:"cubic-bezier(.2,1.4,.3,1)"}); e.textContent = "BZZT!";
      await wait2(1500);
    }
  }
});
/* ---------- Pinocchio, Casablanca, I sette samurai, Psyco, Il padrino, Guerre stellari, Totoro ---------- */
THEMES.push("fx-pino", "fx-casa", "fx-sam", "fx-psy", "fx-god", "fx-sw", "fx-toto");
const WHALE = `<svg viewBox="0 0 300 150" aria-hidden="true"><defs><linearGradient id="wgU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b6b8c"/><stop offset=".55" stop-color="#2d4864"/><stop offset="1" stop-color="#1d3249"/></linearGradient><linearGradient id="wgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fa9bf"/><stop offset="1" stop-color="#536f89"/></linearGradient><radialGradient id="wgM" cx=".65" cy=".35" r=".8"><stop offset="0" stop-color="#6e1622"/><stop offset=".6" stop-color="#3a0911"/><stop offset="1" stop-color="#14030a"/></radialGradient></defs>
<path fill="url(#wgM)" d="M174 86Q220 78 293 71L291 76C287 100 252 122 200 128C184 124 174 106 174 86Z"/>
<path fill="#c45a6c" d="M190 116Q228 104 270 96Q262 112 234 120Q206 126 190 116Z"/><path d="M200 116Q232 108 262 100" stroke="#a03a4c" stroke-width="1.5" fill="none"/>
<g class="wjaw"><path fill="url(#wgL)" d="M0 88C60 88 120 89 174 89Q210 84 248 80Q272 78 290 76C286 100 252 128 192 138C124 148 44 141 0 122Z"/><g fill="none" stroke="#3f5a74" stroke-width="2.2" opacity=".75"><path d="M10 98C80 98 150 96 262 90"/><path d="M12 108C80 108 150 106 254 100"/><path d="M16 118C82 118 150 116 242 110"/><path d="M24 128C88 128 150 126 226 120"/></g><path d="M176 90Q214 85 288 78" stroke="#b9cad8" stroke-width="2" fill="none" opacity=".7"/><g fill="#f4efe3"><path d="M192 87.19999999999999L196 80.6L200 86.19999999999999Z"/><path d="M206 85.6L210 79L214 84.6Z"/><path d="M220 84.0L224 77.4L228 83.0Z"/><path d="M234 82.39999999999999L238 75.8L242 81.39999999999999Z"/><path d="M248 81.0L252 74.4L256 80.0Z"/><path d="M262 79.6L266 73L270 78.6Z"/><path d="M276 78.19999999999999L280 71.6L284 77.19999999999999Z"/></g></g>
<path fill="url(#wgU)" d="M0 76C0 34 64 10 146 12C214 14 262 30 288 58Q297 66 293 71Q240 75 204 81Q186 85 172 87C118 85 60 85 0 85Z"/>
<path d="M172 86Q210 80 292 71" stroke="#6d8fb1" stroke-width="2.4" fill="none" opacity=".8" stroke-linecap="round"/><path d="M166 84q4 6 10 4" stroke="#16263a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<g fill="#f4efe3"><path d="M187.5 83.0L192 90.6L196.5 84.19999999999999Z"/><path d="M201.5 81.2L206 88.8L210.5 82.39999999999999Z"/><path d="M215.5 79.4L220 87L224.5 80.6Z"/><path d="M229.5 77.80000000000001L234 85.4L238.5 79.0Z"/><path d="M243.5 76.2L248 83.8L252.5 77.39999999999999Z"/><path d="M257.5 74.60000000000001L262 82.2L266.5 75.8Z"/><path d="M271.5 73.2L276 80.8L280.5 74.39999999999999Z"/></g>
<path d="M40 30C90 14 160 12 220 24" stroke="#6d8fb1" stroke-width="3" fill="none" opacity=".55" stroke-linecap="round"/>
<ellipse cx="236" cy="46" rx="10" ry="8" fill="#eef3f7"/><circle cx="239" cy="47" r="4.6" fill="#0c1218"/><circle cx="240.5" cy="45.4" r="1.3" fill="#fff"/><path d="M222 38C230 30 246 30 254 38" stroke="#16263a" stroke-width="4" fill="none" stroke-linecap="round"/>
<path fill="#253d57" d="M100 120C110 134 130 146 152 148C140 136 128 126 118 116Z"/></svg>`;
const PLANE2 = `<svg viewBox="0 0 120 40" aria-hidden="true"><g fill="currentColor"><path d="M8 20q0-4 8-4h80q14 0 20 4-6 4-20 4H16q-8 0-8-4z"/><path d="M50 18L40 2h8l20 16zM50 22L40 38h8l20-16z"/><path d="M10 19L2 8h5l9 10zM10 21L2 32h5l9-10z"/><rect x="44" y="9" width="10" height="4" rx="2"/><rect x="44" y="27" width="10" height="4" rx="2"/></g></svg>`;
const SHADOW = `<svg viewBox="0 0 100 200" aria-hidden="true"><path fill="currentColor" d="M50 10c10 0 17 8 17 18 0 7-3 12-8 15 12 4 20 14 22 26l6 30 14-40c2-5 8-6 10-2l-14 54c-2 6-8 8-12 4l-6-10 2 40 8 55H20l6-55 2-40c-8 2-14-6-12-14l4-40c2-14 10-22 20-24-5-3-8-8-8-15 0-10 8-18 18-18z"/><path fill="currentColor" d="M96 4l4 2-8 46-4-1z"/></svg>`;
const ROSE = `<svg viewBox="0 0 40 60" aria-hidden="true"><path d="M20 30q2 14-2 28" stroke="#2f5a2a" stroke-width="2.4" fill="none"/><path fill="#3d7a35" d="M19 44q-10-4-14 2 8 4 14-2zM21 40q10-6 15 0-8 4-15 0z"/><path fill="#9e0f1e" d="M20 32c-9 0-14-6-13-14 1-6 5-10 13-10s12 4 13 10c1 8-4 14-13 14z"/><path fill="#c8162b" d="M20 28c-6 0-9-4-8-9 1-4 4-6 8-6s7 2 8 6c1 5-2 9-8 9z"/><path fill="#e8364a" d="M20 23c-3 0-4-2-4-4s2-3 4-3 4 1 4 3-1 4-4 4z"/></svg>`;
const SHIP = `<svg viewBox="0 0 60 34" aria-hidden="true"><path fill="#d6dde5" d="M30 0l5 17 23 6v3l-23-1-3 5h-4l-3-5-23 1v-3l23-6z"/><path fill="#9aa6b2" d="M30 6l3 12h-6z"/><ellipse cx="30" cy="12" rx="2.2" ry="4" fill="#3a4b5e"/><rect x="5" y="21" width="2" height="7" fill="#c23b3b"/><rect x="53" y="21" width="2" height="7" fill="#c23b3b"/><circle class="eng" cx="28" cy="30" r="2.2" fill="#8fd8ff"/><circle class="eng" cx="32" cy="30" r="2.2" fill="#8fd8ff"/></svg>`;
const UMB = `<svg viewBox="0 0 100 70" aria-hidden="true"><path d="M50 6v56q0 6-6 6t-5-5" stroke="#2a2a2a" stroke-width="2.4" fill="none"/><path fill="#1c1f26" d="M2 34C8 12 28 2 50 2s42 10 48 32c-6-4-12-4-16 0-4-4-12-4-16 0-4-4-12-4-16 0-4-4-12-4-16 0-4-4-10-4-16 0z"/><path d="M50 2v-2" stroke="#2a2a2a" stroke-width="2.4"/></svg>`;
const KATANA = `<svg viewBox="0 0 20 120" aria-hidden="true"><rect x="8.6" y="0" width="2.8" height="30" rx="1" fill="#2a1d14"/><rect x="3" y="30" width="14" height="3.4" rx="1.6" fill="#1a1a1a"/><path d="M8.8 33h2.6v80l-1.3 6-1.3-6z" fill="#c9ced4"/></svg>`;
// pioggia disegnata su canvas: gocce di lunghezza, velocità e trasparenza diverse, con gli schizzi a terra
function rainFx(parent, o = {}){
  const cv = document.createElement("canvas"); cv.className = "rainc"; parent.appendChild(cv);
  const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight; cv.width = W*dpr; cv.height = H*dpr;
  const ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
  const N = o.n || 220, ang = (o.angle || 12)*Math.PI/180, col = o.color || "200,215,225", ground = H*(o.ground || .92);
  const sx0 = -Math.tan(ang)*H - 100; const mkD = (init) => ({x:sx0 + Math.random()*(W + 200 - sx0 - 100), y:init ? Math.random()*H : -Math.random()*80, z:Math.random()});
  const drops = Array.from({length:N}, () => mkD(true)), spl = [];
  let last = performance.now();
  const tick = now => {
    if (!cv.isConnected) return;
    const dt = Math.max(0, Math.min(50, now - last))/16.7; last = now;
    ctx.clearRect(0, 0, W, H); ctx.lineCap = "round";
    for (const d of drops) {
      const sp = (o.speed || 16)*(.55 + d.z*.9)*dt, len = (o.len || 22)*(.5 + d.z);
      d.x += Math.sin(ang)*sp; d.y += Math.cos(ang)*sp;
      ctx.strokeStyle = `rgba(${col},${(.18 + d.z*.5).toFixed(2)})`; ctx.lineWidth = .6 + d.z*1.1;
      ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - Math.sin(ang)*len, d.y - Math.cos(ang)*len); ctx.stroke();
      if (d.y > ground - (1 - d.z)*H*.08) { if (o.splash !== false && Math.random() < .6) spl.push({x:d.x, y:d.y, r:0, a:.6*d.z + .2}); Object.assign(d, mkD(false)); }
    }
    for (let i = spl.length - 1; i >= 0; i--) { const p = spl[i]; p.r += 1.1*dt; p.a -= .05*dt; if (p.a <= 0) { spl.splice(i, 1); continue; }
      ctx.strokeStyle = `rgba(${col},${p.a.toFixed(2)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(p.x, p.y, p.r*1.6, p.r*.45, 0, Math.PI, Math.PI*2); ctx.stroke(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return cv;
}
Object.assign(FXC, {
  // Pinocchio: il mare in tempesta, la balena Monstro emerge e sputa fuori la carta, come nella fuga finale
  pinocchio: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-pino", "", "");
      mk(fx, "psky");
      const ww = Math.min(Math.max(g.vw*1.3, 520), 900), wh = ww*.5, wl = g.cx - ww*.78, wt = g.vh - wh*1.08;
      const wh2 = mk(fx, "pwhale", {left:wl+"px", top:wt+"px", width:ww+"px", height:wh+"px"}, WHALE);
      ["l3","l2","l1"].forEach((l, k) => mk(fx, "pwave " + l).animate([{backgroundPositionX:"0px"},{backgroundPositionX:(k % 2 ? -120 : 120)+"px"}], {duration:2400 - k*500, iterations:Infinity, easing:"linear"}));
      wh2.animate([{transform:"translateY(70%) rotate(6deg)"},{transform:"translateY(0) rotate(-3deg)", offset:.35, easing:"ease-out"},{transform:"translateY(0) rotate(-3deg)", offset:.6},{transform:"translateY(85%) rotate(4deg)", easing:"ease-in"}], {duration:2800, fill:"forwards"});
      wh2.querySelector(".wjaw").animate([{transform:"rotate(0deg)"},{transform:"rotate(0deg)", offset:.3},{transform:"rotate(7deg)", offset:.42},{transform:"rotate(7deg)", offset:.6},{transform:"rotate(0deg)"}], {duration:2800, fill:"forwards"});
      // la carta parte dalla bocca della balena
      const mx = wl + ww*.92 - g.cx, my = wt + wh*.58 - g.cy;
      c.el.animate([{opacity:0, transform:`${c.t} translate(${mx}px,${my}px) scale(.15) rotate(30deg)`},{opacity:0, transform:`${c.t} translate(${mx}px,${my}px) scale(.15) rotate(30deg)`, offset:.4},{opacity:1, transform:`${c.t} translate(${mx*.4}px,${my*.4 - g.H*.4}px) scale(.8) rotate(-12deg)`, offset:.62},{opacity:1, transform:`${c.t} translateY(-10px) scale(1.04) rotate(2deg)`, offset:.82},{opacity:1, transform:c.t}], {duration:2600, easing:"ease-out"});
      setTimeout(() => { if (!fx.isConnected) return; const bx = wl + ww*.55, by = wt + wh*.06; for (let k = 0; k < 16; k++) { const d = mk(fx, "pdrop", {left:bx+"px", top:by+"px", width:rnd(5, 11)+"px"}); d.style.height = d.style.width; const a = rnd(-1.9, -1.25), r = rnd(60, 150);
        d.animate([{transform:"translate(0,0)", opacity:.9},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`, opacity:.9, offset:.5},{transform:`translate(${Math.cos(a)*r*1.4}px,${Math.sin(a)*r + 80}px)`, opacity:0}], {duration:rnd(900, 1300), easing:"ease-out", fill:"forwards"}).finished.then(() => d.remove()); } }, 700);
      setTimeout(() => { if (!fx.isConnected) return; for (let k = 0; k < 34; k++) { const a = rnd(-2.3, -.6), r = rnd(80, 260), d = mk(fx, "pdrop", {left:(g.cx + mx)+"px", top:(g.cy + my)+"px", width:rnd(4, 10)+"px"}); d.style.height = d.style.width;
        d.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`, opacity:1, offset:.6},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r + 160}px)`, opacity:0}], {duration:rnd(900, 1400), easing:"cubic-bezier(.2,.7,.4,1)", fill:"forwards"}).finished.then(() => d.remove()); } }, 1050);
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-pino", {top:Math.max(6, g.cy - g.H/2 - 58)+"px"}); t.textContent = "Pinocchio · 1940"; t.animate([{opacity:0, transform:"translateY(10px)"},{opacity:1, transform:"none"}], {duration:800, fill:"forwards"}); }, 1800);
    },
    // la Fata Turchina: scia di stelline e un alone magico turchino quando la carta si posa
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, every:50, kf: P => arc(P, 100, 1.2, -5),
      trail: (x, y) => { if (Math.random() < .55) return; const s = dp("ptq page", x + rnd(-20, 20), y + rnd(-20, 20), {}, [{opacity:.6, transform:"translate(-50%,-50%) scale(1) rotate(0)"},{opacity:0, transform:`translate(-50%,-50%) translateY(${rnd(10,40)}px) scale(.2) rotate(180deg)`}], {duration:900}); s.textContent = "✦"; },
      after: async (P, slot) => {
        const w = P.w*2.1; dp("phalo page", P.cx - w/2, P.cy - w/2, {width:w+"px", height:w+"px"}, [{opacity:0, transform:"scale(.4)"},{opacity:1, transform:"scale(1)", offset:.3},{opacity:.8, transform:"scale(1.05)", offset:.7},{opacity:0, transform:"scale(1.25)"}], {duration:1800, easing:"ease-out"});
        for (let k = 0; k < 6; k++) { const a0 = k/6*360, r = P.w*.72; const s = dp("ptq page orb", P.cx, P.cy, {}, [0, .25, .5, .75, 1].map(t => ({transform:`translate(-50%,-50%) rotate(${a0 + t*300}deg) translateX(${r*(1 - t*.35)}px) scale(${1 - t*.5})`, opacity: t === 1 ? 0 : 1})), {duration:1500, easing:"ease-in-out"}); s.textContent = "✦"; }
        slot.querySelector(".card").animate([{boxShadow:"0 0 0 0 rgba(70,120,255,0)", filter:"brightness(1)"},{boxShadow:"0 0 34px 8px rgba(70,120,255,.8)", filter:"brightness(1.12)", offset:.35},{boxShadow:"0 0 0 0 rgba(70,120,255,0)", filter:"brightness(1)"}], {duration:1700});
        await wait2(1400);
      } })
  },
  // Casablanca: notte all'aeroporto, nebbia, il faro che gira e l'aereo che parte; la carta affiora in bianco e nero e poi prende colore
  casablanca: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("fx-casa", "", "");
      mk(fx, "csky");
      const pl = mk(fx, "cplane", {left:"0", top:(g.vh*.2)+"px", width:"110px"}, PLANE2);
      pl.animate([{transform:`translate(-140px,${g.vh*.25}px) rotate(-6deg)`},{transform:`translate(${g.vw + 40}px,0) rotate(-10deg)`}], {duration:5200, easing:"ease-in", fill:"forwards"});
      const b = mk(fx, "cbeam", {left:(g.vw*.82)+"px", top:(g.vh*.08)+"px", height:(g.vh*1.4)+"px"}); b.animate([{transform:"rotate(60deg)"},{transform:"rotate(-60deg)"}], {duration:3200, direction:"alternate", iterations:Infinity, easing:"ease-in-out"});
      for (let k = 0; k < 6; k++) { const f2 = mk(fx, "cfog", {left:rnd(-20, 70)+"%", top:rnd(30, 85)+"%", width:rnd(50, 90)+"vw", height:rnd(18, 34)+"vh"}); f2.animate([{transform:"translateX(0)"},{transform:`translateX(${rnd(-80, 80)}px)`}], {duration:rnd(4000, 7000), direction:"alternate", iterations:Infinity, easing:"ease-in-out"}); }
      const neon = mk(fx, "cneon", {top:Math.max(6, g.cy - g.H/2 - 96)+"px"}); neon.textContent = "Rick's Café Américain"; neon.animate([{opacity:0},{opacity:1, offset:.1},{opacity:.3, offset:.14},{opacity:1, offset:.2},{opacity:1}], {duration:1600, delay:300, fill:"both"});
      c.el.animate([{opacity:0, transform:`${c.t} scale(.94)`, filter:"grayscale(1) blur(8px) brightness(.8)"},{opacity:1, transform:`${c.t} scale(.98)`, filter:"grayscale(1) blur(0) brightness(1)", offset:.45},{opacity:1, transform:`${c.t} scale(.99)`, filter:"grayscale(1) blur(0)", offset:.7},{opacity:1, transform:c.t, filter:"grayscale(0) blur(0)"}], {duration:2600, easing:"ease-in-out"});
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-casa", {top:Math.max(6, g.cy - g.H/2 - 52)+"px"}); t.textContent = "Casablanca · 1942"; t.animate([{opacity:0, filter:"blur(6px)"},{opacity:1, filter:"blur(0)"}], {duration:1200, fill:"forwards"}); }, 1300);
    },
    // vola nella nebbia, il fascio del faro la illumina e la carta passa dal bianco e nero al colore, sulle note del pianoforte
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, every:70, kf: P => arc(P, 70, 1.15, -3).map(k => ({...k, filter:"grayscale(1)"})),
      trail: (x, y) => dp("cpuff page", x + rnd(-30, 30), y + rnd(-20, 20), {width:rnd(40, 80)+"px", height:rnd(30, 50)+"px"}, [{opacity:.7, transform:"translate(-50%,-50%) scale(.6)"},{opacity:0, transform:"translate(-50%,-50%) scale(1.6)"}], {duration:1400, easing:"ease-out"}),
      after: async (P, slot) => {
        const card = slot.querySelector(".card");
        dp("cbeam page", P.cx + P.w*1.4, P.y - P.h*.8, {height:(P.h*2.6)+"px"}, [{transform:"rotate(55deg)", opacity:0},{transform:"rotate(40deg)", opacity:1, offset:.2},{transform:"rotate(-15deg)", opacity:1, offset:.8},{transform:"rotate(-30deg)", opacity:0}], {duration:1700, easing:"ease-in-out"});
        card.animate([{filter:"grayscale(1)"},{filter:"grayscale(1)", offset:.3},{filter:"grayscale(0) brightness(1.15)", offset:.7},{filter:"grayscale(0)"}], {duration:1700});
        for (let k = 0; k < 5; k++) { const n = dp("cnote page", P.x + P.w*rnd(.1, .9), P.y + P.h*.3, {fontSize:rnd(14, 22)+"px"}, [{opacity:0, transform:"translate(-50%,0)"},{opacity:1, offset:.2},{opacity:0, transform:`translate(-50%,${-rnd(50,90)}px) rotate(${rnd(-20,20)}deg)`}], {duration:1500, delay:300 + k*180, easing:"ease-out"}); n.textContent = NOTES[k % 4]; }
        await wait2(1500);
      } })
  },
  // I sette samurai: pioggia e fango della battaglia finale, il fendente, l'inchiostro rosso; poi le tombe con le spade sulla collina
  settesamurai: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-sam", "", "");
      const rain = rainFx(fx, {n:420, angle:14, speed:24, len:30, color:"205,215,228", ground:.94});
      mk(fx, "smud");
      const flash = () => fx.isConnected && mk(fx, "sflash").animate([{opacity:0},{opacity:.7, offset:.1},{opacity:0, offset:.3},{opacity:.4, offset:.4},{opacity:0}], {duration:700, fill:"forwards"});
      c.el.animate([{opacity:0, transform:`${c.t} scale(.96)`},{opacity:0, transform:`${c.t} scale(.96)`, offset:.3},{opacity:1, transform:`${c.t} translateX(-8px) scale(1.02)`, offset:.36},{opacity:1, transform:`${c.t} translateX(5px)`, offset:.44},{opacity:1, transform:c.t}], {duration:1600, easing:"ease-out"});
      setTimeout(() => { if (!fx.isConnected) return; flash();
        const sl = over(fx, "sslash", {left:(g.cx - g.W*1.1)+"px", top:(g.cy - 3)+"px", width:(g.W*2.2)+"px", zIndex:58}); sl.animate([{transform:"rotate(-24deg) scaleX(0)", opacity:1},{transform:"rotate(-24deg) scaleX(1)", opacity:1, offset:.35},{transform:"rotate(-24deg) scaleX(1)", opacity:0}], {duration:600, easing:"cubic-bezier(.2,.9,.3,1)", fill:"forwards"});
        // schizzi vari attorno alla carta: macchie grandi, gocce, spruzzi allungati nella direzione del fendente
        const blot = (x, y, s, d) => { const b = mk(fx, "sblood", {left:(x - s/2)+"px", top:(y - s*.4)+"px", width:s+"px", height:(s*rnd(.55, .95))+"px", borderRadius:`${rnd(25,75)}% ${rnd(25,75)}% ${rnd(25,75)}% ${rnd(25,75)}% / ${rnd(25,75)}% ${rnd(25,75)}% ${rnd(25,75)}% ${rnd(25,75)}%`, transform:`rotate(${rnd(0,360)}deg)`});
          b.animate([{scale:0, opacity:.95},{scale:1.12, opacity:.95, offset:.25},{scale:1, opacity:.9}], {duration:1200, delay:d, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"both"});
          if (s > 34 && Math.random() < .7) { const dr = mk(b, "sdrip", {left:rnd(25, 70)+"%", width:rnd(3, 6)+"px"}); dr.animate([{height:"0px"},{height:rnd(18, 70)+"px"}], {duration:1700, delay:d + 500, easing:"ease-in", fill:"forwards"}); }
          for (let j = 0, m = Math.round(s/14); j < m; j++) { const a = rnd(0, Math.PI*2), r = s*rnd(.55, 1.1), ds = rnd(3, 9); mk(fx, "sblood", {left:(x + Math.cos(a)*r - ds/2)+"px", top:(y + Math.sin(a)*r*.8 - ds/2)+"px", width:ds+"px", height:ds+"px", borderRadius:"50%"}).animate([{scale:0, opacity:0},{scale:1, opacity:.9}], {duration:400, delay:d + 80 + j*25, easing:"ease-out", fill:"both"}); } };
        const streak = (x, y, len, ang, d) => { const st = mk(fx, "sblood sstreak2", {left:x+"px", top:y+"px", width:len+"px", height:rnd(4, 9)+"px", transform:`rotate(${ang}deg)`}); st.animate([{transform:`rotate(${ang}deg) scaleX(0)`},{transform:`rotate(${ang}deg) scaleX(1)`}], {duration:260, delay:d, easing:"cubic-bezier(.2,.9,.3,1)", fill:"both"}); };
        const ex = g.W*.5, ey = g.H*.5;
        [[-1,-.35,70],[1,.25,58],[-1,.38,42],[1,-.42,36],[-1,0,28],[1,.05,24],[0,-1,40],[0,1,46]].forEach(([sx, sy, sz], k) => {
          const x = sx ? g.cx + sx*(ex + rnd(-6, 22)) : g.cx + rnd(-ex*.6, ex*.6), y = sx ? g.cy + sy*ey + rnd(-14, 14) : g.cy + sy*(ey + rnd(4, 18));
          blot(x, y, sz*rnd(.85, 1.2), 120 + k*45); });
        for (let k = 0; k < 5; k++) { const side = k % 2 ? 1 : -1; streak(g.cx + side*ex*rnd(.9, 1.05), g.cy + rnd(-ey*.7, ey*.7), rnd(40, 110), -24 + (side < 0 ? 180 : 0) + rnd(-10, 10), 90 + k*40); }
      }, 480);
      setTimeout(flash, 1500);
      // la collina con le tombe e le spade piantate
      setTimeout(() => { if (!fx.isConnected) return; const hw = Math.min(g.vw*1.1, 900), hill = mk(fx, "shill", {left:(g.cx - hw/2)+"px", width:hw+"px", height:(g.vh*.2)+"px"});
        [-.28, -.1, .1, .28].forEach(p => { const m = mk(hill, "smound", {left:`calc(${50 + p*100}% - 26px)`}); mk(m, "skat", {}, KATANA); });
        hill.animate([{transform:"translateY(100%)"},{transform:"translateY(0)"}], {duration:1200, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"});
        rain.animate([{opacity:1},{opacity:.35}], {duration:1500, fill:"forwards"}); }, 1700);
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-sam", {top:Math.max(6, g.cy - g.H/2 - 60)+"px"}); t.textContent = "七人の侍 · 1954"; t.animate([{opacity:0, letterSpacing:".4em"},{opacity:1, letterSpacing:".08em"}], {duration:900, fill:"forwards"}); }, 1100);
    },
    // arriva come un fendente, schizza l'inchiostro rosso e accanto viene piantata una spada, come sulle tombe del finale
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:950, every:25,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.5,0,.6,1)"},{transform:`translate(${-P.w*1.6}px,${-P.h*.9}px) scale(1.1) rotate(-30deg)`, offset:.45, easing:"cubic-bezier(.6,0,.9,.4)"},{transform:"translate(0px,0px) scale(1.04) rotate(2deg)", offset:.82},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (() => { const t0 = performance.now(); return (x, y, w) => { if (performance.now() - t0 < 950*.45) return; dp("sstreak page", x - w*.6, y, {width:(w*1.2)+"px"}, [{opacity:.9, transform:"rotate(-30deg) scaleX(1)"},{opacity:0, transform:"rotate(-30deg) scaleX(.2)"}], {duration:300}); }; })(),
      hit:.82,
      onHit: P => { for (let k = 0; k < 6; k++) { const s = rnd(18, 44), side = k % 2 ? 1 : -1; dp("sblood page", P.cx + side*P.w*rnd(.45, .75) - s/2, P.cy + P.h*rnd(-.4, .4) - s/2, {width:s+"px", height:(s*rnd(.6, 1))+"px", borderRadius:`${rnd(30,70)}% ${rnd(30,70)}% ${rnd(30,70)}% ${rnd(30,70)}%`}, [{transform:"scale(0)", opacity:.95},{transform:"scale(1.1)", opacity:.95, offset:.15},{transform:"scale(1)", opacity:.9, offset:.75},{transform:"scale(1)", opacity:0}], {duration:2000, easing:"cubic-bezier(.2,1.2,.3,1)"}); } pageShake(5, 300); },
      after: async (P) => {
        const kw = P.w*.2, k2 = dp("skat page", P.x + P.w + 6, P.y + P.h*.15, {width:kw+"px", height:(kw*6)+"px"}, [{transform:"translateY(-140px)", opacity:0},{transform:"translateY(0)", opacity:1, offset:.18, easing:"ease-in"},{transform:"translateY(0) rotate(-3deg)", opacity:1, offset:.25},{transform:"translateY(0) rotate(0)", opacity:1, offset:.8},{transform:"translateY(0)", opacity:0}], {duration:2200}); k2.innerHTML = KATANA;
        dp("smound page", P.x + P.w + 6 + kw/2 - 26, P.y + P.h*.15 + kw*6 - 10, {}, [{opacity:0, transform:"scaleY(0)"},{opacity:1, transform:"scaleY(1)", offset:.25},{opacity:1, offset:.8},{opacity:0}], {duration:2200});
        await wait2(1600);
      } })
  },
  // Psyco: la doccia, l'ombra dietro la tenda che viene strappata, le barre grafiche dei titoli di Saul Bass e lo scarico che gira
  psyco: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-psy", "", "");
      mk(fx, "ytiles");
      const dr = mk(fx, "ydrain", {left:(g.cx - g.W*.9)+"px", top:(g.cy - g.W*.9)+"px", width:(g.W*1.8)+"px", height:(g.W*1.8)+"px"}); dr.animate([{transform:"rotate(0deg)"},{transform:"rotate(-360deg)"}], {duration:2600, iterations:Infinity, easing:"linear"});
      mk(fx, "yhead", {left:(g.cx + g.W*.28)+"px", top:Math.max(4, g.cy - g.H/2 - 28)+"px"});
      loopFx(fx, 40, () => { const x = g.cx + rnd(-g.W*.45, g.W*.45), w = mk(fx, "ywater", {left:x+"px", top:Math.max(20, g.cy - g.H/2 - 50)+"px", height:rnd(40, 90)+"px"}); w.animate([{transform:"translateY(0)", opacity:.8},{transform:`translateY(${g.H*1.3}px)`, opacity:0}], {duration:rnd(500, 800), easing:"linear", fill:"forwards"}).finished.then(() => w.remove()); });
      const cw = g.W*1.35, ch = g.H*1.18, cu = over(fx, "ycurtain", {left:(g.cx - cw/2)+"px", top:(g.cy - ch/2)+"px", width:cw+"px", height:ch+"px", zIndex:56}, `<div class="yrings">${"<i></i>".repeat(10)}</div><div class="yshadow">${SHADOW}</div>`);
      cu.querySelector(".yshadow").animate([{opacity:0, transform:"translateX(30%) scale(.9)"},{opacity:0, transform:"translateX(30%) scale(.9)", offset:.25},{opacity:.85, transform:"translateX(0) scale(1)", offset:.7},{opacity:.95, transform:"translateX(-4%) scale(1.06)"}], {duration:1400, fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return;
        cu.animate([{transform:"translateX(0) skewX(0)", clipPath:"inset(0 0 0 0)"},{transform:`translateX(${cw*.8}px) skewX(-8deg)`, clipPath:"inset(0 0 0 0)", opacity:1, offset:.6},{transform:`translateX(${cw*1.3}px) skewX(-8deg)`, clipPath:"inset(0 0 0 0)", opacity:0}], {duration:700, easing:"cubic-bezier(.6,0,.4,1)", fill:"forwards"});
        cu.querySelectorAll(".yrings i").forEach((r, k) => { if (k % 2) return; const b = r.getBoundingClientRect(); const e = mk(fx, "yring", {left:b.left+"px", top:b.top+"px"}); e.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-40,40)}px,${g.vh*.6}px) rotate(${rnd(180,540)}deg)`, opacity:0}], {duration:rnd(800, 1200), easing:"cubic-bezier(.5,0,.8,.6)", fill:"forwards"}); });
        for (let k = 0; k < 9; k++) { const bar = over(fx, "ybar", {top:(k/9*100)+"%", height:(100/9 - 1.5)+"%", left:"0", right:"0", zIndex:64}); bar.animate([{transform:`translateX(${k % 2 ? 110 : -110}%)`},{transform:"translateX(0)", offset:.45},{transform:`translateX(${k % 2 ? -110 : 110}%)`}], {duration:700, delay:k*25, easing:"cubic-bezier(.6,0,.4,1)", fill:"forwards"}).finished.then(() => bar.remove()); }
      }, 1450);
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-psy", {top:Math.max(6, g.cy - g.H/2 - 56)+"px"}); t.innerHTML = `<span>PSYCO</span> · 1960`; t.animate([{opacity:0, clipPath:"inset(0 50% 0 50%)"},{opacity:1, clipPath:"inset(0 0 0 0)"}], {duration:600, fill:"forwards"}); }, 2000);
    },
    // quando la carta si posa, sotto si allarga una chiazza di sangue: la vittima della doccia
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1150, kf: P => arc(P, 60, 1.12, -3),
      after: async (P, slot) => {
        cardTop(slot, 3100); // la carta resta sopra il sangue (copia temporanea in primo piano)
        const w = P.w*1.75, pool = dp("ypool page", P.cx - w/2, P.y + P.h*.62, {width:w+"px", height:(w*.62)+"px"}, [{transform:"scale(.15,.1)", opacity:0},{transform:"scale(.7,.6)", opacity:.95, offset:.25},{transform:"scale(1,1)", opacity:.95, offset:.6},{transform:"scale(1.03,1.02)", opacity:.9, offset:.85},{transform:"scale(1.03,1.02)", opacity:0}], {duration:3000, easing:"cubic-bezier(.2,.7,.3,1)"});
        pool.innerHTML = `<svg viewBox="0 0 200 124" preserveAspectRatio="none"><path fill="#5e040b" d="M100 6C130 4 150 18 170 22c22 4 30 22 22 40-6 14 4 28-12 40-14 10-36 4-52 14-18 10-40 8-56-2-18-10-40-2-56-18C2 84 12 66 8 50 4 30 24 22 44 18 64 14 76 8 100 6z"/><path fill="#a30d18" d="M100 22c22 0 34 10 50 14 14 4 20 16 14 28-4 10 2 20-10 26-12 6-26 2-38 10-14 8-30 6-42-2-12-8-28-2-40-14-8-8-2-20-4-30-2-14 12-18 26-22 14-4 26-10 44-10z"/><ellipse cx="72" cy="40" rx="12" ry="3.5" fill="#fff" opacity=".12"/><circle cx="14" cy="96" r="7" fill="#7a0610"/><circle cx="188" cy="30" r="6" fill="#7a0610"/><circle cx="170" cy="112" r="5" fill="#7a0610"/></svg>`;
        for (let k = 0; k < 4; k++) dp("ydrip page", P.x + P.w*rnd(.15, .85), P.y + P.h - 4, {}, [{height:"0px", opacity:.95},{height:rnd(26, 60)+"px", opacity:.95, offset:.5},{height:rnd(60, 80)+"px", opacity:0}], {duration:2600, delay:300 + k*160, easing:"ease-in"});
        slot.querySelector(".card").animate([{filter:"none"},{filter:"saturate(.6) brightness(.85)", offset:.2},{filter:"saturate(.6) brightness(.85)", offset:.7},{filter:"none"}], {duration:2600});
        await wait2(2400);
      } })
  },
  // Il padrino: la chiesa del battesimo, candele e vetrata; la carta scende appesa ai fili come una marionetta
  padrino: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-god", "", "");
      const ww = Math.min(g.W*1.2, 320); mk(fx, "gwin", {left:(g.cx - ww/2)+"px", top:(g.cy - g.H*.75)+"px", width:ww+"px", height:(ww*1.6)+"px"}).animate([{opacity:0},{opacity:.55}], {duration:1600, fill:"forwards"});
      mk(fx, "glight", {left:(g.cx - g.W)+"px", width:(g.W*2)+"px"}).animate([{opacity:0},{opacity:1}], {duration:1800, fill:"forwards"});
      for (let k = 0; k < 14; k++) { const side = k % 2 ? 1 : -1, x = g.cx + side*(g.W*.62 + (k >> 1)*rnd(16, 26)), h = rnd(30, 70), cd = mk(fx, "gcand", {left:x+"px", top:(g.vh*.92 - h - (k >> 1)*6)+"px", height:h+"px"}, `<i></i>`);
        cd.firstElementChild.animate([{transform:"scale(1,1)"},{transform:"scale(.9,1.12)"},{transform:"scale(1.05,.95)"}], {duration:rnd(180, 320), iterations:Infinity, direction:"alternate"}); }
      // fili da marionetta legati alla carta
      const st = document.createElement("div"); st.className = "gstrings"; st.innerHTML = [16, 38, 62, 84].map(x => `<i style="left:${x}%"></i>`).join(""); c.el.appendChild(st);
      c.el.animate([{opacity:0, transform:`${c.t} translateY(${-g.vh*.7}px) rotate(-6deg)`},{opacity:1, transform:`${c.t} translateY(${-g.vh*.7}px) rotate(-6deg)`, offset:.05},{opacity:1, transform:`${c.t} translateY(14px) rotate(4deg)`, offset:.55},{opacity:1, transform:`${c.t} translateY(-6px) rotate(-2.5deg)`, offset:.72},{opacity:1, transform:`${c.t} translateY(2px) rotate(1deg)`, offset:.86},{opacity:1, transform:c.t}], {duration:2400, easing:"ease-in-out"});
      setTimeout(() => { st.animate([{opacity:1},{opacity:0}], {duration:600, fill:"forwards"}).finished.then(() => st.remove()); }, 2500);
      // i lampi lontani della resa dei conti, mentre in chiesa si celebra il battesimo
      [1300, 1700, 2050].forEach((t, k) => setTimeout(() => { if (!fx.isConnected) return; mk(fx, "gflash", {left:(k % 2 ? 70 : 0)+"%"}).animate([{opacity:0},{opacity:.55, offset:.1},{opacity:0}], {duration:380, fill:"forwards"}); }, t));
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-god", {top:Math.max(6, g.cy - g.H/2 - 54)+"px"}); t.textContent = "Il padrino · 1972"; t.animate([{opacity:0},{opacity:1}], {duration:1200, fill:"forwards"}); }, 1600);
    },
    // scende dall'alto tenuta dai fili, poi una rosa rossa si posa sull'angolo della carta
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1900, ease:"ease-in-out",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, opacity:1},{transform:`translate(${P.dx*.3}px,${-P.h*1.8}px) scale(1) rotate(0deg)`, opacity:1, offset:.35},{transform:`translate(0px,${-P.h*1.2}px) scale(1) rotate(-5deg)`, offset:.5},{transform:"translate(0px,8px) scale(1) rotate(3deg)", offset:.75},{transform:"translate(0px,-3px) scale(1) rotate(-1deg)", offset:.88},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      after: async (P) => {
        const rw = P.w*.34, r = dp("grose page", P.x - rw*.2, P.y + P.h - rw*1.2, {width:rw+"px", height:(rw*1.5)+"px"}, [{transform:"scale(0) rotate(-60deg)", opacity:0},{transform:"scale(1.15) rotate(-28deg)", opacity:1, offset:.2},{transform:"scale(1) rotate(-25deg)", opacity:1, offset:.3},{transform:"scale(1) rotate(-25deg)", opacity:1, offset:.85},{opacity:0, transform:"scale(1) rotate(-25deg)"}], {duration:2400, easing:"cubic-bezier(.2,1.2,.3,1)"}); r.innerHTML = ROSE;
        for (let k = 0; k < 7; k++) dp("gpetal page", P.x + P.w*rnd(.1, .9), P.y - 10, {}, [{transform:"translate(0,0) rotate(0)", opacity:0},{opacity:1, offset:.15},{transform:`translate(${rnd(-40,40)}px,${P.h*rnd(.8, 1.2)}px) rotate(${rnd(180,540)}deg)`, opacity:0}], {duration:rnd(1600, 2200), delay:300 + k*120, easing:"ease-in"});
        await wait2(1700);
      } })
  },
  // Guerre stellari: la scritta d'apertura, poi le due forze si scontrano con le spade laser blu e rossa
  starwars: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-sw", "", "");
      stars(fx, 120);
      const intro = mk(fx, "swintro", {top:(g.cy - 30)+"px"}); intro.textContent = "Tanto tempo fa, in una galassia lontana lontana…";
      intro.animate([{opacity:0},{opacity:1, offset:.2},{opacity:1, offset:.75},{opacity:0}], {duration:1400, fill:"forwards"});
      c.el.animate([{opacity:0},{opacity:0, offset:.55},{opacity:1, offset:.75},{opacity:1}], {duration:2600});
      const L = g.W*1.15, y0 = g.cy + g.H*.32;
      const mkS = (cls, x, a0, a1) => { const s = over(fx, "saber " + cls, {left:x+"px", top:y0+"px", width:L+"px", zIndex:57}, `<b></b><i></i>`); s.style.transform = `rotate(${a0}deg)`;
        s.animate([{transform:`rotate(${a0}deg)`},{transform:`rotate(${a0}deg)`, offset:.25},{transform:`rotate(${a1}deg)`, offset:.4},{transform:`rotate(${a1 + 4}deg)`, offset:.55},{transform:`rotate(${a1}deg)`, offset:.7},{transform:`rotate(${a1 + 3}deg)`, offset:.85},{transform:`rotate(${a0}deg)`}], {duration:2400, delay:1300, easing:"ease-in-out", fill:"both"});
        s.querySelector("i").animate([{transform:"scaleX(0)"},{transform:"scaleX(1)", offset:.08},{transform:"scaleX(1)", offset:.92},{transform:"scaleX(0)"}], {duration:2400, delay:1300, fill:"both"}); return s; };
      mkS("blue", g.cx - g.W*.7, -20, -48); const rs = mkS("red", g.cx + g.W*.7, -160, -132); rs.querySelector("b").style.left = "0";
      const hit = () => { if (!fx.isConnected) return; mk(fx, "swflash").animate([{opacity:.6},{opacity:0}], {duration:260, fill:"forwards"});
        for (let k = 0; k < 18; k++) { const a = rnd(0, Math.PI*2), r = rnd(30, 110), p = over(fx, "swspark", {left:g.cx+"px", top:(g.cy - g.H*.12)+"px", zIndex:58, background:Math.random() < .5 ? "#ffffff" : (Math.random() < .5 ? "#7fd4ff" : "#ff7f7f")}); p.animate([{transform:"translate(-50%,-50%)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px))`, opacity:0}], {duration:rnd(300, 600), easing:"ease-out", fill:"forwards"}).finished.then(() => p.remove()); } };
      [1300 + 2400*.4, 1300 + 2400*.7].forEach(t => setTimeout(hit, t));
      c.el.querySelector(".face .card").animate([{boxShadow:"-24px 0 40px -10px rgba(80,170,255,0), 24px 0 40px -10px rgba(255,60,60,0)"},{boxShadow:"-24px 0 40px -10px rgba(80,170,255,.9), 24px 0 40px -10px rgba(255,60,60,.9)"}], {duration:600, delay:1800, fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "ftitle t-sw", {top:Math.max(6, g.cy - g.H/2 - 56)+"px"}); t.textContent = "GUERRE STELLARI · 1977"; t.animate([{opacity:0, transform:"scale(1.6)"},{opacity:1, transform:"scale(1)"}], {duration:900, easing:"ease-out", fill:"forwards"}); }, 1500);
    },
    // una navicella trasporta la carta col raggio traente, la lascia nella casella e scompare nell'iperspazio
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1700, ease:"ease-in-out",
      decorate: fly => { const sh = document.createElement("div"); sh.className = "swship"; sh.innerHTML = SHIP + `<i class="swbeam"></i>`; fly.appendChild(sh); },
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.5 + P.w*1.5}px,${P.dy*.5 - 140}px) scale(1.05) rotate(10deg)`, offset:.4},{transform:`translate(${P.w*.5}px,-60px) scale(1.05) rotate(-6deg)`, offset:.7},{transform:"translate(0px,-8px) scale(1) rotate(0deg)", offset:.88},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      after: async (P) => {
        const sw = P.w*.62, sh = dp("swship page", P.cx - sw/2, P.y - sw*.75, {width:sw+"px"}, [{transform:"translate(0,0) scale(1)"},{transform:"translate(0,-14px) scale(1)", offset:.3},{transform:`translate(0,${-innerHeight}px) scaleY(2.5) scaleX(.6)`, opacity:.6}], {duration:900, easing:"cubic-bezier(.7,0,1,.5)"}); sh.innerHTML = SHIP;
        setTimeout(() => { for (let k = 0; k < 14; k++) dp("swstreak page", P.cx + rnd(-P.w*.6, P.w*.6), P.y - rnd(0, 60), {height:rnd(40, 120)+"px"}, [{transform:"scaleY(.2) translateY(0)", opacity:1},{transform:`scaleY(1) translateY(${-rnd(100,250)}px)`, opacity:0}], {duration:450, easing:"ease-out"}); dp("swflash page", P.cx - P.w, P.y - P.w, {width:(P.w*2)+"px", height:(P.w*2)+"px", borderRadius:"50%"}, [{opacity:.7, transform:"scale(.3)"},{opacity:0, transform:"scale(1.2)"}], {duration:500}); }, 450);
        await wait2(1000);
      } })
  },
  // Il mio vicino Totoro: la fermata dell'autobus sotto la pioggia, l'ombrello, e un autobus misterioso che arriva nel buio col vento
  totoro: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-toto", "", "");
      mk(fx, "tnight");
      const rain = rainFx(fx, {n:260, angle:8, speed:15, len:20, color:"190,220,225", ground:.95});
      const lt = Math.max(28, g.cy - g.H*.55); mk(fx, "tlamp", {left:Math.max(70, g.cx - g.W*.8)+"px", top:lt+"px", transform:"scaleX(-1)", height:(g.cy + g.H/2 - lt)+"px"}, `<s></s><i></i><u></u><b></b>`);
      mk(fx, "tstop", {left:(g.cx + g.W*.72)+"px", top:(g.cy - g.H*.15)+"px", height:(g.H*.65)+"px"}, `<i></i>`);
      const uw = g.W*.72, um = over(fx, "tumb", {left:(g.cx - uw/2)+"px", top:(g.cy - g.H/2 - uw*.66)+"px", width:uw+"px", zIndex:56}, UMB);
      um.animate([{transform:"translateY(-30px) rotate(-8deg)", opacity:0},{transform:"translateY(0) rotate(-3deg)", opacity:1}], {duration:800, delay:200, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"both"});
      // le gocce grosse che cadono dall'albero e rimbalzano sull'ombrello
      loopFx(fx, 260, () => { const x = g.cx + rnd(-uw*.4, uw*.4), d = over(fx, "tdrop", {left:x+"px", top:"-20px", zIndex:57}); const yy = g.cy - g.H/2 - uw*.5;
        d.animate([{transform:"translateY(0)"},{transform:`translateY(${yy + 20}px)`, offset:.7, easing:"ease-out"},{transform:`translate(${rnd(-30,30)}px,${yy - 10}px) scale(.6)`, opacity:0}], {duration:700, easing:"ease-in", fill:"forwards"}).finished.then(() => d.remove()); });
      c.el.animate([{opacity:0, filter:"brightness(.4)"},{opacity:1, filter:"brightness(.6)", offset:.3},{opacity:1, filter:"brightness(.6)", offset:.55},{opacity:1, filter:"brightness(1.25)", offset:.75},{opacity:1, filter:"brightness(1)"}], {duration:3000});
      // due fari nella notte: qualcosa arriva veloce, col vento
      setTimeout(() => { if (!fx.isConnected) return; const lw = mk(fx, "tlights", {top:(g.cy + g.H*.1)+"px"}, `<i></i><i></i>`);
        lw.animate([{transform:`translateX(${-g.vw*.3}px) scale(.3)`, opacity:0},{transform:`translateX(${g.vw*.15}px) scale(.6)`, opacity:1, offset:.3},{transform:`translateX(${g.vw*.55}px) scale(1.4)`, opacity:1, offset:.75},{transform:`translateX(${g.vw*.6}px) scale(1.5)`, opacity:0}], {duration:1700, easing:"cubic-bezier(.5,0,.6,1)", fill:"forwards"});
        for (let k = 0; k < 14; k++) { const lf = mk(fx, "tleaf", {left:"-30px", top:rnd(20, 90)+"%"}); lf.animate([{transform:"translate(0,0) rotate(0)"},{transform:`translate(${g.vw + 60}px,${rnd(-120,60)}px) rotate(${rnd(360,900)}deg)`}], {duration:rnd(700, 1200), delay:600 + k*40, easing:"ease-in", fill:"both"}).finished.then(() => lf.remove()); }
        rain.animate([{transform:"skewX(0deg)"},{transform:"skewX(-25deg)", offset:.4},{transform:"skewX(0deg)"}], {duration:1600, delay:500});
        um.animate([{transform:"rotate(-3deg)"},{transform:"rotate(10deg) translateX(10px)", offset:.4},{transform:"rotate(-3deg)"}], {duration:1200, delay:700, composite:"replace"});
        c.el.animate([{transform:c.t},{transform:`${c.t} rotate(2deg) translateX(6px)`, offset:.4},{transform:c.t}], {duration:900, delay:800});
      }, 900);
      setTimeout(() => { if (!fx.isConnected) return; // titolo sopra la carta, diviso in due con l'ombrello nel mezzo
        const fs = Math.max(15, Math.min(24, (g.cx - 20)/7)), ty = g.cy - g.H/2 - uw*.66 + uw*.7*.66 - fs*1.15, gap = 9;
        [["Il mio vicino", {right:(g.vw - g.cx + gap)+"px", left:"auto", textAlign:"right"}], ["Totoro · 1988", {left:(g.cx + gap)+"px", right:"auto", textAlign:"left"}]].forEach(([txt, css], k) => {
          const t = mk(fx, "ftitle t-toto", Object.assign({top:ty+"px", fontSize:fs+"px", whiteSpace:"nowrap"}, css)); t.textContent = txt;
          t.animate([{opacity:0, transform:`translateX(${k ? 10 : -10}px)`},{opacity:1, transform:"none"}], {duration:1000, delay:k*150, fill:"both"}); }); }, 2200);
    },
    // la carta si posa e l'erba attorno ondeggia come mossa dal vento
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, kf: P => arc(P, 80, 1.15, -4),
      hit:.78,
      onHit: P => {
        const gw = P.w*1.8, gh = P.h*.42, box = dp("tgrass page", P.cx - gw/2, P.y + P.h - gh + 6, {width:gw+"px", height:gh+"px"}, [{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:2600});
        for (let k = 0; k < 34; k++) { const x = k/33, d = Math.abs(x - .5), side = x < .5 ? -1 : 1, bl = document.createElement("i"); bl.style.left = (x*100)+"%"; bl.style.height = rnd(45, 100)+"%"; bl.style.width = rnd(3, 6)+"px"; bl.style.background = `linear-gradient(${["#2f6b2a","#3f8a35","#5aa246","#2b5e27"][k % 4]},#1e4a1c)`; box.appendChild(bl);
          bl.animate([{transform:"scaleY(0) rotate(0deg)"},{transform:`scaleY(1) rotate(${side*rnd(24, 40)*(1 - d)}deg)`, offset:.18},{transform:`scaleY(1) rotate(${-side*rnd(8, 14)}deg)`, offset:.38},{transform:`scaleY(1) rotate(${side*rnd(5, 9)}deg)`, offset:.56},{transform:`scaleY(1) rotate(${-side*2}deg)`, offset:.74},{transform:"scaleY(1) rotate(0deg)"}], {duration:2200, delay:d*400, easing:"ease-out", fill:"both"}); }
        for (let k = 0; k < 30; k++) dp("tleaf page", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h - rnd(0, P.h*.3), {width:rnd(10, 18)+"px", height:rnd(6, 10)+"px", background:["#4f8a3a","#6aa84f","#3d7a2e","#8cbf5a","#a8c95a"][k % 5]}, [{transform:"translate(0,0) rotate(0)", opacity:1},{transform:`translate(${rnd(-130,130)}px,${-rnd(50,170)}px) rotate(${rnd(180,540)}deg)`, opacity:1, offset:.45},{transform:`translate(${rnd(-200,200)}px,${rnd(-30,60)}px) rotate(${rnd(540,1000)}deg)`, opacity:0}], {duration:rnd(1400, 2400), delay:rnd(0, 300), easing:"ease-out"});
      },
      after: async () => { await wait2(1900); } })
  }
});
/* ---------- Gertie rifatta e le 11 leggendarie mancanti ---------- */
THEMES.push("fx-cab", "fx-cal", "fx-oz", "fx-roma", "fx-ladri", "fx-dolce", "fx-otto", "fx-squalo", "fx-blade", "fx-matrix", "fx-para");
const ttl = (fx, txt, cls, top) => { const t = mk(fx, "ftitle " + cls, {top:top + "px"}); t.textContent = txt; return t; };
const tTop = g => Math.max(6, g.cy - g.H/2 - 54);
const fadeIn = (el, d = 0, dur = 900) => el.animate([{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"none"}], {duration:dur, delay:d, fill:"both", easing:"ease-out"});
const ROSE2 = `<svg viewBox="0 0 30 46" aria-hidden="true"><path d="M15 18q2 14-1 27" stroke="#2f6b2a" stroke-width="2.2" fill="none"/><path fill="#3d7a35" d="M14 32q-8-3-11 2 6 3 11-2z"/><circle cx="15" cy="12" r="10" fill="#b3121f"/><circle cx="15" cy="11" r="6.5" fill="#d42234"/><path d="M11 10q4-5 8 0-4 3-8 0z" fill="#ff5a6b"/></svg>`;
const FLOWERS = [ROSE2, `<svg viewBox="0 0 30 46" aria-hidden="true"><path d="M15 18q-1 14 1 27" stroke="#2f6b2a" stroke-width="2.2" fill="none"/><g fill="#fff3c4">${[0,72,144,216,288].map(a => `<ellipse cx="15" cy="5" rx="4" ry="6" transform="rotate(${a} 15 12)"/>`).join("")}</g><circle cx="15" cy="12" r="3.6" fill="#e9b23a"/></svg>`, `<svg viewBox="0 0 30 46" aria-hidden="true"><path d="M15 18q2 14 0 27" stroke="#2f6b2a" stroke-width="2.2" fill="none"/><g fill="#f29bc0">${[0,60,120,180,240,300].map(a => `<circle cx="15" cy="6" r="4.5" transform="rotate(${a} 15 12)"/>`).join("")}</g><circle cx="15" cy="12" r="3.4" fill="#fff0a8"/></svg>`];
const WHEEL = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="#1a1a1a" stroke-width="6"/><circle cx="50" cy="50" r="40" fill="none" stroke="#777" stroke-width="1.5"/>${Array.from({length:16}, (_, i) => `<line x1="50" y1="50" x2="${50 + 40*Math.cos(i*Math.PI/8)}" y2="${50 + 40*Math.sin(i*Math.PI/8)}" stroke="#999" stroke-width="1"/>`).join("")}<circle cx="50" cy="50" r="5" fill="#333"/></svg>`;
const UNICORN = `<svg viewBox="0 0 60 50" aria-hidden="true"><g fill="#f4f1e8" stroke="#bdb6a2" stroke-width=".8" stroke-linejoin="round"><path d="M10 40l8-16 10 4-6 14z"/><path d="M18 24l14-6 6 12-10-2z" fill="#e8e3d4"/><path d="M32 18l10-10 6 6-10 10z"/><path d="M42 8l10-6-4 8z" fill="#fff"/><path d="M38 30l12 2-4 12-8-6z" fill="#e8e3d4"/><path d="M22 42l6-14 10 2-2 12z"/></g></svg>`;
const FIN = `<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#28394a" d="M2 40C14 34 26 18 34 0c4 14 12 28 24 40z"/><path fill="#3e5468" d="M34 0c2 14 6 26 14 40H34z"/></svg>`;
function codeRain(cv, col = "0,255,90"){
  const ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; cv.width = W*dpr; cv.height = H*dpr; ctx.scale(dpr, dpr);
  const fs = 15, cols = Math.ceil(W/fs), y = Array.from({length:cols}, () => Math.random()*-50), sp = y.map(() => .3 + Math.random()*.7), ch = "アイウエオカキクケコサシスセソタチツテト0123456789ﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓ";
  const tick = () => { if (!cv.isConnected) return; ctx.fillStyle = "rgba(0,8,2,.12)"; ctx.fillRect(0, 0, W, H); ctx.font = `${fs}px ui-monospace, monospace`;
    for (let i = 0; i < cols; i++) { const c = ch[Math.random()*ch.length | 0]; ctx.fillStyle = `rgba(200,255,210,.95)`; ctx.fillText(c, i*fs, y[i]*fs); ctx.fillStyle = `rgba(${col},.7)`; ctx.fillText(ch[Math.random()*ch.length | 0], i*fs, (y[i] - 1)*fs); y[i] += sp[i]; if (y[i]*fs > H && Math.random() > .97) y[i] = Math.random()*-10; }
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}
const grain = (parent, op = .18) => { const n = mk(parent, "grainfx", {opacity:op}); n.animate([{backgroundPosition:"0 0"},{backgroundPosition:"-37px 23px"},{backgroundPosition:"19px -41px"},{backgroundPosition:"0 0"}], {duration:300, iterations:Infinity, easing:"steps(4)"}); return n; };
const scratches = (fx, n = 1) => loopFx(fx, 140, () => { if (Math.random() > .55) return; const s = mk(fx, "scratch", {left:rnd(0, 100)+"%", height:"100%", opacity:rnd(.2, .6)}); s.animate([{opacity:s.style.opacity},{opacity:0}], {duration:180, fill:"forwards"}).finished.then(() => s.remove()); });

Object.assign(FXC, {
  // Gertie: sipario chiuso, si accendono i riflettori, le tende si aprono e Gertie è sul palco
  gertie: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-gertie", "", "");
      const L = over(fx, "curt l", {zIndex:58, top:"0", bottom:"0"}), R = over(fx, "curt r", {zIndex:58, top:"0", bottom:"0"});
      const V = over(fx, "valance", {zIndex:60});
      V.animate([{transform:"translateY(-110%)"},{transform:"translateY(0)"}], {duration:700, easing:"cubic-bezier(.2,1.1,.3,1)", fill:"both"});
      mk(fx, "foot", {}).animate([{opacity:0},{opacity:1}], {duration:600, delay:500, fill:"both"});
      [-1, 1].forEach((s, k) => { const b = mk(fx, "gbeam", {left:(g.cx + s*g.vw*.42)+"px", top:(g.vh*1.02)+"px", height:(g.vh*1.2)+"px", transform:`rotate(${s*-24}deg)`});
        b.animate([{opacity:0},{opacity:0, offset:.3},{opacity:.9, offset:.4},{opacity:.4, offset:.45},{opacity:1}], {duration:1300, delay:200 + k*150, fill:"both"}); });
      // il sipario ondeggia e poi si apre con morbidezza
      [L, R].forEach((e, k) => e.animate([{transform:"scaleX(1) skewX(0deg)"},{transform:`scaleX(1) skewX(${k ? -1.5 : 1.5}deg)`, offset:.35},{transform:"scaleX(1) skewX(0deg)", offset:.5},{transform:"scaleX(.14) skewX(0deg)"}], {duration:2600, easing:"cubic-bezier(.55,0,.25,1)", fill:"forwards"}));
      c.el.animate([{opacity:0, transform:`${c.t} scale(.94)`},{opacity:0, transform:`${c.t} scale(.94)`, offset:.5},{opacity:1, transform:`${c.t} scale(1.02)`, offset:.85},{opacity:1, transform:c.t}], {duration:2600, easing:"ease-out"});
      setTimeout(() => { if (!fx.isConnected) return; fadeIn(ttl(fx, "Signore e signori… Gertie!", "t-gertie", tTop(g) + 26)); }, 2000);
    },
    // a fine spettacolo: i riflettori puntano la casella e dal pubblico piovono fiori
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.4,.1,.3,1)",
      kf: P => arc(P, 90, 1.18, -4),
      after: async (P) => {
        [-1, 1].forEach(s => dp("gbeam page", P.cx + s*P.w*1.6, P.y + P.h*2.2, {height:(P.h*2.6)+"px", transform:`rotate(${s*-28}deg)`}, [{opacity:0},{opacity:.9, offset:.2},{opacity:.9, offset:.8},{opacity:0}], {duration:2600}));
        dp("gspot page", P.cx - P.w, P.cy - P.w, {width:(P.w*2)+"px", height:(P.w*2)+"px"}, [{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1)", offset:.2},{opacity:1, offset:.8},{opacity:0}], {duration:2600});
        for (let k = 0; k < 16; k++) { const side = k % 2 ? 1 : -1, sx = P.cx + side*rnd(P.w*.9, P.w*2), sy = P.y + P.h + rnd(60, 160), tx = P.cx + rnd(-P.w*.6, P.w*.6), ty = P.y + rnd(P.h*.1, P.h*1.1), w = rnd(16, 26);
          const fl = dp("gflower page", sx, sy, {width:w+"px"}, [{transform:"translate(0,0) rotate(0deg)", opacity:0},{transform:`translate(${(tx - sx)*.5}px,${(ty - sy) - 90}px) rotate(${side*180}deg)`, opacity:1, offset:.45},{transform:`translate(${tx - sx}px,${ty - sy}px) rotate(${side*rnd(300, 420)}deg)`, opacity:1, offset:.75},{transform:`translate(${tx - sx}px,${ty - sy + 18}px) rotate(${side*rnd(300, 420)}deg)`, opacity:0}], {duration:rnd(1800, 2400), delay:200 + k*90, easing:"cubic-bezier(.3,.5,.4,1)"}); fl.innerHTML = FLOWERS[k % 3]; }
        await wait2(2400);
      } })
  },
  // Cabiria: il tempio di Moloch, colonne monumentali e fuoco; la macchina da presa avanza come nel celebre carrello
  cabiria: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-cab", "", "");
      mk(fx, "cabbg"); const mo = mk(fx, "moloch", {left:(g.cx - g.W*.75)+"px", top:(g.cy - g.H*.85)+"px", width:(g.W*1.5)+"px", height:(g.H*1.7)+"px"}, `<i></i>`);
      mo.animate([{opacity:0, transform:"scale(1.1)"},{opacity:1, transform:"scale(1)"}], {duration:1800, fill:"both"});
      // carrello in avanti: le colonne scorrono verso i lati e si ingrandiscono
      [-1, 1].forEach(s => { const col = mk(fx, "cabcol", {left:(g.cx + s*g.W*.62 - 40)+"px", height:(g.vh*1.1)+"px"});
        col.animate([{transform:"translateX(0) scale(.7)", opacity:.4},{transform:`translateX(${s*g.vw*.32}px) scale(1.25)`, opacity:1}], {duration:2600, easing:"cubic-bezier(.3,.2,.2,1)", fill:"forwards"}); });
      mk(fx, "cabbed");
      loopFx(fx, 30, () => { const x = rnd(-20, g.vw + 20), w = rnd(26, 70), fl = mk(fx, "cabfire", {left:(x - w/2)+"px", top:(g.vh - w*1.3)+"px", width:w+"px", height:(w*2.2)+"px"}), sw = rnd(-24, 24);
        fl.animate([{transform:"translate(0,0) scale(.7,.5)", opacity:0},{transform:`translate(${sw*.3}px,${-rnd(20, 50)}px) scale(1,1.1)`, opacity:.95, offset:.2},{transform:`translate(${sw}px,${-rnd(g.vh*.12, g.vh*.3)}px) scale(.25,.6)`, opacity:0}], {duration:rnd(700, 1300), easing:"cubic-bezier(.3,.5,.5,1)", fill:"forwards"}).finished.then(() => fl.remove()); });
      loopFx(fx, 90, () => { const e = mk(fx, "cember", {left:rnd(0, g.vw)+"px", top:(g.vh - 20)+"px"}); e.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-60, 60)}px,${-rnd(g.vh*.3, g.vh*.7)}px)`, opacity:0}], {duration:rnd(1400, 2400), easing:"ease-out", fill:"forwards"}).finished.then(() => e.remove()); });
      c.el.animate([{opacity:0, transform:`${c.t} translateY(40px) scale(.5)`, filter:"brightness(2) sepia(1)"},{opacity:1, transform:`${c.t} translateY(-6px) scale(1.03)`, filter:"brightness(1.2) sepia(.3)", offset:.7},{opacity:1, transform:c.t, filter:"none"}], {duration:2400, easing:"cubic-bezier(.2,.7,.3,1)"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "CABIRIA · 1914", "t-cab", tTop(g))); }, 1500);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1600, ease:"cubic-bezier(.3,.2,.2,1)",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:"translate(0px,-30px) scale(.35)", offset:.35},{transform:"translate(0px,0px) scale(1.12)", offset:.85},{transform:"translate(0px,0px) scale(1)"}],
      hit:.82,
      onHit: P => { for (let k = 0; k < 22; k++) { const x = P.x + rnd(-10, P.w + 10), s = rnd(12, 26); dp("cabfire page", x, P.y + P.h - 6, {width:s+"px", height:(s*2)+"px"}, [{transform:"translateY(0) scale(1)", opacity:.95},{transform:`translateY(${-rnd(40, P.h*.9)}px) scale(.2)`, opacity:0}], {duration:rnd(700, 1200), delay:rnd(0, 300), easing:"ease-out"}); } },
      after: async (P) => { [-1, 1].forEach(s => dp("cabcol page", P.cx + s*P.w*.75 - 10, P.y - P.h*.15, {height:(P.h*1.3)+"px", width:"20px"}, [{transform:"translateX(0) scale(1.4)", opacity:0},{transform:"translateX(0) scale(1)", opacity:1, offset:.3},{transform:"translateX(0) scale(1)", opacity:1, offset:.75},{opacity:0}], {duration:1500})); await wait2(1300); } })
  },
  // Caligari: scenografie dipinte e storte, il cassone del sonnambulo che si apre
  caligari: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-cal", "", "");
      mk(fx, "calbg");
      for (let k = 0; k < 14; k++) { const L = k % 2 === 0, dir = (k >> 1) % 2 ? 1 : -1, rot = dir*rnd(10, 28), s = mk(fx, "calshard", {left:(L ? rnd(-18, 22) : rnd(58, 98))+"%", top:rnd(-15, 85)+"%", width:rnd(70, 200)+"px", height:rnd(160, 420)+"px", clipPath:dir > 0 ? `polygon(${rnd(0,40)}% 0,100% ${rnd(0,30)}%,${rnd(60,100)}% 100%,0 ${rnd(60,100)}%)` : `polygon(0 ${rnd(0,30)}%,${rnd(60,100)}% 0,100% ${rnd(60,100)}%,${rnd(0,40)}% 100%)`, background:k % 3 ? "#1c1810" : "#d9caa3", opacity:k % 3 ? .85 : .35});
        s.animate([{transform:`scale(0) rotate(${-rot*2}deg)`, opacity:0},{transform:`scale(1) rotate(${rot}deg)`, opacity:s.style.opacity}], {duration:900, delay:k*60, easing:"cubic-bezier(.2,1.2,.3,1)", fill:"both"}); }
      // il cassone: due ante che si aprono come una bara verticale
      const bw = g.W*1.08, bh = g.H*1.06, box = over(fx, "calbox", {left:(g.cx - bw/2)+"px", top:(g.cy - bh/2)+"px", width:bw+"px", height:bh+"px", zIndex:57}, `<i class="l"></i><i class="r"></i>`);
      box.querySelectorAll("i").forEach((d, k) => d.animate([{transform:"perspective(900px) rotateY(0deg)"},{transform:"perspective(900px) rotateY(0deg)", offset:.4},{transform:`perspective(900px) rotateY(${k ? 105 : -105}deg)`}], {duration:1900, easing:"cubic-bezier(.6,0,.3,1)", fill:"forwards"}));
      box.animate([{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:2400, fill:"forwards"});
      c.el.animate([{opacity:0, transform:`${c.t} skewX(-12deg) scale(.95)`, filter:"sepia(1) contrast(1.4)"},{opacity:0, transform:`${c.t} skewX(-12deg) scale(.95)`, offset:.4},{opacity:1, transform:`${c.t} skewX(-6deg)`, filter:"sepia(.8) contrast(1.3)", offset:.7},{opacity:1, transform:c.t, filter:"none"}], {duration:2400, easing:"ease-out"});
      setTimeout(() => { if (!fx.isConnected) return; const t = ttl(fx, "Il gabinetto del dottor Caligari", "t-cal", tTop(g)); t.animate([{opacity:0, transform:"skewX(-20deg) scale(.6)"},{opacity:1, transform:"skewX(-8deg) scale(1)"}], {duration:700, easing:"cubic-bezier(.2,1.3,.3,1)", fill:"both"}); }, 1600);
      grain(fx, .14);
    },
    // arriva deformata come in un incubo dipinto e si chiude con l'iride del cinema muto
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, ease:"ease-in-out",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) skewX(0deg)`},{transform:`translate(${P.dx*.5}px,${P.dy*.5 - 80}px) scale(1.15) skewX(-22deg) rotate(-8deg)`, offset:.4},{transform:"translate(0px,-10px) scale(1.05) skewX(14deg) rotate(4deg)", offset:.7},{transform:"translate(0px,0px) scale(1) skewX(-4deg)", offset:.88},{transform:"translate(0px,0px) scale(1) skewX(0deg)"}],
      after: async (P, slot) => {
        const R = Math.hypot(P.w, P.h)*1.2, ir = dp("iris page", P.cx - R, P.cy - R, {width:(R*2)+"px", height:(R*2)+"px"}, [{boxShadow:`0 0 0 ${R*2}px rgba(20,16,8,0), inset 0 0 0 0 rgba(20,16,8,0)`, transform:"scale(1.4)"},{boxShadow:`0 0 0 ${R*2}px rgba(20,16,8,.85)`, transform:"scale(.45)", offset:.45},{boxShadow:`0 0 0 ${R*2}px rgba(20,16,8,.85)`, transform:"scale(.45)", offset:.6},{boxShadow:`0 0 0 ${R*2}px rgba(20,16,8,0)`, transform:"scale(1.6)"}], {duration:1700, easing:"ease-in-out"});
        slot.querySelector(".card").animate([{filter:"none"},{filter:"sepia(1) contrast(1.4)", offset:.3},{filter:"sepia(1) contrast(1.4)", offset:.7},{filter:"none"}], {duration:1700});
        await wait2(1600);
      } })
  },
  // Il mago di Oz: il tornado in seppia, poi si apre la porta sul mondo a colori con l'arcobaleno
  oz: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-oz", "", "");
      const sep = mk(fx, "ozsepia");
      const tw = mk(fx, "oztwister", {left:(g.cx - g.W*.9)+"px", top:(g.cy - g.H*.9)+"px", width:(g.W*1.8)+"px", height:(g.H*1.8)+"px"});
      tw.animate([{transform:"rotate(0deg) scale(.6)", opacity:0},{transform:"rotate(540deg) scale(1)", opacity:1, offset:.4},{transform:"rotate(1080deg) scale(1.1)", opacity:1, offset:.7},{transform:"rotate(1440deg) scale(2)", opacity:0}], {duration:2600, easing:"ease-in-out", fill:"forwards"});
      for (let k = 0; k < 12; k++) { const d = mk(fx, "ozdebris", {left:g.cx+"px", top:g.cy+"px"}); const a0 = rnd(0, 360), r = rnd(g.W*.4, g.W*.9);
        d.animate([0, .25, .5, .75, 1].map(t => ({transform:`rotate(${a0 + t*900}deg) translateX(${r*(1 - t*.3)}px) rotate(${t*700}deg)`, opacity:t > .9 ? 0 : 1})), {duration:2000, easing:"linear", fill:"forwards"}); }
      c.el.animate([{opacity:0, transform:`${c.t} rotate(-540deg) scale(.3)`, filter:"sepia(1)"},{opacity:1, transform:`${c.t} rotate(-30deg) scale(.95)`, filter:"sepia(1)", offset:.55},{opacity:1, transform:`${c.t} rotate(0deg)`, filter:"sepia(1)", offset:.7},{opacity:1, transform:c.t, filter:"sepia(0) saturate(1.3)", offset:.85},{opacity:1, transform:c.t, filter:"none"}], {duration:2800, easing:"ease-out"});
      // il passaggio al Technicolor
      setTimeout(() => { if (!fx.isConnected) return;
        sep.animate([{opacity:1},{opacity:0}], {duration:900, fill:"forwards"});
        const col = mk(fx, "ozcolor"); col.animate([{opacity:0},{opacity:1}], {duration:900, fill:"forwards"});
        const rb = mk(fx, "ozrainbow", {left:(g.cx - g.W*1.1)+"px", top:(g.cy - g.H*.75)+"px", width:(g.W*2.2)+"px", height:(g.W*1.1)+"px"});
        rb.animate([{clipPath:"inset(0 100% 0 0)", opacity:.9},{clipPath:"inset(0 0 0 0)", opacity:.9}], {duration:1100, easing:"ease-out", fill:"forwards"});
        mk(fx, "ozroad", {top:(g.cy + g.H/2 - 12)+"px"}, "<i></i>").animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}], {duration:900, easing:"ease-out", fill:"forwards"});
        fadeIn(ttl(fx, "Il mago di Oz · 1939", "t-oz", tTop(g)), 300); }, 1900);
    },
    // vortica come la casa di Dorothy e atterra; la casella passa dal seppia ai colori con un lampo rubino
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1600, ease:"ease-in-out",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, filter:"sepia(0)"},{transform:`translate(${P.dx*.5 + 60}px,${P.dy*.5 - 140}px) scale(.9) rotate(540deg)`, filter:"sepia(1)", offset:.45},{transform:"translate(-30px,-80px) scale(1) rotate(960deg)", filter:"sepia(1)", offset:.75},{transform:"translate(0px,0px) scale(1) rotate(1080deg)", filter:"sepia(1)"}],
      after: async (P, slot) => { pageShake(4, 300);
        slot.querySelector(".card").animate([{filter:"sepia(1)"},{filter:"sepia(0) saturate(1.4)", offset:.5},{filter:"none"}], {duration:1100});
        dp("ozrainbow page", P.cx - P.w*1.1, P.y - P.w*.7, {width:(P.w*2.2)+"px", height:(P.w*1.1)+"px"}, [{clipPath:"inset(0 100% 0 0)", opacity:.9},{clipPath:"inset(0 0 0 0)", opacity:.9, offset:.4},{opacity:.9, offset:.75},{opacity:0}], {duration:1900});
        for (let k = 0; k < 14; k++) { const a = rnd(0, Math.PI*2), r = rnd(P.w*.5, P.w*.9); dp("ozruby page", P.cx, P.cy + P.h*.3, {}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r*.6}px)) scale(1)`, opacity:0}], {duration:900, delay:200, easing:"ease-out"}); }
        await wait2(1700); } })
  },
  // Roma città aperta: cinegiornale, pellicola rovinata, i tetti di Roma tra le macerie
  roma: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-roma", "", "");
      mk(fx, "romabg", {}, `<i></i>`);
      grain(fx, .26); scratches(fx);
      // il conto alla rovescia della pellicola
      const ld = over(fx, "leader", {left:(g.cx - 70)+"px", top:(g.cy - 70)+"px", zIndex:59}, `<b>3</b>`);
      ["3", "2", "1"].forEach((n, k) => setTimeout(() => { if (ld.isConnected) ld.firstElementChild.textContent = n; }, k*420));
      ld.animate([{opacity:1},{opacity:1, offset:.9},{opacity:0}], {duration:1350, fill:"forwards"}).finished.then(() => ld.remove());
      ld.animate([{"--sw":"0deg"},{"--sw":"360deg"}], {duration:420, iterations:3});
      c.el.animate([{opacity:0, filter:"grayscale(1) contrast(1.4) brightness(.6)"},{opacity:0, offset:.45},{opacity:1, filter:"grayscale(1) contrast(1.4) brightness(1.1)", offset:.55},{opacity:.85, offset:.6},{opacity:1, filter:"grayscale(1) contrast(1.2)", offset:.8},{opacity:1, filter:"grayscale(.3)"}], {duration:2900});
      setTimeout(() => { if (!fx.isConnected) return; const t = ttl(fx, "", "t-roma", tTop(g)); typeText(t, "Roma città aperta · 1945", 55); }, 1400);
    },
    // vola come un fotogramma di cinegiornale, la casella sfarfalla in bianco e nero e poi torna a colori
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, kf: P => arc(P, 70, 1.12, -3).map(k => ({...k, filter:"grayscale(1) contrast(1.3)"})),
      after: async (P, slot) => {
        const box = dp("romaframe page", P.x - 8, P.y - 8, {width:(P.w + 16)+"px", height:(P.h + 16)+"px"}, [{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:1800});
        box.innerHTML = `<div class="grainfx" style="opacity:.35"></div>`;
        box.firstElementChild.animate([{backgroundPosition:"0 0"},{backgroundPosition:"-37px 23px"},{backgroundPosition:"19px -41px"}], {duration:250, iterations:Infinity, easing:"steps(3)"});
        slot.querySelector(".card").animate([{filter:"grayscale(1) contrast(1.3)", opacity:1},{opacity:.7, offset:.1},{opacity:1, offset:.15},{opacity:.8, offset:.3},{filter:"grayscale(1) contrast(1.3)", opacity:1, offset:.55},{filter:"none", opacity:1}], {duration:1800});
        await wait2(1700); } })
  },
  // Ladri di biciclette: la ruota che gira e il manifesto incollato sul muro, come il lavoro di Antonio
  ladri: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-ladri", "", "");
      mk(fx, "ladribg"); grain(fx, .2);
      const ws = g.W*1.5, wh = mk(fx, "ladriwheel", {left:(g.cx - ws/2)+"px", top:(g.cy - ws/2)+"px", width:ws+"px", height:ws+"px"}, WHEEL);
      wh.animate([{transform:"translateX(-120vw) rotate(-1080deg)", opacity:1},{transform:"translateX(0) rotate(0deg)", opacity:1, offset:.45},{transform:"translateX(0) rotate(40deg)", opacity:.35}], {duration:2400, easing:"cubic-bezier(.2,.7,.3,1)", fill:"forwards"});
      // la pennellata di colla, poi il manifesto si stende sul muro
      const br = over(fx, "brush", {left:(g.cx - g.W*.55)+"px", top:(g.cy - g.H/2)+"px", width:(g.W*1.1)+"px", height:g.H+"px", zIndex:57});
      br.animate([{clipPath:"inset(0 0 100% 0)", opacity:.8},{clipPath:"inset(0 0 100% 0)", opacity:.8, offset:.4},{clipPath:"inset(0 0 0 0)", opacity:.8, offset:.65},{opacity:0}], {duration:2400, fill:"forwards"});
      c.el.animate([{opacity:0, transform:`${c.t} perspective(800px) rotateX(70deg)`, transformOrigin:"50% 0", filter:"grayscale(1)"},{opacity:0, offset:.55},{opacity:1, transform:`${c.t} perspective(800px) rotateX(-6deg)`, filter:"grayscale(.6)", offset:.82},{opacity:1, transform:c.t, filter:"grayscale(0)"}], {duration:2600, easing:"ease-out"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Ladri di biciclette · 1948", "t-ladri", tTop(g))); }, 1500);
    },
    // arriva rotolando su una ruota di bicicletta e viene incollata come un manifesto
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.3,.6,.3,1)",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.4}px,${P.dy*.4 - 60}px) scale(1.05) rotate(-4deg)`, offset:.5},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y, w) => { const s = w*.5, e = dp("ladriwheel page", x - s/2, y + w*.55, {width:s+"px", height:s+"px"}, [{transform:"rotate(0deg)", opacity:.5},{transform:"rotate(-180deg)", opacity:0}], {duration:500}); e.innerHTML = WHEEL; }, every:110,
      after: async (P) => { dp("brush page", P.x - 6, P.y - 6, {width:(P.w + 12)+"px", height:(P.h + 12)+"px"}, [{clipPath:"inset(0 100% 0 0)", opacity:.7},{clipPath:"inset(0 0 0 0)", opacity:.7, offset:.4},{opacity:0}], {duration:1100}); await wait2(1000); } })
  },
  // La dolce vita: la fontana di Trevi di notte e i flash dei paparazzi
  dolcevita: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-dolce", "", "");
      mk(fx, "dolcebg"); const w = mk(fx, "dolcewater"); w.animate([{backgroundPosition:"0 0"},{backgroundPosition:"0 60px"}], {duration:1400, iterations:Infinity, easing:"linear"});
      loopFx(fx, 120, () => { const s = mk(fx, "dolcedrop", {left:rnd(5, 95)+"%", top:rnd(60, 95)+"%"}); s.animate([{opacity:0, transform:"scale(.4)"},{opacity:1, transform:"scale(1)"},{opacity:0, transform:"scale(.4)"}], {duration:rnd(600, 1100), fill:"forwards"}).finished.then(() => s.remove()); });
      c.el.animate([{opacity:0, transform:`${c.t} translateY(20px)`, filter:"brightness(.4) grayscale(1)"},{opacity:1, transform:c.t, filter:"brightness(1) grayscale(.6)", offset:.6},{opacity:1, transform:c.t, filter:"none"}], {duration:2200, easing:"ease-out"});
      // i paparazzi scattano da ogni lato
      for (let k = 0; k < 9; k++) setTimeout(() => { if (!fx.isConnected) return; const side = k % 2 ? 1 : -1, x = g.cx + side*rnd(g.W*.55, g.vw*.45), y = g.cy + rnd(-g.H*.5, g.H*.5);
        const cam = mk(fx, "paparazzo", {left:x+"px", top:y+"px"}, `<i></i>`); cam.animate([{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.7},{opacity:0}], {duration:900, fill:"forwards"}).finished.then(() => cam.remove());
        mk(fx, "flashfx").animate([{opacity:.75},{opacity:0}], {duration:220, fill:"forwards"});
        c.el.animate([{filter:"brightness(1.9)"},{filter:"brightness(1)"}], {duration:260}); }, 900 + k*230 + rnd(0, 120));
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "La dolce vita · 1960", "t-dolce", tTop(g))); }, 1300);
    },
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, kf: P => arc(P, 80, 1.15, -4),
      after: async (P, slot) => {
        for (let k = 0; k < 7; k++) setTimeout(() => { const side = k % 2 ? 1 : -1; dp("paparazzo page", P.cx + side*rnd(P.w*.7, P.w*1.3), P.cy + rnd(-P.h*.5, P.h*.4), {}, [{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1)", offset:.15},{opacity:1, offset:.7},{opacity:0}], {duration:800}).innerHTML = "<i></i>";
          dp("flashfx page", P.cx - P.w*1.2, P.cy - P.w*1.2, {width:(P.w*2.4)+"px", height:(P.w*2.4)+"px", borderRadius:"50%"}, [{opacity:.9},{opacity:0}], {duration:260});
          slot.querySelector(".card").animate([{filter:"brightness(2)"},{filter:"brightness(1)"}], {duration:240}); }, 120 + k*200);
        await wait2(1700); } })
  },
  // 8½: l'impalcatura dell'astronave del finale e il girotondo di tutti i personaggi
  ottoemezzo: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-otto", "", "");
      mk(fx, "ottobg");
      const sc = mk(fx, "scaffold", {left:(g.cx - g.W*.85)+"px", top:(g.cy - g.H*.95)+"px", width:(g.W*1.7)+"px", height:(g.H*1.9)+"px"});
      sc.animate([{clipPath:"inset(100% 0 0 0)"},{clipPath:"inset(0 0 0 0)"}], {duration:1400, easing:"ease-out", fill:"forwards"});
      // il girotondo: sagome che si tengono per mano attorno alla carta
      const N = 14, rx = g.W*.95, ry = g.H*.62;
      for (let k = 0; k < N; k++) { const p = mk(fx, "ottofig", {left:g.cx+"px", top:(g.cy + g.H*.1)+"px"}, `<i></i>`), a0 = k/N*Math.PI*2;
        p.animate(Array.from({length:13}, (_, i) => { const a = a0 + i/12*Math.PI*2, front = Math.sin(a) > 0; return {transform:`translate(${Math.cos(a)*rx - 9}px,${Math.sin(a)*ry*.35 + ry*.55}px) scale(${front ? 1.1 : .75})`, zIndex: front ? 60 : 1, opacity: front ? 1 : .55}; }), {duration:9000, iterations:Infinity, easing:"linear"});
        p.animate([{opacity:0},{opacity:1}], {duration:700, delay:900 + k*40, fill:"backwards", composite:"add"}); }
      c.el.animate([{opacity:0, transform:`${c.t} scale(.9)`, filter:"grayscale(1)"},{opacity:0, offset:.3},{opacity:1, transform:`${c.t} scale(1.02)`, filter:"grayscale(1)", offset:.7},{opacity:1, transform:c.t, filter:"none"}], {duration:2300, easing:"ease-out"});
      const big = mk(fx, "otto8", {}, "8½"); big.animate([{opacity:0, transform:"scale(.6)"},{opacity:.13, transform:"scale(1)"}], {duration:1500, fill:"forwards"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "8½ · 1963", "t-otto", tTop(g))); }, 1300);
    },
    // la carta entra nel girotondo, che le gira attorno prima di dissolversi
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, kf: P => arc(P, 70, 1.12, -3),
      after: async (P) => { const N = 10, rx = P.w*.85, ry = P.h*.25;
        for (let k = 0; k < N; k++) { const a0 = k/N*Math.PI*2; dp("ottofig page", P.cx, P.cy + P.h*.35, {}, Array.from({length:9}, (_, i) => { const a = a0 + i/8*Math.PI*1.5, front = Math.sin(a) > 0; return {transform:`translate(${Math.cos(a)*rx - 6}px,${Math.sin(a)*ry}px) scale(${front ? .8 : .55})`, opacity: i === 0 || i === 8 ? 0 : (front ? 1 : .5), zIndex: front ? 32 : 28}; }), {duration:2000, easing:"linear"}).innerHTML = "<i></i>"; }
        await wait2(1900); } })
  },
  // Lo squalo: la pinna che gira in superficie, le due note, e la carta che esplode fuori dall'acqua
  squalo: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-squalo", "", "");
      mk(fx, "seabg"); const sea = mk(fx, "seasurf", {top:(g.cy + g.H*.25)+"px"}); sea.animate([{backgroundPositionX:"0px"},{backgroundPositionX:"-120px"}], {duration:2600, iterations:Infinity, easing:"linear"});
      const fw = 60, fin = mk(fx, "fin", {left:"0", top:(g.cy + g.H*.25 - 34)+"px", width:fw+"px"}, FIN);
      fin.animate([{transform:`translateX(${g.vw + 40}px)`},{transform:`translateX(${g.cx + 30}px)`, offset:.5},{transform:`translateX(${g.cx - fw/2}px)`, offset:.8},{transform:`translateX(${g.cx - fw/2}px) translateY(40px)`, opacity:0}], {duration:1700, easing:"ease-in", fill:"forwards"});
      // «da-dum, da-dum»
      ["DA-DUM", "DA-DUM", "DA-DUM"].forEach((w, k) => setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "dadum", {top:(g.cy + g.H*.25 + 30 + k*4)+"px"}, w); t.style.fontSize = (16 + k*6) + "px"; t.animate([{opacity:0, transform:"scale(.7)"},{opacity:.85, transform:"scale(1)", offset:.3},{opacity:0, transform:"scale(1.1)"}], {duration:600, fill:"forwards"}).finished.then(() => t.remove()); }, 200 + k*450));
      c.el.animate([{opacity:0, transform:`${c.t} translateY(${g.H*.7}px) scale(.8)`},{opacity:0, offset:.5},{opacity:1, transform:`${c.t} translateY(-30px) scale(1.04) rotate(-3deg)`, offset:.72},{opacity:1, transform:c.t}], {duration:2600, easing:"cubic-bezier(.2,.8,.3,1)"});
      setTimeout(() => { if (!fx.isConnected) return; pageShake(6, 400);
        for (let k = 0; k < 40; k++) { const a = rnd(-2.6, -.5), r = rnd(80, 260), d = mk(fx, "pdrop", {left:(g.cx + rnd(-g.W*.4, g.W*.4))+"px", top:(g.cy + g.H*.25)+"px", width:rnd(4, 10)+"px"}); d.style.height = d.style.width;
          d.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`, opacity:1, offset:.55},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r + 200}px)`, opacity:0}], {duration:rnd(900, 1400), easing:"cubic-bezier(.2,.7,.4,1)", fill:"forwards"}).finished.then(() => d.remove()); } }, 1350);
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "LO SQUALO · 1975", "t-squalo", tTop(g))); }, 1700);
    },
    // la pinna taglia l'acqua verso la casella, poi la carta salta fuori con uno spruzzo
    async insert(f, ti, slot){
      const vw = innerWidth, fw = Math.min(130, Math.max(90, vw*.22)), sea = document.createElement("div"); sea.className = "finsea"; sea.innerHTML = `<i></i><b>${FIN}</b>`; document.body.appendChild(sea);
      const fin = sea.querySelector("b"); fin.style.width = fw + "px";
      sea.animate([{opacity:0},{opacity:1, offset:.12},{opacity:1, offset:.85},{opacity:0}], {duration:1900, fill:"forwards"}).finished.then(() => sea.remove());
      sea.querySelector("i").animate([{backgroundPositionX:"0px"},{backgroundPositionX:"-160px"}], {duration:1900});
      fin.animate([{transform:`translate(${vw + 20}px, ${fw*.5}px)`},{transform:`translate(${vw*.7}px, 0px)`, offset:.15},{transform:`translate(${vw*.15}px, 0px)`, offset:.8},{transform:`translate(${-fw - 20}px, ${fw*.3}px)`}], {duration:1900, easing:"linear", fill:"forwards"});
      await wait2(1400);
      await flyIn(f, ti, slot, {dur:900, ease:"cubic-bezier(.2,.8,.3,1)",
        kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, opacity:0},{transform:"translate(0px,0px) scale(.04)", opacity:0, offset:.25},{transform:"translate(0px,0px) scale(.1)", opacity:1, offset:.3, easing:"cubic-bezier(.2,.9,.3,1.2)"},{transform:"translate(0px,0px) scale(1.06) rotate(-2deg)", opacity:1, offset:.75},{transform:"translate(0px,0px) scale(1)", opacity:1}],
        onHit: P => { [-1, 1].forEach(side => { const ex = side < 0 ? P.x + 2 : P.x + P.w - 2;
            for (let k = 0; k < 24; k++) { const y0 = P.y + rnd(P.h*.15, P.h*.95), a = side < 0 ? rnd(-Math.PI*.95, -Math.PI*.6) : rnd(-Math.PI*.4, -Math.PI*.05), r = rnd(P.w*.3, P.w*.9), s = rnd(4, 10);
              dp("pdrop page", ex, y0, {width:s+"px", height:s+"px", zIndex:41}, [{transform:"translate(0,0) scale(.6)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1)`, opacity:1, offset:.5},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r + P.h*.5}px) scale(.8)`, opacity:0}], {duration:rnd(800, 1200), delay:rnd(0, 200), easing:"cubic-bezier(.2,.7,.5,1)"}); }
            for (let k = 0; k < 4; k++) { const h = rnd(P.h*.25, P.h*.5), y = P.y + P.h*rnd(.35, .9); dp("splcol page", ex - 4 + side*rnd(4, 14), y - h, {height:h+"px", transform:`rotate(${side*rnd(25, 50)}deg)`, transformOrigin:"50% 100%"}, [{transform:`rotate(${side*35}deg) scaleY(0)`, opacity:.9},{transform:`rotate(${side*40}deg) scaleY(1)`, opacity:.8, offset:.4},{transform:`rotate(${side*55}deg) scaleY(.2)`, opacity:0}], {duration:rnd(700, 1000), delay:rnd(0, 150), easing:"ease-out"}); } }); }, hit:.3,
        after: async () => { await wait2(900); } });
    }
  },
  // Blade Runner: la Los Angeles del 2019 sotto la pioggia, insegne al neon e l'occhio che riflette le fiamme
  bladerunner: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-blade", "", "");
      mk(fx, "bladebg"); rainFx(fx, {n:220, angle:4, speed:18, len:24, color:"150,210,255", ground:.98, splash:false});
      const neon = ["#ff2a6d","#05d9e8","#d1f7ff","#ff9e00","#b967ff"];
      for (let k = 0; k < 9; k++) { const side = k % 2 ? 1 : -1, n = mk(fx, "bneon", {left:(g.cx + side*rnd(g.W*.6, g.vw*.48))+"px", top:rnd(5, 70)+"%", height:rnd(60, 160)+"px", "--nc":neon[k % 5]});
        n.animate([{opacity:0},{opacity:1, offset:.1},{opacity:.3, offset:.14},{opacity:1, offset:.2},{opacity:1}], {duration:900, delay:k*120, fill:"both"}); }
      const eye = mk(fx, "beye", {left:(g.cx - 60)+"px", top:Math.max(10, g.cy - g.H/2 - 110)+"px"}, `<i></i>`);
      eye.animate([{opacity:0, transform:"scaleY(.1)"},{opacity:1, transform:"scaleY(1)"}], {duration:700, delay:300, fill:"both"});
      eye.animate([{opacity:1},{opacity:0}], {duration:600, delay:2000, fill:"forwards"});
      const car = mk(fx, "spinner", {top:(g.vh*.18)+"px"}, `<i></i><i></i>`); car.animate([{transform:`translateX(${g.vw + 40}px)`},{transform:"translateX(-80px)"}], {duration:2200, delay:600, easing:"ease-in-out", fill:"both"});
      c.el.animate([{opacity:0, filter:"brightness(.3) hue-rotate(-30deg)"},{opacity:1, filter:"brightness(.8) hue-rotate(-15deg)", offset:.5},{opacity:1, filter:"none"}], {duration:2200});
      c.el.querySelector(".face .card").animate([{boxShadow:"0 0 0 rgba(5,217,232,0)"},{boxShadow:"0 0 30px rgba(5,217,232,.8), 0 0 60px rgba(255,42,109,.5)"},{boxShadow:"0 0 14px rgba(5,217,232,.4)"}], {duration:2400, delay:600, fill:"forwards"});
      setTimeout(() => { if (fx.isConnected) { const t = ttl(fx, "BLADE RUNNER · 1982", "t-blade", tTop(g)); t.animate([{opacity:0},{opacity:1, offset:.1},{opacity:.2, offset:.15},{opacity:1, offset:.3},{opacity:1}], {duration:900, fill:"both"}); } }, 1700);
    },
    // vola tra la pioggia al neon e sulla carta si posa l'unicorno di carta, come quello di Gaff
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, every:40,
      decorate: fly => fly.animate([{filter:"drop-shadow(0 0 6px #05d9e8)"},{filter:"drop-shadow(0 0 10px #ff2a6d)"}], {duration:400, iterations:Infinity, direction:"alternate"}),
      kf: P => arc(P, 80, 1.15, -4),
      trail: (x, y, w) => dp("btrail page", x + rnd(-w*.4, w*.4), y - w*.6, {height:rnd(20, 40)+"px"}, [{opacity:.8, transform:"translateY(0)"},{opacity:0, transform:"translateY(50px)"}], {duration:400}),
      after: async (P) => { const uw = P.w*.5, u = dp("unicorn page", P.cx - uw/2, P.y + P.h*.55, {width:uw+"px"}, [{transform:"translateY(-120px) rotate(-30deg)", opacity:0},{transform:"translateY(0) rotate(4deg)", opacity:1, offset:.3},{transform:"translateY(0) rotate(0deg)", opacity:1, offset:.85},{opacity:0}], {duration:2200, easing:"cubic-bezier(.3,.7,.3,1)"}); u.innerHTML = UNICORN; await wait2(1900); } })
  },
  // Matrix: la pioggia di codice verde, la carta che si compone dai caratteri e il bullet time
  matrix: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-matrix", "", "");
      const cv = document.createElement("canvas"); cv.className = "rainc"; fx.appendChild(cv); codeRain(cv);
      c.el.animate([{opacity:0, filter:"brightness(2) hue-rotate(80deg) saturate(3) blur(6px)", clipPath:"inset(0 0 100% 0)"},{opacity:1, filter:"brightness(1.4) hue-rotate(80deg) saturate(2) blur(1px)", clipPath:"inset(0 0 0 0)", offset:.55},{opacity:1, filter:"none", clipPath:"inset(0 0 0 0)"}], {duration:2400, easing:"ease-out"});
      // bullet time: anelli che si propagano lenti attorno alla carta
      setTimeout(() => { if (!fx.isConnected) return; for (let k = 0; k < 4; k++) { const r = mk(fx, "mring2", {left:(g.cx - g.W*.6)+"px", top:(g.cy - g.W*.6)+"px", width:(g.W*1.2)+"px", height:(g.W*1.2)+"px"}); r.animate([{transform:"scale(.4) rotateX(70deg)", opacity:.9},{transform:"scale(2.6) rotateX(70deg)", opacity:0}], {duration:1600, delay:k*250, easing:"cubic-bezier(.1,.6,.3,1)", fill:"both"}); }
        c.el.animate([{transform:c.t},{transform:`${c.t} translateX(-6px)`, offset:.2},{transform:c.t}], {duration:1400}); }, 1300);
      setTimeout(() => { if (!fx.isConnected) return; const t = ttl(fx, "", "t-matrix", tTop(g)); typeText(t, "Wake up… Matrix · 1999", 50); }, 1000);
    },
    // vola lasciando copie fantasma, si ferma un istante a mezz'aria come nel bullet time, poi atterra
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1800, every:70,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.2,.8,.4,1)"},{transform:`translate(${P.dx*.3}px,${P.dy*.3 - 120}px) scale(1.15) rotate(-12deg)`, offset:.35},{transform:`translate(${P.dx*.26}px,${P.dy*.26 - 124}px) scale(1.16) rotate(-11deg)`, offset:.62, easing:"cubic-bezier(.6,0,.8,.4)"},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y, w) => { const e = dp("ghostcard page", x - w/2, y - w*.75, {width:w+"px", height:(w*1.5)+"px"}, [{opacity:.45},{opacity:0}], {duration:500}); },
      after: async (P) => { for (let k = 0; k < 3; k++) dp("mring2 page", P.cx - P.w*.6, P.cy - P.w*.6, {width:(P.w*1.2)+"px", height:(P.w*1.2)+"px"}, [{transform:"scale(.5) rotateX(70deg)", opacity:.9},{transform:"scale(2.2) rotateX(70deg)", opacity:0}], {duration:900, delay:k*140, easing:"ease-out"});
        for (let k = 0; k < 10; k++) { const d = dp("mcode page", P.x + rnd(0, P.w), P.y + rnd(0, P.h*.3), {}, [{transform:"translateY(0)", opacity:1},{transform:`translateY(${P.h*.8}px)`, opacity:0}], {duration:rnd(700, 1100), delay:rnd(0, 300)}); d.textContent = "アカサ01ﾊﾐ"[k % 8]; }
        await wait2(1100); } })
  },
  // Parasite: la casa a due livelli; la carta sale dal seminterrato verso il giardino illuminato
  parasite: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("fx-para", "", "");
      mk(fx, "parabg", {}, `<i class="garden"></i><i class="semi"></i>`);
      const st = mk(fx, "stairs", {left:(g.cx - g.W*.8)+"px", top:(g.cy - g.H*.1)+"px", width:(g.W*1.6)+"px", height:(g.H*.9)+"px"});
      st.animate([{opacity:0},{opacity:1}], {duration:700, fill:"both"});
      c.el.animate([{opacity:0, transform:`${c.t} translateY(${g.H*.6}px) scale(.6)`, filter:"brightness(.35)"},{opacity:1, transform:`${c.t} translateY(${g.H*.42}px) scale(.68)`, filter:"brightness(.45)", offset:.2},{transform:`${c.t} translateY(${g.H*.3}px) scale(.76)`, offset:.35},{transform:`${c.t} translateY(${g.H*.18}px) scale(.84)`, offset:.5},{transform:`${c.t} translateY(${g.H*.06}px) scale(.92)`, filter:"brightness(.8)", offset:.65},{opacity:1, transform:`${c.t} translateY(-8px) scale(1.02)`, filter:"brightness(1.1)", offset:.85},{opacity:1, transform:c.t, filter:"none"}], {duration:2800, easing:"ease-in-out"});
      // la barra nera della locandina passa sugli occhi
      const bar = over(fx, "pbar", {left:(g.cx - g.W*.42)+"px", top:(g.cy - g.H*.18)+"px", width:(g.W*.84)+"px", zIndex:58});
      bar.animate([{transform:"scaleX(0)", opacity:1},{transform:"scaleX(0)", opacity:1, offset:.65},{transform:"scaleX(1)", opacity:1, offset:.75},{transform:"scaleX(1)", opacity:1, offset:.9},{transform:"scaleX(1)", opacity:0}], {duration:3000, fill:"forwards"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "PARASITE · 2019", "t-para", tTop(g))); }, 1800);
    },
    // sale una scala gradino per gradino fino alla casella, poi la barra nera la attraversa
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1700, ease:"linear",
      kf: P => { const fr = [], n = 5; for (let i = 0; i <= n; i++) { const t = i/n; fr.push({transform:`translate(${P.dx*(1 - t)}px,${P.dy*(1 - t)}px) scale(${P.s0 + (1 - P.s0)*t})`, offset:t*.9, easing:"cubic-bezier(.3,0,.2,1)"}); if (i < n) fr.push({transform:`translate(${P.dx*(1 - t - .1)}px,${P.dy*(1 - t - .1) - 26}px) scale(${P.s0 + (1 - P.s0)*(t + .1)})`, offset:(t + .1)*.9, easing:"cubic-bezier(.6,0,.8,.3)"}); } fr.push({transform:"translate(0px,0px) scale(1)"}); return fr; },
      after: async (P) => { dp("pbar page", P.x + P.w*.08, P.y + P.h*.32, {width:(P.w*.84)+"px", height:(P.h*.07)+"px"}, [{transform:"scaleX(0)"},{transform:"scaleX(1)", offset:.3},{transform:"scaleX(1)", offset:.75},{transform:"scaleX(1)", opacity:0}], {duration:1300}); await wait2(1200); } })
  }
});
/* ---------- correzioni: Cabiria, Caligari, Ladri, Dolce vita, Squalo, Parasite, Godzilla ---------- */
const BIKE = (rider) => `<svg viewBox="0 0 130 90" aria-hidden="true"><g class="wh"><circle cx="28" cy="66" r="20" fill="none" stroke="#151515" stroke-width="4"/>${[0,30,60,90,120,150].map(a => `<line x1="${28 + 19*Math.cos(a*Math.PI/180)}" y1="${66 + 19*Math.sin(a*Math.PI/180)}" x2="${28 - 19*Math.cos(a*Math.PI/180)}" y2="${66 - 19*Math.sin(a*Math.PI/180)}" stroke="#666" stroke-width="1"/>`).join("")}</g><g class="wh"><circle cx="102" cy="66" r="20" fill="none" stroke="#151515" stroke-width="4"/>${[0,30,60,90,120,150].map(a => `<line x1="${102 + 19*Math.cos(a*Math.PI/180)}" y1="${66 + 19*Math.sin(a*Math.PI/180)}" x2="${102 - 19*Math.cos(a*Math.PI/180)}" y2="${66 - 19*Math.sin(a*Math.PI/180)}" stroke="#666" stroke-width="1"/>`).join("")}</g><g stroke="#2a2a2a" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M28 66L58 66L84 36L50 36Z"/><path d="M58 66L46 30"/><path d="M84 36L102 66"/><path d="M84 36L88 24L98 24"/><path d="M40 28L54 28"/></g>${rider ? `<g class="rider" fill="#1b1b1b"><circle cx="66" cy="4" r="6"/><path d="M60 10q-10 14-12 22l8 2 4-10 12 8 6-4-12-12z"/><path d="M50 30l8 30 5-1-4-26z"/><path d="M62 24l22 6-1 4-22-4z"/></g>` : ""}</svg>`;
const cardTop = (slot, dur) => { const src = slot.querySelector(".card"); if (!src) return; const r = src.getBoundingClientRect(), cs = getComputedStyle(slot), cw = slot.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const w = src.offsetWidth, h = src.offsetHeight, wrap = document.createElement("div"); Object.assign(wrap.style, {position:"absolute", left:(r.left + r.width/2 - w/2 + scrollX)+"px", top:(r.top + r.height/2 - h/2 + scrollY)+"px", width:cw+"px", height:h+"px", zIndex:40, pointerEvents:"none", containerType:"inline-size"});
  const cl = src.cloneNode(true); Object.assign(cl.style, {width:w+"px", height:h+"px", margin:"0", transform:"none", animation:"none"}); wrap.appendChild(cl); document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), dur); return wrap; };
const fixedVeil = (bg, kf, dur) => { const e = document.createElement("div"); e.className = "fveil"; e.style.background = bg; document.body.appendChild(e); e.animate(kf, {duration:dur, fill:"forwards"}).finished.then(() => e.remove()); return e; };

Object.assign(FXC.cabiria, {
  // solo una fiammata che avvolge la carta quando tocca la casella
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, kf: P => arc(P, 70, 1.12, -3), hit:.92,
    onHit: P => {
      dp("cabflash page", P.cx - P.w*1.3, P.cy - P.w*1.3, {width:(P.w*2.6)+"px", height:(P.w*2.6)+"px"}, [{opacity:0, transform:"scale(.4)"},{opacity:1, transform:"scale(1)", offset:.15},{opacity:0, transform:"scale(1.3)"}], {duration:1300, easing:"ease-out"});
      for (let k = 0; k < 36; k++) { const side = k % 3, x = side === 0 ? P.x + rnd(0, P.w) : side === 1 ? P.x + rnd(-6, 10) : P.x + P.w - rnd(-6, 10), y = side === 0 ? P.y + P.h - 4 : P.y + rnd(P.h*.3, P.h), s = rnd(16, 34);
        dp("cabfire page", x - s/2, y - s*1.4, {width:s+"px", height:(s*2)+"px"}, [{transform:"translate(0,0) scale(.4)", opacity:0},{transform:`translate(${rnd(-6,6)}px,${-rnd(10, 30)}px) scale(1.1)`, opacity:1, offset:.2},{transform:`translate(${rnd(-14,14)}px,${-rnd(P.h*.5, P.h*1.1)}px) scale(.2)`, opacity:0}], {duration:rnd(700, 1200), delay:rnd(0, 250), easing:"cubic-bezier(.2,.6,.4,1)"}); }
    }, after: async (P, slot) => { slot.querySelector(".card")?.animate([{filter:"brightness(1.9) sepia(.5)"},{filter:"brightness(1.3) sepia(.3)", offset:.4},{filter:"none"}], {duration:1200}); await wait2(1100); } })
});

Object.assign(FXC.caligari, {
  // più cupa: il buio cala su tutta la pagina, ombre spigolose, l'iride si chiude quasi del tutto
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, ease:"ease-in-out",
    kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) skewX(0deg)`, filter:"none"},{transform:`translate(${P.dx*.5}px,${P.dy*.5 - 80}px) scale(1.15) skewX(-22deg) rotate(-8deg)`, filter:"sepia(1) brightness(.6) contrast(1.5)", offset:.4},{transform:"translate(0px,-10px) scale(1.05) skewX(14deg) rotate(4deg)", filter:"sepia(1) brightness(.5) contrast(1.6)", offset:.7},{transform:"translate(0px,0px) scale(1) skewX(-4deg)", offset:.88},{transform:"translate(0px,0px) scale(1) skewX(0deg)", filter:"sepia(1) brightness(.55) contrast(1.6)"}],
    decorate: () => fixedVeil("#0a0805", [{opacity:0},{opacity:.7}], 1400),
    after: async (P, slot) => {
      const cx = P.cx - scrollX, cy = P.cy - scrollY;
      document.querySelectorAll(".fveil").forEach(v => v.remove());
      fixedVeil(`radial-gradient(ellipse ${P.w*1.1}px ${P.h*.9}px at ${cx}px ${cy}px, transparent 55%, rgba(8,6,3,.96) 100%)`, [{opacity:.7},{opacity:1, offset:.15},{opacity:1, offset:.75},{opacity:0}], 2300);
      for (let k = 0; k < 10; k++) { const side = k % 2 ? 1 : -1, w = rnd(30, 70), h = rnd(P.h*.6, P.h*1.4);
        dp("calshadow page", P.cx + side*rnd(P.w*.55, P.w*1.1) - w/2, P.cy - h/2 + rnd(-P.h*.3, P.h*.3), {width:w+"px", height:h+"px", clipPath:k % 2 ? `polygon(0 0,100% ${rnd(10,40)}%,${rnd(40,90)}% 100%,0 ${rnd(60,90)}%)` : `polygon(${rnd(10,50)}% 0,100% 0,100% ${rnd(60,100)}%,0 100%)`},
          [{opacity:0, transform:`skewY(${side*-30}deg) scaleY(.2)`},{opacity:.95, transform:`skewY(${side*-12}deg) scaleY(1)`, offset:.25},{opacity:.95, offset:.75},{opacity:0}], {duration:2200, delay:k*40, easing:"cubic-bezier(.2,1.2,.3,1)"}); }
      const R = Math.hypot(P.w, P.h)*1.2;
      dp("iris page", P.cx - R, P.cy - R, {width:(R*2)+"px", height:(R*2)+"px"}, [{boxShadow:`0 0 0 ${R*2}px rgba(6,4,2,0)`, transform:"scale(1.3)"},{boxShadow:`0 0 0 ${R*2}px rgba(6,4,2,.97)`, transform:"scale(.38)", offset:.45},{boxShadow:`0 0 0 ${R*2}px rgba(6,4,2,.97)`, transform:"scale(.38)", offset:.7},{boxShadow:`0 0 0 ${R*2}px rgba(6,4,2,0)`, transform:"scale(1.6)"}], {duration:2200, easing:"ease-in-out"});
      slot.querySelector(".card").animate([{filter:"sepia(1) brightness(.55) contrast(1.6)"},{filter:"sepia(1) brightness(.4) contrast(1.7)", offset:.5},{filter:"sepia(1) brightness(.5) contrast(1.6)", offset:.75},{filter:"none"}], {duration:2300});
      await wait2(2200);
    } })
});

FXC.ladri = {
  hold: 3400,
  // il muro: Antonio incolla un primo manifesto, poi la carta come secondo; mentre la sistema, la bicicletta gli viene rubata
  reveal(c){
    const g = S.g, fx = fxStart("fx-ladri", "", "");
    mk(fx, "ladribg"); grain(fx, .18);
    const pw = g.W*.72, ph = g.H*.86, p1 = mk(fx, "lposter", {left:(g.cx + g.W*.22)+"px", top:(g.cy - ph/2 - g.H*.04)+"px", width:pw+"px", height:ph+"px"}, `<b>GRANDE<br>SPETTACOLO</b><i></i><u>stasera al cinema</u>`);
    p1.animate([{clipPath:"inset(0 0 100% 0)", transform:"rotate(3deg) perspective(700px) rotateX(18deg)"},{clipPath:"inset(0 0 0 0)", transform:"rotate(3deg) perspective(700px) rotateX(0deg)"}], {duration:800, delay:300, easing:"cubic-bezier(.4,0,.2,1)", fill:"both"});
    mk(fx, "brush", {left:(g.cx + g.W*.22)+"px", top:(g.cy - ph/2 - g.H*.04)+"px", width:pw+"px", height:ph+"px", transform:"rotate(3deg)", zIndex:3}).animate([{clipPath:"inset(0 100% 0 0)", opacity:.7},{clipPath:"inset(0 0 0 0)", opacity:.7, offset:.6},{opacity:0}], {duration:700, delay:1100, fill:"both"});
    const bw = Math.min(g.W*.9, 210), bh = bw*90/130, bike = mk(fx, "lbike rev", {left:(g.cx - g.W/2 - bw*.62)+"px", top:(g.cy + g.H/2 - bh*.92)+"px", width:bw+"px", height:bh+"px"}, BIKE(true));
    bike.animate([{transform:"rotate(-4deg)"},{transform:"rotate(-4deg)"}], {duration:10});
    // la carta viene srotolata e incollata come secondo manifesto
    c.el.animate([{opacity:0, clipPath:"inset(0 0 100% 0)", filter:"grayscale(1)"},{opacity:0, clipPath:"inset(0 0 100% 0)", offset:.4},{opacity:1, clipPath:"inset(0 0 100% 0)", offset:.41},{opacity:1, clipPath:"inset(0 0 0 0)", filter:"grayscale(.7)", offset:.75},{opacity:1, clipPath:"inset(0 0 0 0)", filter:"none"}], {duration:3000, easing:"ease-in-out"});
    const br = over(fx, "brush", {left:(g.cx - g.W*.52)+"px", top:(g.cy - g.H/2)+"px", width:(g.W*1.04)+"px", height:g.H+"px", zIndex:57});
    br.animate([{clipPath:"inset(0 100% 0 0)", opacity:0},{clipPath:"inset(0 100% 0 0)", opacity:.65, offset:.75},{clipPath:"inset(0 0 0 0)", opacity:.65, offset:.9},{opacity:0}], {duration:3000, fill:"forwards"});
    // il ladro salta in sella e scappa a sinistra quando il manifesto è quasi sistemato
    setTimeout(() => { if (!bike.isConnected) return; bike.classList.add("go");
      bike.querySelector(".rider").animate([{opacity:0, transform:"translateY(-10px)"},{opacity:1, transform:"none"}], {duration:180, fill:"forwards"});
      bike.animate([{transform:"rotate(-4deg)"},{transform:"rotate(0deg) translateX(0)", offset:.15},{transform:`translateX(${-g.vw*.9}px)`}], {duration:1100, delay:180, easing:"cubic-bezier(.5,0,.8,.5)", fill:"forwards"});
      for (let k = 0; k < 6; k++) { const d = mk(fx, "ldust", {left:(g.cx - g.W/2)+"px", top:(g.cy + g.H/2 - 8)+"px"}); d.animate([{opacity:0, transform:"scale(.3)"},{opacity:.7, transform:`translateX(${-k*30}px) scale(1)`, offset:.3},{opacity:0, transform:`translateX(${-k*40 - 30}px) scale(1.6)`}], {duration:900, delay:300 + k*90, fill:"both"}); }
    }, 1800);
    setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Ladri di biciclette · 1948", "t-ladri", tTop(g))); }, 2500);
  },
  // la bicicletta rubata: sfreccia davanti alla casella con il ladro in sella, la carta trema al suo passaggio
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, kf: P => arc(P, 60, 1.1, -3),
    after: async (P, slot) => {
      const bw = P.w*1.25, bh = bw*90/130, y = P.y + P.h - bh*.8, vw = innerWidth;
      const b = dp("lbike go page", scrollX + vw + 20, y, {width:bw+"px", height:bh+"px"}, [{transform:"translateX(0) scaleX(-1)"},{transform:`translateX(${-(vw + bw + 60)}px) scaleX(-1)`}], {duration:1300, easing:"cubic-bezier(.3,.1,.7,.9)"}); b.innerHTML = BIKE(true);
      for (let k = 0; k < 8; k++) dp("lspeed page", P.x + rnd(-P.w*.4, P.w*1.2), P.y + P.h - rnd(10, bh*.8), {width:rnd(30, 70)+"px"}, [{opacity:0, transform:"translateX(30px)"},{opacity:.7, offset:.3},{opacity:0, transform:"translateX(-50px)"}], {duration:500, delay:420 + k*35});
      setTimeout(() => { slot.querySelector(".card").animate([{transform:"none"},{transform:"rotate(-3deg) translateX(-4px)", offset:.3},{transform:"rotate(1.5deg)", offset:.6},{transform:"none"}], {duration:600});
        const t = dp("lshout page", P.cx - P.w*.6, P.y - 18, {width:(P.w*1.2)+"px"}, [{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1)", offset:.15},{opacity:1, offset:.8},{opacity:0}], {duration:1400}); t.textContent = "Al ladro!"; }, 560);
      await wait2(1900);
    } })
};

Object.assign(FXC.dolcevita, {
  // solo i flash dei fotografi: lampi a stella, uno dopo l'altro, attorno alla carta
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, kf: P => arc(P, 80, 1.15, -4),
    after: async (P, slot) => {
      const card = slot.querySelector(".card"), T = [0, 180, 300, 560, 680, 900, 1120, 1240, 1500];
      T.forEach((t, k) => setTimeout(() => { const side = k % 2 ? 1 : -1, s = rnd(90, 150);
        dp("fstar page", P.cx + side*rnd(P.w*.45, P.w*1.05) - s/2, P.cy + rnd(-P.h*.55, P.h*.45) - s/2, {width:s+"px", height:s+"px"}, [{opacity:0, transform:"scale(.2) rotate(0deg)"},{opacity:1, transform:"scale(1) rotate(8deg)", offset:.12},{opacity:0, transform:"scale(1.25) rotate(14deg)"}], {duration:420, easing:"ease-out"});
        fixedVeil("#fff", [{opacity:.45},{opacity:0}], 200);
        card.animate([{filter:"brightness(2.2) contrast(.8)"},{filter:"brightness(1)"}], {duration:300}); }, 100 + t));
      await wait2(1900);
    } })
});

Object.assign(FXC.squalo, {
  reveal(c){
    const g = S.g, fx = fxStart("fx-squalo", "", ""), wl = g.cy + g.H*.25;
    mk(fx, "seabg"); const sea = mk(fx, "seasurf", {top:wl+"px"}); sea.animate([{backgroundPositionX:"0px"},{backgroundPositionX:"-120px"}], {duration:2600, iterations:Infinity, easing:"linear"});
    // il salvagente vuoto alla deriva, a destra della carta
    const bs = Math.min(54, g.W*.22), buoy = mk(fx, "buoy", {left:(g.cx + g.W/2 - bs*.2)+"px", top:(wl - bs*.36)+"px", width:(bs*1.25)+"px", height:(bs*.62)+"px"}, BUOY);
    buoy.animate([{transform:"translate(0,0) rotate(-6deg)"},{transform:"translate(14px,4px) rotate(5deg)"},{transform:"translate(28px,-1px) rotate(-4deg)"},{transform:"translate(42px,4px) rotate(6deg)"}], {duration:6000, easing:"ease-in-out", fill:"forwards"});
    buoy.animate([{opacity:0},{opacity:1}], {duration:600, fill:"backwards", composite:"add"});
    const fw = 60, fin = mk(fx, "fin", {left:"0", top:(wl - 34)+"px", width:fw+"px"}, FIN);
    fin.animate([{transform:`translateX(${g.vw + 40}px)`},{transform:`translateX(${g.cx + 30}px)`, offset:.5},{transform:`translateX(${g.cx - fw/2}px)`, offset:.8},{transform:`translateX(${g.cx - fw/2}px) translateY(40px)`, opacity:0}], {duration:1700, easing:"ease-in", fill:"forwards"});
    ["DA-DUM", "DA-DUM", "DA-DUM"].forEach((w, k) => setTimeout(() => { if (!fx.isConnected) return; const t = mk(fx, "dadum", {top:(wl + 30 + k*4)+"px"}, w); t.style.fontSize = (16 + k*6) + "px"; t.animate([{opacity:0, transform:"scale(.7)"},{opacity:.85, transform:"scale(1)", offset:.3},{opacity:0, transform:"scale(1.1)"}], {duration:600, fill:"forwards"}).finished.then(() => t.remove()); }, 200 + k*450));
    c.el.animate([{opacity:0, transform:`${c.t} translateY(${g.H*.7}px) scale(.8)`},{opacity:0, offset:.5},{opacity:1, transform:`${c.t} translateY(-30px) scale(1.04) rotate(-3deg)`, offset:.72},{opacity:1, transform:c.t}], {duration:2600, easing:"cubic-bezier(.2,.8,.3,1)"});
    setTimeout(() => { if (!fx.isConnected) return; pageShake(6, 400);
      // la macchia di sangue si allarga nell'acqua partendo dalla carta
      [[0, 0, 1], [-.25, 14, .7], [.28, 22, .6]].forEach(([dx, dy, s], k) => { const bw = g.W*1.6*s, bl = mk(fx, "blood", {left:(g.cx + dx*g.W - bw/2)+"px", top:(wl + dy - bw*.06)+"px", width:bw+"px", height:(bw*.42)+"px"});
        bl.animate([{opacity:0, transform:"scale(.15, .3)"},{opacity:.9, transform:"scale(.7, .8)", offset:.35},{opacity:.75, transform:`scale(${1.4 + k*.2}, 1.1) translateX(${dx*30}px)`}], {duration:3200, delay:k*250, easing:"ease-out", fill:"both"}); });
      for (let k = 0; k < 40; k++) { const a = rnd(-2.6, -.5), r = rnd(80, 260), d = mk(fx, "pdrop", {left:(g.cx + rnd(-g.W*.4, g.W*.4))+"px", top:wl+"px", width:rnd(4, 10)+"px"}); d.style.height = d.style.width;
        d.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`, opacity:1, offset:.55},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r + 200}px)`, opacity:0}], {duration:rnd(900, 1400), easing:"cubic-bezier(.2,.7,.4,1)", fill:"forwards"}).finished.then(() => d.remove()); } }, 1350);
    setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "LO SQUALO · 1975", "t-squalo", tTop(g))); }, 1700);
  }
});

FXC.parasite = {
  hold: 3200,
  // la cucina dei Park: la credenza viene spinta di lato e dalla nicchia segreta compare la carta
  reveal(c){
    const g = S.g, fx = fxStart("fx-para", "", "");
    mk(fx, "kitchen", {}, `<i></i>`);
    const nw = g.W*1.12, nh = g.H*1.08;
    mk(fx, "niche", {left:(g.cx - nw/2)+"px", top:(g.cy - nh/2)+"px", width:nw+"px", height:nh+"px"}).animate([{opacity:0},{opacity:1}], {duration:200, fill:"both"});
    const cw = g.W*1.22, ch = g.H*1.14, cup = over(fx, "cupb", {left:(g.cx - cw/2)+"px", top:(g.cy - ch/2)+"px", width:cw+"px", height:ch+"px", zIndex:57}, `<b><i></i><i></i><i></i></b><b><i></i><i></i></b><b><i></i><i></i><i></i></b><b class="dr"></b>`);
    cup.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)", offset:.08},{transform:"translateX(2px)", offset:.14},{transform:"translateX(-8px)", offset:.22},{transform:"translateX(-8px)", offset:.3, easing:"cubic-bezier(.5,0,.3,1)"},{transform:`translateX(${-g.W*1.15}px)`, offset:.75},{transform:`translateX(${-g.W*1.15}px)`}], {duration:2600, fill:"forwards"});
    // un filo di luce dalla fessura, poi la carta emerge dal buio
    mk(fx, "nlight", {left:(g.cx + cw/2 - 10)+"px", top:(g.cy - ch/2)+"px", height:ch+"px"}).animate([{opacity:0},{opacity:0, offset:.18},{opacity:.9, offset:.28},{opacity:0, offset:.5}], {duration:2600, fill:"forwards"});
    c.el.animate([{opacity:1, filter:"brightness(.1)"},{filter:"brightness(.15)", offset:.3},{filter:"brightness(.55)", offset:.7},{opacity:1, filter:"none"}], {duration:3000, easing:"ease-in"});
    setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "PARASITE · 2019", "t-para", tTop(g))); }, 2100);
  },
  // la lampadina della casella lampeggia in codice Morse, come i segnali dal bunker
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, kf: P => arc(P, 60, 1.1, -3),
    after: async (P, slot) => {
      const card = slot.querySelector(".card"), bulb = dp("pbulb page", P.cx - 11, P.y - 34, {}, [{opacity:0},{opacity:1, offset:.05},{opacity:1, offset:.95},{opacity:0}], {duration:3000});
      const strip = dp("pmorse page", P.cx - P.w*.7, P.y + P.h + 4, {width:(P.w*1.4)+"px"}, [{opacity:1},{opacity:1, offset:.9},{opacity:0}], {duration:3000});
      const seq = "··· ——— ···"; let t = 250;
      [...seq].forEach(s => { if (s === " ") { t += 300; return; } const on = s === "·" ? 140 : 420;
        setTimeout(() => { bulb.classList.add("on"); card.animate([{filter:"brightness(1.6)"},{filter:"brightness(1.6)"}], {duration:on}); strip.textContent += s; }, t);
        setTimeout(() => bulb.classList.remove("on"), t + on); t += on + 150; });
      await wait2(t + 300);
    } })
};

Object.assign(FXC.godzilla, {
  // vista dall'alto: l'ombra cresce sulla casella, la carta piomba giù come un piede e la terra si spacca a raggiera
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:2000,
    kf: P => [
      {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`, easing:"cubic-bezier(.3,.7,.4,1)"},
      {transform:"translate(0px,-20px) scale(2.3) rotate(-3deg)", offset:.4, easing:"ease-in-out"},
      {transform:"translate(0px,-26px) scale(2.4) rotate(2deg)", offset:.7, easing:"cubic-bezier(.9,0,1,.6)"},
      {transform:"translate(0px,0px) scale(.94) rotate(0deg)", offset:.82, easing:"cubic-bezier(.2,.9,.3,1)"},
      {transform:"translate(0px,0px) scale(1.02)", offset:.91},
      {transform:"translate(0px,0px) scale(1)"}],
    decorate: () => { const r = slot.firstElementChild.getBoundingClientRect(), w = r.width*1.5;
      dp("gshadow page", r.left + scrollX + r.width/2 - w/2, r.top + scrollY + r.height/2 - w*.75, {width:w+"px", height:(w*1.5)+"px"}, [{opacity:0, transform:"scale(1.8)"},{opacity:.35, transform:"scale(1.5)", offset:.4},{opacity:.6, transform:"scale(1.4)", offset:.7},{opacity:.85, transform:"scale(.75)", offset:.82},{opacity:0, transform:"scale(.75)"}], {duration:2000}); },
    hit:.82,
    onHit: P => { pageShake(20, 900);
      [...document.querySelectorAll(".slot")].forEach(o => { const b = o.getBoundingClientRect(), vx = (b.left + b.width/2 + scrollX) - P.cx, vy = (b.top + b.height/2 + scrollY) - P.cy, d = Math.hypot(vx, vy) || 1; if (d > 800 || d < 5) return; const m = Math.max(3, 30 - d/26);
        o.animate([{transform:"none"},{transform:`translate(${vx/d*m}px,${vy/d*m}px) rotate(${rnd(-5,5)}deg)`, offset:.15},{transform:`translate(${-vx/d*m*.3}px,${-vy/d*m*.3}px)`, offset:.45},{transform:"none"}], {duration:900, easing:"cubic-bezier(.2,.8,.3,1)"}); });
      const S2 = Math.max(P.w, P.h)*2.6;
      dp("crater page", P.cx - S2/2, P.cy - S2/2, {width:S2+"px", height:S2+"px"}, [{opacity:0, transform:"scale(.3)"},{opacity:1, transform:"scale(1)", offset:.12},{opacity:1, offset:.75},{opacity:0}], {duration:2300, easing:"ease-out"});
      const cr = dp("cracks2 page", P.cx - S2/2, P.cy - S2/2, {width:S2+"px", height:S2+"px"}, [{opacity:0, clipPath:"circle(10% at 50% 50%)"},{opacity:1, clipPath:"circle(60% at 50% 50%)", offset:.25},{opacity:1, offset:.75},{opacity:0}], {duration:2300, easing:"ease-out"});
      let path = ""; for (let k = 0; k < 11; k++) { let a = k/11*Math.PI*2 + rnd(-.2, .2), r = 20, x = 50, y = 50; path += `M${x} ${y}`; while (r < 48) { r += rnd(5, 10); a += rnd(-.3, .3); x = 50 + Math.cos(a)*r; y = 50 + Math.sin(a)*r; path += `L${x.toFixed(1)} ${y.toFixed(1)}`; } }
      for (let k = 0; k < 3; k++) { const rr = 24 + k*8; path += `M${50 + rr} 50` + Array.from({length:14}, (_, i) => { const a = (i + 1)/14*Math.PI*2, q = rr + rnd(-2, 2); return `L${(50 + Math.cos(a)*q).toFixed(1)} ${(50 + Math.sin(a)*q).toFixed(1)}`; }).join(""); }
      cr.innerHTML = `<svg viewBox="0 0 100 100"><path d="${path}"/></svg>`;
      [0, 160].forEach(d => dp("shock page", P.cx - S2/2, P.cy - S2/2, {width:S2+"px", height:S2+"px"}, [{transform:"scale(.15)", opacity:.9},{transform:"scale(1.25)", opacity:0}], {duration:900, delay:d, easing:"cubic-bezier(.1,.6,.3,1)"}));
      for (let k = 0; k < 18; k++) { const a = k/18*Math.PI*2 + rnd(-.15, .15), r = rnd(P.w*.9, P.w*1.6); dp("dust page", P.cx, P.cy, {width:"70px", height:"70px", zIndex:31}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.8},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(2.2)`, opacity:0}], {duration:1500, easing:"cubic-bezier(.1,.7,.3,1)"}); }
      for (let k = 0; k < 30; k++) { const a = rnd(0, Math.PI*2), r = rnd(P.w*.6, P.w*1.8), s = rnd(4, 11); dp("debris page", P.cx + Math.cos(a)*P.w*.4, P.cy + Math.sin(a)*P.h*.4, {width:s+"px", height:s+"px"}, [{transform:"translate(0,0) rotate(0) scale(1.6)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) rotate(${rnd(180,540)}deg) scale(1)`, opacity:1, offset:.7},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1)`, opacity:0}], {duration:rnd(1100, 1700), easing:"cubic-bezier(.1,.7,.3,1)"}); } },
    after: async (P, slot) => { cardTop(slot, 2200); await wait2(900); } })
});
/* ---------- correzioni: Dolce vita (fontana), Parasite (soldi e coltello), Godzilla in primo piano ---------- */
const KNIFE = `<svg viewBox="0 0 24 90" aria-hidden="true"><path d="M8 34L10 2q6 6 8 32z" fill="#d7dde2"/><path d="M10 2q6 6 8 32h-5z" fill="#aeb6bd"/><path d="M9 22q4 1 7 0l1 8q-4 3-8 1z" fill="#8a0a12" opacity=".9"/><path d="M11 12q2 0 3 2l-1 4q-2-1-2-6z" fill="#a3101a" opacity=".85"/><rect x="5" y="33" width="15" height="4" rx="1.5" fill="#333"/><rect x="7.5" y="37" width="10" height="38" rx="3" fill="#1d1d1d"/><circle cx="12.5" cy="45" r="1.2" fill="#888"/><circle cx="12.5" cy="58" r="1.2" fill="#888"/></svg>`;
const BUOY = `<svg viewBox="0 0 60 30" aria-hidden="true"><defs><clipPath id="buoyc"><ellipse cx="30" cy="15" rx="28" ry="11"/></clipPath><linearGradient id="buoys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs><g clip-path="url(#buoyc)"><rect width="60" height="30" fill="#e3202b"/><rect x="11" width="9" height="30" fill="#f7f7f2"/><rect x="40" width="9" height="30" fill="#f7f7f2"/><rect width="60" height="30" fill="url(#buoys)"/></g><ellipse cx="30" cy="10.5" rx="14" ry="3.6" fill="#2d6f9c"/><ellipse cx="30" cy="11.2" rx="13" ry="2.6" fill="#4b95c4"/><rect x="0" y="18" width="60" height="12" fill="rgba(110,190,225,.62)"/><path d="M2 18q7-2 14 0t14 0 14 0 14 0" stroke="rgba(255,255,255,.7)" stroke-width="1" fill="none"/></svg>`;

Object.assign(FXC.dolcevita, {
  // la fontana di notte: scogli di travertino, cascate che scendono nella vasca, cerchi sull'acqua
  reveal(c){
    const g = S.g, fx = fxStart("fx-dolce", "", ""), wl = g.cy + g.H*.42;
    mk(fx, "dolcebg");
    mk(fx, "trevirock", {top:(g.cy - g.H*.15)+"px", height:(wl - g.cy + g.H*.15)+"px"});
    [-1, -.62, .62, 1].forEach((p, k) => { const x = g.cx + p*(g.W*.5 + 22), w = 22 + (k % 3)*10, top = g.cy - g.H*(k % 2 ? .05 : .15);
      const cas = mk(fx, "cascade", {left:(x - w/2)+"px", top:top+"px", width:w+"px", height:(wl - top + 4)+"px"}); cas.animate([{backgroundPosition:"0 0, 0 0"},{backgroundPosition:"0 70px, 0 0"}], {duration:420 + k*60, iterations:Infinity, easing:"linear"});
      const foam = mk(fx, "foam", {left:(x - w*1.6)+"px", top:(wl - 6)+"px", width:(w*3.2)+"px"}); foam.animate([{transform:"scale(.9,.8)", opacity:.7},{transform:"scale(1.15,1.1)", opacity:1}], {duration:300 + k*40, iterations:Infinity, direction:"alternate"}); });
    const w = mk(fx, "dolcewater", {top:wl+"px"}); w.animate([{backgroundPosition:"0 0, 0 0"},{backgroundPosition:"80px 0, -60px 0"}], {duration:4000, iterations:Infinity, easing:"linear"});
    mk(fx, "travrim", {top:(wl + (g.vh - wl)*.62)+"px"});
    loopFx(fx, 260, () => { const x = rnd(5, 95), y = wl + rnd(8, (g.vh - wl)*.55), r = mk(fx, "ripple", {left:x+"%", top:y+"px"}); r.animate([{transform:"translate(-50%,-50%) scale(.2)", opacity:.8},{transform:"translate(-50%,-50%) scale(2.4)", opacity:0}], {duration:1600, easing:"ease-out", fill:"forwards"}).finished.then(() => r.remove()); });
    loopFx(fx, 120, () => { const s = mk(fx, "dolcedrop", {left:rnd(5, 95)+"%", top:(wl + rnd(4, (g.vh - wl)*.6))+"px"}); s.animate([{opacity:0, transform:"scale(.4)"},{opacity:1, transform:"scale(1)"},{opacity:0, transform:"scale(.4)"}], {duration:rnd(600, 1100), fill:"forwards"}).finished.then(() => s.remove()); });
    c.el.animate([{opacity:0, transform:`${c.t} translateY(20px)`, filter:"brightness(.4) grayscale(1)"},{opacity:1, transform:c.t, filter:"brightness(1) grayscale(.6)", offset:.6},{opacity:1, transform:c.t, filter:"none"}], {duration:2200, easing:"ease-out"});
    for (let k = 0; k < 9; k++) setTimeout(() => { if (!fx.isConnected) return; const side = k % 2 ? 1 : -1, x = g.cx + side*rnd(g.W*.55, g.vw*.45), y = g.cy + rnd(-g.H*.5, g.H*.3);
      const cam = mk(fx, "paparazzo", {left:x+"px", top:y+"px"}, `<i></i>`); cam.animate([{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.7},{opacity:0}], {duration:900, fill:"forwards"}).finished.then(() => cam.remove());
      mk(fx, "flashfx").animate([{opacity:.75},{opacity:0}], {duration:220, fill:"forwards"});
      c.el.animate([{filter:"brightness(1.9)"},{filter:"brightness(1)"}], {duration:260}); }, 900 + k*230 + rnd(0, 120));
    setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "La dolce vita · 1960", "t-dolce", tTop(g))); }, 1300);
  }
});

Object.assign(FXC.parasite, {
  // a sinistra le banconote volano via, a destra un coltello insanguinato cade a terra
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, kf: P => arc(P, 60, 1.1, -3),
    after: async (P, slot) => { cardTop(slot, 2700);
      for (let k = 0; k < 12; k++) { const sx = P.x + rnd(-6, P.w*.25), sy = P.y + rnd(P.h*.2, P.h*.85), tx = -rnd(P.w*.8, P.w*2), ty = -rnd(P.h*.5, P.h*1.3), r = rnd(-40, 40);
        dp("pnote page", sx, sy, {}, [{transform:"translate(0,0) rotate(0) rotateX(0)", opacity:0},{transform:`translate(${tx*.2}px,${ty*.1}px) rotate(${r*.4}deg) rotateX(60deg)`, opacity:1, offset:.15},{transform:`translate(${tx*.55}px,${ty*.5}px) rotate(${r}deg) rotateX(200deg)`, opacity:1, offset:.55},{transform:`translate(${tx}px,${ty}px) rotate(${r*1.6}deg) rotateX(360deg)`, opacity:0}], {duration:rnd(1600, 2300), delay:k*90, easing:"cubic-bezier(.3,.4,.5,1)"}); }
      const kw = Math.max(16, P.w*.16), kh = kw*90/24, gx = P.x + P.w + kw*.6, gy = P.y + P.h;
      const kn = dp("pknife page", gx, gy - kh, {width:kw+"px", height:kh+"px"}, [{transform:`translateY(${-P.h*.5}px) rotate(-20deg)`, opacity:0},{transform:`translateY(${-P.h*.45}px) rotate(10deg)`, opacity:1, offset:.08},{transform:"translateY(0) rotate(170deg)", offset:.45, easing:"cubic-bezier(.2,.8,.4,1)"},{transform:`translateY(${-kh*.25}px) rotate(205deg)`, offset:.55, easing:"cubic-bezier(.6,0,.9,.5)"},{transform:`translateY(${kh*.3}px) rotate(268deg)`, offset:.66},{transform:`translateY(${kh*.3}px) rotate(270deg)`, offset:.92},{transform:`translateY(${kh*.3}px) rotate(270deg)`, opacity:0}], {duration:2600, easing:"cubic-bezier(.5,0,.9,.6)"}); kn.innerHTML = KNIFE;
      setTimeout(() => { for (let k = 0; k < 6; k++) dp("pblood page", gx + rnd(-kh*.5, kh*.3), gy - rnd(0, 6), {width:rnd(5, 12)+"px", height:rnd(3, 6)+"px"}, [{opacity:0, transform:"scale(.2)"},{opacity:.9, transform:"scale(1)", offset:.15},{opacity:.9, offset:.85},{opacity:0}], {duration:1400}); pageShake(2, 200); }, 1180);
      await wait2(2500);
    } })
});

/* ---------- nuove mitiche e leggendarie ---------- */
THEMES.push("fx-luna", "fx-jazz", "fx-jp", "fx-pot", "fx-rash", "fx-west", "fx-et", "fx-lucc");
const MOONFACE = `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="mlg" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fbf7ea"/><stop offset=".7" stop-color="#cfc8b4"/><stop offset="1" stop-color="#8f8a7c"/></radialGradient></defs><circle cx="100" cy="100" r="96" fill="url(#mlg)"/><g fill="#a9a290" opacity=".55"><circle cx="58" cy="52" r="11"/><circle cx="148" cy="64" r="8"/><circle cx="136" cy="150" r="13"/><circle cx="48" cy="140" r="7"/><circle cx="96" cy="30" r="6"/></g><path d="M62 92q12-8 24 0" stroke="#5c5649" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M114 92q12-8 24 0" stroke="#5c5649" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M100 98l-6 24h10" stroke="#6e6758" stroke-width="3" fill="none"/><path d="M76 140q24 16 48 0" stroke="#5c5649" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`;
const CAPSULE = `<svg viewBox="0 0 60 24" aria-hidden="true"><path d="M4 4h34l18 8-18 8H4z" fill="#d9d4c4" stroke="#4a463c" stroke-width="2"/><rect x="10" y="7" width="6" height="10" rx="2" fill="#4a463c"/><path d="M38 4l18 8-18 8" fill="#bdb6a2"/></svg>`;
const FOOT = `<svg viewBox="0 0 100 110" aria-hidden="true"><g fill="#3d2c1c"><path d="M50 106c-16 0-26-12-24-26 2-12 12-22 24-22s22 10 24 22c2 14-8 26-24 26z"/><path d="M30 64L6 24c-3-6 4-12 9-7l26 34z"/><path d="M50 58L46 6c0-7 8-7 8 0l-4 52z"/><path d="M70 64l24-40c3-6-4-12-9-7L59 51z"/></g></svg>`;
const PRAM = `<svg viewBox="0 0 60 52" aria-hidden="true"><path d="M6 8q24-10 44 6v16H6z" fill="#2b2b2b"/><path d="M6 8q2 18 16 22" fill="none" stroke="#555" stroke-width="2"/><path d="M50 14l8-10" stroke="#2b2b2b" stroke-width="3"/><circle cx="14" cy="42" r="8" fill="none" stroke="#2b2b2b" stroke-width="3"/><circle cx="44" cy="42" r="8" fill="none" stroke="#2b2b2b" stroke-width="3"/></svg>`;
const DISC = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#141414"/>${[40,34,28,22].map(r => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#2c2c2c" stroke-width="1"/>`).join("")}<circle cx="50" cy="50" r="14" fill="#b8312f"/><circle cx="50" cy="50" r="2.5" fill="#eee"/><path d="M20 30q10-14 26-16" stroke="rgba(255,255,255,.25)" stroke-width="3" fill="none"/></svg>`;
const HORN = `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M20 100L58 62" stroke="#6b4a22" stroke-width="6"/><path d="M58 62Q70 20 116 6Q104 52 64 70z" fill="#c99a3c" stroke="#7a5a24" stroke-width="2"/><ellipse cx="110" cy="14" rx="10" ry="16" transform="rotate(40 110 14)" fill="#2a1d0c" opacity=".55"/><rect x="4" y="96" width="44" height="18" rx="3" fill="#5a3a1a"/></svg>`;
const TRAIN = `<svg viewBox="0 0 300 60" aria-hidden="true"><g fill="#1a120c"><rect x="0" y="22" width="70" height="26"/><rect x="10" y="8" width="16" height="16"/><path d="M70 30h20v18H70z"/><rect x="96" y="20" width="60" height="28"/><rect x="162" y="20" width="60" height="28"/><rect x="228" y="20" width="60" height="28"/></g><g fill="#1a120c">${[14,46,110,140,176,206,242,272].map(x => `<circle cx="${x}" cy="50" r="7"/>`).join("")}</g></svg>`;
const FLOWER2 = `<svg viewBox="0 0 30 50" aria-hidden="true"><path d="M15 20v30" stroke="#3d6b2a" stroke-width="2.4"/><path d="M15 36q-8-4-12 0 6 4 12 0z" fill="#4a7a35"/><g fill="#e6b13a">${[0,30,60,90,120,150,180,210,240,270,300,330].map(a => `<ellipse cx="15" cy="7" rx="2.6" ry="7" transform="rotate(${a} 15 14)"/>`).join("")}</g><circle cx="15" cy="14" r="3.5" fill="#b8741c"/></svg>`;

Object.assign(FXC, {
  // Viaggio nella Luna: il cannone spara la navicella che si pianta nell'occhio della Luna
  viaggioluna: {
    hold: 3300,
    reveal(c){
      const g = S.g, fx = fxStart("fx-luna", "", ""); grain(fx, .2); scratches(fx);
      mk(fx, "lunabg");
      for (let k = 0; k < 26; k++) { const s = mk(fx, "lstar", {left:rnd(2, 98)+"%", top:rnd(2, 60)+"%", fontSize:rnd(8, 18)+"px"}, "✦"); s.animate([{opacity:.2},{opacity:1}], {duration:rnd(500, 1200), iterations:Infinity, direction:"alternate", delay:rnd(0, 600)}); }
      const ms = Math.min(g.vw*.7, g.W*1.5), moon = mk(fx, "lmoon", {left:(g.cx - ms/2)+"px", top:(g.cy - ms/2)+"px", width:ms+"px", height:ms+"px"}, MOONFACE);
      moon.animate([{transform:"scale(.25) translateY(-60%)", opacity:0},{transform:"scale(.35) translateY(-60%)", opacity:1, offset:.2},{transform:"scale(1) translateY(0)", opacity:1, offset:.55},{transform:"scale(1.25)", opacity:1, offset:.62},{transform:"scale(1.3)", opacity:0}], {duration:2600, easing:"ease-in-out", fill:"forwards"});
      // la navicella parte dal basso, vola e si conficca nell'occhio
      const cw = ms*.28, cap = mk(fx, "lcap", {left:(g.cx - cw/2)+"px", top:(g.cy - cw*.2)+"px", width:cw+"px"}, CAPSULE);
      cap.animate([{transform:`translate(${-g.vw*.5}px,${g.vh*.5}px) rotate(-35deg) scale(.6)`, opacity:0},{opacity:1, offset:.1},{transform:`translate(${-ms*.16}px,${-ms*.1}px) rotate(-30deg) scale(1)`, opacity:1, offset:.5},{transform:`translate(${-ms*.16}px,${-ms*.1}px) rotate(-30deg) scale(1.2)`, opacity:1, offset:.6},{transform:`translate(${-ms*.16}px,${-ms*.1}px) rotate(-30deg) scale(1.4)`, opacity:0}], {duration:2600, easing:"ease-in", fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return; pageShake(6, 300); for (let k = 0; k < 18; k++) { const a = rnd(0, Math.PI*2), r = rnd(30, 120), s = mk(fx, "lstar", {left:(g.cx - ms*.1)+"px", top:(g.cy - ms*.08)+"px", fontSize:rnd(10, 20)+"px"}, "✦"); s.animate([{transform:"translate(0,0) scale(.3)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1)`, opacity:0}], {duration:900, easing:"ease-out", fill:"forwards"}); } }, 1300);
      c.el.animate([{opacity:0, transform:`${c.t} scale(.6)`, filter:"grayscale(1) contrast(1.3)"},{opacity:0, offset:.55},{opacity:1, transform:`${c.t} scale(1.03)`, filter:"grayscale(1) contrast(1.3)", offset:.75},{opacity:1, transform:c.t, filter:"grayscale(.4)", offset:.88},{opacity:1, transform:c.t, filter:"none"}], {duration:3000, easing:"ease-out"});
      setTimeout(() => { if (fx.isConnected) { const t = ttl(fx, "Le Voyage dans la Lune · 1902", "t-luna", tTop(g)); t.animate([{opacity:0},{opacity:1}], {duration:500, fill:"both"}); } }, 2100);
    },
    // la carta parte come la navicella, con la scia di fumo, e atterra tra le stelle di Méliès
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300, ease:"cubic-bezier(.5,0,.7,.4)", every:45,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.5}px,${P.dy*.5 - 120}px) scale(.8) rotate(-20deg)`, offset:.5},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
      trail: (x, y, w) => { const s = rnd(14, 26); dp("lsmoke page", x - s/2, y + w*.4, {width:s+"px", height:s+"px"}, [{transform:"scale(.4)", opacity:.8},{transform:"scale(1.8)", opacity:0}], {duration:700}); },
      onHit: P => { pageShake(4, 250); for (let k = 0; k < 14; k++) { const a = rnd(0, Math.PI*2), r = rnd(P.w*.5, P.w*1.1); const s = dp("lstar page", P.cx, P.cy, {fontSize:rnd(12, 22)+"px"}, [{transform:"translate(-50%,-50%) scale(.2)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(1)`, opacity:1, offset:.6},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(1)`, opacity:0}], {duration:1300, easing:"ease-out"}); s.textContent = "✦"; }
        dp("lpuff page", P.cx - P.w*.8, P.cy - P.w*.8, {width:(P.w*1.6)+"px", height:(P.w*1.6)+"px"}, [{transform:"scale(.3)", opacity:.9},{transform:"scale(1.3)", opacity:0}], {duration:900}); }, hit:.95,
      after: async (P, slot) => { slot.querySelector(".card")?.animate([{filter:"grayscale(1) contrast(1.3)"},{filter:"grayscale(1) contrast(1.3)", offset:.4},{filter:"none"}], {duration:1100}); await wait2(1000); } })
  },
  // Il cantante di jazz: la sala del muto, la didascalia, poi il disco Vitaphone gira e il suono esce dallo schermo
  jazzsinger: {
    hold: 3300,
    reveal(c){
      const g = S.g, fx = fxStart("fx-jazz", "", ""); grain(fx, .16);
      mk(fx, "jazzbg");
      const card = over(fx, "intertitle", {left:(g.cx - g.W*.6)+"px", top:(g.cy - g.H*.25)+"px", width:(g.W*1.2)+"px", height:(g.H*.5)+"px", zIndex:59}, `<span>…ma quella sera,<br>per la prima volta,<br>il cinema parlò.</span>`);
      card.animate([{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.8},{opacity:0}], {duration:1700, fill:"forwards"}).finished.then(() => card.remove());
      const ds = g.W*.8, disc = mk(fx, "jdisc", {left:(g.cx - ds/2)+"px", top:(g.cy + g.H*.5 - ds*.35)+"px", width:ds+"px", height:ds+"px"}, DISC);
      disc.animate([{opacity:0, transform:"scale(.6) rotate(0deg)"},{opacity:0, transform:"scale(.6) rotate(0deg)", offset:.4},{opacity:1, transform:"scale(1) rotate(400deg)", offset:.7},{opacity:1, transform:"scale(1) rotate(900deg)"}], {duration:3200, easing:"linear", fill:"forwards"});
      const hs = g.W*.7, horn = mk(fx, "jhorn", {left:(g.cx + g.W*.3)+"px", top:(g.cy - g.H*.75)+"px", width:hs+"px", height:hs+"px"}, HORN);
      horn.animate([{opacity:0, transform:"translateX(40px)"},{opacity:0, offset:.45},{opacity:1, transform:"none", offset:.65},{opacity:1, transform:"none"}], {duration:3200, fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return;
        loopFx(fx, 380, () => { const w = mk(fx, "jwave", {left:(g.cx - g.W*.5)+"px", top:(g.cy - g.W*.5)+"px", width:g.W+"px", height:g.W+"px"}); w.animate([{transform:"scale(.6)", opacity:.8},{transform:"scale(2.3)", opacity:0}], {duration:1500, easing:"ease-out", fill:"forwards"}).finished.then(() => w.remove()); });
        loopFx(fx, 240, () => { const n = mk(fx, "note", {left:(g.cx + rnd(-g.W*.8, g.W*.8))+"px", top:(g.cy + g.H*.4)+"px", fontSize:rnd(22, 36)+"px", color:"#f2d27a"}); n.textContent = NOTES[Math.random()*4 | 0]; n.animate([{transform:"translateY(0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-40, 40)}px,${-rnd(140, 260)}px) rotate(${rnd(-30, 30)}deg)`, opacity:0}], {duration:1800, easing:"ease-out", fill:"forwards"}).finished.then(() => n.remove()); });
        fadeIn(ttl(fx, "«Non avete ancora sentito niente!»", "t-jazz", tTop(g)));
      }, 1500);
      c.el.animate([{opacity:0, filter:"grayscale(1) sepia(.5)"},{opacity:0, offset:.45},{opacity:1, filter:"grayscale(1) sepia(.5)", offset:.6},{opacity:1, filter:"none"}], {duration:2800});
      setTimeout(() => { if (fx.isConnected) c.el.animate([{transform:c.t},{transform:`${c.t} scale(1.03)`},{transform:c.t}], {duration:380, iterations:4}); }, 1600);
    },
    // la carta vola tra le note e quando si incolla la casella "suona": onde sonore e un piccolo disco che gira
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, every:110, kf: P => arc(P, 80, 1.12, -4),
      trail: (x, y) => { const n = dp("note page", x + rnd(-20, 20), y, {fontSize:rnd(18, 28)+"px", color:"#c9a24a"}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-30,30)}px,-70px) rotate(${rnd(-20,20)}deg)`, opacity:0}], {duration:1100}); n.textContent = NOTES[Math.random()*4 | 0]; },
      after: async (P, slot) => { const ds = P.w*.55, d = dp("jdisc page", P.cx - ds/2, P.y + P.h - ds*.45, {width:ds+"px", height:ds+"px"}, [{transform:"scale(.3) rotate(0deg)", opacity:0},{transform:"scale(1) rotate(300deg)", opacity:1, offset:.2},{transform:"scale(1) rotate(1100deg)", opacity:1, offset:.85},{transform:"scale(.6) rotate(1300deg)", opacity:0}], {duration:2000, easing:"linear"}); d.innerHTML = DISC;
        for (let k = 0; k < 4; k++) dp("jwave page", P.cx - P.w*.6, P.cy - P.w*.6, {width:(P.w*1.2)+"px", height:(P.w*1.2)+"px"}, [{transform:"scale(.6)", opacity:.8},{transform:"scale(1.8)", opacity:0}], {duration:1100, delay:200 + k*300, easing:"ease-out"});
        slot.querySelector(".card")?.animate([{transform:"none"},{transform:"scale(1.04)"},{transform:"none"}], {duration:300, iterations:4, delay:200});
        await wait2(1700); } })
  },
  // Jurassic Park: i cancelli del parco si aprono sulla carta e il nome cala dall'alto come un'insegna
  jurassic: {
    hold: 3300,
    reveal(c){
      const g = S.g, fx = fxStart("fx-jp", "", "");
      mk(fx, "jpbg"); loopFx(fx, 160, () => { const l = mk(fx, "jpleaf", {left:rnd(0, 100)+"%", top:"-20px"}); l.animate([{transform:"translate(0,0) rotate(0)", opacity:.9},{transform:`translate(${rnd(-60, 60)}px,${g.vh + 40}px) rotate(${rnd(-300, 300)}deg)`, opacity:.9}], {duration:rnd(2600, 3800), easing:"linear", fill:"forwards"}).finished.then(() => l.remove()); });
      const gw = g.W*.62, gh = g.H*1.25, top = g.cy - gh*.55;
      [-1, 1].forEach(s => mk(fx, "jptorch", {left:(g.cx + s*(gw + 14) - 9)+"px", top:(top - 30)+"px", height:(gh + 30)+"px"}, `<i></i>`));
      mk(fx, "jparch", {left:(g.cx - gw - 30)+"px", top:(top - 40)+"px", width:(gw*2 + 60)+"px"});
      const L = over(fx, "jpgate l", {left:(g.cx - gw)+"px", top:top+"px", width:gw+"px", height:gh+"px", zIndex:57}), R = over(fx, "jpgate r", {left:g.cx+"px", top:top+"px", width:gw+"px", height:gh+"px", zIndex:57});
      [L, R].forEach((d, k) => d.animate([{transform:"perspective(900px) rotateY(0deg)"},{transform:"perspective(900px) rotateY(0deg)", offset:.3},{transform:`perspective(900px) rotateY(${k ? 95 : -95}deg)`}], {duration:2400, easing:"cubic-bezier(.5,0,.3,1)", fill:"forwards"}));
      setTimeout(() => pageShake(3, 200), 700); setTimeout(() => pageShake(5, 260), 1600);
      c.el.animate([{opacity:1, filter:"brightness(.35)", transform:`${c.t} scale(.94)`},{filter:"brightness(.35)", transform:`${c.t} scale(.94)`, offset:.35},{opacity:1, filter:"none", transform:c.t}], {duration:2500, easing:"ease-out"});
      setTimeout(() => { if (!fx.isConnected) return; const t = ttl(fx, "JURASSIC PARK", "t-jp", tTop(g) - 6);
        t.animate([{transform:"translateY(-180px) rotate(-6deg)"},{transform:"translateY(10px) rotate(2deg)", offset:.6},{transform:"translateY(-4px) rotate(-1deg)", offset:.8},{transform:"translateY(0) rotate(0)"}], {duration:900, easing:"cubic-bezier(.3,1.3,.5,1)", fill:"both"}); setTimeout(() => pageShake(4, 200), 520); }, 2000);
    },
    // la carta piomba nella casella come una zampata e lascia un'impronta a tre dita
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1600,
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, easing:"cubic-bezier(.3,.7,.4,1)"},{transform:"translate(0px,-40px) scale(1.8) rotate(-4deg)", offset:.5},{transform:"translate(0px,-44px) scale(1.85) rotate(-3deg)", offset:.72, easing:"cubic-bezier(.9,0,1,.6)"},{transform:"translate(0px,0px) scale(.95)", offset:.84},{transform:"translate(0px,0px) scale(1)"}],
      hit:.84,
      onHit: P => { pageShake(14, 600); const fw = Math.max(P.w, P.h)*1.6;
        dp("jpfoot page", P.cx - fw/2, P.cy - fw*.6, {width:fw+"px", height:(fw*1.17)+"px"}, [{transform:"scale(1.2)", opacity:0},{transform:"scale(1)", opacity:.92, offset:.08},{opacity:.92, offset:.8},{opacity:0}], {duration:2400}).innerHTML = TREX;
        for (let k = 0; k < 16; k++) { const a = rnd(0, Math.PI*2), r = rnd(P.w*.6, P.w*1.3); dp("dust page", P.cx, P.cy + P.h*.3, {width:"50px", height:"50px"}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.7},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r*.5}px)) scale(2)`, opacity:0}], {duration:1300, easing:"ease-out"}); } },
      after: async (P, slot) => { cardTop(slot, 2000); await wait2(1300); } })
  },
  // La corazzata Potëmkin: la scalinata di Odessa, la carrozzina che scende, la bandiera rossa colorata a mano
  potemkin: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-pot", "", ""); grain(fx, .2); scratches(fx);
      mk(fx, "potsteps");
      // montaggio: stacchi rapidi di luce come tagli di pellicola
      [300, 520, 700, 860].forEach(t => setTimeout(() => { if (fx.isConnected) mk(fx, "flashfx").animate([{opacity:.5},{opacity:0}], {duration:120, fill:"forwards"}); }, t));
      const pw = g.W*.38, pr = mk(fx, "pram", {left:(g.cx - g.W*.9)+"px", top:(g.cy - g.H*.7)+"px", width:pw+"px"}, PRAM);
      pr.animate(Array.from({length:9}, (_, i) => ({transform:`translate(${i*g.W*.22}px,${i*g.H*.17 + (i % 2 ? -6 : 0)}px) rotate(${i % 2 ? -6 : 4}deg)`, opacity: i > 7 ? 0 : 1})), {duration:2200, easing:"linear", fill:"forwards"});
      for (let k = 0; k < 10; k++) { const s = mk(fx, "potsoldier", {left:(g.cx - g.vw*.6 + k*28)+"px", top:(g.cy - g.H*.9 - k*6)+"px"}); s.animate([{transform:"translate(0,0)"},{transform:`translate(${g.W*.5}px,${g.H*.4}px)`}], {duration:3000, easing:"steps(10)", fill:"forwards"}); }
      c.el.animate([{opacity:0, filter:"grayscale(1) contrast(1.5)", transform:`${c.t} translateY(-30px)`},{opacity:0, offset:.3},{opacity:1, filter:"grayscale(1) contrast(1.5)", transform:c.t, offset:.5},{opacity:1, filter:"grayscale(1) contrast(1.3)", offset:.75},{opacity:1, filter:"none", transform:c.t}], {duration:2800});
      setTimeout(() => { if (!fx.isConnected) return; const fl = mk(fx, "redflag", {left:(g.cx - g.W*.5 - 10)+"px", top:(tTop(g) - 14)+"px"}, `<i></i>`); fl.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}], {duration:500, easing:"ease-out", fill:"both"});
        fadeIn(ttl(fx, "La corazzata Potëmkin · 1925", "t-pot", tTop(g) + 26), 200); }, 1900);
    },
    // la carta scende i gradini sobbalzando come la carrozzina, poi la bandiera rossa sventola sopra la casella
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, ease:"linear",
      kf: P => { const fr = [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`}], n = 6; for (let i = 1; i <= n; i++) { const t = i/n; fr.push({transform:`translate(${P.dx*(1 - t) - 14}px,${P.dy*(1 - t) - 20}px) scale(${P.s0 + (1 - P.s0)*t}) rotate(${i % 2 ? -5 : 5}deg)`, offset:(i - .5)/n*.95}); fr.push({transform:`translate(${P.dx*(1 - t)}px,${P.dy*(1 - t)}px) scale(${P.s0 + (1 - P.s0)*t}) rotate(0deg)`, offset:i/n*.95}); } fr.push({transform:"translate(0px,0px) scale(1)"}); return fr; },
      after: async (P, slot) => { slot.querySelector(".card")?.animate([{filter:"grayscale(1) contrast(1.4)"},{filter:"grayscale(1) contrast(1.4)", offset:.5},{filter:"none"}], {duration:1400});
        dp("redflag page", P.cx - 14, P.y - 44, {}, [{transform:"scaleY(0)", opacity:1},{transform:"scaleY(1)", opacity:1, offset:.2},{opacity:1, offset:.85},{opacity:0}], {duration:1800}).innerHTML = "<i></i>";
        await wait2(1600); } })
  },
  // Rashomon: la pioggia sulla porta in rovina, quattro versioni della stessa carta che si contraddicono e poi coincidono
  rashomon: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-rash", "", ""); grain(fx, .14);
      mk(fx, "rashplain");
      rainFx(fx, {n:260, angle:2, speed:22, len:30, color:"220,225,230", ground:.96, splash:false});
      const offs = [[-1, -1], [1, -1], [-1, 1], [1, 1]], cols = ["sepia(1)", "grayscale(1) brightness(1.3)", "grayscale(1) contrast(1.6)", "grayscale(1) brightness(.7)"];
      offs.forEach(([x, y], k) => { const gh = over(fx, "ghostcard2", {left:(g.cx - g.W/2)+"px", top:(g.cy - g.H/2)+"px", width:g.W+"px", height:g.H+"px", zIndex:56}, c.el.querySelector(".face .card")?.outerHTML || "");
        gh.style.filter = cols[k]; gh.animate([{transform:"translate(0,0)", opacity:0},{transform:`translate(${x*g.W*.28}px,${y*g.H*.1}px) rotate(${x*6}deg)`, opacity:.85, offset:.25},{transform:`translate(${x*g.W*.28}px,${y*g.H*.1}px) rotate(${x*6}deg)`, opacity:.85, offset:.6},{transform:"translate(0,0) rotate(0)", opacity:0}], {duration:2600, delay:200 + k*120, easing:"ease-in-out", fill:"forwards"}); });
      c.el.animate([{opacity:0},{opacity:0, offset:.55},{opacity:1, filter:"grayscale(1)", offset:.8},{opacity:1, filter:"none"}], {duration:3000});
      setTimeout(() => { if (!fx.isConnected) return; const t = ttl(fx, "", "t-rash", tTop(g)); typeText(t, "Rashōmon · 1950", 60); }, 1500);
    },
    // quattro copie arrivano da quattro direzioni e si fondono nella casella sotto la pioggia
    async insert(f, ti, slot){
      const r = slot.firstElementChild.getBoundingClientRect(), x = r.left + scrollX, y = r.top + scrollY, src = ti.querySelector(".card")?.outerHTML || "";
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([dx, dy], k) => { const gh = dp("ghostcard2 page", x, y, {width:r.width+"px", height:r.height+"px"}, [{transform:`translate(${dx*r.width*1.2}px,${dy*r.height*.8}px) rotate(${dx*12}deg)`, opacity:0},{opacity:.7, offset:.3},{transform:"translate(0,0) rotate(0)", opacity:.7, offset:.85},{transform:"translate(0,0)", opacity:0}], {duration:1200, delay:k*90, easing:"cubic-bezier(.4,0,.2,1)"}); gh.innerHTML = src; gh.style.filter = ["sepia(1)", "grayscale(1)", "grayscale(1) contrast(1.6)", "brightness(.7) grayscale(1)"][k]; });
      await wait2(700);
      await flyIn(f, ti, slot, {dur:800, kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, opacity:0},{transform:"translate(0px,0px) scale(1.05)", opacity:0, offset:.5},{transform:"translate(0px,0px) scale(1)", opacity:1}],
        after: async (P, slot) => { slot.querySelector(".card")?.animate([{filter:"grayscale(1)"},{filter:"none"}], {duration:900}); await wait2(800); } });
    }
  },
  // C'era una volta il West: il deserto al tramonto, il treno che passa, il formato panoramico che si stringe sugli occhi
  west: {
    hold: 3500,
    reveal(c){
      const g = S.g, fx = fxStart("fx-west", "", "");
      mk(fx, "westbg"); mk(fx, "westsun", {left:(g.cx - g.W*.5)+"px", top:(g.cy - g.H*.2)+"px", width:g.W+"px", height:g.W+"px"});
      mk(fx, "westland", {}, `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="wgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c47a3c"/><stop offset=".5" stop-color="#9c4e20"/><stop offset="1" stop-color="#6a2e10"/></linearGradient><linearGradient id="wm1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a3e1c"/><stop offset=".55" stop-color="#b85a28"/><stop offset="1" stop-color="#6a2a10"/></linearGradient><linearGradient id="wm2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a2410"/><stop offset=".5" stop-color="#8a3a18"/><stop offset="1" stop-color="#3e1808"/></linearGradient></defs><path d="M0 128 L20 120 L40 124 L70 112 L95 118 L130 108 L160 116 L200 110 L240 118 L270 106 L300 114 L340 104 L370 112 L400 108 V140 H0Z" fill="#c9845a" opacity=".55"/><path d="M22 132 L34 126 L38 92 L40 86 L62 86 L64 92 L68 126 L84 134 Z" fill="url(#wm1)"/><path d="M38 92 L40 86 L62 86 L64 92Z" fill="#d07a44"/><path d="M110 134 L122 128 L124 104 L132 100 L136 70 L144 70 L146 100 L156 104 L158 128 L172 136 Z" fill="url(#wm1)"/><path d="M136 70 L144 70 L145 76 L135 76Z" fill="#d07a44"/><path d="M250 136 L268 128 L272 96 L276 90 L318 90 L322 96 L326 128 L346 138 Z" fill="url(#wm2)"/><path d="M276 90 L318 90 L320 96 L274 96Z" fill="#b8642c"/><path d="M356 136 L364 130 L366 108 L372 104 L380 104 L384 108 L386 130 L396 138 Z" fill="url(#wm2)"/><path d="M0 132 Q100 128 200 132 T400 130 V200 H0Z" fill="url(#wgr)"/><path d="M188 132 L120 200 M212 132 L280 200" stroke="#3a2210" stroke-width="2" fill="none"/><path d="M186.0 134.0 H214.0" stroke="#4a2c14" stroke-width="0.67"/><path d="M183.0 137.0 H217.0" stroke="#4a2c14" stroke-width="0.77"/><path d="M179.0 141.0 H221.0" stroke="#4a2c14" stroke-width="0.90"/><path d="M174.0 146.0 H226.0" stroke="#4a2c14" stroke-width="1.07"/><path d="M168.0 152.0 H232.0" stroke="#4a2c14" stroke-width="1.27"/><path d="M161.0 159.0 H239.0" stroke="#4a2c14" stroke-width="1.50"/><path d="M153.0 167.0 H247.0" stroke="#4a2c14" stroke-width="1.77"/><path d="M144.0 176.0 H256.0" stroke="#4a2c14" stroke-width="2.07"/><path d="M134.0 186.0 H266.0" stroke="#4a2c14" stroke-width="2.40"/><path d="M123.0 197.0 H277.0" stroke="#4a2c14" stroke-width="2.77"/><ellipse cx="126" cy="163" rx="3.8" ry="1.9" fill="#3e2a12" opacity=".75"/><ellipse cx="92" cy="170" rx="4.4" ry="2.1" fill="#3e2a12" opacity=".75"/><ellipse cx="116" cy="195" rx="6.1" ry="3.0" fill="#3e2a12" opacity=".75"/><ellipse cx="28" cy="164" rx="3.9" ry="1.9" fill="#3e2a12" opacity=".75"/><ellipse cx="307" cy="167" rx="4.1" ry="2.0" fill="#3e2a12" opacity=".75"/><ellipse cx="160" cy="172" rx="4.5" ry="2.2" fill="#3e2a12" opacity=".75"/><ellipse cx="339" cy="145" rx="2.5" ry="1.3" fill="#3e2a12" opacity=".75"/><ellipse cx="155" cy="167" rx="4.1" ry="2.0" fill="#3e2a12" opacity=".75"/><ellipse cx="383" cy="175" rx="4.7" ry="2.3" fill="#3e2a12" opacity=".75"/><ellipse cx="339" cy="186" rx="5.5" ry="2.7" fill="#3e2a12" opacity=".75"/><ellipse cx="0" cy="138" rx="2.1" ry="1.1" fill="#3e2a12" opacity=".75"/><ellipse cx="84" cy="153" rx="3.1" ry="1.6" fill="#3e2a12" opacity=".75"/><ellipse cx="364" cy="138" rx="2.1" ry="1.1" fill="#3e2a12" opacity=".75"/><ellipse cx="188" cy="187" rx="5.6" ry="2.7" fill="#3e2a12" opacity=".75"/><ellipse cx="392" cy="179" rx="5.0" ry="2.4" fill="#3e2a12" opacity=".75"/><ellipse cx="159" cy="135" rx="1.8" ry="1.0" fill="#3e2a12" opacity=".75"/><ellipse cx="29" cy="199" rx="6.4" ry="3.1" fill="#3e2a12" opacity=".75"/><ellipse cx="252" cy="198" rx="6.3" ry="3.1" fill="#3e2a12" opacity=".75"/><ellipse cx="311" cy="176" rx="4.8" ry="2.3" fill="#3e2a12" opacity=".75"/><ellipse cx="108" cy="174" rx="4.6" ry="2.3" fill="#3e2a12" opacity=".75"/><ellipse cx="35" cy="143" rx="2.4" ry="1.2" fill="#3e2a12" opacity=".75"/><ellipse cx="133" cy="133" rx="1.7" ry="0.9" fill="#3e2a12" opacity=".75"/><ellipse cx="386" cy="168" rx="4.2" ry="2.1" fill="#3e2a12" opacity=".75"/><ellipse cx="303" cy="136" rx="1.9" ry="1.0" fill="#3e2a12" opacity=".75"/><ellipse cx="47" cy="145" rx="2.6" ry="1.3" fill="#3e2a12" opacity=".75"/><ellipse cx="99" cy="148" rx="2.8" ry="1.4" fill="#3e2a12" opacity=".75"/><ellipse cx="40" cy="134" rx="1.8" ry="0.9" fill="#3e2a12" opacity=".75"/><ellipse cx="24" cy="164" rx="3.9" ry="1.9" fill="#3e2a12" opacity=".75"/><ellipse cx="319" cy="162" rx="3.8" ry="1.9" fill="#3e2a12" opacity=".75"/><ellipse cx="71" cy="189" rx="5.7" ry="2.8" fill="#3e2a12" opacity=".75"/><ellipse cx="224" cy="167" rx="4.2" ry="2.0" fill="#3e2a12" opacity=".75"/><ellipse cx="179" cy="176" rx="4.8" ry="2.3" fill="#3e2a12" opacity=".75"/><ellipse cx="76" cy="166" rx="4.1" ry="2.0" fill="#3e2a12" opacity=".75"/><ellipse cx="293" cy="177" rx="4.9" ry="2.4" fill="#3e2a12" opacity=".75"/><ellipse cx="52" cy="163" rx="3.9" ry="1.9" fill="#3e2a12" opacity=".75"/><ellipse cx="257" cy="151" rx="3.0" ry="1.5" fill="#3e2a12" opacity=".75"/><ellipse cx="47" cy="200" rx="6.5" ry="3.1" fill="#3e2a12" opacity=".75"/><ellipse cx="168" cy="200" rx="6.5" ry="3.1" fill="#3e2a12" opacity=".75"/><ellipse cx="85" cy="189" rx="5.7" ry="2.8" fill="#3e2a12" opacity=".75"/><ellipse cx="108" cy="180" rx="5.1" ry="2.5" fill="#3e2a12" opacity=".75"/><path d="M388 190 l2 5 l2 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M122 194 l12 3 l-10 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M84 170 l-2 2 l-6 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M342 182 l2 3 l-3 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M40 199 l13 5 l4 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M85 163 l-10 2 l-10 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M309 166 l6 6 l-10 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M119 154 l-0 5 l-4 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M36 179 l-12 4 l5 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M97 180 l7 5 l6 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M149 173 l-4 5 l8 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M384 174 l-2 5 l7 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M230 193 l3 4 l2 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M73 158 l-12 5 l10 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M363 191 l6 4 l5 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M100 159 l-2 5 l-8 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M296 197 l-13 4 l-0 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M79 198 l6 4 l2 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M353 180 l-7 2 l-4 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M169 155 l-8 3 l8 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M15 198 l-2 6 l-3 3" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M95 185 l-8 4 l6 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M103 191 l11 4 l2 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M239 165 l-10 4 l7 4" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M70 186 l6 6 l-4 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/><path d="M28 161 l-1 3 l-6 2" stroke="#6a3612" stroke-width=".6" fill="none" opacity=".6"/></svg>`);
      const lsc = Math.max(g.vw/400, g.vh*.46/200), hz = g.vh - 68*lsc, tw = Math.min(g.vw*.9, 520), tr = mk(fx, "westtrain", {left:"0", top:(hz - tw*.2 + 2)+"px", width:tw+"px"}, TRAIN);
      tr.animate([{transform:`translateX(${g.vw}px)`},{transform:`translateX(${-tw}px)`}], {duration:2600, easing:"linear", fill:"forwards"});
      loopFx(fx, 90, () => { const p = mk(fx, "wsmoke", {left:rnd(0, 100)+"%", top:(hz - tw*.2)+"px"}); p.animate([{transform:"scale(.5)", opacity:.5},{transform:`translate(${-rnd(20, 60)}px,${-rnd(60, 140)}px) scale(2.5)`, opacity:0}], {duration:1600, fill:"forwards"}).finished.then(() => p.remove()); });
      const tb = mk(fx, "tumble", {left:"0", top:(hz + 26*lsc)+"px"}); tb.animate([{transform:`translateX(-60px) rotate(0)`},{transform:`translateX(${g.vw + 60}px) rotate(1080deg)`}], {duration:3200, delay:400, fill:"both"});
      // le bande nere si chiudono: prima panoramica, poi primissimo piano
      const ar = area.getBoundingClientRect(), cr = c.el.getBoundingClientRect(), ccy = (cr.height ? cr.top - ar.top + cr.height/2 : g.cy), AH = ar.height || g.vh;
      const gap = Math.max(50, g.H*.15), bt = over(fx, "lbox t", {zIndex:58}), bb = over(fx, "lbox b", {zIndex:58, top:(ccy + gap/2)+"px", bottom:"auto", height:"3000px", transform:"translateY(3000px)"});
      const sc = AH*.13, d1 = ccy - gap/2, b1 = AH - sc - (ccy + gap/2);
      bt.animate([{height:"0px"},{height:sc+"px", offset:.25},{height:sc+"px", offset:.45},{height:d1+"px", offset:.58},{height:d1+"px", offset:.84},{height:"0px"}], {duration:3200, easing:"ease-in-out", fill:"forwards"});
      bb.animate([{transform:"translateY(3000px)"},{transform:`translateY(${b1}px)`, offset:.25},{transform:`translateY(${b1}px)`, offset:.45},{transform:"translateY(0px)", offset:.58},{transform:"translateY(0px)", offset:.84},{transform:"translateY(3000px)"}], {duration:3200, easing:"ease-in-out", fill:"forwards"});
      const Wl = c.el.offsetWidth || g.W, Hl = c.el.offsetHeight || g.H, zs = 2, ex = (.575 - .5)*Wl, ey = (.126 - .5)*Hl, zz = zs*1.04;
      c.el.animate([{opacity:0, transform:`${c.t} scale(.9)`, filter:"sepia(.8)"},{opacity:1, transform:c.t, filter:"sepia(.8)", offset:.42},{opacity:1, transform:`${c.t} translate(${-ex*zs}px,${-ey*zs}px) scale(${zs})`, filter:"sepia(.4) contrast(1.15)", offset:.58},{opacity:1, transform:`${c.t} translate(${-ex*zz}px,${-ey*zz}px) scale(${zz})`, filter:"sepia(.4) contrast(1.15)", offset:.84},{opacity:1, transform:c.t, filter:"none"}], {duration:3200, easing:"ease-in-out"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "C'era una volta il West · 1968", "t-west", tTop(g))); }, 2300);
    },
    // la carta scivola come in un duello: bande nere sulla casella, l'armonica, uno sparo e la polvere
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, ease:"cubic-bezier(.6,0,.2,1)",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.3}px,${P.dy*.3}px) scale(.9) rotate(-8deg)`, offset:.6},{transform:"translate(0px,0px) scale(1)"}],
      after: async (P, slot) => {
        const cy = P.cy - scrollY; fixedVeil(`linear-gradient(#000 0 ${Math.max(0, cy - P.h*.25)}px, transparent ${Math.max(0, cy - P.h*.25)}px ${cy + P.h*.25}px, #000 ${cy + P.h*.25}px)`, [{opacity:0},{opacity:.85, offset:.2},{opacity:.85, offset:.7},{opacity:0}], 1700);
        for (let k = 0; k < 4; k++) { const n = dp("note page", P.cx + rnd(-P.w*.5, P.w*.5), P.y, {fontSize:"22px", color:"#f2c27a", zIndex:34}, [{transform:"translate(0,0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-30,30)}px,-60px)`, opacity:0}], {duration:1100, delay:k*180}); n.textContent = "♪"; }
        setTimeout(() => { fixedVeil("#fff", [{opacity:.6},{opacity:0}], 160); pageShake(5, 220); for (let k = 0; k < 10; k++) dp("dust page", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h, {width:"40px", height:"40px", zIndex:33}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.6},{transform:`translate(calc(-50% + ${rnd(-60, 60)}px),calc(-50% - ${rnd(10, 40)}px)) scale(2)`, opacity:0}], {duration:1200}); }, 900);
        await wait2(1800); } })
  },
  // E.T.: una notte nel bosco sotto la luna, le luci di un'astronave e la scia di caramelle che guida fino alla carta
  et: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-et", "", "");
      mk(fx, "etbg"); const ms = Math.min(g.vw*.9, g.W*1.8); mk(fx, "etmoon", {left:(g.cx - ms/2)+"px", top:(g.cy - ms*.62)+"px", width:ms+"px", height:ms+"px"}).animate([{opacity:0, transform:"translateY(40px)"},{opacity:1, transform:"none"}], {duration:1400, fill:"both"});
      mk(fx, "etpines"); mk(fx, "etfog").animate([{transform:"translateX(-5%)"},{transform:"translateX(5%)"}], {duration:3000, direction:"alternate", iterations:Infinity});
      // la nave madre: luci che scendono tra gli alberi
      const sh = mk(fx, "etship", {left:(g.cx - g.W*.5)+"px", top:"-60px", width:g.W+"px"}, `<i></i><i></i><i></i><i></i><i></i>`);
      sh.animate([{transform:"translateY(-40px)", opacity:0},{transform:`translateY(${g.cy - g.H*.75}px)`, opacity:1, offset:.5},{transform:`translateY(${g.cy - g.H*.85}px)`, opacity:1, offset:.8},{transform:`translateY(-120px)`, opacity:0}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
      mk(fx, "etbeam", {left:(g.cx - g.W*.4)+"px", width:(g.W*.8)+"px", top:"0", height:(g.cy + g.H*.5)+"px"}).animate([{opacity:0},{opacity:0, offset:.3},{opacity:.7, offset:.5},{opacity:.4, offset:.8},{opacity:0}], {duration:3000, fill:"forwards"});
      c.el.animate([{opacity:0, filter:"brightness(.3) hue-rotate(-20deg)"},{opacity:1, filter:"brightness(.7)", offset:.5},{opacity:1, filter:"brightness(1.5)", offset:.6},{opacity:1, filter:"none"}], {duration:2800});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "E.T. l'extra-terrestre · 1982", "t-et", tTop(g))); }, 1800);
    },
    // un tocco di luce calda sfiora la carta e i fiori appassiti attorno alla casella rinascono
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, kf: P => arc(P, 90, 1.12, -4),
      after: async (P, slot) => {
        const o = dp("etglow page", P.cx - 30, P.y - 90, {}, [{transform:"translate(0,0) scale(.4)", opacity:0},{transform:"translate(0,0) scale(1)", opacity:1, offset:.2},{transform:`translate(0,${P.h*.35 + 90}px) scale(1)`, opacity:1, offset:.5},{transform:`translate(0,${P.h*.35 + 90}px) scale(2.4)`, opacity:0}], {duration:1600, easing:"ease-in-out"});
        setTimeout(() => { slot.querySelector(".card")?.animate([{filter:"brightness(1.6) sepia(.4)"},{filter:"none"}], {duration:900});
          for (let k = 0; k < 6; k++) { const side = k % 2 ? 1 : -1, w = P.w*.22, x = P.cx + side*(P.w*.45 + (k >> 1)*w*.8) - w/2, y = P.y + P.h - w*1.4;
            dp("etflower page", x, y, {width:w+"px", height:(w*1.66)+"px"}, [{transform:"rotate(" + side*70 + "deg) scale(.9)", filter:"grayscale(1) brightness(.6)", opacity:1},{transform:"rotate(0) scale(1)", filter:"none", opacity:1, offset:.35},{opacity:1, offset:.85},{opacity:0}], {duration:1900, delay:k*80, easing:"cubic-bezier(.3,1.3,.5,1)"}).innerHTML = FLOWER2; } }, 800);
        await wait2(2300); } })
  },
  // Una tomba per le lucciole: dall'alto cadono gli spezzoni incendiari, dal basso salgono le lucciole
  lucciole: {
    hold: 3400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-lucc", "", "");
      mk(fx, "luccbg"); mk(fx, "luccgrass", {}, `<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M47.2 100 Q50.4 81.6 51.7 63.3" stroke="#24361a" stroke-width="1.34" fill="none"/><path d="M79.2 100 Q75.8 80.0 73.3 59.9" stroke="#1c2a12" stroke-width="0.73" fill="none"/><path d="M13.3 100 Q15.6 71.9 16.2 43.9" stroke="#2e2416" stroke-width="0.61" fill="none"/><path d="M183.6 100 Q181.6 59.0 187.6 18.0" stroke="#24361a" stroke-width="0.63" fill="none"/><path d="M153.0 100 Q151.6 77.8 147.0 55.6" stroke="#1c2a12" stroke-width="1.30" fill="none"/><path d="M107.3 100 Q108.5 76.0 109.1 52.0" stroke="#24361a" stroke-width="1.19" fill="none"/><path d="M34.5 100 Q35.8 81.5 41.8 63.1" stroke="#1c2a12" stroke-width="1.05" fill="none"/><path d="M42.9 100 Q44.4 54.9 46.5 9.7" stroke="#24361a" stroke-width="1.00" fill="none"/><path d="M165.8 100 Q163.0 58.8 171.3 17.6" stroke="#1a1a0e" stroke-width="1.01" fill="none"/><path d="M160.1 100 Q159.1 78.7 154.7 57.4" stroke="#2e2416" stroke-width="1.01" fill="none"/><path d="M62.0 100 Q62.3 64.6 58.8 29.2" stroke="#1a1a0e" stroke-width="0.86" fill="none"/><path d="M146.4 100 Q145.5 57.2 145.1 14.4" stroke="#1c2a12" stroke-width="0.82" fill="none"/><path d="M176.0 100 Q177.4 82.2 172.9 64.4" stroke="#24361a" stroke-width="0.67" fill="none"/><path d="M121.2 100 Q118.1 63.2 122.9 26.3" stroke="#1c2a12" stroke-width="0.79" fill="none"/><path d="M101.2 100 Q101.6 79.2 100.8 58.4" stroke="#24361a" stroke-width="1.31" fill="none"/><path d="M94.7 100 Q94.3 82.1 98.4 64.2" stroke="#1a1a0e" stroke-width="0.87" fill="none"/><path d="M186.9 100 Q184.3 56.9 187.4 13.7" stroke="#24361a" stroke-width="0.69" fill="none"/><path d="M109.5 100 Q110.5 75.2 116.1 50.5" stroke="#2e2416" stroke-width="1.34" fill="none"/><path d="M181.8 100 Q184.4 66.4 180.4 32.8" stroke="#1c2a12" stroke-width="1.26" fill="none"/><path d="M176.5 100 Q174.2 57.4 177.7 14.9" stroke="#2e2416" stroke-width="1.23" fill="none"/><path d="M101.7 100 Q101.5 71.5 107.0 43.1" stroke="#1c2a12" stroke-width="1.31" fill="none"/><path d="M119.8 100 Q122.9 71.0 125.9 42.0" stroke="#1c2a12" stroke-width="1.08" fill="none"/><path d="M32.3 100 Q32.5 75.1 40.1 50.2" stroke="#2e2416" stroke-width="1.34" fill="none"/><path d="M162.5 100 Q159.9 83.6 155.2 67.2" stroke="#24361a" stroke-width="0.63" fill="none"/><path d="M9.3 100 Q10.7 64.6 6.6 29.3" stroke="#24361a" stroke-width="1.16" fill="none"/><path d="M56.1 100 Q53.0 67.6 63.7 35.2" stroke="#1c2a12" stroke-width="0.66" fill="none"/><path d="M94.2 100 Q92.1 73.9 90.6 47.7" stroke="#1c2a12" stroke-width="1.31" fill="none"/><path d="M199.5 100 Q203.2 78.6 191.6 57.3" stroke="#24361a" stroke-width="0.77" fill="none"/><path d="M82.6 100 Q80.6 78.4 86.4 56.8" stroke="#2e2416" stroke-width="1.25" fill="none"/><path d="M126.5 100 Q124.9 76.0 124.7 52.0" stroke="#1a1a0e" stroke-width="0.63" fill="none"/><path d="M71.2 100 Q70.5 60.7 78.8 21.4" stroke="#2e2416" stroke-width="1.05" fill="none"/><path d="M64.1 100 Q62.4 66.8 59.5 33.7" stroke="#1a1a0e" stroke-width="0.86" fill="none"/><path d="M180.9 100 Q178.6 81.7 180.5 63.4" stroke="#1a1a0e" stroke-width="1.35" fill="none"/><path d="M12.3 100 Q10.5 77.6 16.4 55.1" stroke="#1a1a0e" stroke-width="1.36" fill="none"/><path d="M153.0 100 Q156.5 65.0 151.6 30.0" stroke="#24361a" stroke-width="0.80" fill="none"/><path d="M47.5 100 Q47.6 74.2 40.0 48.5" stroke="#2e2416" stroke-width="1.09" fill="none"/><path d="M35.5 100 Q36.9 70.1 37.8 40.2" stroke="#2e2416" stroke-width="0.67" fill="none"/><path d="M8.6 100 Q12.5 62.3 3.2 24.7" stroke="#1c2a12" stroke-width="1.16" fill="none"/><path d="M179.2 100 Q182.7 54.0 175.2 7.9" stroke="#24361a" stroke-width="1.31" fill="none"/><path d="M147.0 100 Q147.0 53.8 140.8 7.6" stroke="#2e2416" stroke-width="0.61" fill="none"/><path d="M3.6 100 Q4.2 75.6 -1.1 51.2" stroke="#1c2a12" stroke-width="0.80" fill="none"/><path d="M193.2 100 Q195.9 59.8 187.0 19.6" stroke="#2e2416" stroke-width="0.84" fill="none"/><path d="M82.1 100 Q82.6 54.3 84.7 8.7" stroke="#1c2a12" stroke-width="1.13" fill="none"/><path d="M124.1 100 Q128.1 58.4 130.5 16.8" stroke="#1c2a12" stroke-width="1.20" fill="none"/><path d="M58.7 100 Q61.1 78.8 61.5 57.6" stroke="#2e2416" stroke-width="0.63" fill="none"/><path d="M88.8 100 Q87.4 80.6 86.1 61.1" stroke="#2e2416" stroke-width="1.39" fill="none"/><path d="M76.3 100 Q73.6 53.7 80.4 7.5" stroke="#1c2a12" stroke-width="1.36" fill="none"/><path d="M66.3 100 Q69.9 84.7 69.2 69.4" stroke="#1c2a12" stroke-width="1.14" fill="none"/><path d="M9.0 100 Q7.1 79.5 15.7 59.0" stroke="#1a1a0e" stroke-width="0.68" fill="none"/><path d="M156.7 100 Q154.3 73.2 151.0 46.4" stroke="#1a1a0e" stroke-width="1.08" fill="none"/><path d="M58.1 100 Q58.0 81.8 55.2 63.7" stroke="#1a1a0e" stroke-width="1.19" fill="none"/><path d="M196.3 100 Q199.1 71.2 200.5 42.4" stroke="#1c2a12" stroke-width="0.74" fill="none"/><path d="M41.6 100 Q40.4 83.1 38.3 66.1" stroke="#2e2416" stroke-width="1.06" fill="none"/><path d="M11.1 100 Q8.6 79.5 13.0 59.0" stroke="#2e2416" stroke-width="0.91" fill="none"/><path d="M135.4 100 Q135.7 80.1 129.2 60.3" stroke="#24361a" stroke-width="0.75" fill="none"/><path d="M8.2 100 Q7.0 69.1 15.9 38.1" stroke="#24361a" stroke-width="0.62" fill="none"/><path d="M49.8 100 Q46.8 52.6 46.6 5.2" stroke="#2e2416" stroke-width="1.35" fill="none"/><path d="M24.5 100 Q24.4 67.8 17.1 35.6" stroke="#2e2416" stroke-width="1.24" fill="none"/><path d="M154.8 100 Q157.2 71.7 149.4 43.4" stroke="#1a1a0e" stroke-width="1.09" fill="none"/><path d="M197.5 100 Q196.3 69.5 189.6 38.9" stroke="#24361a" stroke-width="0.96" fill="none"/><path d="M48.4 100 Q50.3 71.7 55.1 43.3" stroke="#1a1a0e" stroke-width="0.77" fill="none"/><path d="M7.4 100 Q6.0 71.3 8.9 42.6" stroke="#1c2a12" stroke-width="1.32" fill="none"/><path d="M49.7 100 Q49.6 56.1 57.3 12.2" stroke="#1c2a12" stroke-width="0.74" fill="none"/><path d="M166.2 100 Q167.1 68.8 167.8 37.6" stroke="#1c2a12" stroke-width="1.18" fill="none"/><path d="M6.3 100 Q2.5 76.7 5.3 53.5" stroke="#24361a" stroke-width="1.10" fill="none"/><path d="M48.5 100 Q45.5 78.2 50.2 56.5" stroke="#24361a" stroke-width="0.95" fill="none"/><path d="M46.3 100 Q44.8 56.7 48.4 13.5" stroke="#24361a" stroke-width="1.18" fill="none"/><path d="M28.3 100 Q31.8 83.3 33.7 66.7" stroke="#2e2416" stroke-width="0.81" fill="none"/><path d="M185.6 100 Q184.3 66.6 186.2 33.3" stroke="#24361a" stroke-width="0.89" fill="none"/><path d="M198.1 100 Q201.0 71.9 193.3 43.8" stroke="#1a1a0e" stroke-width="1.26" fill="none"/><path d="M180.2 100 Q176.8 63.7 182.2 27.5" stroke="#24361a" stroke-width="1.39" fill="none"/><path d="M158.2 100 Q155.3 60.8 161.5 21.6" stroke="#1c2a12" stroke-width="1.03" fill="none"/><path d="M98.9 100 Q97.6 82.0 105.9 64.0" stroke="#1c2a12" stroke-width="1.23" fill="none"/><path d="M42.2 100 Q43.0 56.6 42.9 13.2" stroke="#2e2416" stroke-width="1.10" fill="none"/><path d="M180.0 100 Q178.3 55.0 186.1 9.9" stroke="#2e2416" stroke-width="0.77" fill="none"/><path d="M67.3 100 Q67.1 63.7 63.8 27.3" stroke="#1c2a12" stroke-width="1.31" fill="none"/><path d="M159.9 100 Q158.2 64.1 158.6 28.2" stroke="#1c2a12" stroke-width="0.88" fill="none"/><path d="M163.0 100 Q163.8 67.8 169.6 35.7" stroke="#2e2416" stroke-width="0.66" fill="none"/><path d="M130.9 100 Q130.4 62.7 124.2 25.4" stroke="#1a1a0e" stroke-width="1.23" fill="none"/><path d="M53.7 100 Q49.9 55.0 48.8 10.0" stroke="#24361a" stroke-width="1.25" fill="none"/><path d="M191.3 100 Q188.9 82.6 197.9 65.2" stroke="#1c2a12" stroke-width="1.40" fill="none"/><path d="M194.2 100 Q190.3 53.7 186.3 7.5" stroke="#2e2416" stroke-width="1.02" fill="none"/><path d="M133.7 100 Q133.9 83.6 126.7 67.1" stroke="#2e2416" stroke-width="1.13" fill="none"/><path d="M179.8 100 Q180.8 80.9 180.0 61.7" stroke="#1c2a12" stroke-width="1.15" fill="none"/><path d="M193.7 100 Q190.2 63.3 192.7 26.6" stroke="#24361a" stroke-width="1.31" fill="none"/><path d="M12.1 100 Q15.8 79.6 12.4 59.1" stroke="#2e2416" stroke-width="1.13" fill="none"/><path d="M127.0 100 Q124.1 66.5 128.4 33.0" stroke="#1c2a12" stroke-width="1.08" fill="none"/><path d="M149.3 100 Q145.3 54.9 142.0 9.7" stroke="#2e2416" stroke-width="1.04" fill="none"/><path d="M43.7 100 Q43.1 84.9 40.6 69.8" stroke="#2e2416" stroke-width="1.37" fill="none"/><path d="M184.5 100 Q181.7 84.6 182.3 69.1" stroke="#1a1a0e" stroke-width="0.80" fill="none"/><path d="M175.3 100 Q176.3 81.2 170.0 62.5" stroke="#1a1a0e" stroke-width="1.40" fill="none"/><path d="M162.0 100 Q162.6 59.6 154.4 19.1" stroke="#24361a" stroke-width="0.81" fill="none"/><path d="M175.6 100 Q176.3 67.1 176.8 34.2" stroke="#1a1a0e" stroke-width="1.35" fill="none"/><path d="M175.7 100 Q173.0 78.4 170.3 56.9" stroke="#2e2416" stroke-width="1.28" fill="none"/><path d="M134.3 100 Q135.9 74.3 134.8 48.5" stroke="#2e2416" stroke-width="0.82" fill="none"/><path d="M178.4 100 Q181.2 59.9 173.0 19.7" stroke="#1c2a12" stroke-width="1.29" fill="none"/><path d="M94.3 100 Q96.7 67.9 91.6 35.8" stroke="#24361a" stroke-width="0.74" fill="none"/><path d="M5.3 100 Q2.0 83.9 13.2 67.8" stroke="#1c2a12" stroke-width="1.02" fill="none"/><path d="M118.9 100 Q115.3 69.1 126.0 38.2" stroke="#24361a" stroke-width="0.78" fill="none"/><path d="M172.9 100 Q170.9 65.2 180.4 30.5" stroke="#1a1a0e" stroke-width="0.91" fill="none"/><path d="M27.8 100 Q28.8 73.2 34.9 46.4" stroke="#1a1a0e" stroke-width="0.83" fill="none"/><path d="M153.5 100 Q150.2 68.0 158.2 36.0" stroke="#1c2a12" stroke-width="0.75" fill="none"/><path d="M2.1 100 Q1.4 57.8 0.4 15.6" stroke="#24361a" stroke-width="0.95" fill="none"/><path d="M165.5 100 Q167.4 82.2 166.4 64.5" stroke="#2e2416" stroke-width="0.87" fill="none"/><path d="M108.7 100 Q107.5 72.6 111.6 45.2" stroke="#1c2a12" stroke-width="0.88" fill="none"/><path d="M157.5 100 Q154.3 74.9 155.5 49.8" stroke="#24361a" stroke-width="0.99" fill="none"/><path d="M46.7 100 Q50.2 69.2 45.7 38.4" stroke="#1c2a12" stroke-width="0.91" fill="none"/><path d="M193.3 100 Q189.9 81.9 191.5 63.8" stroke="#24361a" stroke-width="1.20" fill="none"/><path d="M22.9 100 Q19.6 64.8 16.5 29.6" stroke="#24361a" stroke-width="0.97" fill="none"/><path d="M177.1 100 Q179.0 68.3 181.2 36.7" stroke="#1a1a0e" stroke-width="0.85" fill="none"/><path d="M86.8 100 Q88.1 57.1 93.0 14.2" stroke="#1a1a0e" stroke-width="1.32" fill="none"/><path d="M155.3 100 Q157.1 82.8 160.1 65.7" stroke="#2e2416" stroke-width="1.30" fill="none"/><path d="M176.3 100 Q180.1 78.6 181.6 57.3" stroke="#1a1a0e" stroke-width="0.95" fill="none"/><path d="M60.5 100 Q62.2 57.8 66.5 15.6" stroke="#24361a" stroke-width="1.34" fill="none"/><path d="M84.5 100 Q82.8 59.1 81.9 18.1" stroke="#1c2a12" stroke-width="1.02" fill="none"/><path d="M33.5 100 Q35.7 56.6 38.5 13.2" stroke="#24361a" stroke-width="1.09" fill="none"/><path d="M35.3 100 Q37.5 80.1 31.0 60.3" stroke="#2e2416" stroke-width="1.34" fill="none"/><path d="M98.9 100 Q98.4 74.0 99.4 48.0" stroke="#1c2a12" stroke-width="1.00" fill="none"/><path d="M108.4 100 Q111.9 55.6 113.8 11.2" stroke="#1a1a0e" stroke-width="1.21" fill="none"/><path d="M142.1 100 Q141.9 84.8 146.0 69.6" stroke="#2e2416" stroke-width="0.76" fill="none"/><path d="M62.4 100 Q61.0 67.3 56.8 34.6" stroke="#1a1a0e" stroke-width="1.22" fill="none"/><path d="M97.3 100 Q99.6 61.7 104.8 23.5" stroke="#1a1a0e" stroke-width="1.19" fill="none"/><path d="M96.8 100 Q95.6 82.5 97.0 65.1" stroke="#1c2a12" stroke-width="1.19" fill="none"/><path d="M49.1 100 Q50.4 57.5 45.2 14.9" stroke="#24361a" stroke-width="1.31" fill="none"/><path d="M71.4 100 Q71.6 60.1 76.9 20.2" stroke="#1a1a0e" stroke-width="1.36" fill="none"/><path d="M197.2 100 Q200.1 64.6 194.0 29.3" stroke="#1c2a12" stroke-width="0.60" fill="none"/><path d="M135.3 100 Q133.2 65.2 132.8 30.4" stroke="#2e2416" stroke-width="1.25" fill="none"/><path d="M62.7 100 Q65.4 55.3 63.8 10.7" stroke="#2e2416" stroke-width="1.24" fill="none"/><path d="M93.4 100 Q94.8 55.4 86.0 10.8" stroke="#1c2a12" stroke-width="1.18" fill="none"/><path d="M61.1 100 Q62.2 56.8 56.7 13.6" stroke="#1c2a12" stroke-width="1.04" fill="none"/><path d="M157.4 100 Q154.7 65.1 152.5 30.2" stroke="#24361a" stroke-width="1.01" fill="none"/><path d="M88.4 100 Q85.9 80.4 95.7 60.9" stroke="#1a1a0e" stroke-width="0.86" fill="none"/><path d="M154.2 100 Q152.3 73.2 152.7 46.5" stroke="#24361a" stroke-width="1.17" fill="none"/><path d="M132.4 100 Q135.7 80.7 129.8 61.3" stroke="#1c2a12" stroke-width="1.09" fill="none"/><path d="M16.5 100 Q14.6 80.3 9.4 60.6" stroke="#2e2416" stroke-width="1.32" fill="none"/><path d="M161.8 100 Q158.3 79.2 166.3 58.5" stroke="#1c2a12" stroke-width="0.77" fill="none"/><path d="M180.4 100 Q178.4 72.9 180.2 45.8" stroke="#1a1a0e" stroke-width="0.89" fill="none"/><path d="M115.2 100 Q118.7 73.6 119.3 47.2" stroke="#1c2a12" stroke-width="1.28" fill="none"/><path d="M124.2 100 Q126.0 82.0 129.4 63.9" stroke="#1a1a0e" stroke-width="1.01" fill="none"/><path d="M80.5 100 Q79.5 54.6 83.7 9.1" stroke="#24361a" stroke-width="0.72" fill="none"/><path d="M35.9 100 Q33.3 63.7 35.2 27.5" stroke="#1a1a0e" stroke-width="1.28" fill="none"/><path d="M65.3 100 Q64.3 75.2 66.4 50.5" stroke="#24361a" stroke-width="1.28" fill="none"/><path d="M4.6 100 Q2.6 84.3 5.8 68.7" stroke="#2e2416" stroke-width="0.92" fill="none"/><path d="M189.9 100 Q190.4 58.0 196.0 16.1" stroke="#2e2416" stroke-width="1.23" fill="none"/><path d="M160.2 100 Q161.9 58.8 154.1 17.5" stroke="#24361a" stroke-width="1.35" fill="none"/><path d="M190.7 100 Q194.4 79.8 193.7 59.7" stroke="#1a1a0e" stroke-width="1.13" fill="none"/><path d="M116.8 100 Q113.9 68.9 111.8 37.8" stroke="#24361a" stroke-width="1.05" fill="none"/><path d="M114.8 100 Q111.3 54.5 118.7 9.0" stroke="#2e2416" stroke-width="0.62" fill="none"/><path d="M152.1 100 Q152.1 53.5 154.8 7.0" stroke="#1c2a12" stroke-width="0.82" fill="none"/><path d="M23.4 100 Q26.0 63.8 27.7 27.6" stroke="#24361a" stroke-width="0.69" fill="none"/><path d="M135.1 100 Q133.1 60.8 133.5 21.6" stroke="#2e2416" stroke-width="0.61" fill="none"/><path d="M123.6 100 Q122.8 58.0 125.2 16.0" stroke="#24361a" stroke-width="1.19" fill="none"/><path d="M60.6 100 Q61.4 54.8 64.1 9.7" stroke="#24361a" stroke-width="1.28" fill="none"/><path d="M81.2 100 Q81.1 65.5 77.1 31.1" stroke="#24361a" stroke-width="0.87" fill="none"/><path d="M179.4 100 Q175.6 62.1 174.7 24.3" stroke="#1a1a0e" stroke-width="1.35" fill="none"/><path d="M61.9 100 Q60.5 77.5 63.7 55.0" stroke="#2e2416" stroke-width="1.06" fill="none"/><path d="M65.3 100 Q64.8 64.6 69.2 29.3" stroke="#2e2416" stroke-width="0.86" fill="none"/><path d="M199.3 100 Q202.6 55.8 202.3 11.6" stroke="#1c2a12" stroke-width="1.24" fill="none"/><path d="M80.0 100 Q79.9 72.0 76.2 44.0" stroke="#1c2a12" stroke-width="1.17" fill="none"/><path d="M163.5 100 Q161.5 75.8 162.5 51.6" stroke="#1a1a0e" stroke-width="1.16" fill="none"/><path d="M82.3 100 Q82.0 84.6 78.6 69.1" stroke="#1c2a12" stroke-width="1.08" fill="none"/><path d="M36.8 100 Q37.7 67.4 31.3 34.9" stroke="#24361a" stroke-width="1.14" fill="none"/><path d="M138.7 100 Q138.5 65.0 131.2 30.0" stroke="#24361a" stroke-width="1.10" fill="none"/><path d="M72.9 100 Q72.1 54.1 67.5 8.2" stroke="#1a1a0e" stroke-width="1.17" fill="none"/><path d="M124.6 100 Q124.3 79.9 122.8 59.9" stroke="#2e2416" stroke-width="0.95" fill="none"/><path d="M13.5 100 Q15.1 53.4 6.1 6.7" stroke="#1c2a12" stroke-width="1.22" fill="none"/><path d="M197.6 100 Q198.0 55.1 201.5 10.2" stroke="#1c2a12" stroke-width="1.02" fill="none"/><path d="M120.8 100 Q119.4 74.9 124.9 49.7" stroke="#1c2a12" stroke-width="0.70" fill="none"/><path d="M18.3 100 Q14.7 76.6 22.0 53.2" stroke="#1a1a0e" stroke-width="1.24" fill="none"/><path d="M44.4 100 Q42.4 54.8 43.4 9.7" stroke="#1a1a0e" stroke-width="1.06" fill="none"/></svg>`).animate([{transform:"skewX(-1.5deg)"},{transform:"skewX(1.5deg)"}], {duration:2200, iterations:Infinity, direction:"alternate", easing:"ease-in-out"});
      loopFx(fx, 110, () => { const x = rnd(0, g.vw), b = mk(fx, "bombspark", {left:x+"px", top:"-30px"}); b.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-30, 30)}px,${g.vh*rnd(.55, .8)}px)`, opacity:1, offset:.9},{transform:`translate(${rnd(-30, 30)}px,${g.vh*.82}px)`, opacity:0}], {duration:rnd(1400, 2000), easing:"cubic-bezier(.5,0,.9,.6)", fill:"forwards"}).finished.then(() => b.remove()); });
      loopFx(fx, 70, () => { const x = rnd(0, g.vw), fl = mk(fx, "firefly", {left:x+"px", top:(g.vh - rnd(20, g.vh*.2))+"px", zIndex:Math.random() < .5 ? 4 : 6}); const dx = rnd(-60, 60), dy = -rnd(g.vh*.2, g.vh*.55);
        fl.animate([{transform:"translate(0,0)", opacity:0},{transform:`translate(${dx*.4}px,${dy*.3}px)`, opacity:1, offset:.25},{transform:`translate(${-dx*.3}px,${dy*.6}px)`, opacity:.4, offset:.55},{transform:`translate(${dx}px,${dy}px)`, opacity:1, offset:.8},{transform:`translate(${dx*1.1}px,${dy*1.05}px)`, opacity:0}], {duration:rnd(2600, 3800), easing:"ease-in-out", fill:"forwards"}).finished.then(() => fl.remove()); });
      c.el.animate([{opacity:0, filter:"brightness(.2)"},{opacity:1, filter:"brightness(.45) sepia(.4)", offset:.4},{opacity:1, filter:"brightness(.8) sepia(.2)", offset:.75},{opacity:1, filter:"none"}], {duration:3000, easing:"ease-out"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Una tomba per le lucciole · 1988", "t-lucc", tTop(g)), 0, 1400); }, 1700);
    },
    // le lucciole portano la carta fino alla casella; appena si appoggia, si spengono una alla volta
    insert: (f, ti, slot) => { const flies = [];
      return flyIn(f, ti, slot, {dur:2000, ease:"ease-in-out",
        kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.6 + 30}px,${P.dy*.6 - 60}px) scale(.85) rotate(4deg)`, offset:.3},{transform:`translate(${P.dx*.3 - 30}px,${P.dy*.3 - 80}px) scale(.9) rotate(-3deg)`, offset:.6},{transform:"translate(0px,-10px) scale(1) rotate(1deg)", offset:.85},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
        decorate: fly => { for (let k = 0; k < 14; k++) { const a = k/14*Math.PI*2, e = document.createElement("i"); e.className = "fflycar"; e.style.left = (50 + Math.cos(a)*58) + "%"; e.style.top = (50 + Math.sin(a)*58) + "%"; fly.appendChild(e); e.animate([{transform:"translate(-50%,-50%) translate(0,0)"},{transform:`translate(-50%,-50%) translate(${rnd(-8, 8)}px,${rnd(-8, 8)}px)`}], {duration:rnd(300, 600), iterations:Infinity, direction:"alternate"}); } },
        after: async (P, slot) => {
          for (let k = 0; k < 16; k++) { const a = k/16*Math.PI*2, x = P.cx + Math.cos(a)*P.w*rnd(.55, .75), y = P.cy + Math.sin(a)*P.h*rnd(.5, .65), d = 400 + k*170;
            dp("firefly page", x, y, {}, [{opacity:1, transform:"scale(1)"},{opacity:1, transform:"translateY(-6px) scale(1)", offset:.25},{opacity:.9, transform:"translateY(0) scale(1)", offset:.5},{opacity:.3, transform:"translateY(10px) scale(.7)", offset:.8},{opacity:0, transform:"translateY(26px) scale(.4)"}], {duration:d + 900, easing:"ease-in"}); }
          slot.querySelector(".card")?.animate([{filter:"brightness(1.3) sepia(.3)"},{filter:"brightness(1.1) sepia(.2)", offset:.5},{filter:"none"}], {duration:3000});
          await wait2(3200); } }); }
  }
});

/* ---------- Incontri ravvicinati del terzo tipo: luci nel cielo e le cinque note ---------- */
const CEMT = `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V92l40-10 30 6 40-14 24 4 22-30 8-30h52l8 30 20 28 30-6 36 12 40-8 30 10v48z" fill="#0a0d1a"/><path d="M0 120V102l60-6 50 8 60-10 70 6 60-8 100 10v18z" fill="#05060e"/></svg>`;
const CETONES = ["#ff4fa3", "#ffb23f", "#fff36b", "#4fd8ff", "#9c7bff"];
Object.assign(FXC, {
  incontri: {
    hold: 3600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-cetk", "", "");
      mk(fx, "cebg"); mk(fx, "cestars");
      mk(fx, "cemount", {}, CEMT);
      // piccole luci colorate che sfrecciano nel cielo
      for (let k = 0; k < 5; k++) { const col = CETONES[k], y = g.vh*rnd(.08, .32), o = mk(fx, "ceorb", {top:y+"px", left:"-40px", background:col, boxShadow:`0 0 18px 6px ${col}`});
        o.animate([{transform:"translate(0,0)", opacity:0},{transform:`translate(${g.vw*.35}px,${rnd(-20, 30)}px)`, opacity:1, offset:.3},{transform:`translate(${g.vw*.6}px,${rnd(-40, 20)}px)`, opacity:1, offset:.6},{transform:`translate(${g.vw + 80}px,${rnd(-60, 0)}px)`, opacity:0}], {duration:1700, delay:k*220, easing:"cubic-bezier(.4,0,.6,1)", fill:"both"}); }
      // poi la grande luce scende dall'alto e illumina la carta
      const halo = mk(fx, "cehalo", {left:(g.cx - g.W*1.1)+"px", top:(-g.W*.9)+"px", width:(g.W*2.2)+"px", height:(g.W*1.3)+"px"});
      halo.animate([{opacity:0, transform:"translateY(-40px) scale(.7)"},{opacity:0, offset:.35},{opacity:1, transform:"translateY(0) scale(1)", offset:.6},{opacity:1, transform:"translateY(6px) scale(1.03)"}], {duration:3200, easing:"ease-out", fill:"forwards"});
      const beam = mk(fx, "cebeam", {left:(g.cx - g.W*.95)+"px", width:(g.W*1.9)+"px", top:"0", height:(g.cy + g.H*.62)+"px"});
      beam.animate([{opacity:0, transform:"scaleX(.2)"},{opacity:0, transform:"scaleX(.2)", offset:.5},{opacity:.85, transform:"scaleX(1)", offset:.68},{opacity:.55, transform:"scaleX(1)"}], {duration:3200, easing:"ease-out", fill:"forwards"});
      // le cinque note: cinque luci colorate che si accendono una dopo l'altra sotto la carta
      const bar = mk(fx, "cetones", {left:(g.cx - g.W*.75)+"px", top:(g.cy + g.H/2 + 14)+"px", width:(g.W*1.5)+"px"}, CETONES.map(col => `<i style="--c:${col}"></i>`).join(""));
      bar.animate([{opacity:0},{opacity:1}], {duration:400, delay:1500, fill:"both"});
      [...bar.children].forEach((t, k) => { t.animate([{opacity:.25, transform:"scaleY(.6)", boxShadow:"0 0 0 transparent"},{opacity:1, transform:"scaleY(1.25)", boxShadow:`0 0 22px 6px ${CETONES[k]}`, offset:.3},{opacity:.9, transform:"scaleY(1)", boxShadow:`0 0 10px 2px ${CETONES[k]}`}], {duration:700, delay:1700 + k*260, easing:"ease-out", fill:"both"});
        const n = mk(fx, "cenote", {left:(g.cx - g.W*.75 + (k + .5)*g.W*.3)+"px", top:(g.cy + g.H/2 + 10)+"px", color:CETONES[k]}); n.textContent = NOTES[k % NOTES.length];
        n.animate([{opacity:0, transform:"translate(-50%,0) scale(.6)"},{opacity:1, transform:"translate(-50%,-24px) scale(1)", offset:.3},{opacity:0, transform:"translate(-50%,-70px) scale(.9)"}], {duration:1300, delay:1700 + k*260, easing:"ease-out", fill:"both"}); });
      c.el.animate([{opacity:0, filter:"brightness(.15) saturate(.4)"},{opacity:1, filter:"brightness(.35) saturate(.6)", offset:.45},{opacity:1, filter:"brightness(2.2) saturate(.8)", offset:.62},{opacity:1, filter:"brightness(1.15)", offset:.8},{opacity:1, filter:"none"}], {duration:3300, easing:"ease-out"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Incontri ravvicinati del terzo tipo · 1977", "t-cetk", tTop(g)), 0, 1200); }, 2300);
    },
    // la carta scende nel fascio di luce; attorno alla casella le cinque luci suonano la loro melodia
    insert: (f, ti, slot) => { let beam = null;
      return flyIn(f, ti, slot, {dur:1900, ease:"cubic-bezier(.45,0,.25,1)",
        kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.3}px,${-P.h*.9}px) scale(1.1)`, offset:.4},{transform:`translate(0px,${-P.h*.55}px) scale(1.05)`, offset:.65},{transform:"translate(0px,-6px) scale(1.01)", offset:.9},{transform:"translate(0px,0px) scale(1)"}],
        decorate: fly => { const r = $("s" + f.n).getBoundingClientRect();
          fixedVeil("radial-gradient(ellipse at 50% 30%,rgba(20,30,80,.55),rgba(4,6,22,.82))", [{opacity:0},{opacity:1, offset:.18},{opacity:1, offset:.75},{opacity:0}], 4200);
          beam = dp("cebeam page", r.left + scrollX - r.width*.45, r.top + scrollY - r.height*1.9, {width:(r.width*1.9)+"px", height:(r.height*2.9)+"px", zIndex:29}, [{opacity:0, transform:"scaleX(.2)"},{opacity:.8, transform:"scaleX(1)", offset:.25},{opacity:.65, transform:"scaleX(1)", offset:.7},{opacity:0, transform:"scaleX(.6)"}], {duration:4000, easing:"ease-in-out"}); },
        after: async (P, slot) => {
          cardTop(slot, 2300);
          slot.querySelector(".card")?.animate([{filter:"brightness(1.9)"},{filter:"brightness(1.2)", offset:.4},{filter:"none"}], {duration:1800});
          CETONES.forEach((col, k) => { const a = -Math.PI/2 + (k - 2)*.55, R = P.w*.95, x = P.cx + Math.cos(a)*R, y = P.cy - P.h*.15 + Math.sin(a)*R*.7;
            dp("ceorb page", x - 7, y - 7, {background:col, boxShadow:`0 0 18px 6px ${col}`}, [{transform:"scale(0)", opacity:0},{transform:"scale(1.4)", opacity:1, offset:.2},{transform:"scale(1)", opacity:1, offset:.6},{transform:`translate(${(x - P.cx)*.3}px,-120px) scale(.4)`, opacity:0}], {duration:1700, delay:200 + k*240, easing:"ease-out"}); });
          await wait2(2000); } }); }
  }
});
THEMES.push("fx-cetk");
/* ---------- nuove animazioni: Fantasia, Fino all'ultimo respiro, Terminator 2, Shrek, Iron Man, Avatar, Il Signore degli Anelli ---------- */
const FANTC = ["#ff5fa2","#ffb347","#ffe66b","#5fe0c8","#5fa8ff","#b07bff"];
const SPK = `<svg viewBox="0 0 60 100" aria-hidden="true"><rect x="2" y="2" width="56" height="96" rx="8" fill="#1b1430" stroke="#4a3a78" stroke-width="3"/><circle cx="30" cy="28" r="12" fill="#0c0818" stroke="#6a58a8" stroke-width="3"/><circle cx="30" cy="28" r="4" fill="#8f7fd0"/><circle cx="30" cy="68" r="20" fill="#0c0818" stroke="#6a58a8" stroke-width="3"/><circle cx="30" cy="68" r="7" fill="#8f7fd0"/></svg>`;
const MUDB = (fx, x, y, s) => { const b = mk(fx, "shbub", {left:(x - s/2)+"px", top:(y - s/2)+"px", width:s+"px", height:s+"px"}); b.animate([{transform:"scale(0)", opacity:0},{transform:"scale(1)", opacity:1, offset:.6},{transform:"scale(1.15)", opacity:1, offset:.85},{transform:"scale(1.5)", opacity:0}], {duration:rnd(900, 1500), easing:"ease-out", fill:"forwards"}).finished.then(() => b.remove()); };
const RUNES = "ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ";
const runeTxt = n => Array.from({length:n}, (_, i) => RUNES[(i*7 + 3) % RUNES.length]).join("");
const RINGSVG = (id, n) => `<svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="${id}" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs><text><textPath href="#${id}" textLength="485">${runeTxt(n)}</textPath></text></svg>`;
Object.assign(FXC, {
  // Fantasia: gli altoparlanti attorno alla sala mandano onde colorate che si raccolgono nella carta
  fantasia: {
    hold: 3400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-fant", "", "");
      mk(fx, "fantbg");
      const sh = Math.min(g.vh*.22, 150), sw = sh*.6, pos = [[g.vw*.04, g.vh*.18], [g.vw*.96 - sw, g.vh*.18], [g.vw*.04, g.vh*.62], [g.vw*.96 - sw, g.vh*.62]];
      pos.forEach(([x, y], k) => mk(fx, "fantspk", {left:x+"px", top:y+"px", width:sw+"px", height:sh+"px"}, SPK).animate([{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"none"}], {duration:500, delay:k*120, easing:"cubic-bezier(.2,1.3,.4,1)", fill:"backwards"}));
      // onde colorate dagli altoparlanti
      let n = 0;
      loopFx(fx, 170, () => { const [x, y] = pos[n % 4], col = FANTC[n % FANTC.length]; n++;
        const r = mk(fx, "fantring", {left:(x + sw/2 - 20)+"px", top:(y + sh*.68 - 20)+"px", borderColor:col, boxShadow:`0 0 12px ${col}`});
        r.animate([{transform:"scale(.5)", opacity:.95},{transform:`scale(${g.vw/90})`, opacity:0}], {duration:1700, easing:"ease-out", fill:"forwards"}).finished.then(() => r.remove()); });
      // nastri di colore che danzano e convergono sulla carta
      FANTC.forEach((col, k) => { const y = g.vh*(.15 + k*.13), b = mk(fx, "fantband", {top:y+"px", background:`linear-gradient(90deg,transparent,${col},transparent)`});
        b.animate([{transform:`translateX(${k % 2 ? 100 : -100}%) scaleY(.4)`, opacity:0},{transform:"translateX(0) scaleY(1)", opacity:.9, offset:.4},{transform:`translateX(0) translateY(${g.cy - y}px) scaleX(.15) scaleY(2)`, opacity:.9, offset:.75},{transform:`translateX(0) translateY(${g.cy - y}px) scaleX(0) scaleY(2)`, opacity:0}], {duration:2600, delay:200 + k*90, easing:"ease-in-out", fill:"both"}); });
      c.el.animate([{opacity:0, filter:"hue-rotate(0deg) saturate(2) brightness(.4)"},{opacity:0, offset:.4},{opacity:1, filter:"hue-rotate(180deg) saturate(2) brightness(1.6)", offset:.7},{opacity:1, filter:"hue-rotate(360deg) saturate(1.2) brightness(1.1)", offset:.85},{opacity:1, filter:"none"}], {duration:3200});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Fantasia · 1940", "t-fant", tTop(g)), 0, 1100); }, 2000);
    },
    // la carta vola a tempo di musica; dalla casella partono onde di tutti i colori
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, kf: P => arc(P, 110, 1.15, 6),
      trail: (x, y) => { const col = FANTC[Math.floor(rnd(0, FANTC.length))]; dp("fantdot page", x - 6, y - 6, {background:col, boxShadow:`0 0 10px ${col}`}, [{transform:"scale(1)", opacity:1},{transform:`translate(${rnd(-30, 30)}px,${rnd(-30, 30)}px) scale(0)`, opacity:0}], {duration:700}); }, every:45,
      after: async (P, slot) => {
        FANTC.forEach((col, k) => dp("fantring page", P.cx - 20, P.cy - 20, {borderColor:col, boxShadow:`0 0 12px ${col}`}, [{transform:"scale(.6)", opacity:1},{transform:`scale(${P.w/14})`, opacity:0}], {duration:1300, delay:k*130, easing:"ease-out"}));
        slot.querySelector(".card")?.animate([{filter:"hue-rotate(0deg) saturate(1.8)"},{filter:"hue-rotate(360deg) saturate(1)"}], {duration:1400});
        await wait2(1800); } })
  },
  // Fino all'ultimo respiro: bianco e nero, grana e jump cut; la carta arriva a scatti e alla fine prende colore
  finoallultimo: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("fx-breath", "", "");
      mk(fx, "brbg"); mk(fx, "grain");
      loopFx(fx, 260, () => { const s = mk(fx, "brscratch", {left:rnd(0, g.vw)+"px"}); s.animate([{opacity:.7},{opacity:0}], {duration:240, fill:"forwards"}).finished.then(() => s.remove()); });
      const J = (x, y, r, s) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`, st = "steps(1,end)";
      c.el.animate([
        {opacity:0, transform:J(-g.W*.7, -40, -6, .8), filter:"grayscale(1) contrast(1.4)", easing:st},
        {opacity:1, transform:J(-g.W*.7, -40, -6, .8), filter:"grayscale(1) contrast(1.4)", offset:.12, easing:st},
        {opacity:1, transform:J(g.W*.6, 30, 5, .9), filter:"grayscale(1) contrast(1.4)", offset:.27, easing:st},
        {opacity:1, transform:J(-g.W*.25, 60, -3, 1.08), filter:"grayscale(1) contrast(1.4)", offset:.42, easing:st},
        {opacity:1, transform:J(g.W*.2, -50, 2, .95), filter:"grayscale(1) contrast(1.4)", offset:.55, easing:st},
        {opacity:1, transform:J(0, 0, 0, 1), filter:"grayscale(1) contrast(1.4)", offset:.68, easing:"ease-out"},
        {opacity:1, transform:J(0, 0, 0, 1), filter:"grayscale(1) contrast(1.2)", offset:.8},
        {opacity:1, transform:J(0, 0, 0, 1), filter:"none"}], {duration:3000});
      // un flash bianco a ogni taglio
      [.12, .27, .42, .55, .68].forEach(o => setTimeout(() => { if (!fx.isConnected) return; const fl = mk(fx, "brflash"); fl.animate([{opacity:.5},{opacity:0}], {duration:120, fill:"forwards"}).finished.then(() => fl.remove()); }, 3000*o));
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Fino all'ultimo respiro · 1960", "t-breath", tTop(g)), 0, 600); }, 2100);
    },
    // la carta salta alla casella con quattro tagli secchi, in bianco e nero, poi si colora
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1300,
      kf: P => [[1, 1, 0], [.65, .8, -5], [.35, .45, 4], [.1, .12, -2], [0, 0, 0]].map(([a, b, r], k, A) => ({transform:`translate(${P.dx*a}px,${P.dy*b - (k && k < 4 ? 40 : 0)}px) scale(${P.s0 + (1 - P.s0)*(1 - a)}) rotate(${r}deg)`, offset:k/(A.length - 1), easing:"steps(1,end)"})),
      decorate: fly => { fly.style.filter = "grayscale(1) contrast(1.4)"; fixedVeil("rgba(30,30,30,.25)", [{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.8},{opacity:0}], 1800); },
      after: async (P, slot) => { const cd = slot.querySelector(".card"); cd?.animate([{filter:"grayscale(1) contrast(1.4)"},{filter:"grayscale(1) contrast(1.4)", offset:.35},{filter:"none"}], {duration:1200}); await wait2(1300); } })
  },
  // Terminator 2: una pozza di metallo liquido si solleva e prende la forma della carta
  terminator2: {
    hold: 3400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-t2", "", "");
      mk(fx, "t2bg");
      const pw = g.W*1.5, pool = mk(fx, "t2pool", {left:(g.cx - pw/2)+"px", top:(g.cy + g.H/2 - pw*.12)+"px", width:pw+"px", height:(pw*.24)+"px"});
      pool.animate([{transform:"scale(0,.2)", opacity:0},{transform:"scale(1,1)", opacity:1, offset:.25},{transform:"scale(1.05,1)", opacity:1, offset:.5},{transform:"scale(.4,.6)", opacity:.6, offset:.8},{transform:"scale(0,.2)", opacity:0}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
      // gocce che risalgono verso la pozza
      for (let k = 0; k < 10; k++) { const x = g.cx + rnd(-g.vw*.45, g.vw*.45), d = mk(fx, "t2drop", {left:x+"px", top:(g.vh*rnd(.05, .4))+"px"});
        d.animate([{transform:"translate(0,0) scale(.6)", opacity:0},{transform:"translate(0,0) scale(1)", opacity:1, offset:.2},{transform:`translate(${g.cx - x}px,${g.cy + g.H/2 - parseFloat(d.style.top)}px) scale(.4)`, opacity:1, offset:.9},{transform:`translate(${g.cx - x}px,${g.cy + g.H/2 - parseFloat(d.style.top)}px) scale(0)`, opacity:0}], {duration:1300, delay:k*70, easing:"cubic-bezier(.5,0,.8,.5)", fill:"both"}); }
      // la massa argentata sale e diventa la carta
      const bl = mk(fx, "t2blob", {left:(g.cx - g.W/2)+"px", top:(g.cy - g.H/2)+"px", width:g.W+"px", height:g.H+"px"});
      bl.animate([{transform:"translateY(45%) scale(.5,.05)", borderRadius:"50%", opacity:0},{transform:"translateY(45%) scale(.6,.08)", borderRadius:"50%", opacity:1, offset:.3},{transform:"translateY(20%) scale(.7,.5)", borderRadius:"45% 55% 40% 60%", opacity:1, offset:.5},{transform:"translateY(0) scale(1.04,1.02)", borderRadius:"20% 30% 22% 28%", opacity:1, offset:.68},{transform:"none", borderRadius:"6%", opacity:1, offset:.78},{transform:"none", borderRadius:"6%", opacity:0}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
      c.el.animate([{opacity:0},{opacity:0, offset:.72},{opacity:1, filter:"grayscale(1) brightness(1.8) contrast(1.6)", offset:.8},{opacity:1, filter:"grayscale(.6) brightness(1.3) contrast(1.2)", offset:.9},{opacity:1, filter:"none"}], {duration:3200});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Terminator 2 · 1991", "t-t2", tTop(g)), 0, 900); }, 2300);
    },
    // la carta si scioglie in una pozza di metallo, la pozza scivola fino alla casella e lì si rialza diventando la carta
    insert: (f, ti, slot) => { let blob = null;
      return flyIn(f, ti, slot, {dur:2400, ease:"linear",
        kf: P => [
          {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0},${P.s0})`, easing:"ease-in"},
          {transform:`translate(${P.dx}px,${P.dy + P.h*P.s0*.45}px) scale(${P.s0*1.4},${P.s0*.12})`, offset:.22, easing:"ease-in-out"},
          {transform:`translate(${P.dx*.5}px,${P.dy*.5 + P.h*.45}px) scale(1.1,.1)`, offset:.45, easing:"ease-in-out"},
          {transform:`translate(0px,${P.h*.45}px) scale(1.35,.12)`, offset:.66, easing:"ease-out"},
          {transform:"translate(0px,0px) scale(.85,1.05)", offset:.82, easing:"ease-out"},
          {transform:"translate(0px,0px) scale(1.03,.98)", offset:.9},
          {transform:"translate(0px,0px) scale(1,1)"}],
        decorate: fly => { fly.style.transformOrigin = "50% 50%"; const cd = fly.querySelector(".card");
          blob = document.createElement("i"); blob.className = "t2flyblob"; fly.appendChild(blob);
          cd.animate([{opacity:1},{opacity:0, offset:.18},{opacity:0, offset:.84},{opacity:1}], {duration:2400, fill:"forwards"});
          blob.animate([{opacity:0, borderRadius:"8%"},{opacity:1, borderRadius:"30%", offset:.16},{opacity:1, borderRadius:"50%", offset:.25},{opacity:1, borderRadius:"50%", offset:.66},{opacity:1, borderRadius:"18%", offset:.8},{opacity:1, borderRadius:"7%", offset:.86},{opacity:0, borderRadius:"6%"}], {duration:2400, fill:"forwards"});
          blob.animate([{backgroundPosition:"0% 0"},{backgroundPosition:"200% 0"}], {duration:900, iterations:3}); },
        trail: (x, y, w) => { if (Math.random() < .5) dp("t2drop page", x + rnd(-w*.4, w*.4), y + rnd(-4, 4), {}, [{transform:"scale(.6)", opacity:.9},{transform:"scale(0)", opacity:0}], {duration:700}); }, every:50,
        after: async (P, slot) => {
          cardTop(slot, 900);
          dp("t2ripple page", P.cx - P.w*.7, P.y + P.h - P.w*.08, {width:(P.w*1.4)+"px", height:(P.w*.16)+"px"}, [{transform:"scale(.4)", opacity:.9},{transform:"scale(1.4)", opacity:0}], {duration:800, easing:"ease-out"});
          slot.querySelector(".card")?.animate([{filter:"grayscale(1) brightness(1.5) contrast(1.4)"},{filter:"none"}], {duration:900});
          await wait2(900); } }); }
  },
  // Shrek: il libro delle fiabe si apre, la pagina si strappa e sotto c'è la palude
  shrek: {
    hold: 3500,
    reveal(c){
      const g = S.g, fx = fxStart("fx-shrek", "", "");
      mk(fx, "shswamp"); mk(fx, "shreeds");
      const bw = Math.min(g.vw*.92, g.W*2.6), bh = Math.min(g.vh*.75, bw*.72), bx = g.cx - bw/2, by = g.cy - bh/2;
      const book = mk(fx, "shbook", {left:bx+"px", top:by+"px", width:bw+"px", height:bh+"px"}, `<div class="shpg l"><p>C'era una volta…</p><i></i><i></i><i></i><i></i></div><div class="shpg r"><i></i><i></i><i></i><i></i><i></i></div>`);
      book.animate([{opacity:0, transform:"scale(.85) rotateX(20deg)"},{opacity:1, transform:"none", offset:.2},{opacity:1, transform:"none", offset:.45},{opacity:1, transform:"none", offset:.58},{opacity:0, transform:"translateY(60px) rotate(-4deg)"}], {duration:2600, fill:"forwards"});
      // la pagina viene strappata
      [...book.children].forEach((p, k) => p.animate([{transform:"none"},{transform:"none", offset:.45},{transform:k ? "translate(40%,-30%) rotate(28deg)" : "translate(-40%,-25%) rotate(-24deg)", opacity:1, offset:.6},{transform:k ? "translate(140%,40%) rotate(60deg)" : "translate(-140%,40%) rotate(-55deg)", opacity:0}], {duration:2600, easing:"cubic-bezier(.5,0,.7,1)", fill:"forwards"}));
      setTimeout(() => { if (!fx.isConnected) return; loopFx(fx, 120, () => MUDB(fx, g.cx + rnd(-g.vw*.45, g.vw*.45), g.vh - rnd(10, g.vh*.25), rnd(14, 40))); }, 1300);
      // la bolla grande da cui esce la carta
      const bs = g.W*1.3, big = mk(fx, "shbub big", {left:(g.cx - bs/2)+"px", top:(g.cy - bs/2)+"px", width:bs+"px", height:bs+"px"});
      big.animate([{transform:"scale(0)", opacity:0},{transform:"scale(0)", opacity:0, offset:.5},{transform:"scale(1)", opacity:1, offset:.72},{transform:"scale(1.25)", opacity:0, offset:.8},{transform:"scale(1.25)", opacity:0}], {duration:3000, easing:"ease-out", fill:"forwards"});
      setTimeout(() => { if (!fx.isConnected) return; for (let k = 0; k < 14; k++) { const a = k/14*Math.PI*2, s = mk(fx, "shsplash", {left:g.cx+"px", top:g.cy+"px"}); s.animate([{transform:"translate(0,0) scale(1)", opacity:1},{transform:`translate(${Math.cos(a)*g.W*.9}px,${Math.sin(a)*g.W*.9 + 40}px) scale(.3)`, opacity:0}], {duration:800, easing:"cubic-bezier(.2,.8,.4,1)", fill:"forwards"}).finished.then(() => s.remove()); } }, 2380);
      c.el.animate([{opacity:0, transform:"translateY(40px) scale(.6)"},{opacity:0, offset:.76},{opacity:1, transform:"translateY(-10px) scale(1.06)", offset:.86, easing:"ease-out"},{opacity:1, transform:"none"}], {duration:3100});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Shrek · 2001", "t-shrek", tTop(g)), 0, 900); }, 2500);
    },
    // la carta cade nella casella con uno splash di fango e qualche bolla che scoppia
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1250, kf: P => arc(P, 120, 1.1, -8),
      after: async (P, slot) => {
        for (let k = 0; k < 12; k++) { const a = Math.PI + k/11*Math.PI; dp("shsplash page", P.cx, P.y + P.h*.9, {}, [{transform:"translate(0,0) scale(1)", opacity:1},{transform:`translate(${Math.cos(a)*P.w*.8}px,${Math.sin(a)*P.h*.5}px) scale(.3)`, opacity:0}], {duration:700, easing:"cubic-bezier(.2,.8,.4,1)"}); }
        for (let k = 0; k < 7; k++) { const s = rnd(10, 26), x = P.cx + rnd(-P.w*.7, P.w*.7), y = P.y + P.h + rnd(-10, 10);
          dp("shbub page", x - s/2, y - s/2, {width:s+"px", height:s+"px"}, [{transform:"scale(0)", opacity:0},{transform:"scale(1)", opacity:1, offset:.6},{transform:"scale(1.5)", opacity:0}], {duration:1000, delay:200 + k*110, easing:"ease-out"}); }
        slot.querySelector(".card")?.animate([{transform:"translateY(4px) scale(1.03,.96)"},{transform:"none"}], {duration:500, easing:"cubic-bezier(.3,1.6,.5,1)"});
        await wait2(1400); } })
  },
  // Iron Man: officina al buio, il progetto si disegna e le piastre rosse e oro si montano una a una
  ironman: {
    hold: 3400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-iron", "", "");
      mk(fx, "irbg");
      const L = g.cx - g.W/2, T = g.cy - g.H/2;
      const bp = mk(fx, "irbp", {left:(L - 12)+"px", top:(T - 12)+"px", width:(g.W + 24)+"px", height:(g.H + 24)+"px"}, `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="2" width="96" height="136" rx="4" pathLength="100"/><path d="M2 47H98M2 93H98M35 2V138M65 2V138" pathLength="100"/><circle cx="50" cy="70" r="16" pathLength="100"/></svg>`);
      bp.animate([{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.75},{opacity:0}], {duration:3000, fill:"forwards"});
      // nove piastre arrivano dai bordi e si incastrano
      const cols = ["#b3161b","#d9a63a","#8e1014"];
      for (let k = 0; k < 9; k++) { const cx = k % 3, cy = Math.floor(k/3), w = g.W/3, h = g.H/3, x = L + cx*w, y = T + cy*h, a = rnd(0, Math.PI*2), R = Math.max(g.vw, g.vh)*.75;
        const p = mk(fx, "irplate", {left:x+"px", top:y+"px", width:w+"px", height:h+"px", background:`linear-gradient(135deg,${cols[(k + cy) % 3]},${cols[(k + 1) % 3]})`});
        p.animate([{transform:`translate(${Math.cos(a)*R}px,${Math.sin(a)*R}px) rotate(${rnd(-160, 160)}deg)`, opacity:0},{opacity:1, offset:.2},{transform:"translate(0,0) rotate(0deg) scale(1.04)", opacity:1, offset:.85},{transform:"none", opacity:1}], {duration:700, delay:500 + k*150, easing:"cubic-bezier(.3,.7,.3,1)", fill:"both"})
          .finished.then(() => { if (!fx.isConnected) return; for (let s = 0; s < 6; s++) { const sp = mk(fx, "irspark", {left:(x + w/2)+"px", top:(y + h/2)+"px"}); sp.animate([{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-60, 60)}px,${rnd(-50, 40)}px)`, opacity:0}], {duration:rnd(300, 600), easing:"ease-out", fill:"forwards"}).finished.then(() => sp.remove()); }
            p.animate([{opacity:1},{opacity:1, offset:.6},{opacity:0}], {duration:900 + (8 - k)*150, fill:"forwards"}); }); }
      c.el.animate([{opacity:0},{opacity:0, offset:.68},{opacity:1, filter:"brightness(1.8) sepia(.4)", offset:.8},{opacity:1, filter:"none"}], {duration:3300});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Iron Man · 2008", "t-iron", tTop(g)), 0, 900); }, 2400);
    },
    // la carta vola veloce come un razzo, lascia scintille e la casella si accende di linee blu
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1100, ease:"cubic-bezier(.5,0,.2,1)", kf: P => arc(P, 70, 1.1, -3),
      trail: (x, y) => { for (let s = 0; s < 2; s++) dp("irspark page", x, y, {}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-25, 25)}px,${rnd(10, 40)}px)`, opacity:0}], {duration:450}); }, every:40,
      after: async (P, slot) => {
        dp("irbp page", P.x - 8, P.y - 8, {width:(P.w + 16)+"px", height:(P.h + 16)+"px", zIndex:40}, [{opacity:1},{opacity:1, offset:.6},{opacity:0}], {duration:1300}).innerHTML = `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="2" width="96" height="136" rx="4" pathLength="100"/><path d="M2 47H98M2 93H98M35 2V138M65 2V138" pathLength="100"/></svg>`;
        slot.querySelector(".card")?.animate([{filter:"brightness(1.7) sepia(.4)"},{filter:"none"}], {duration:900});
        await wait2(1300); } })
  },
  // Avatar: foresta notturna con semi luminosi; la carta appare sdoppiata in rosso e azzurro e poi va a fuoco
  avatar: {
    hold: 3400,
    reveal(c){
      const g = S.g, fx = fxStart("fx-ava", "", "");
      mk(fx, "avbg"); mk(fx, "avtrees");
      loopFx(fx, 90, () => { const x = rnd(0, g.vw), s = mk(fx, "avseed", {left:x+"px", top:(g.vh + 10)+"px", zIndex:Math.random() < .4 ? 6 : 3}); const dx = rnd(-80, 80);
        s.animate([{transform:"translate(0,0) scale(.6)", opacity:0},{transform:`translate(${dx*.3}px,${-g.vh*.3}px) scale(1)`, opacity:1, offset:.3},{transform:`translate(${-dx*.2}px,${-g.vh*.65}px) scale(.9)`, opacity:.8, offset:.7},{transform:`translate(${dx}px,${-g.vh*.95}px) scale(.6)`, opacity:0}], {duration:rnd(3200, 4600), easing:"ease-in-out", fill:"forwards"}).finished.then(() => s.remove()); });
      const A = (d, o) => `drop-shadow(${-d}px 0 0 rgba(255,30,70,${o})) drop-shadow(${d}px 0 0 rgba(0,220,255,${o}))`;
      c.el.animate([{opacity:0, filter:A(30, .9) + " brightness(.6)"},{opacity:1, filter:A(26, .9) + " brightness(.8)", offset:.3},{opacity:1, filter:A(14, .8), offset:.6},{opacity:1, filter:A(3, .5), offset:.82},{opacity:1, filter:A(0, 0)}], {duration:3200, easing:"ease-in-out"});
      c.el.animate([{transform:"translateX(-12px)"},{transform:"translateX(10px)", offset:.3},{transform:"translateX(-4px)", offset:.6},{transform:"none"}], {duration:3200, easing:"ease-in-out"});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Avatar · 2009", "t-ava", tTop(g)), 0, 1200); }, 2200);
    },
    // la carta fluttua fino alla casella circondata dai semi luminosi e si mette a fuoco atterrando
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1800, ease:"ease-in-out", kf: P => arc(P, 90, 1.1, 3),
      decorate: fly => { fly.querySelector(".card").animate([{filter:"drop-shadow(-12px 0 0 rgba(255,30,70,.8)) drop-shadow(12px 0 0 rgba(0,220,255,.8))"},{filter:"drop-shadow(0 0 0 rgba(255,30,70,0)) drop-shadow(0 0 0 rgba(0,220,255,0))"}], {duration:1800, easing:"ease-in", fill:"forwards"}); },
      trail: (x, y) => dp("avseed page", x + rnd(-30, 30), y + rnd(-30, 30), {}, [{transform:"scale(1)", opacity:1},{transform:`translate(${rnd(-20, 20)}px,${-rnd(30, 70)}px) scale(.4)`, opacity:0}], {duration:1200}), every:70,
      after: async (P, slot) => {
        for (let k = 0; k < 12; k++) dp("avseed page", P.cx + rnd(-P.w*.7, P.w*.7), P.y + P.h + rnd(-10, 10), {}, [{transform:"scale(.4)", opacity:0},{transform:`translate(0,${-P.h*.4}px) scale(1)`, opacity:1, offset:.4},{transform:`translate(${rnd(-20, 20)}px,${-P.h*1.1}px) scale(.5)`, opacity:0}], {duration:1800, delay:k*60, easing:"ease-out"});
        slot.querySelector(".card")?.animate([{filter:"brightness(1.3) hue-rotate(-10deg)"},{filter:"none"}], {duration:1200});
        await wait2(1600); } })
  },
  // Il Signore degli Anelli: l'anello cade, rotola e si ferma; attorno si accende un'iscrizione di fuoco
  signoreanelli: {
    hold: 3600,
    reveal(c){
      const g = S.g, fx = fxStart("fx-ring", "", "");
      mk(fx, "rgbg");
      loopFx(fx, 140, () => { const e = mk(fx, "rgember", {left:rnd(0, g.vw)+"px", top:(g.vh + 6)+"px"}); e.animate([{transform:"translate(0,0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-50, 50)}px,${-g.vh*rnd(.4, .8)}px)`, opacity:0}], {duration:rnd(2200, 3200), easing:"ease-out", fill:"forwards"}).finished.then(() => e.remove()); });
      const rs = Math.max(34, g.W*.24), ring = mk(fx, "rgring", {left:(g.cx - rs/2)+"px", top:(g.cy - rs/2)+"px", width:rs+"px", height:rs+"px"});
      const top = -(g.cy + rs), floor = g.H*.3, side = g.vw*.32;
      ring.animate([
        {transform:`translate(${-side}px,${top}px) rotate(0deg)`, opacity:1},
        {transform:`translate(${-side*.8}px,${floor}px) rotate(120deg)`, offset:.22, easing:"ease-out"},
        {transform:`translate(${-side*.55}px,${floor - g.H*.22}px) rotate(220deg)`, offset:.32, easing:"ease-in"},
        {transform:`translate(${-side*.35}px,${floor}px) rotate(300deg)`, offset:.4, easing:"ease-out"},
        {transform:`translate(${-side*.2}px,${floor - g.H*.07}px) rotate(380deg)`, offset:.46, easing:"ease-in"},
        {transform:`translate(${-side*.08}px,${floor}px) rotate(450deg)`, offset:.52},
        {transform:`translate(0px,${floor}px) rotate(540deg)`, offset:.62, easing:"ease-out"},
        {transform:`translate(0px,${floor}px) rotate(540deg) scale(1)`, offset:.7},
        {transform:`translate(0px,0px) rotate(540deg) scale(1.4)`, opacity:1, offset:.8},
        {transform:`translate(0px,0px) rotate(540deg) scale(5)`, opacity:0}], {duration:3200, easing:"ease-in", fill:"forwards"});
      // l'iscrizione di fuoco che si accende attorno
      const is = Math.min(g.vw*.95, g.W*2.3), ins = mk(fx, "rgins", {left:(g.cx - is/2)+"px", top:(g.cy - is/2)+"px", width:is+"px", height:is+"px"}, RINGSVG("rgp1", 38));
      ins.animate([{opacity:0, transform:"rotate(-20deg) scale(.6)"},{opacity:0, offset:.5},{opacity:1, transform:"rotate(0deg) scale(1)", offset:.7},{opacity:1, transform:"rotate(12deg) scale(1.02)", offset:.9},{opacity:.8, transform:"rotate(18deg) scale(1.04)"}], {duration:3400, easing:"ease-out", fill:"forwards"});
      const fire = mk(fx, "rgfire", {left:(g.cx - is/2)+"px", top:(g.cy - is/2)+"px", width:is+"px", height:is+"px"});
      fire.animate([{opacity:0, transform:"scale(.1)"},{opacity:0, offset:.72},{opacity:1, transform:"scale(.5)", offset:.8},{opacity:0, transform:"scale(1.6)"}], {duration:3200, easing:"ease-out", fill:"forwards"});
      c.el.animate([{opacity:0},{opacity:0, offset:.74},{opacity:1, filter:"brightness(1.9) sepia(.6)", offset:.84},{opacity:1, filter:"none"}], {duration:3300});
      setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Il Signore degli Anelli · 2001", "t-ring", tTop(g)), 0, 1200); }, 2500);
    },
    // la carta scende nella casella e per un attimo l'iscrizione di fuoco le gira attorno
    insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1500, ease:"ease-in-out", kf: P => arc(P, 100, 1.12, -4),
      decorate: () => fixedVeil("radial-gradient(ellipse at 50% 50%,rgba(40,12,0,.4),rgba(8,2,0,.8))", [{opacity:0},{opacity:1, offset:.2},{opacity:1, offset:.75},{opacity:0}], 3400),
      after: async (P, slot) => {
        const s = P.h*1.5, e = dp("rgins page", P.cx - s/2, P.cy - s/2, {width:s+"px", height:s+"px", zIndex:40}, [{opacity:0, transform:"rotate(-30deg) scale(.7)"},{opacity:1, transform:"rotate(0deg) scale(1)", offset:.3},{opacity:1, transform:"rotate(25deg) scale(1)", offset:.75},{opacity:0, transform:"rotate(35deg) scale(1.1)"}], {duration:1900, easing:"ease-out"});
        e.innerHTML = RINGSVG("rgp2", 38);
        cardTop(slot, 1900);
        slot.querySelector(".card")?.animate([{filter:"brightness(1.6) sepia(.5)"},{filter:"none"}], {duration:1400});
        await wait2(1900); } })
  }
});
THEMES.push("fx-fant", "fx-breath", "fx-t2", "fx-shrek", "fx-iron", "fx-ava", "fx-ring");
/* ---------- ritocchi: Fantasia, Terminator 2, Shrek, Iron Man, Avatar ---------- */
const FSHAPES = [
  `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" stroke-width="4"/></svg>`,
  `<svg viewBox="0 0 40 40"><path d="M20 4L36 34H4z" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 40 40"><path d="M20 2l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 40 40"><path d="M4 20c4-10 8-10 12 0s8 10 12 0 8-10 12 0" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><path d="M20 20m-3 0a3 3 0 1 1 6 0a7 7 0 1 1-14 0a11 11 0 1 1 22 0a15 15 0 1 1-30 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 40 40"><rect x="9" y="9" width="22" height="22" rx="3" transform="rotate(45 20 20)" fill="currentColor"/></svg>`,
  `<svg viewBox="0 0 40 40"><path d="M26 4v22a6 6 0 1 1-4-5.7V4z" fill="currentColor"/></svg>`
];
const HUE = [{filter:"hue-rotate(0deg) saturate(1.9) brightness(1.15)"},{filter:"hue-rotate(120deg) saturate(1.9) brightness(1.2)"},{filter:"hue-rotate(240deg) saturate(1.9) brightness(1.15)"},{filter:"hue-rotate(360deg) saturate(1.3)"},{filter:"none"}];
FXC.fantasia.reveal = (function(base){ return function(c){
  base.call(this, c);
  const g = S.g, fx = S.fx; if (!fx) return;
  // forme della musica che girano attorno alla carta come in un'orbita
  for (let k = 0; k < 14; k++) { const sz = rnd(22, 46), col = FANTC[k % FANTC.length], R = g.W*rnd(.72, 1.05), a0 = k/14*360, dir = k % 2 ? 1 : -1;
    const o = mk(fx, "fantorb", {left:g.cx+"px", top:g.cy+"px"}), sh = mk(o, "fantshape", {width:sz+"px", height:sz+"px", color:col, filter:`drop-shadow(0 0 6px ${col})`}, FSHAPES[k % FSHAPES.length]);
    sh.style.transform = `translate(${R}px,0) translate(-50%,-50%)`;
    o.animate([{transform:`rotate(${a0}deg) scale(.2)`, opacity:0},{transform:`rotate(${a0 + dir*90}deg) scale(1)`, opacity:1, offset:.3},{transform:`rotate(${a0 + dir*260}deg) scale(1)`, opacity:1, offset:.85},{transform:`rotate(${a0 + dir*320}deg) scale(1.1)`, opacity:.8}], {duration:3600, delay:300 + k*40, easing:"ease-in-out", fill:"both"});
    sh.animate([{rotate:"0deg", scale:"1"},{rotate:`${dir*360}deg`, scale:"1.25"},{rotate:`${dir*720}deg`, scale:"1"}], {duration:2400, iterations:2}); }
  // note che salgono a tempo dagli altoparlanti
  loopFx(fx, 260, () => { const x = rnd(g.vw*.08, g.vw*.92), col = FANTC[Math.floor(rnd(0, 6))], n = mk(fx, "fantshape fly2", {left:x+"px", top:(g.vh*.92)+"px", width:"24px", height:"24px", color:col, filter:`drop-shadow(0 0 6px ${col})`}, FSHAPES[6]);
    n.animate([{transform:"translate(0,0) scale(.5)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-50, 50)}px,${-g.vh*rnd(.35, .6)}px) scale(1) rotate(${rnd(-40, 40)}deg)`, opacity:0}], {duration:2200, easing:"ease-out", fill:"forwards"}).finished.then(() => n.remove()); });
}; })(FXC.fantasia.reveal);
FXC.fantasia.insert = (f, ti, slot) => flyIn(f, ti, slot, {dur:1400, kf: P => arc(P, 110, 1.15, 6),
  decorate: fly => fly.querySelector(".card").animate(HUE, {duration:1400, iterations:1}),
  trail: (x, y) => { const col = FANTC[Math.floor(rnd(0, FANTC.length))]; dp("fantdot page", x - 6, y - 6, {background:col, boxShadow:`0 0 10px ${col}`}, [{transform:"scale(1)", opacity:1},{transform:`translate(${rnd(-30, 30)}px,${rnd(-30, 30)}px) scale(0)`, opacity:0}], {duration:700}); }, every:45,
  after: async (P, slot) => {
    const top = cardTop(slot, 2000); top?.firstElementChild?.animate(HUE, {duration:1800});
    FANTC.forEach((col, k) => dp("fantring page", P.cx - 20, P.cy - 20, {borderColor:col, boxShadow:`0 0 12px ${col}`}, [{transform:"scale(.6)", opacity:1},{transform:`scale(${P.w/14})`, opacity:0}], {duration:1300, delay:k*130, easing:"ease-out"}));
    for (let k = 0; k < 8; k++) { const a = k/8*Math.PI*2, col = FANTC[k % 6]; dp("fantshape page", P.cx - 11, P.cy - 11, {width:"22px", height:"22px", color:col, filter:`drop-shadow(0 0 5px ${col})`}, [{transform:"translate(0,0) scale(.3)", opacity:0},{transform:`translate(${Math.cos(a)*P.w*.9}px,${Math.sin(a)*P.h*.75}px) scale(1) rotate(180deg)`, opacity:1, offset:.6},{transform:`translate(${Math.cos(a)*P.w*1.2}px,${Math.sin(a)*P.h*.95}px) scale(.6) rotate(300deg)`, opacity:0}], {duration:1400, delay:150, easing:"ease-out"}).innerHTML = FSHAPES[k % 6]; }
    await wait2(2600); } });

// Terminator 2: metallo liquido vero, con gocce che si fondono (filtro "goo") e una superficie che ondeggia
const GOODEF = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="t2goo"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter><filter id="t2goo2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b"/><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="g"/><feGaussianBlur in="g" stdDeviation="5" result="gb"/><feSpecularLighting in="gb" surfaceScale="8" specularConstant="1.7" specularExponent="18" lighting-color="#ffffff" result="sp"><feDistantLight azimuth="235" elevation="40"/></feSpecularLighting><feComposite in="sp" in2="g" operator="in" result="spi"/><feComposite in="spi" in2="g" operator="arithmetic" k1="0" k2="1" k3="1" k4="0"/></filter></svg>`;
document.body.insertAdjacentHTML("afterbegin", GOODEF);
// ammorbidisce o affila il filtro del liquido nel tempo: con poca sfocatura la forma prende gli angoli vivi della carta
const gooBlur = (id, from, to, delay, dur) => { const fe = document.querySelector(`#${id} feGaussianBlur`); if (!fe) return; fe.setAttribute("stdDeviation", from);
  const t0 = performance.now() + delay; const step = now => { const p = Math.min(1, Math.max(0, (now - t0)/dur)); fe.setAttribute("stdDeviation", (from + (to - from)*p*p*(3 - 2*p)).toFixed(2)); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  setTimeout(() => fe.setAttribute("stdDeviation", from), delay + dur + 1500); };
FXC.terminator2.reveal = function(c){
  const g = S.g, fx = fxStart("fx-t2", "", "");
  mk(fx, "t2bg");
  const L = g.cx - g.W/2, T = g.cy - g.H/2, B = g.cy + g.H/2;
  const goo = mk(fx, "t2goo", {left:(L - g.W*.5)+"px", top:(T - 40)+"px", width:(g.W*2)+"px", height:(g.H + g.W*.5)+"px"});
  const gx = v => v - (L - g.W*.5), gy = v => v - (T - 40);
  // la pozza
  const pw = g.W*1.6, pool = mk(goo, "t2liq", {left:gx(g.cx - pw/2)+"px", top:gy(B - pw*.09)+"px", width:pw+"px", height:(pw*.18)+"px", borderRadius:"50%"});
  pool.animate([{transform:"scale(0,.3)"},{transform:"scale(.85,.9)", offset:.18},{transform:"scale(1,1)", offset:.32},{transform:"scale(.7,.8)", offset:.5},{transform:"scale(.45,.6)", offset:.65},{transform:"scale(0,.2)", offset:.8},{transform:"scale(0,.2)"}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
  // increspature sulla pozza a ogni goccia
  for (let k = 0; k < 7; k++) { const rw = pw*rnd(.3, .6), rx = g.cx + rnd(-pw*.2, pw*.2); const rp = mk(fx, "t2ripple", {left:(rx - rw/2)+"px", top:(B - rw*.06)+"px", width:rw+"px", height:(rw*.12)+"px"});
    rp.animate([{transform:"scale(.1)", opacity:0},{transform:"scale(.2)", opacity:.9, offset:.1},{transform:"scale(1.3)", opacity:0}], {duration:900, delay:350 + k*120, easing:"ease-out", fill:"both"}); }
  // spruzzi quando le gocce colpiscono
  for (let k = 0; k < 16; k++) { const sx = g.cx + rnd(-pw*.3, pw*.3), d = mk(fx, "t2drop", {left:sx+"px", top:B+"px"});
    d.animate([{transform:"translate(0,0) scale(.3)", opacity:0},{transform:"translate(0,0) scale(.6)", opacity:1, offset:.1},{transform:`translate(${rnd(-40, 40)}px,${-rnd(30, 80)}px) scale(.5)`, opacity:1, offset:.5},{transform:`translate(${rnd(-60, 60)}px,0) scale(.3)`, opacity:0}], {duration:700, delay:300 + k*60, easing:"ease-out", fill:"both"}); }
  // gocce che cadono dall'alto nella pozza
  for (let k = 0; k < 9; k++) { const x = g.cx + rnd(-g.W*.7, g.W*.7), s = rnd(14, 26), d = mk(goo, "t2liq", {left:gx(x - s/2)+"px", top:"0px", width:s+"px", height:(s*1.2)+"px", borderRadius:"50%"});
    d.animate([{transform:"translateY(-60px)", opacity:0},{transform:"translateY(0)", opacity:1, offset:.15},{transform:`translateY(${gy(B) - 10}px) translateX(${(g.cx - x)*.4}px)`, opacity:1}], {duration:900, delay:k*90, easing:"cubic-bezier(.55,0,.9,.6)", fill:"both"}); }
  // la colonna che sale e prende la forma della carta, con bolle che si fondono ai bordi
  const col = mk(goo, "t2liq", {left:gx(L + g.W*.06)+"px", top:gy(T)+"px", width:(g.W*.88)+"px", height:g.H+"px", borderRadius:"14px", transformOrigin:"50% 100%"});
  col.animate([{transform:"scale(.35,0) skewX(0deg)"},{transform:"scale(.35,0) skewX(0deg)", offset:.28},{transform:"scale(.5,.4) skewX(6deg)", offset:.42},{transform:"scale(.75,.7) skewX(-5deg)", offset:.54},{transform:"scale(1,.95) skewX(3deg)", offset:.64},{transform:"scale(1.16,1.03) skewX(-1.5deg)", offset:.72},{transform:"scale(1.1,1) skewX(.5deg)", offset:.78},{transform:"scale(1.13,1) skewX(0deg)"}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
  for (let k = 0; k < 8; k++) { const side = k % 2 ? 1 : -1, s = rnd(20, 34), y = T + g.H*(.4 + (k >> 1)*.16), b = mk(goo, "t2liq", {left:gx(g.cx - s/2)+"px", top:gy(y)+"px", width:s+"px", height:s+"px", borderRadius:"50%"});
    b.animate([{transform:"translate(0,140px) scale(0)"},{transform:"translate(0,140px) scale(0)", offset:.35 + k*.02},{transform:`translate(${side*g.W*.42}px,0) scale(1.1)`, offset:.6 + k*.015},{transform:`translate(${side*g.W*.5}px,0) scale(.4)`, offset:.78},{transform:`translate(${side*g.W*.5}px,0) scale(0)`}], {duration:3000, easing:"ease-in-out", fill:"forwards"}); }
  goo.animate([{opacity:1},{opacity:1, offset:.8},{opacity:0}], {duration:3000, fill:"forwards"});
  // un riflesso che scorre sul metallo
  const sheen = mk(fx, "t2sheen", {left:L+"px", top:T+"px", width:g.W+"px", height:g.H+"px"});
  sheen.animate([{opacity:0, backgroundPosition:"-150% 0"},{opacity:0, offset:.55},{opacity:1, offset:.65},{opacity:1, backgroundPosition:"250% 0", offset:.85},{opacity:0, backgroundPosition:"250% 0"}], {duration:3000, fill:"forwards"});
  c.el.animate([{opacity:0},{opacity:0, offset:.74},{opacity:1, filter:"grayscale(1) brightness(1.8) contrast(1.6)", offset:.8},{opacity:1, filter:"grayscale(.6) brightness(1.3) contrast(1.2)", offset:.9},{opacity:1, filter:"none"}], {duration:3200});
  setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Terminator 2 · 1991", "t-t2", tTop(g)), 0, 900); }, 2300);
};

// Shrek: il libro delle fiabe chiuso si apre, la pagina «C'era una volta…» si strappa e sotto c'è la carta; tutto intorno la palude
const SWAMP = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="swS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3d2a"/><stop offset=".45" stop-color="#8a9a52"/><stop offset=".62" stop-color="#c9b866"/></linearGradient><linearGradient id="swW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f5e26"/><stop offset="1" stop-color="#1f2a10"/></linearGradient><radialGradient id="swSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff2b0" stop-opacity=".9"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient></defs>
<rect width="400" height="300" fill="url(#swS)"/><circle cx="270" cy="168" r="70" fill="url(#swSun)"/>
<path d="M0 190 Q40 170 70 182 T150 176 T240 184 T330 172 T400 182 V210 H0z" fill="#56683a" opacity=".8"/>
<g fill="#26331a"><path d="M18 210 C22 160 14 120 30 80 C34 120 40 150 36 210z"/><path d="M30 110 C10 100 0 104 -10 112 M30 95 C48 80 60 82 70 88" stroke="#26331a" stroke-width="5" fill="none"/><path d="M350 210 C346 150 360 110 352 60 C366 100 372 160 368 210z"/><path d="M356 100 C380 86 392 90 404 98 M354 120 C336 108 322 110 312 116" stroke="#26331a" stroke-width="5" fill="none"/><path d="M95 210 C98 180 92 160 104 140 C108 165 110 185 108 210z" opacity=".75"/><path d="M290 210 C288 186 296 168 290 150 C300 168 304 190 302 210z" opacity=".75"/></g>
<g stroke="#26331a" stroke-width="1.5" fill="none" opacity=".7"><path d="M30 96 q-2 30 2 50"/><path d="M40 102 q2 26 -1 44"/><path d="M352 92 q3 30 -1 46"/><path d="M362 104 q-2 24 2 40"/></g>
<rect y="205" width="400" height="95" fill="url(#swW)"/>
<g fill="#c9d27a" opacity=".22"><rect x="60" y="214" width="70" height="2" rx="1"/><rect x="230" y="222" width="90" height="2" rx="1"/><rect x="140" y="236" width="60" height="2" rx="1"/><rect x="280" y="250" width="50" height="2" rx="1"/></g>
<g fill="#4d6a22"><ellipse cx="80" cy="262" rx="22" ry="5"/><ellipse cx="300" cy="276" rx="26" ry="6"/><ellipse cx="190" cy="288" rx="18" ry="4"/></g>
<g stroke="#1a2410" stroke-width="2.4" stroke-linecap="round"><path d="M10 300 q4-60 -6-100"/><path d="M22 300 q-2-50 8-86"/><path d="M34 300 q2-40 -4-70"/><path d="M372 300 q-4-60 6-104"/><path d="M386 300 q2-50 -6-90"/><path d="M360 300 q0-36 6-64"/></g>
<g fill="#5a3a1a"><rect x="5" y="196" width="5" height="16" rx="2.5"/><rect x="27" y="212" width="5" height="16" rx="2.5"/><rect x="376" y="200" width="5" height="16" rx="2.5"/></g>
<path d="M120 252 Q160 244 210 250 L214 256 Q162 252 122 258z" fill="#3a2a14"/></svg>`;
FXC.shrek.reveal = function(c){
  const g = S.g, fx = fxStart("fx-shrek", "", "");
  mk(fx, "shswamp2", {}, SWAMP); mk(fx, "shfog");
  loopFx(fx, 260, () => { const fl = mk(fx, "shfly", {left:rnd(0, g.vw)+"px", top:(g.vh*rnd(.35, .75))+"px"}); fl.animate([{opacity:0, transform:"translate(0,0)"},{opacity:1, offset:.3},{opacity:0, transform:`translate(${rnd(-40, 40)}px,${rnd(-30, 10)}px)`}], {duration:1800, fill:"forwards"}).finished.then(() => fl.remove()); });
  loopFx(fx, 220, () => MUDB(fx, g.cx + rnd(-g.vw*.45, g.vw*.45), g.vh - rnd(6, g.vh*.2), rnd(10, 26)));
  const L = g.cx - g.W/2, T = g.cy - g.H/2;
  // il libro: copertina che si apre, pagina con la fiaba che poi si strappa in due
  const bk = document.createElement("div"); bk.className = "shbk"; Object.assign(bk.style, {left:L+"px", top:T+"px", width:g.W+"px", height:g.H+"px", zIndex:35}); area.appendChild(bk); fx._extra.push(bk); // sopra la carta: la carta è sotto la pagina
  const pg = mk(bk, "shpg2", {}, `<p>C'era una volta…</p><i></i><i></i><i></i><i></i><i></i><i></i>`);
  const tl = mk(bk, "shtear l", {}, pg.innerHTML), tr = mk(bk, "shtear r", {}, pg.innerHTML);
  const cv = mk(bk, "shcover", {}, `<span>Fiabe</span>`);
  bk.animate([{opacity:0, transform:"translateY(30px) scale(.9)"},{opacity:1, transform:"none"}], {duration:500, fill:"both"});
  setTimeout(() => bk.classList.add("open"), 1250);
  cv.animate([{transform:"perspective(900px) rotateY(0deg)"},{transform:"perspective(900px) rotateY(0deg)", offset:.25},{transform:"perspective(900px) rotateY(-178deg)", offset:.55},{transform:"perspective(900px) rotateY(-178deg)", opacity:1, offset:.6},{transform:"perspective(900px) rotateY(-178deg)", opacity:0}], {duration:2400, easing:"ease-in-out", fill:"forwards"});
  // lo strappo: la pagina intera sparisce e le due metà volano via
  const tearAt = 2050;
  c.el.style.opacity = 0;
  setTimeout(() => { if (!fx.isConnected) { c.el.style.opacity = 1; return; } pg.style.opacity = 0; c.el.style.opacity = 1; bk.classList.add("torn");
    [tl, tr].forEach((h, k) => { h.style.opacity = 1; h.animate([{transform:"none"},{transform:k ? "translate(30%,-12%) rotate(14deg)" : "translate(-30%,-8%) rotate(-12deg)", offset:.55},{opacity:0, transform:k ? "translate(140%,60%) rotate(50deg)" : "translate(-140%,70%) rotate(-45deg)"}], {duration:1200, easing:"ease-in", fill:"forwards"}); }); }, tearAt);
  setTimeout(() => { if (!fx.isConnected) return; for (let k = 0; k < 10; k++) { const s = mk(fx, "shscrap", {left:(g.cx + rnd(-g.W*.2, g.W*.2))+"px", top:(T + g.H*rnd(.2, .8))+"px"}); s.animate([{transform:"translate(0,0) rotate(0deg)", opacity:1},{transform:`translate(${rnd(-g.W, g.W)}px,${rnd(60, 220)}px) rotate(${rnd(-300, 300)}deg)`, opacity:0}], {duration:rnd(900, 1400), easing:"cubic-bezier(.2,.6,.4,1)", fill:"forwards"}).finished.then(() => s.remove()); } }, tearAt);
  setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Shrek · 2001", "t-shrek", tTop(g)), 0, 900); }, 2400);
};
FXC.shrek.hold = 3300;

// Iron Man: uno schermo olografico dove il progetto viene disegnato, ruota, si analizza e poi si materializza
FXC.ironman.reveal = function(c){
  const g = S.g, fx = fxStart("fx-iron", "", "");
  mk(fx, "irbg"); mk(fx, "irfloor");
  const L = g.cx - g.W/2, T = g.cy - g.H/2;
  // anelli dell'interfaccia attorno al progetto
  const hs = Math.min(g.vw*.98, g.W*2.2), hud = mk(fx, "irhud", {left:(g.cx - hs/2)+"px", top:(g.cy - hs/2)+"px", width:hs+"px", height:hs+"px"}, `<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" stroke-dasharray="2 6"/><circle cx="100" cy="100" r="88" stroke-dasharray="40 14 8 14"/><circle cx="100" cy="100" r="80" stroke-dasharray="1 3" opacity=".6"/><path d="M100 0v10M100 190v10M0 100h10M190 100h10"/></svg>`);
  hud.animate([{opacity:0, transform:"scale(.6) rotate(-40deg)"},{opacity:1, transform:"scale(1) rotate(0deg)", offset:.25},{opacity:1, transform:"scale(1) rotate(60deg)", offset:.8},{opacity:0, transform:"scale(1.15) rotate(80deg)"}], {duration:3300, easing:"ease-out", fill:"forwards"});
  // il progetto in fil di ferro che ruota nello spazio
  const wrap = mk(fx, "irwire3d", {left:L+"px", top:T+"px", width:g.W+"px", height:g.H+"px"});
  const wire = mk(wrap, "irwire", {}, `<svg viewBox="0 0 100 147" preserveAspectRatio="none" aria-hidden="true"><rect x="1" y="1" width="98" height="145" rx="4" pathLength="100"/><path d="M1 30H99M1 73H99M1 116H99M25 1V146M50 1V146M75 1V146" pathLength="100" opacity=".55"/><path d="M1 1L99 146M99 1L1 146" pathLength="100" opacity=".3"/><rect x="12" y="12" width="76" height="123" rx="2" pathLength="100" opacity=".7"/></svg>`);
  wrap.animate([{transform:"perspective(800px) rotateY(-70deg) rotateX(18deg) scale(.7)", opacity:0},{transform:"perspective(800px) rotateY(-30deg) rotateX(12deg) scale(.85)", opacity:1, offset:.2},{transform:"perspective(800px) rotateY(200deg) rotateX(8deg) scale(.9)", offset:.5},{transform:"perspective(800px) rotateY(360deg) rotateX(0deg) scale(1)", offset:.68},{transform:"perspective(800px) rotateY(360deg) scale(1)", opacity:1, offset:.8},{transform:"perspective(800px) rotateY(360deg) scale(1)", opacity:0}], {duration:3300, easing:"ease-in-out", fill:"forwards"});
  // etichette di analisi ai lati, collegate al progetto con una linea
  const labels = [["SCHEMA 01", -1, .18], ["SCALA 1:1", 1, .3], ["ANALISI 100%", -1, .62], ["ANNO 2008", 1, .78]];
  labels.forEach(([t, side, y], k) => { const lw = Math.min(g.vw*.24, 120), x = side < 0 ? Math.max(4, L - lw - 18) : Math.min(g.vw - lw - 4, L + g.W + 18);
    const lb = mk(fx, "irlabel", {left:x+"px", top:(T + g.H*y)+"px", width:lw+"px", textAlign:side < 0 ? "right" : "left"}, `<b>${t}</b><i></i>`);
    lb.animate([{opacity:0, transform:`translateX(${side*-20}px)`},{opacity:1, transform:"none"}], {duration:400, delay:700 + k*260, fill:"both"});
    lb.animate([{opacity:1},{opacity:0}], {duration:300, delay:2700, fill:"forwards"}); });
  // la linea di scansione che scende e "stampa" la carta vera
  const scan = mk(fx, "irscan", {left:(L - 10)+"px", width:(g.W + 20)+"px", top:T+"px"});
  scan.animate([{transform:"translateY(0)", opacity:0},{transform:"translateY(0)", opacity:0, offset:.66},{transform:"translateY(0)", opacity:1, offset:.68},{transform:`translateY(${g.H}px)`, opacity:1, offset:.9},{transform:`translateY(${g.H}px)`, opacity:0}], {duration:3300, fill:"forwards"});
  c.el.animate([{opacity:0, clipPath:"inset(0 0 100% 0)"},{opacity:0, clipPath:"inset(0 0 100% 0)", offset:.67},{opacity:1, clipPath:"inset(0 0 100% 0)", filter:"sepia(1) hue-rotate(160deg) saturate(3) brightness(1.3)", offset:.68},{opacity:1, clipPath:"inset(0 0 0% 0)", filter:"sepia(1) hue-rotate(160deg) saturate(3) brightness(1.3)", offset:.9},{opacity:1, clipPath:"inset(0 0 0% 0)", filter:"none"}], {duration:3500});
  setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Iron Man · 2008", "t-iron", tTop(g)), 0, 900); }, 2500);
};
FXC.ironman.insert = (f, ti, slot) => flyIn(f, ti, slot, {dur:1250, ease:"cubic-bezier(.5,0,.2,1)",
  kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.45}px,${P.dy*.45 - 80}px) scale(1.08)`, offset:.5},{transform:"translate(0px,-20px) scale(1.03)", offset:.8},{transform:"translate(0px,0px) scale(1)"}],
  decorate: fly => { fly.style.isolation = "isolate"; [-.28, .28].forEach(x => { const j = document.createElement("i"); j.className = "irjet"; j.style.left = (50 + x*100) + "%"; fly.appendChild(j);
    j.animate([{transform:"translateX(-50%) scaleY(.8)"},{transform:"translateX(-50%) scaleY(1.2)"}], {duration:90, iterations:Infinity, direction:"alternate"}); }); },
  trail: (x, y, w) => { const by = y + w*1.47/2; for (let s = 0; s < 2; s++) dp("irspark low page", x + rnd(-w*.32, w*.32), by + rnd(0, 10), {}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-15, 15)}px,${rnd(20, 50)}px)`, opacity:0}], {duration:420}); }, every:35,
  after: async (P, slot) => {
    cardTop(slot, 1400);
    for (let s = 0; s < 14; s++) dp("irspark low page", P.cx + rnd(-P.w*.4, P.w*.4), P.y + P.h, {}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-50, 50)}px,${rnd(-10, 30)}px)`, opacity:0}], {duration:rnd(400, 700)});
    dp("irbp page low", P.x - 8, P.y - 8, {width:(P.w + 16)+"px", height:(P.h + 16)+"px"}, [{opacity:1},{opacity:1, offset:.6},{opacity:0}], {duration:1300}).innerHTML = `<svg viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true"><rect x="2" y="2" width="96" height="136" rx="4" pathLength="100"/><path d="M2 47H98M2 93H98M35 2V138M65 2V138" pathLength="100"/></svg>`;
    slot.querySelector(".card")?.animate([{filter:"brightness(1.6) sepia(.4)"},{filter:"none"}], {duration:900});
    await wait2(1300); } });

// Avatar: uno sfondo di giungla bioluminescente più ricco
const PANDORA = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><radialGradient id="pdG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7ff6ff" stop-opacity=".9"/><stop offset="1" stop-color="#7ff6ff" stop-opacity="0"/></radialGradient><radialGradient id="pdM" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7ae6" stop-opacity=".85"/><stop offset="1" stop-color="#ff7ae6" stop-opacity="0"/></radialGradient><linearGradient id="pdF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2ad8ff" stop-opacity="0"/><stop offset="1" stop-color="#2ad8ff" stop-opacity=".25"/></linearGradient></defs>
<g fill="#06263a" opacity=".9"><path d="M40 300 C44 200 30 120 52 40 C60 120 70 200 66 300z"/><path d="M330 300 C326 190 344 110 336 20 C352 110 362 200 356 300z"/></g>
<g fill="#041a29"><path d="M-10 300 C0 230 10 200 40 190 C30 220 34 260 30 300z"/><path d="M410 300 C400 220 384 196 356 188 C368 220 366 260 372 300z"/><path d="M0 300 Q60 250 120 262 T240 258 T400 250 V300z"/></g>
<g fill="none" stroke-linecap="round"><path d="M70 300 C80 260 60 240 74 210" stroke="#0a3a4a" stroke-width="4"/><path d="M74 210 C60 200 52 206 46 214 M74 210 C90 198 100 202 106 210" stroke="#0a3a4a" stroke-width="3"/><path d="M320 300 C312 262 334 244 322 214" stroke="#0a3a4a" stroke-width="4"/><path d="M322 214 C338 204 346 210 352 218 M322 214 C306 202 296 206 290 214" stroke="#0a3a4a" stroke-width="3"/></g>
<g><circle cx="46" cy="214" r="10" fill="url(#pdG)"/><circle cx="106" cy="210" r="9" fill="url(#pdM)"/><circle cx="352" cy="218" r="10" fill="url(#pdG)"/><circle cx="290" cy="214" r="9" fill="url(#pdM)"/><circle cx="150" cy="268" r="14" fill="url(#pdG)"/><circle cx="250" cy="262" r="12" fill="url(#pdM)"/><circle cx="200" cy="280" r="16" fill="url(#pdG)"/><circle cx="20" cy="270" r="12" fill="url(#pdM)"/><circle cx="380" cy="266" r="14" fill="url(#pdG)"/></g>
<g fill="#5ff0ff" opacity=".8"><circle cx="50" cy="120" r="1.6"/><circle cx="58" cy="90" r="1.2"/><circle cx="48" cy="160" r="1.4"/><circle cx="340" cy="80" r="1.6"/><circle cx="346" cy="140" r="1.2"/><circle cx="338" cy="180" r="1.5"/><circle cx="62" cy="60" r="1"/><circle cx="350" cy="50" r="1"/></g>
<rect y="200" width="400" height="100" fill="url(#pdF)"/></svg>`;
FXC.avatar.reveal = (function(base){ return function(c){ base.call(this, c); const fx = S.fx; if (!fx) return;
  fx.querySelector(".avtrees")?.remove(); const bg = mk(fx, "avpandora", {}, PANDORA); fx.querySelector(".avbg").after(bg);
  for (let k = 0; k < 3; k++) mk(fx, "avshaft", {left:(15 + k*30)+"%"}).animate([{opacity:0},{opacity:.5},{opacity:.25}], {duration:3000, delay:k*300, fill:"forwards"});
  [...bg.querySelectorAll("circle[fill^='url']")].forEach((cc, k) => cc.animate([{opacity:.4},{opacity:1}], {duration:rnd(700, 1300), delay:k*90, iterations:Infinity, direction:"alternate"})); }; })(FXC.avatar.reveal);

/* ---------- ritocchi 2: copertina delle fiabe, palude più sporca, albero luminoso di Avatar ---------- */
const FAIRYCOVER = `<svg class="shcv" viewBox="0 0 100 147" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fcL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2a1c"/><stop offset=".5" stop-color="#5a1c12"/><stop offset="1" stop-color="#3a0f0a"/></linearGradient><linearGradient id="fcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b8"/><stop offset=".45" stop-color="#e2b54f"/><stop offset="1" stop-color="#9a6a1c"/></linearGradient></defs>
<rect width="100" height="147" rx="3" fill="url(#fcL)"/>
<rect x="0" y="0" width="9" height="147" fill="#3a0f0a" opacity=".55"/><g stroke="url(#fcG)" stroke-width=".9" opacity=".9"><path d="M1 22h7M1 26h7M1 121h7M1 125h7"/></g>
<rect x="14" y="7" width="80" height="133" rx="2" fill="none" stroke="url(#fcG)" stroke-width="1.6"/><rect x="17" y="10" width="74" height="127" rx="1.5" fill="none" stroke="url(#fcG)" stroke-width=".6"/>
<g fill="url(#fcG)"><path d="M17 10c8 0 12 4 12 12-3-5-7-7-12-7z"/><path d="M91 10c-8 0-12 4-12 12 3-5 7-7 12-7z"/><path d="M17 137c8 0 12-4 12-12-3 5-7 7-12 7z"/><path d="M91 137c-8 0-12-4-12-12 3 5 7 7 12 7z"/>
<circle cx="54" cy="10" r="2"/><circle cx="54" cy="137" r="2"/><path d="M40 10q7 5 14 0q7 5 14 0" fill="none" stroke="url(#fcG)" stroke-width=".8"/><path d="M40 137q7-5 14 0q7-5 14 0" fill="none" stroke="url(#fcG)" stroke-width=".8"/></g>
<g transform="translate(54 74)"><ellipse rx="27" ry="36" fill="#4a1410" stroke="url(#fcG)" stroke-width="1.4"/><ellipse rx="23.5" ry="32.5" fill="none" stroke="url(#fcG)" stroke-width=".5"/>
<g fill="url(#fcG)"><path d="M0-30l2 5h-4z"/><path d="M0 30l2-5h-4z"/><path d="M-9-24c3 1.6 6 1.6 9 0 3 1.6 6 1.6 9 0-1.6 3-4.5 4.5-9 3.8-4.5.7-7.4-.8-9-3.8z" opacity=".9"/><path d="M-9 24c3-1.6 6-1.6 9 0 3-1.6 6-1.6 9 0-1.6-3-4.5-4.5-9-3.8-4.5-.7-7.4.8-9 3.8z" opacity=".9"/></g></g>
<text x="54" y="66" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="5" letter-spacing="1.6" fill="url(#fcG)">IL LIBRO</text>
<text x="54" y="74" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-size="5.6" fill="url(#fcG)">delle</text>
<text x="54" y="87" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="700" font-size="14" fill="url(#fcG)">Fiabe</text>
<path d="M40 91.5q14 4 28 0" fill="none" stroke="url(#fcG)" stroke-width=".7"/>
<rect x="92" y="62" width="10" height="22" rx="2" fill="url(#fcG)" stroke="#6a4810" stroke-width=".6"/><circle cx="96" cy="73" r="2" fill="#6a4810"/></svg>`;
FXC.shrek.reveal = (function(base){ return function(c){ base.call(this, c);
  const cv = area.querySelector(".shbk .shcover"); if (cv) { cv.classList.add("v2"); cv.innerHTML = FAIRYCOVER; } }; })(FXC.shrek.reveal);
// palude più sporca all'incollo: schizzi di fango irregolari, colature e bolle scure che scoppiano
const MUDSPLAT = k => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${["M20 6c6 0 7 6 12 5s5 7 1 10 3 9-3 11-7 6-11 2-9 1-11-5-6-8-3-12 5-9 9-6z","M18 4c5 2 4 8 10 7 5 0 7 6 3 9-2 3 4 7 0 11-5 4-9-1-13 2-5 3-10-2-9-7 0-5-6-6-4-11 2-6 8-2 13-11z","M21 8c4-3 9 1 8 6 5 1 6 8 1 10 2 5-3 9-8 7-3 4-10 3-11-2-6-1-7-9-2-11-2-6 6-10 12-10z"][k % 3]}" fill="currentColor"/></svg>`;
FXC.shrek.insert = (f, ti, slot) => flyIn(f, ti, slot, {dur:1250, kf: P => arc(P, 120, 1.1, -8),
  trail: (x, y) => { if (Math.random() < .6) dp("shdrip page", x + rnd(-10, 10), y + rnd(10, 30), {color:["#3e3418","#4f5a1e","#2e2a12"][Math.floor(rnd(0, 3))]}, [{transform:"scale(1)", opacity:1},{transform:`translate(0,${rnd(30, 60)}px) scale(.4,1.6)`, opacity:0}], {duration:600}); }, every:55,
  after: async (P, slot) => {
    cardTop(slot, 1800);
    // grandi schizzi di fango attorno alla casella
    for (let k = 0; k < 14; k++) { const a = rnd(0, Math.PI*2), d = rnd(.55, 1.05), s = rnd(16, 40), x = P.cx + Math.cos(a)*P.w*d, y = P.cy + Math.sin(a)*P.h*d*.8;
      const e = dp("shsplat page", x - s/2, y - s/2, {width:s+"px", height:s+"px", color:["#3e3418","#4f5a1e","#2e2a12","#5a4a20"][k % 4]}, [{transform:`scale(0) rotate(${rnd(0, 360)}deg)`, opacity:1},{transform:`scale(1.15) rotate(${rnd(0, 360)}deg)`, opacity:1, offset:.15},{transform:"scale(1)", opacity:1, offset:.7},{transform:"scale(1) translateY(6px)", opacity:0}], {duration:1700, delay:k*25, easing:"ease-out"}); e.innerHTML = MUDSPLAT(k); }
    // colature che scendono lungo i bordi della carta
    for (let k = 0; k < 6; k++) { const x = P.x + P.w*(.1 + k*.16), e = dp("shrun page", x, P.y + P.h*rnd(.55, .85), {height:"10px", background:["#3e3418","#4f5a1e","#2e2a12"][k % 3]}, [{transform:"scaleY(.2)", opacity:1},{transform:`scaleY(${rnd(3, 6)})`, opacity:1, offset:.7},{transform:`scaleY(${rnd(3, 6)}) translateY(4px)`, opacity:0}], {duration:1600, delay:200 + k*70, easing:"ease-in"}); }
    // bolle scure che si gonfiano e scoppiano
    for (let k = 0; k < 10; k++) { const s = rnd(10, 26), x = P.cx + rnd(-P.w*.8, P.w*.8), y = P.y + P.h + rnd(-6, 16);
      dp("shbub dirty page", x - s/2, y - s/2, {width:s+"px", height:s+"px"}, [{transform:"scale(0)", opacity:0},{transform:"scale(1)", opacity:1, offset:.6},{transform:"scale(1.4)", opacity:0}], {duration:1100, delay:250 + k*100, easing:"ease-out"}); }
    slot.querySelector(".card")?.animate([{transform:"translateY(4px) scale(1.03,.96)", filter:"sepia(.6) brightness(.8)"},{transform:"none", filter:"none"}], {duration:900, easing:"cubic-bezier(.3,1.6,.5,1)"});
    await wait2(1800); } });
// Avatar: un grande albero dai rami pendenti luminosi, con luci grandi e sfumate che si fondono nello sfondo
const SOULTREE = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="stS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c7ff" stop-opacity=".95"/><stop offset=".6" stop-color="#9a7bff" stop-opacity=".6"/><stop offset="1" stop-color="#6ae6ff" stop-opacity="0"/></linearGradient><filter id="stB" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter></defs>
<path d="M188 300 C190 250 176 220 196 190 C204 175 196 160 200 140 C204 160 196 175 204 190 C224 220 210 250 212 300z" fill="#05121f"/>
<path d="M80 130 C130 96 170 104 200 120 C230 104 270 96 320 130 C280 110 240 112 200 128 C160 112 120 110 80 130z" fill="#05121f"/>
<path d="M200 140 C180 120 140 116 110 124 M200 140 C220 120 260 116 290 124" stroke="#05121f" stroke-width="5" fill="none"/>
<g stroke="url(#stS)" stroke-width="1.6" fill="none" stroke-linecap="round" filter="url(#stB)">${Array.from({length:46}, (_, i) => { const x = 86 + i*5 + (i % 3)*1.3, y0 = 118 + Math.abs(i - 23)*.55, L = 60 + ((i*37) % 70); return `<path d="M${x} ${y0} q${(i % 2 ? 3 : -3)} ${L*.5} ${(i % 3) - 1} ${L}"/>`; }).join("")}</g>
<path d="M0 300 Q100 268 200 276 T400 266 V300z" fill="#03101a"/></svg>`;
FXC.avatar.reveal = (function(base){ return function(c){ base.call(this, c); const fx = S.fx; if (!fx) return;
  fx.querySelectorAll(".avpandora, .avshaft").forEach(e => e.remove());
  const t = mk(fx, "avsoul", {}, SOULTREE); fx.querySelector(".avbg").after(t);
  t.querySelectorAll("g path").forEach((p, k) => p.animate([{opacity:.45},{opacity:1}], {duration:rnd(900, 1600), delay:(k % 9)*120, iterations:Infinity, direction:"alternate", easing:"ease-in-out"}));
  // grandi luci morbide che pulsano e si fondono
  [[.18, .62, "#6ae6ff"], [.82, .58, "#b07bff"], [.5, .45, "#e6c7ff"], [.32, .85, "#ff7ae6"], [.7, .88, "#6ae6ff"], [.5, .95, "#9a7bff"]].forEach(([x, y, col], k) => {
    const s = Math.max(S.g.vw, S.g.vh)*(.45 + (k % 3)*.12), l = mk(fx, "avglow", {left:(S.g.vw*x - s/2)+"px", top:(S.g.vh*y - s/2)+"px", width:s+"px", height:s+"px", background:`radial-gradient(circle,${col}55,${col}22 40%,transparent 70%)`});
    l.animate([{opacity:0, transform:"scale(.8)"},{opacity:1, transform:"scale(1)"}], {duration:1400, delay:k*150, fill:"both"});
    l.animate([{transform:"scale(1)"},{transform:"scale(1.12)"}], {duration:2200 + k*300, delay:1400, iterations:Infinity, direction:"alternate", easing:"ease-in-out"}); }); }; })(FXC.avatar.reveal);

/* ---------- ritocchi 3: pozza di metallo vista dall'alto, fango sotto la carta, atmosfera di Pandora ---------- */
FXC.terminator2.insert = (f, ti, slot) => { let P0 = null;
  return flyIn(f, ti, slot, {dur:3800, ease:"linear",
    kf: P => { P0 = P; return [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0*.9})`, offset:.14},{transform:"translate(0px,0px) scale(1)", offset:.15},{transform:"translate(0px,0px) scale(1)"}]; },
    decorate: fly => { const cd = fly.querySelector(".card");
      cd.animate([{opacity:1, filter:"none", clipPath:"inset(0 0 0% 0)"},{opacity:1, filter:"grayscale(1) brightness(1.7) contrast(1.5)", clipPath:"inset(0 0 0% 0)", offset:.08},{opacity:0, clipPath:"inset(0 0 0% 0)", offset:.14},{opacity:0, clipPath:"inset(0 0 100% 0)", offset:.141},{opacity:0, clipPath:"inset(0 0 0% 0)", offset:.142},{opacity:0, offset:.87},{opacity:1, filter:"grayscale(1) brightness(1.8) contrast(1.6)", offset:.91},{opacity:1, filter:"grayscale(.6) brightness(1.3) contrast(1.2)", offset:.96},{opacity:1, filter:"none"}], {duration:3800, fill:"forwards"});
      // la pozza vista dall'alto: tante gocce che si fondono (filtro goo) e scorrono insieme, deformandosi
      setTimeout(() => { const P = P0; if (!P) return;
        const sx = P.cx + P.dx, sy = P.cy + P.dy, pad = P.w*1.2, L = Math.min(sx, P.cx) - pad, T = Math.min(sy, P.cy) - pad, W = Math.abs(sx - P.cx) + pad*2, H = Math.abs(sy - P.cy) + pad*2;
        const box = document.createElement("div"); box.className = "t2pud"; Object.assign(box.style, {left:L+"px", top:T+"px", width:W+"px", height:H+"px"}); document.body.appendChild(box);
        const n = 9, r = P.w*.3, ex = (i) => ({x:P.cx - L + ((i % 3) - 1)*P.w*.26, y:P.cy - T + (Math.floor(i/3) - 1)*P.h*.3});
        for (let i = 0; i < n; i++) { const b = document.createElement("i"); b.className = "t2liq"; const s = r*rnd(.8, 1.25); Object.assign(b.style, {left:(-s/2)+"px", top:(-s/2)+"px", width:s+"px", height:s+"px", borderRadius:"50%"}); box.appendChild(b);
          const lag = i*.008, a = rnd(0, Math.PI*2), wob = P.w*.22, e = ex(i), x0 = sx - L, y0 = sy - T, mx = (x0 + e.x)/2, my = (y0 + e.y)/2, nx = -(e.y - y0), ny = e.x - x0, nl = Math.hypot(nx, ny) || 1, side = rnd(-1, 1)*P.w*.35;
          b.animate([
            {transform:`translate(${x0}px,${y0}px) scale(.2)`},
            {transform:`translate(${x0 + Math.cos(a)*wob*.4}px,${y0 + Math.sin(a)*wob*.4}px) scale(1)`, offset:.15 + lag},
            {transform:`translate(${x0 + (mx - x0)*.5 + Math.cos(a + 1)*wob}px,${y0 + (my - y0)*.5 + Math.sin(a + 1)*wob}px) scale(.85)`, offset:.32 + lag},
            {transform:`translate(${mx + nx/nl*side}px,${my + ny/nl*side}px) scale(.75)`, offset:.48 + lag},
            {transform:`translate(${e.x + (mx - e.x)*.35 + Math.cos(a + 2)*wob}px,${e.y + (my - e.y)*.35 + Math.sin(a + 2)*wob}px) scale(.9)`, offset:.62 + lag},
            {transform:`translate(${P.cx - L + Math.cos(a)*wob*.3}px,${P.cy - T + Math.sin(a)*wob*.3}px) scale(1.15)`, offset:.72},
            {transform:`translate(${P.cx - L + Math.cos(a)*P.w*.12}px,${P.cy - T + Math.sin(a)*P.h*.12}px) scale(.85)`, offset:.78},
            {transform:`translate(${P.cx - L + Math.cos(a)*P.w*.28}px,${P.cy - T + Math.sin(a)*P.h*.3}px) scale(.45)`, offset:.83},
            {transform:`translate(${P.cx - L}px,${P.cy - T}px) scale(0)`, offset:.86},
            {transform:`translate(${P.cx - L}px,${P.cy - T}px) scale(0)`}], {duration:3800, easing:"ease-in-out", fill:"forwards"}); }
        // al centro della casella la pozza si raccoglie e prende la forma rettangolare della carta
        // dalla pozza nasce direttamente un rettangolo con gli angoli vivi che si allarga fino alla misura della carta
        const rc2 = document.createElement("i"); rc2.className = "t2rect"; Object.assign(rc2.style, {left:P.x+"px", top:P.y+"px", width:P.w+"px", height:P.h+"px", zIndex:26}); document.body.appendChild(rc2);
        rc2.innerHTML = `<i class="t2tone"></i>`;
        rc2.firstChild.animate([{opacity:1},{opacity:1, offset:.76},{opacity:0, offset:.88},{opacity:0}], {duration:3800, fill:"forwards"});
        rc2.animate([{opacity:0, transform:"scale(.42,.3)"},{opacity:0, transform:"scale(.42,.3)", offset:.715},{opacity:1, transform:"scale(.45,.33)", offset:.73},{opacity:1, transform:"scale(.75,.68)", offset:.78},{opacity:1, transform:"scale(1.02,1.01)", offset:.85},{opacity:1, transform:"scale(1,1)", offset:.88},{opacity:1, transform:"scale(1,1)", offset:.96},{opacity:0, transform:"scale(1,1)"}], {duration:3800, easing:"ease-out", fill:"forwards"}).finished.then(() => rc2.remove());
        // il liquido si affila fino agli angoli vivi della carta, poi un riflesso scorre sul metallo
        const sh = document.createElement("i"); sh.className = "t2sheen"; Object.assign(sh.style, {position:"absolute", left:P.x+"px", top:P.y+"px", width:P.w+"px", height:P.h+"px", zIndex:27}); document.body.appendChild(sh);
        sh.animate([{opacity:0, backgroundPosition:"-150% 0"},{opacity:0, offset:.84},{opacity:1, offset:.86},{opacity:1, backgroundPosition:"250% 0", offset:.95},{opacity:0, backgroundPosition:"250% 0"}], {duration:3800, fill:"forwards"}).finished.then(() => sh.remove());
        box.animate([{opacity:1},{opacity:1, offset:.95},{opacity:0}], {duration:3800, fill:"forwards"}).finished.then(() => box.remove());
      }, 0); },
    after: async (P, slot) => { cardTop(slot, 800); slot.querySelector(".card")?.animate([{filter:"grayscale(1) brightness(1.5) contrast(1.4)"},{filter:"none"}], {duration:800}); await wait2(800); } }); };
// Avatar senza rosso e azzurro: la profondità si racconta con la prospettiva e con semi luminosi vicini e lontani
// Terminator 2, uscita dalla bustina più omogenea: le gocce cadono una alla volta e ogni goccia allarga la pozza; poi la pozza sale e diventa la carta
FXC.terminator2.reveal = function(c){
  const g = S.g, fx = fxStart("fx-t2", "", ""), D = 3300;
  mk(fx, "t2bg");
  const L = g.cx - g.W/2, T = g.cy - g.H/2, B = g.cy + g.H/2;
  const goo = mk(fx, "t2goo", {left:(L - g.W*.5)+"px", top:"0px", width:(g.W*2)+"px", height:(B + g.W*.3)+"px"});
  const gx = v => v - (L - g.W*.5);
  const hits = [350, 650, 950, 1250], fall = 520;
  // le gocce: una dopo l'altra cadono nello stesso punto
  hits.forEach((t, k) => { const s = g.W*(.16 - k*.015), x = g.cx + (k % 2 ? 1 : -1)*k*6, d = mk(goo, "t2liq", {left:gx(x - s/2)+"px", top:"0px", width:s+"px", height:(s*1.25)+"px", borderRadius:"50% 50% 50% 50%/60% 60% 40% 40%"});
    d.animate([{transform:`translateY(${-s*2}px) scaleY(1)`, opacity:1},{transform:`translateY(${B - s*.9}px) scaleY(1.25)`, opacity:1, offset:.92},{transform:`translateY(${B - s*.3}px) scale(1.3,.4)`, opacity:1}], {duration:fall, delay:t - fall, easing:"cubic-bezier(.55,0,1,.6)", fill:"both"});
    d.animate([{opacity:1},{opacity:0}], {duration:120, delay:t + 40, fill:"forwards"}); });
  // la pozza cresce a ogni goccia, con un piccolo rimbalzo
  const pw = g.W*1.5, pool = mk(goo, "t2liq", {left:gx(g.cx - pw/2)+"px", top:(B - pw*.08)+"px", width:pw+"px", height:(pw*.16)+"px", borderRadius:"50%"});
  const kf = [{transform:"scale(0,0)", offset:0},{transform:"scale(0,0)", offset:hits[0]/D}];
  hits.forEach((t, k) => { const v = .3 + k*.23; kf.push({transform:`scale(${v*1.1},${v*1.25})`, offset:(t + 90)/D}, {transform:`scale(${v},${v})`, offset:(t + 260)/D}); });
  kf.push({transform:"scale(.98,1)", offset:.49},{transform:"scale(.6,.75)", offset:.6},{transform:"scale(.25,.4)", offset:.7},{transform:"scale(0,.2)", offset:.76},{transform:"scale(0,.2)", offset:1});
  pool.animate(kf, {duration:D, easing:"ease-out", fill:"forwards"});
  // a ogni impatto: due cerchi sulla superficie e qualche schizzo
  hits.forEach((t, k) => { [0, 160].forEach(dl => { const rw = pw*(.35 + k*.12), rp = mk(fx, "t2ripple", {left:(g.cx - rw/2)+"px", top:(B - rw*.06)+"px", width:rw+"px", height:(rw*.12)+"px"});
      rp.animate([{transform:"scale(.15)", opacity:0},{transform:"scale(.25)", opacity:.9, offset:.08},{transform:"scale(1.2)", opacity:0}], {duration:900, delay:t + dl, easing:"ease-out", fill:"both"}); });
    for (let j = 0; j < 5; j++) { const sp = mk(fx, "t2drop", {left:(g.cx + rnd(-8, 8))+"px", top:(B - 6)+"px"}), dx = rnd(-g.W*.35, g.W*.35);
      sp.animate([{transform:"translate(0,0) scale(.3)", opacity:0},{transform:"translate(0,0) scale(.55)", opacity:1, offset:.05},{transform:`translate(${dx*.6}px,${-rnd(25, 55)}px) scale(.45)`, opacity:1, offset:.5},{transform:`translate(${dx}px,0) scale(.25)`, opacity:0}], {duration:620, delay:t, easing:"ease-out", fill:"both"}); } });
  // la pozza sale e diventa la carta, ondeggiando come un liquido
  const col = mk(goo, "t2liq", {left:gx(L + g.W*.06)+"px", top:T+"px", width:(g.W*.88)+"px", height:g.H+"px", borderRadius:"14px", transformOrigin:"50% 100%"});
  col.animate([{transform:"scale(.4,0) skewX(0deg)"},{transform:"scale(.4,0) skewX(0deg)", offset:.4},{transform:"scale(.55,.35) skewX(5deg)", offset:.5},{transform:"scale(.8,.65) skewX(-4deg)", offset:.59},{transform:"scale(1.02,.92) skewX(2.5deg)", offset:.67},{transform:"scale(1.15,1.03) skewX(-1deg)", offset:.73},{transform:"scale(1.12,1) skewX(.4deg)", offset:.78},{transform:"scale(1.13,1) skewX(0deg)"}], {duration:D, easing:"ease-in-out", fill:"forwards"});
  goo.animate([{opacity:1},{opacity:1, offset:.88},{opacity:0}], {duration:D, fill:"forwards"});
  col.animate([{borderRadius:"14px"},{borderRadius:"14px", offset:.62},{borderRadius:"2px", offset:.72},{borderRadius:"2px"}], {duration:D, fill:"forwards"});
  gooBlur("t2goo", 9, .4, D*.63, D*.1);
  const sheen = mk(fx, "t2sheen", {left:L+"px", top:T+"px", width:g.W+"px", height:g.H+"px"});
  sheen.animate([{opacity:0, backgroundPosition:"-150% 0"},{opacity:0, offset:.6},{opacity:1, offset:.68},{opacity:1, backgroundPosition:"250% 0", offset:.86},{opacity:0, backgroundPosition:"250% 0"}], {duration:D, fill:"forwards"});
  c.el.animate([{opacity:0},{opacity:0, offset:.76},{opacity:1, filter:"grayscale(1) brightness(1.8) contrast(1.6)", offset:.82},{opacity:1, filter:"grayscale(.6) brightness(1.3) contrast(1.2)", offset:.91},{opacity:1, filter:"none"}], {duration:D + 200});
  setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Terminator 2 · 1991", "t-t2", tTop(g)), 0, 900); }, 2500);
};
FXC.terminator2.hold = 3600;
FXC.avatar.reveal = (function(base){ return function(c){ base.call(this, c); const fx = S.fx; if (!fx) return; const g = S.g;
  c.el.getAnimations().forEach(a => a.cancel());
  const T0 = c.t || "";
  c.el.animate([
    {opacity:0, transform:`${T0} perspective(900px) translateZ(-700px) rotateY(-38deg) rotateX(14deg)`, filter:"blur(8px) brightness(.45)"},
    {opacity:1, transform:`${T0} perspective(900px) translateZ(-260px) rotateY(20deg) rotateX(-6deg)`, filter:"blur(2.5px) brightness(.75)", offset:.45},
    {opacity:1, transform:`${T0} perspective(900px) translateZ(50px) rotateY(-7deg) rotateX(3deg)`, filter:"blur(0px) brightness(1.1)", offset:.75},
    {opacity:1, transform:T0, filter:"none"}], {duration:3000, easing:"cubic-bezier(.3,.1,.25,1)"});
  // semi luminosi vicinissimi, grandi e sfocati, che passano davanti come in un film in 3D
  loopFx(fx, 380, () => { const s = rnd(26, 60), x = rnd(-20, g.vw), y = rnd(g.vh*.1, g.vh*.9), e = mk(fx, "avnear", {left:x+"px", top:y+"px", width:s+"px", height:s+"px", filter:`blur(${rnd(4, 9)}px)`});
    e.animate([{transform:"translate(0,0) scale(.6)", opacity:0},{opacity:.85, offset:.3},{transform:`translate(${rnd(-90, 90)}px,${-rnd(60, 160)}px) scale(1.2)`, opacity:0}], {duration:rnd(2200, 3200), easing:"ease-in-out", fill:"forwards"}).finished.then(() => e.remove()); }); }; })(FXC.avatar.reveal);
FXC.avatar.insert = (f, ti, slot) => flyIn(f, ti, slot, {dur:2400, ease:"cubic-bezier(.42,0,.2,1)",
  kf: P => [
    {transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) perspective(700px) rotateY(0deg) rotateX(0deg)`},
    {transform:`translate(${P.dx*.6}px,${P.dy*.6 - 70}px) scale(${(P.s0 + 1.1)/2}) perspective(700px) rotateY(22deg) rotateX(-8deg)`, offset:.35},
    {transform:`translate(${P.dx*.2}px,${P.dy*.2 - 50}px) scale(1.08) perspective(700px) rotateY(-12deg) rotateX(5deg)`, offset:.65},
    {transform:"translate(0px,-12px) scale(1.02) perspective(700px) rotateY(3deg) rotateX(-1deg)", offset:.86},
    {transform:"translate(0px,0px) scale(1) perspective(700px) rotateY(0deg) rotateX(0deg)"}],
  decorate: fly => { fly.querySelector(".card").animate([{boxShadow:"0 0 0 rgba(110,230,255,0)"},{boxShadow:"0 0 26px 6px rgba(110,230,255,.7)", offset:.4},{boxShadow:"0 0 14px 2px rgba(176,123,255,.5)"}], {duration:2400, fill:"forwards"}); },
  trail: (x, y, w) => { for (let k = 0; k < 2; k++) dp("avseed low page", x + rnd(-w*.6, w*.6), y + rnd(-w*.6, w*.6), {}, [{transform:"scale(1)", opacity:.9},{transform:`translate(${rnd(-25, 25)}px,${-rnd(30, 70)}px) scale(.3)`, opacity:0}], {duration:1500, easing:"ease-out"}); }, every:60,
  after: async (P, slot) => {
    const top = cardTop(slot, 1800); top?.firstElementChild?.animate([{boxShadow:"0 0 14px 2px rgba(176,123,255,.5)"},{boxShadow:"0 0 0 rgba(110,230,255,0)"}], {duration:1600, fill:"forwards"});
    for (let k = 0; k < 16; k++) { const a = k/16*Math.PI*2; dp("avseed low page", P.cx + Math.cos(a)*P.w*.55, P.cy + Math.sin(a)*P.h*.5, {}, [{transform:"scale(.4)", opacity:0},{transform:`translate(${Math.cos(a)*P.w*.25}px,${Math.sin(a)*P.h*.2 - 20}px) scale(1)`, opacity:1, offset:.35},{transform:`translate(${Math.cos(a)*P.w*.45}px,${Math.sin(a)*P.h*.3 - 70}px) scale(.4)`, opacity:0}], {duration:1800, delay:k*30, easing:"ease-out"}); }
    await wait2(1600); } });
FXC.shrek.insert = (f, ti, slot) => flyIn(f, ti, slot, {dur:1250, kf: P => arc(P, 120, 1.1, -8),
  trail: (x, y) => { if (Math.random() < .6) dp("shdrip page", x + rnd(-10, 10), y + rnd(10, 30), {color:["#3e3418","#4f5a1e","#2e2a12"][Math.floor(rnd(0, 3))]}, [{transform:"scale(1)", opacity:1},{transform:`translate(0,${rnd(30, 60)}px) scale(.4,1.6)`, opacity:0}], {duration:600}); }, every:55,
  after: async (P, slot) => {
    cardTop(slot, 2000);
    // la carta si schianta in una fanghiglia: una pozza di fango sotto, tante macchie che si allargano e schizzi tutto intorno
    const cols = ["#3e3418","#4f5a1e","#2e2a12","#5a4a20","#463a16"];
    const pool = dp("shmudpool page", P.cx - P.w*1.05, P.cy - P.h*.8, {width:(P.w*2.1)+"px", height:(P.h*1.6)+"px"}, [{transform:"scale(.2)", opacity:1},{transform:"scale(1.06)", opacity:1, offset:.14},{transform:"scale(1)", opacity:1, offset:.8},{opacity:0}], {duration:2600, easing:"cubic-bezier(.2,.9,.3,1)"}); pool.innerHTML = MUDSPLAT(0) + MUDSPLAT(2);
    for (let k = 0; k < 30; k++) { const a = k/30*Math.PI*2 + rnd(-.15, .15), rr = rnd(.48, .95), ox = Math.cos(a)*P.w*rr, oy = Math.sin(a)*P.h*rr*.8, s = rnd(20, 54);
      const e = dp("shsplat page", P.cx - s/2, P.cy - s/2, {width:s+"px", height:s+"px", color:cols[k % 5]}, [{transform:"translate(0,0) scale(.3)", opacity:1},{transform:`translate(${ox}px,${oy}px) scale(1.15) rotate(${rnd(-120, 120)}deg)`, opacity:1, offset:.16},{transform:`translate(${ox}px,${oy}px) scale(1)`, opacity:1, offset:.8},{transform:`translate(${ox}px,${oy + 5}px) scale(1)`, opacity:0}], {duration:2600, delay:k*8, easing:"cubic-bezier(.2,.9,.3,1)"}); e.innerHTML = MUDSPLAT(k); }
    for (let k = 0; k < 26; k++) { const a = rnd(0, Math.PI*2), d = rnd(.9, 1.5); dp("shsplash page", P.cx, P.cy, {background:cols[k % 5], width:rnd(6, 14)+"px", height:rnd(6, 14)+"px"}, [{transform:"translate(0,0) scale(1)", opacity:1},{transform:`translate(${Math.cos(a)*P.w*d}px,${Math.sin(a)*P.h*d*.75 - 20}px) scale(.7)`, opacity:1, offset:.35},{transform:`translate(${Math.cos(a)*P.w*d*1.05}px,${Math.sin(a)*P.h*d*.75 + 10}px) scale(.6)`, opacity:1, offset:.8},{opacity:0}], {duration:2400, easing:"cubic-bezier(.2,.9,.3,1)"}); }
    // un po' di fango schizza anche sui bordi della carta e cola giù
    for (let k = 0; k < 8; k++) { const x = P.x + (k < 4 ? rnd(-6, P.w*.25) : rnd(P.w*.75, P.w + 6)), y = P.y + P.h*rnd(.65, .98), s = rnd(10, 20);
      const e = dp("shsplat ontop page", x - s/2, y - s/2, {width:s+"px", height:s+"px", color:cols[k % 5]}, [{transform:"scale(0)", opacity:1},{transform:"scale(1.1)", opacity:1, offset:.15},{transform:"scale(1) translateY(6px)", opacity:1, offset:.8},{opacity:0}], {duration:2200, delay:120, easing:"ease-out"}); e.innerHTML = MUDSPLAT(k + 1); }
    slot.querySelector(".card")?.animate([{transform:"translateY(4px) scale(1.03,.96)", filter:"sepia(.6) brightness(.8)"},{transform:"none", filter:"none"}], {duration:900, easing:"cubic-bezier(.3,1.6,.5,1)"});
    await wait2(2600); } });
FXC.avatar.reveal = (function(base){ return function(c){ base.call(this, c); const fx = S.fx; if (!fx) return;
  fx.querySelectorAll(".avsoul, .avglow").forEach(e => e.remove());
  // solo l'atmosfera: grandi luci morbide che riempiono tutto lo sfondo e si fondono tra loro
  const C = ["#6ae6ff", "#b07bff", "#e6c7ff", "#ff7ae6", "#5a9bff", "#7affd8"];
  for (let k = 0; k < 14; k++) { const x = (k % 4 + .5)/4 + rnd(-.08, .08), y = (Math.floor(k/4) + .4)/3.6 + rnd(-.06, .06), col = C[k % C.length], s = Math.max(S.g.vw, S.g.vh)*rnd(.4, .62);
    const l = mk(fx, "avglow", {left:(S.g.vw*x - s/2)+"px", top:(S.g.vh*y - s/2)+"px", width:s+"px", height:s+"px", background:`radial-gradient(circle,${col}50,${col}20 42%,transparent 70%)`});
    l.animate([{opacity:0, transform:"scale(.8)"},{opacity:1, transform:"scale(1)"}], {duration:1400, delay:k*80, fill:"both"});
    l.animate([{transform:"scale(1) translate(0,0)"},{transform:`scale(1.12) translate(${rnd(-12, 12)}px,${rnd(-12, 12)}px)`}], {duration:2000 + k*190, delay:1400, iterations:Infinity, direction:"alternate", easing:"ease-in-out"}); } }; })(FXC.avatar.reveal);


/* ---------- correzioni: Luna, Jazz, West, Lucciole, impronta del T-Rex ---------- */
const GRAMO = `<svg viewBox="0 0 140 150" aria-hidden="true"><defs><linearGradient id="ghg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d27a"/><stop offset=".55" stop-color="#c9952f"/><stop offset="1" stop-color="#7a5418"/></linearGradient></defs><rect x="18" y="112" width="104" height="32" rx="4" fill="#5a3818"/><rect x="18" y="112" width="104" height="6" fill="#7a5028"/><ellipse cx="70" cy="111" rx="46" ry="6" fill="#151515"/><rect x="66" y="98" width="8" height="14" fill="#3a2a14"/><path d="M70 100 C70 80 64 70 58 62" stroke="#b08a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M58 62 L34 6 Q60 -4 92 10 Z" fill="url(#ghg)" stroke="#7a5418" stroke-width="2" stroke-linejoin="round"/><path d="M58 62 L46 8 M58 62 L62 4 M58 62 L78 6" stroke="rgba(90,60,20,.5)" stroke-width="1.5"/><ellipse cx="63" cy="7" rx="29" ry="7" transform="rotate(4 63 7)" fill="#3a2608" opacity=".55"/></svg>`;
const TREX = `<svg viewBox="0 0 120 140" aria-hidden="true"><defs><filter id="mudf" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".08" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter><filter id="mudb"><feGaussianBlur stdDeviation="2.4"/></filter><radialGradient id="wetg" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#0c0703"/><stop offset=".65" stop-color="#20150a"/><stop offset="1" stop-color="#3c2a16"/></radialGradient></defs><g filter="url(#mudf)"><g fill="#a3845a" stroke="#a3845a" stroke-width="12" filter="url(#mudb)" opacity=".85"><path d="M60 128C44 128 37 117 39 105C40 96 37 90 30 83L11 42C8 33 18 28 23 36L44 72C48 77 52 75 52 69L51 18C51 7 69 7 69 18L68 69C68 75 72 77 76 72L97 36C102 28 112 33 109 42L90 83C83 90 80 96 81 105C83 117 76 128 60 128Z"/></g><g fill="#5a4026" stroke="#5a4026" stroke-width="4"><path d="M60 128C44 128 37 117 39 105C40 96 37 90 30 83L11 42C8 33 18 28 23 36L44 72C48 77 52 75 52 69L51 18C51 7 69 7 69 18L68 69C68 75 72 77 76 72L97 36C102 28 112 33 109 42L90 83C83 90 80 96 81 105C83 117 76 128 60 128Z"/></g><g fill="url(#wetg)"><path d="M60 128C44 128 37 117 39 105C40 96 37 90 30 83L11 42C8 33 18 28 23 36L44 72C48 77 52 75 52 69L51 18C51 7 69 7 69 18L68 69C68 75 72 77 76 72L97 36C102 28 112 33 109 42L90 83C83 90 80 96 81 105C83 117 76 128 60 128Z"/></g></g><g fill="#6b5034" opacity=".7"><circle cx="10" cy="98" r="3"/><circle cx="110" cy="102" r="2.5"/><circle cx="24" cy="126" r="2"/><circle cx="98" cy="130" r="3"/><circle cx="60" cy="3" r="2"/></g><ellipse cx="54" cy="106" rx="8" ry="3.5" fill="#fff" opacity=".07"/></svg>`;

Object.assign(FXC.viaggioluna, {
  // come a teatro: la Luna dipinta cala con le funi sul palco stellato e la carta compare con un trucco di sostituzione
  reveal(c){
    const g = S.g, fx = fxStart("fx-luna", "", ""); grain(fx, .2); scratches(fx);
    mk(fx, "lunabg");
    for (let k = 0; k < 30; k++) { const s = mk(fx, "lstar", {left:rnd(2, 98)+"%", top:rnd(2, 92)+"%", fontSize:rnd(8, 18)+"px"}, "✦"); s.animate([{opacity:.15},{opacity:1}], {duration:rnd(500, 1200), iterations:Infinity, direction:"alternate", delay:rnd(0, 600)}); }
    const ms = Math.min(g.vw*.22, g.W*.42), mx = g.vw - ms - 10, my = Math.max(4, tTop(g) - ms - 4);
    const prop = mk(fx, "lprop", {left:mx+"px", top:"0", width:ms+"px", height:(my + ms)+"px"}, `<b></b><b></b><div>${MOONFACE}</div>`);
    prop.animate([{transform:`translateY(${-(my + ms + 20)}px)`},{transform:`translateY(${-(my + ms + 20)}px)`, offset:.15},{transform:"translateY(8px)", offset:.6, easing:"ease-out"},{transform:"translateY(-4px)", offset:.75},{transform:"translateY(0)"}], {duration:2200, easing:"cubic-bezier(.3,0,.4,1)", fill:"forwards"});
    prop.querySelector("div").animate([{transform:"rotate(-3deg)"},{transform:"rotate(3deg)"}], {duration:1300, iterations:Infinity, direction:"alternate", easing:"ease-in-out"});
    // trucco di sostituzione alla Méliès: uno sbuffo di fumo e la carta è lì
    setTimeout(() => { if (!fx.isConnected) return; const p = mk(fx, "lpuff", {left:(g.cx - g.W*.7)+"px", top:(g.cy - g.W*.7)+"px", width:(g.W*1.4)+"px", height:(g.W*1.4)+"px", zIndex:59}); p.animate([{transform:"scale(.3)", opacity:1},{transform:"scale(1.2)", opacity:.9, offset:.35},{transform:"scale(1.6)", opacity:0}], {duration:1100, easing:"ease-out", fill:"forwards"});
      for (let k = 0; k < 12; k++) { const a = k/12*Math.PI*2, s = mk(fx, "lstar", {left:g.cx+"px", top:g.cy+"px", fontSize:"16px", zIndex:60}, "✦"); s.animate([{transform:"translate(-50%,-50%)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*g.W*.8}px),calc(-50% + ${Math.sin(a)*g.H*.6}px))`, opacity:0}], {duration:1000, easing:"ease-out", fill:"forwards"}); } }, 1500);
    c.el.animate([{opacity:0, filter:"grayscale(1) contrast(1.3)"},{opacity:0, offset:.5},{opacity:1, filter:"grayscale(1) contrast(1.3)", offset:.52},{opacity:1, filter:"grayscale(.5)", offset:.85},{opacity:1, filter:"none"}], {duration:3000});
    setTimeout(() => { if (fx.isConnected) fadeIn(ttl(fx, "Le Voyage dans la Lune · 1902", "t-luna", tTop(g))); }, 2200);
  }
});

Object.assign(FXC.jazzsinger, {
  reveal(c){
    const g = S.g, fx = fxStart("fx-jazz", "", ""); grain(fx, .16);
    mk(fx, "jazzbg");
    const ds = g.W*.8, disc = mk(fx, "jdisc", {left:(g.cx - ds/2)+"px", top:(g.cy + g.H*.5 - ds*.35)+"px", width:ds+"px", height:ds+"px"}, DISC);
    disc.animate([{opacity:0, transform:"scale(.6) rotate(0deg)"},{opacity:1, transform:"scale(1) rotate(300deg)", offset:.3},{opacity:1, transform:"scale(1) rotate(1000deg)"}], {duration:3200, easing:"linear", fill:"forwards"});
    const gw = Math.min(g.W*.55, (g.vw - g.W)/2 + g.W*.35), gr = mk(fx, "jgramo", {left:(g.cx + g.W*.5 - gw*.3)+"px", top:(g.cy + g.H*.5 - gw*1.05)+"px", width:gw+"px", height:(gw*150/140)+"px"}, GRAMO);
    gr.animate([{opacity:0, transform:"translateY(30px)"},{opacity:1, transform:"none"}], {duration:700, delay:300, easing:"ease-out", fill:"both"});
    setTimeout(() => { if (!fx.isConnected) return;
      loopFx(fx, 380, () => { const w = mk(fx, "jwave", {left:(g.cx - g.W*.5)+"px", top:(g.cy - g.W*.5)+"px", width:g.W+"px", height:g.W+"px"}); w.animate([{transform:"scale(.6)", opacity:.8},{transform:"scale(2.3)", opacity:0}], {duration:1500, easing:"ease-out", fill:"forwards"}).finished.then(() => w.remove()); });
      loopFx(fx, 240, () => { const n = mk(fx, "note", {left:(g.cx + rnd(-g.W*.8, g.W*.8))+"px", top:(g.cy + g.H*.4)+"px", fontSize:rnd(22, 36)+"px", color:"#f2d27a"}); n.textContent = NOTES[Math.random()*4 | 0]; n.animate([{transform:"translateY(0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-40, 40)}px,${-rnd(140, 260)}px) rotate(${rnd(-30, 30)}deg)`, opacity:0}], {duration:1800, easing:"ease-out", fill:"forwards"}).finished.then(() => n.remove()); });
      fadeIn(ttl(fx, "«Non avete ancora sentito niente!»", "t-jazz", tTop(g)));
    }, 900);
    c.el.animate([{opacity:0, filter:"grayscale(1) sepia(.5)"},{opacity:1, filter:"grayscale(1) sepia(.5)", offset:.3},{opacity:1, filter:"none"}], {duration:2400});
    setTimeout(() => { if (fx.isConnected) c.el.animate([{transform:c.t},{transform:`${c.t} scale(1.03)`},{transform:c.t}], {duration:380, iterations:4}); }, 1000);
  },
  // disco e onde restano sotto la carta, che rimane in primo piano
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, every:110, kf: P => arc(P, 80, 1.12, -4),
    trail: (x, y) => { const n = dp("note page", x + rnd(-20, 20), y, {fontSize:rnd(18, 28)+"px", color:"#c9a24a"}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${rnd(-30,30)}px,-70px) rotate(${rnd(-20,20)}deg)`, opacity:0}], {duration:1100}); n.textContent = NOTES[Math.random()*4 | 0]; },
    after: async (P, slot) => { const top = cardTop(slot, 2100); const ds = P.w*.7, d = dp("jdisc page", P.cx - ds/2, P.y + P.h - ds*.55, {width:ds+"px", height:ds+"px"}, [{transform:"scale(.3) rotate(0deg)", opacity:0},{transform:"scale(1) rotate(300deg)", opacity:1, offset:.2},{transform:"scale(1) rotate(1100deg)", opacity:1, offset:.85},{transform:"scale(.6) rotate(1300deg)", opacity:0}], {duration:2000, easing:"linear"}); d.innerHTML = DISC;
      for (let k = 0; k < 4; k++) dp("jwave page", P.cx - P.w*.6, P.cy - P.w*.6, {width:(P.w*1.2)+"px", height:(P.w*1.2)+"px"}, [{transform:"scale(.6)", opacity:.8},{transform:"scale(1.8)", opacity:0}], {duration:1100, delay:200 + k*300, easing:"ease-out"});
      top?.animate([{transform:"none"},{transform:"scale(1.04)"},{transform:"none"}], {duration:300, iterations:4, delay:200});
      await wait2(1700); } })
});

Object.assign(FXC.west, {
  // le bande del formato panoramico scendono come al cinema e la casella si avvicina piano, poi armonica e sparo
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:1200, ease:"cubic-bezier(.6,0,.2,1)",
    kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.3}px,${P.dy*.3}px) scale(.9) rotate(-8deg)`, offset:.6},{transform:"translate(0px,0px) scale(1)"}],
    after: async (P, slot) => {
      const bars = ["t", "b"].map(s => { const e = document.createElement("div"); e.className = "scopebar " + s; document.body.appendChild(e); e.animate([{transform:`translateY(${s === "t" ? -100 : 100}%)`},{transform:"translateY(0)", offset:.2},{transform:"translateY(0)", offset:.8},{transform:`translateY(${s === "t" ? -100 : 100}%)`}], {duration:2000, easing:"ease-in-out", fill:"forwards"}).finished.then(() => e.remove()); return e; });
      const top = cardTop(slot, 2000); top?.animate([{transform:"scale(1)", filter:"sepia(.6)"},{transform:"scale(1.12)", filter:"sepia(.6)", offset:.6},{transform:"scale(1.12)", filter:"sepia(.3)", offset:.75},{transform:"scale(1)", filter:"none"}], {duration:2000, easing:"ease-in-out"});
      for (let k = 0; k < 4; k++) { const n = dp("note page", P.cx + rnd(-P.w*.5, P.w*.5), P.y, {fontSize:"22px", color:"#f2c27a", zIndex:41}, [{transform:"translate(0,0)", opacity:0},{opacity:1, offset:.2},{transform:`translate(${rnd(-30,30)}px,-60px)`, opacity:0}], {duration:1100, delay:k*180}); n.textContent = "♪"; }
      setTimeout(() => { fixedVeil("#fff", [{opacity:.55},{opacity:0}], 160); pageShake(5, 220); for (let k = 0; k < 10; k++) dp("dust page", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h, {width:"40px", height:"40px", zIndex:33}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.6},{transform:`translate(calc(-50% + ${rnd(-60, 60)}px),calc(-50% - ${rnd(10, 40)}px)) scale(2)`, opacity:0}], {duration:1200}); }, 1100);
      await wait2(2000); } })
});

Object.assign(FXC.lucciole, {
  insert: (f, ti, slot) => flyIn(f, ti, slot, {dur:2000, ease:"ease-in-out",
    kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0}) rotate(0deg)`},{transform:`translate(${P.dx*.6 + 30}px,${P.dy*.6 - 60}px) scale(.85) rotate(4deg)`, offset:.3},{transform:`translate(${P.dx*.3 - 30}px,${P.dy*.3 - 80}px) scale(.9) rotate(-3deg)`, offset:.6},{transform:"translate(0px,-10px) scale(1) rotate(1deg)", offset:.85},{transform:"translate(0px,0px) scale(1) rotate(0deg)"}],
    decorate: fly => { for (let k = 0; k < 14; k++) { const a = k/14*Math.PI*2, e = document.createElement("i"); e.className = "fflycar"; e.style.left = (50 + Math.cos(a)*58) + "%"; e.style.top = (50 + Math.sin(a)*58) + "%"; fly.appendChild(e); e.animate([{transform:"translate(-50%,-50%) translate(0,0)"},{transform:`translate(-50%,-50%) translate(${rnd(-8, 8)}px,${rnd(-8, 8)}px)`}], {duration:rnd(300, 600), iterations:Infinity, direction:"alternate"}); } },
    after: async (P, slot) => {
      // appena la carta si appoggia, tutte le luci si spengono insieme, piano
      for (let k = 0; k < 16; k++) { const a = k/16*Math.PI*2, x = P.cx + Math.cos(a)*P.w*rnd(.55, .75), y = P.cy + Math.sin(a)*P.h*rnd(.5, .65);
        dp("firefly soft page", x, y, {}, [{opacity:1, transform:"scale(1)"},{opacity:.85, transform:"translateY(4px) scale(.95)", offset:.3},{opacity:0, transform:"translateY(18px) scale(.6)"}], {duration:2600, easing:"ease-in"}); }
      slot.querySelector(".card")?.animate([{filter:"brightness(1.3) sepia(.3)"},{filter:"none"}], {duration:2600});
      await wait2(2600); } })
});

/* ---------- edicola ---------- */
const KIOSK = `<svg class="kico" aria-hidden="true" viewBox="0 0 64 64"><defs><linearGradient id="kw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8a5a32"/><stop offset="1" stop-color="#5d3a1f"/></linearGradient></defs><path d="M14 8h36l4 6H10z" fill="#3a3631"/><rect x="24" y="2" width="16" height="7" rx="1.5" fill="#ffd23f"/><text x="32" y="7.6" font-family="Instrument Sans" font-weight="700" font-size="5" text-anchor="middle" fill="#1a1400">NEWS</text><path d="M8 14h48l-3 10H11z" fill="#f3eee4"/><path d="M8 14h8l-1.5 10H11zM24 14h8v10h-9zM40 14h8l1.5 10h-9z" fill="#c8392f"/><path d="M11 24q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0q2.5 4 5 0" fill="#f3eee4" stroke="#f3eee4" stroke-width="1"/><rect x="12" y="27" width="40" height="31" fill="url(#kw)"/><rect x="16" y="31" width="9" height="12" fill="#2f6f8f" transform="rotate(-6 20 37)"/><rect x="27.5" y="30" width="9" height="12" fill="#ffd23f"/><rect x="39" y="31" width="9" height="12" fill="#c8392f" transform="rotate(6 43 37)"/><rect x="29.5" y="32.5" width="5" height="2" fill="#1a1400" opacity=".6"/><rect x="18" y="33" width="5" height="1.6" fill="#fff" opacity=".7" transform="rotate(-6 20 37)"/><rect x="41" y="33" width="5" height="1.6" fill="#fff" opacity=".7" transform="rotate(6 43 37)"/><rect x="10" y="46" width="44" height="5" rx="1" fill="#f3eee4"/><rect x="12" y="51" width="40" height="7" fill="#4a2e18"/><rect x="6" y="58" width="52" height="3" rx="1.5" fill="#1a1714"/></svg>`;
const kiosk = document.createElement("div"); kiosk.className = "kiosk"; kiosk.id = "kiosk"; kiosk.hidden = true; kiosk.setAttribute("role", "dialog"); kiosk.setAttribute("aria-modal", "true"); kiosk.setAttribute("aria-label", "Edicola");
document.body.appendChild(kiosk);
const availPacks = () => [];
function openKiosk(mode){
  const av = availPacks(), sp = specialPacks(), shp = shPacks(); if (S) return;
  if (false) {
    kiosk.innerHTML = `<div class="kbox kshut"><div class="kawn"></div><div class="kbig"><i class="kstr"></i><div class="kplate"><b>Chiuso</b><small>torniamo presto</small></div></div><p class="kst">L'edicola è chiusa</p><p class="ksp">Nell'espositore non è rimasto niente. Torna quando arriveranno nuove bustine.</p></div>`;
    kiosk.hidden = false; document.body.classList.add("kopen"); requestAnimationFrame(() => kiosk.classList.add("on"));
    anim(kiosk.querySelector(".kbox"), [{transform:"translateY(40px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)"); return;
  }
  const types = ["norm", sp.length && "spec", shp.length && "sh"].filter(Boolean), both = types.length > 1;
  if (!mode) mode = both ? "menu" : types[0];
  const back = both ? `<button class="kback" type="button" data-km="menu" aria-label="Torna alla scelta delle bustine"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4L6.5 10l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>` : "";
  const fin = () => { const first = kiosk.hidden; kiosk.hidden = false; document.body.classList.add("kopen"); requestAnimationFrame(() => kiosk.classList.add("on"));
    if (first || !RM()) anim(kiosk.querySelector(".kbox"), [{transform:"translateY(40px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)"); };
  if (mode === "menu") {
    const MI = {norm:{c:"", n:0, bag:bagHTML(true), b:"Box dei decenni", sm:"Album dei film"}, spec:{c:"spec", n:sp.length, bag:dbagHTML(), b:"Bustine speciali", sm:"Carte dei registi"}, sh:{c:"sh", n:shp.length, bag:sbagHTML(), b:"Cortometraggi", sm:"Carte SH"}};
    kiosk.innerHTML = `<div class="kbox kmbox"><div class="kawn"></div><div class="ksign"><span>Edicola</span></div>
      <div class="kmenu">${types.map(t => `<button${MI[t].c ? ` class="${MI[t].c}"` : ""} type="button" data-km="${t}" aria-label="${MI[t].b}: ${MI[t].n}"><span class="kglow"></span><span class="kmb">${MI[t].bag}${MI[t].n ? `<em class="kmc">${MI[t].n}</em>` : ""}</span></button>`).join("")}</div>
      <div class="kshelf"></div>
      <div class="kmlab">${types.map(t => `<button type="button" data-km="${t}"><b>${MI[t].b}</b><small>${MI[t].sm}</small></button>`).join("")}</div></div>`;
    fin(); kiosk.querySelectorAll(".kmenu .kmb").forEach((b, i) => anim(b, [{transform:"translateY(16px)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,1.2,.3,1)", 120 + i*90)); return;
  }
  if (mode === "sh") {
    kiosk.innerHTML = `<div class="kbox"><div class="kawn"></div><div class="khead">${KIOSK}<div><h3>Cortometraggi</h3><p>Tre carte SH in ogni bustina</p></div></div>
      ${back}<div class="kspec kshp">${shp.slice(0, 6).map(i => `<button type="button" data-shk="${i}" aria-label="Apri una bustina di cortometraggi">${sbagHTML()}</button>`).join("")}${shp.length > 6 ? `<em class="kmore">+${shp.length - 6}</em>` : ""}</div>
      ${shp.length > 1 ? `<p class="kq">Quante ne apri?</p><div class="kbtns">${[1, 3, 5, 10].filter(n => n < shp.length).concat(shp.length).map(n => `<button type="button" data-shn="${n}">${n === shp.length ? `Tutte <small>${n}</small>` : n}</button>`).join("")}</div>` : `<p class="kq">Tocca la bustina per aprirla</p>`}</div>`;
    fin(); kiosk.querySelectorAll(".kspec button").forEach((b, i) => anim(b, [{transform:"translateY(16px) scale(.9)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,1.2,.3,1)", 120 + i*80)); return;
  }
  if (mode === "spec") {
    kiosk.innerHTML = `<div class="kbox"><div class="kawn"></div><div class="khead">${KIOSK}<div><h3>Bustine speciali</h3><p>Una carta regista in ogni bustina</p></div></div>
      ${back}<div class="kspec">${sp.slice(0, 6).map(d => `<button type="button" data-dir="${d.id}" aria-label="Apri una bustina speciale">${dbagHTML()}</button>`).join("")}${sp.length > 6 ? `<em class="kmore">+${sp.length - 6}</em>` : ""}</div>
      ${sp.length > 1 ? `<p class="kq">Quante ne apri?</p><div class="kbtns">${[1, 3, 5, 10].filter(n => n < sp.length).concat(sp.length).map(n => `<button type="button" data-sn="${n}">${n === sp.length ? `Tutte <small>${n}</small>` : n}</button>`).join("")}</div>` : `<p class="kq">Tocca la bustina per aprirla</p>`}</div>`;
    fin(); kiosk.querySelectorAll(".kspec button").forEach((b, i) => anim(b, [{transform:"translateY(16px) scale(.9)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,1.2,.3,1)", 120 + i*80)); return;
  }
  return bxKiosk(back, fin);
  const N = av.length, show = Math.min(N, 18), rows = [6, 6, 6];
  let k = 0, disp = "";
  rows.forEach((r, ri) => { let row = ""; for (let j = 0; j < r && k < show; j++, k++) row += `<span class="kp" data-k="${k}" style="--j:${j};--r:${ri}">${bagHTML(true)}</span>`; if (row) disp += `<div class="krow">${row}</div>`; });
  const opts = [1, 5, 10].filter(n => n < N); opts.push(N);
  kiosk.innerHTML = `<div class="kbox"><div class="kawn"></div><div class="khead">${KIOSK}<div><h3>Edicola</h3><p><b>${N}</b> bustin${N === 1 ? "a" : "e"} nell'espositore</p></div></div>
    ${back}<div class="kdisp">${disp}${N > show ? `<em class="kmore">+${N - show}</em>` : ""}</div>
    <p class="kq">Quante ne prendi?</p>
    <div class="kbtns">${opts.map(n => `<button type="button" data-n="${n}">${n === N && N > 1 ? `Tutte <small>${N}</small>` : n}</button>`).join("")}</div>
    </div>`;
  kiosk.hidden = false; document.body.classList.add("kopen");
  requestAnimationFrame(() => kiosk.classList.add("on"));
  anim(kiosk.querySelector(".kbox"), [{transform:"translateY(40px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)");
  kiosk.querySelectorAll(".kp").forEach((p, i) => anim(p, [{transform:"translateY(14px)", opacity:0},{transform:"none", opacity:1}], 380, "cubic-bezier(.2,1.2,.3,1)", 120 + i*22));
  kiosk.querySelector(".kbtns button")?.focus({preventScroll:true});
}
function closeKiosk(){ kiosk.classList.remove("on"); document.body.classList.remove("kopen"); setTimeout(() => { kiosk.hidden = true; kiosk.innerHTML = ""; }, 300); }
kiosk.addEventListener("click", async e => {
  if (e.target === kiosk || e.target.closest(".kclose")) return closeKiosk();
  const km = e.target.closest("[data-km]"); if (km) return openKiosk(km.dataset.km);
  const shk = e.target.closest("[data-shk]"), shn = e.target.closest("[data-shn]");
  if ((shk || shn) && !kiosk._busy) { kiosk._busy = true;
    const all = shPacks(), list = shk ? [+shk.dataset.shk] : all.sort(() => Math.random() - .5).slice(0, +shn.dataset.shn);
    const bags = shk ? [shk] : [...kiosk.querySelectorAll(".kspec button")].slice(0, list.length);
    await Promise.all(bags.map((b, i) => anim(b, [{transform:"none"},{transform:"translateY(-30px) scale(1.15) rotate(-4deg)", opacity:0}], 450, "cubic-bezier(.3,.7,.3,1)", i*70)));
    kiosk._busy = false; closeKiosk();
    await openShPacks(list);
    if (availPacks().length || specialPacks().length || shPacks().length) { await wait2(200); openKiosk(); }
    return; }
  const sd = e.target.closest(".kspec:not(.kshp) button"), sn = e.target.closest("[data-sn]");
  if ((sd || sn) && !kiosk._busy) { kiosk._busy = true;
    const sp = specialPacks(), list = sd ? [dirById(sd.dataset.dir)] : sp.slice(0, +sn.dataset.sn);
    const bags = sd ? [sd] : [...kiosk.querySelectorAll(".kspec button")].slice(0, list.length);
    await Promise.all(bags.map((b, i) => anim(b, [{transform:"none"},{transform:"translateY(-30px) scale(1.15) rotate(-4deg)", opacity:0}], 450, "cubic-bezier(.3,.7,.3,1)", i*70)));
    kiosk._busy = false; closeKiosk();
    if (list.length > 1) await openDirPacks(list); else await openDirPack(list[0]);
    if (availPacks().length || specialPacks().length || shPacks().length) { await wait2(200); openKiosk(); }
    return; }
  const b = e.target.closest(".kbtns button[data-n]"); if (!b || kiosk._busy) return;
  kiosk._busy = true;
  const av = availPacks(), n = Math.min(+b.dataset.n, av.length);
  // pescate a caso dall'espositore
  const pick = av.slice().sort(() => Math.random() - .5).slice(0, n);
  const minis = [...kiosk.querySelectorAll(".kp")].sort(() => Math.random() - .5).slice(0, Math.min(n, 6));
  let from = null;
  await Promise.all(minis.map((m, i) => { const r = m.getBoundingClientRect(); if (!from) from = r; return anim(m, [{transform:"none"},{transform:`translateY(-30px) rotate(${i % 2 ? 6 : -6}deg) scale(1.15)`, offset:.5},{transform:`translateY(-60px) scale(.9)`, opacity:0}], 520, "cubic-bezier(.3,.7,.3,1)", i*60); }));
  kiosk._busy = false;
  closeKiosk();
  const btn = $("bKiosk");
  openPacks(pick.map(o => ({i:o.i, btn, from})));
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !kiosk.hidden) closeKiosk(); });
// strappo di più bustine insieme: lampo e un ventaglio di carte che esce dalla bustina
function multiBurst(){
  if (RM() || !S) return;
  const g = S.g, n = LAY.multi, fx = document.createElement("div"); fx.className = "mburst"; area.appendChild(fx);
  const fl = document.createElement("i"); fl.className = "mbflash"; fl.style.left = (g.cx - g.W*.8) + "px"; fl.style.top = (g.cy - g.W*.8) + "px"; fl.style.width = fl.style.height = (g.W*1.6) + "px"; fx.appendChild(fl);
  fl.animate([{transform:"scale(.3)", opacity:1},{transform:"scale(1.3)", opacity:0}], {duration:700, easing:"ease-out", fill:"forwards"});
  const m = Math.min(14, n*2 + 2);
  for (let k = 0; k < m; k++) { const c = document.createElement("i"); c.className = "mbcard"; Object.assign(c.style, {left:(g.cx - g.W*.18)+"px", top:(g.cy - g.H*.18)+"px", width:(g.W*.36)+"px", height:(g.H*.36)+"px"}); fx.appendChild(c);
    const a = -Math.PI/2 + (k - (m - 1)/2)*.16, r = g.H*.55;
    c.animate([{transform:"translate(0,0) rotate(0) scale(.6)", opacity:0},{transform:`translate(${Math.cos(a)*r*.8}px,${Math.sin(a)*r*.8}px) rotate(${(k - m/2)*6}deg) scale(1)`, opacity:1, offset:.45},{transform:`translate(0px,${-g.H*.05}px) rotate(0) scale(1.6)`, opacity:0}], {duration:900, delay:k*25, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"}); }
  setTimeout(() => fx.remove(), 1400);
}
/* ---------- titoli lunghi sotto le carte: scorrono come quelli dei raccoglitori ---------- */
function capMarquee(root = document){
  root.querySelectorAll(".cap b:not([data-mq])").forEach(b => { b.dataset.mq = "1"; if (!b.textContent.trim()) return;
    const sp = document.createElement("span"); while (b.firstChild) sp.appendChild(b.firstChild); b.appendChild(sp);
    const d = sp.scrollWidth - b.clientWidth; if (d > 2) { b.classList.add("mq"); sp.style.setProperty("--d", (-d - 6) + "px"); sp.style.animationDuration = (3 + d/25).toFixed(1) + "s"; } });
}
let capT = 0; new MutationObserver(() => { clearTimeout(capT); capT = setTimeout(() => capMarquee(), 150); }).observe(document.body, {childList:true, subtree:true});
addEventListener("resize", () => { clearTimeout(capT); capT = setTimeout(() => { document.querySelectorAll(".cap b[data-mq]").forEach(b => { const sp = b.querySelector("span"); if (sp) { while (sp.firstChild) b.insertBefore(sp.firstChild, sp); sp.remove(); } b.classList.remove("mq"); delete b.dataset.mq; }); capMarquee(); }, 250); });
/* ---------- collegamenti tra film ---------- */
const LINKS = [
 {id:"ghibli2013", type:"twin", a:"sialzailvento", b:"kaguya", t:"Gli ultimi capolavori dei due padri del Ghibli",
  p:["Hayao Miyazaki e Isao Takahata lavoravano insieme dagli anni Sessanta, quando si conobbero alla Tōei Dōga: Takahata regista, Miyazaki animatore. Nel 1985 fondarono insieme lo Studio Ghibli. Erano amici e rivali allo stesso tempo, con due modi opposti di lavorare: Miyazaki velocissimo e istintivo, Takahata lento e perfezionista.",
     "Nel 2013 lo studio voleva ripetere il doppio programma del 1988 e far uscire lo stesso giorno i loro due nuovi film, entrambi frutto di anni di lavorazione. Si alza il vento arrivò in luglio; La principessa splendente, con la sua tecnica a carboncino e acquerello, slittò a novembre.",
     "Quell'anno Miyazaki annunciò il ritiro e Takahata non girò altri film: morì nel 2018. Per anni i due film sono stati considerati il congedo di entrambi, due opere sul senso di creare qualcosa di bello in un mondo che lo distrugge."], d:["luglio 2013", "novembre 2013"]},
 {id:"ghibli1988", type:"twin", a:"totoro", b:"lucciole", t:"Il doppio programma del 1988",
  p:["Il 16 aprile 1988 i cinema giapponesi proiettarono, uno dopo l'altro, Il mio vicino Totoro di Miyazaki e Una tomba per le lucciole di Takahata. Una fiaba di campagna piena di spiriti gentili e una delle storie più strazianti mai raccontate sulla guerra, nello stesso biglietto.",
     "L'abbinamento nacque per ragioni pratiche: Totoro era considerato poco commerciale, mentre Una tomba per le lucciole aveva il sostegno dell'editore del racconto originale. Insieme si poteva finanziare la produzione di entrambi.",
     "Al botteghino i due film andarono meno bene del previsto, ma col tempo sono diventati due pilastri del Ghibli. E raccontano bene le due anime dello studio: la meraviglia di Miyazaki e il realismo di Takahata."], d:["16 aprile 1988", "16 aprile 1988"]},
 {id:"formiche", type:"rival", a:"bugslife", b:"antz", t:"La guerra delle formiche",
  p:["Nel 1994 Jeffrey Katzenberg lasciò la Disney dopo un duro scontro con i vertici e fondò la DreamWorks con Steven Spielberg e David Geffen. In quel periodo la Pixar, legata alla Disney, stava sviluppando un film sugli insetti.",
     "Quando la DreamWorks annunciò Z la formica, John Lasseter e Steve Jobs si sentirono traditi: Lasseter sosteneva di aver parlato del suo progetto a Katzenberg quando era ancora in Disney. Katzenberg ha sempre negato di aver copiato.",
     "La DreamWorks anticipò l'uscita di Z la formica a inizio ottobre 1998, quasi due mesi prima di A Bug's Life. La Pixar non spostò la data e alla fine il suo film incassò molto di più. La rivalità tra i due studi accompagnerà tutto il decennio successivo."], d:["25 novembre 1998", "2 ottobre 1998"], order:["antz","bugslife"]},
 {id:"kaiju", type:"insp", from:["kingkong"], to:"godzilla", t:"Dal gorilla gigante al re dei mostri",
  p:["Nel 1952 King Kong tornò nei cinema con una riedizione di grande successo, e l'anno dopo uscì Il risveglio del dinosauro, con un mostro risvegliato da un test atomico. Il produttore della Tōhō Tomoyuki Tanaka pensò di fare qualcosa di simile in Giappone.",
     "A differenza di Kong, Godzilla nasceva da una ferita vera: il Giappone usciva dalle bombe di Hiroshima e Nagasaki e nel 1954 un peschereccio, il Daigo Fukuryū Maru, era stato contaminato da un test nucleare americano. Al posto dell'animazione a passo uno, troppo costosa, si usò un attore dentro un costume.",
     "Nel 1962 i due mostri si incontrarono davvero nel film Il trionfo di King Kong, e da allora la loro rivalità non si è più fermata."]},
 {id:"fiabe", type:"insp", from:["biancaneve"], to:"oz", t:"La fiaba che convinse Hollywood",
  p:["Prima di Biancaneve nessuno credeva che un lungometraggio d'animazione potesse avere successo: a Hollywood lo chiamavano la follia di Disney. Uscito a fine 1937, diventò invece uno dei film più visti di sempre.",
     "Il successo di una fiaba con musica e colori convinse gli altri studi che il fantastico poteva riempire le sale. La MGM acquistò i diritti del romanzo di L. Frank Baum all'inizio del 1938 e mise in cantiere Il mago di Oz, il suo grande film in Technicolor.",
     "Le canzoni, i personaggi buffi accanto all'eroina, la strega cattiva: in Oz si sente l'eco del modello di Biancaneve."]},
 {id:"sonoro", type:"insp", from:["jazzsinger"], to:"steamboat", t:"Il sonoro arriva nei cartoni",
  p:["Nell'ottobre 1927 Il cantante di jazz dimostrò che il pubblico voleva sentire le voci dallo schermo. In pochi mesi tutti gli studi cercarono di passare al sonoro.",
     "Walt Disney capì che il suono poteva cambiare anche l'animazione. Il suo Topolino era già apparso in un corto muto, ma Disney decise di puntare tutto su un cartone con musica ed effetti perfettamente sincronizzati con le immagini, registrati a New York con il sistema Cinephone.",
     "Steamboat Willie uscì nel novembre 1928 e fu un trionfo. Non era il primo cartone sonoro in assoluto, ma fu il primo a usare il suono come parte della comicità. Topolino diventò una star e lo studio Disney cambiò destino."]},
 {id:"cyber", type:"insp", from:["ghostshell"], to:"matrix", t:"«Vogliamo farlo dal vero»",
  p:["Quando i Wachowski cercavano un produttore per Matrix, mostrarono a Joel Silver Ghost in the Shell di Mamoru Oshii per spiegare il tipo di film che avevano in mente. Secondo il racconto di Silver, gli dissero di voler fare quella cosa dal vero.",
     "I debiti sono evidenti: la pioggia di caratteri verdi che apre il film, le prese nella nuca per collegare la mente alla rete, la domanda su cosa sia reale in un corpo artificiale. Matrix li ha portati in un film d'azione per il grande pubblico.",
     "È uno dei casi più chiari di un anime che ha cambiato il cinema di Hollywood."]},
 {id:"kurosawa", type:"insp", from:["rashomon", "settesamurai"], to:"starwars", t:"Il debito di Lucas verso Kurosawa",
  p:["Rashomon portò Akira Kurosawa e il cinema giapponese in Occidente, e I sette samurai diventò un modello per il cinema d'azione di tutto il mondo. George Lucas li scoprì da studente e Kurosawa diventò uno dei suoi maestri.",
     "Guerre stellari deve molto soprattutto a La fortezza nascosta di Kurosawa, raccontato dal punto di vista di due contadini litigiosi come i due droidi. Ma vengono dal regista giapponese anche le tendine che passano da una scena all'altra, i duelli con la spada e il guerriero anziano e saggio.",
     "Lucas restituì il favore: nel 1980, insieme a Francis Ford Coppola, aiutò Kurosawa a trovare i fondi per Kagemusha."]},
 {id:"mcu", type:"saga", films:["ironman", "avengers", "endgame"], t:"L'inizio, la riunione, la fine",
  p:["Nel 2008 Iron Man era una scommessa: la Marvel produceva da sola il suo primo film, con un eroe di seconda fila e un attore in cerca di riscatto. Nella scena dopo i titoli di coda Nick Fury parlava a Tony Stark di un'iniziativa Avengers: era la promessa di un progetto mai tentato prima.",
     "Quattro anni dopo The Avengers mantenne la promessa: eroi nati in film diversi riuniti nella stessa storia. Superò il miliardo e mezzo di dollari d'incasso e convinse tutta Hollywood a costruire universi condivisi.",
     "Nel 2019 Avengers: Endgame chiuse il cerchio dopo ventidue film e undici anni. Il percorso si concluse proprio con Tony Stark, il personaggio da cui tutto era cominciato."]},
 {id:"camion", type:"insp", from:["duel"], to:"squalo", t:"La paura di ciò che non si vede",
  p:["In Duel il nemico è un'autocisterna arrugginita di cui non vediamo mai il guidatore: una presenza implacabile che segue il protagonista lungo il deserto. Con pochi mezzi e tredici giorni di riprese, Spielberg dimostrò di saper costruire la tensione quasi dal nulla.",
     "Quel film convinse la Universal ad affidargli Lo squalo. Anche lì il mostro resta nascosto per gran parte del film, un po' per scelta e un po' perché lo squalo meccanico si rompeva in continuazione: Spielberg lo sostituì con la musica di John Williams e i barili gialli che galleggiano.",
     "Si racconta che Spielberg abbia usato lo stesso effetto sonoro, un ruggito preistorico, per la fine del camion in Duel e per quella dello squalo, come un omaggio al film che gli aveva aperto la strada."]},
 {id:"1977", type:"twin", a:"starwars", b:"incontri", t:"Il 1977 degli amici Lucas e Spielberg",
  p:["George Lucas e Steven Spielberg erano amici dai tempi della nuova Hollywood. Nel 1977 uscirono a pochi mesi di distanza i loro due film di fantascienza: Guerre stellari a maggio, Incontri ravvicinati del terzo tipo a novembre.",
     "Lucas, dopo aver visitato il set di Spielberg, si convinse che Incontri ravvicinati avrebbe avuto più successo del suo film. I due fecero una scommessa e si scambiarono una piccola percentuale dei guadagni dei rispettivi film. Vinse Spielberg: Guerre stellari diventò il più grande successo della storia fino a quel momento.",
     "Insieme, i due film cambiarono il modo in cui Hollywood racconta lo spazio: uno come avventura epica, l'altro come meraviglia e mistero."], d:["maggio 1977", "novembre 1977"]},
 {id:"lasseter", type:"insp", from:["cagliostro"], to:"toystory", t:"L'inseguimento che convinse Lasseter",
  p:["All'inizio degli anni Ottanta John Lasseter era un giovane animatore della Disney deluso dalla direzione che stava prendendo lo studio. Vide Il castello di Cagliostro e rimase folgorato, soprattutto dall'inseguimento in auto sulle strade di montagna.",
     "Lasseter ha raccontato più volte che il film di Miyazaki gli mostrò cosa poteva fare l'animazione: personaggi che recitano, azione costruita con la regia di un film dal vero. Da lì nacque anche la sua amicizia con Miyazaki.",
     "Anni dopo, alla Pixar, Lasseter diresse Toy Story, il primo lungometraggio interamente in computer grafica, e curò le edizioni americane dei film dello Studio Ghibli."]},
 {id:"sogni", type:"insp", from:["paprika"], to:"inception", t:"I sogni che invadono la realtà",
  p:["Paprika di Satoshi Kon racconta un'invenzione che permette di entrare nei sogni degli altri e un ladro che la usa per confondere sogno e realtà. Nel film le città si piegano, i corridoi diventano infiniti e i sogni si mescolano tra loro.",
     "Quattro anni dopo, Inception di Christopher Nolan mise in scena una squadra che entra nei sogni con una macchina, con edifici che si ripiegano e corridoi che ruotano. Molti critici e spettatori hanno notato le somiglianze, anche se Nolan non ha mai citato Paprika come fonte.",
     "Che sia ispirazione diretta o coincidenza, i due film sono legati da allora, e la fama di Paprika in Occidente è cresciuta anche grazie a questo confronto."]},
 {id:"cyberpunk", type:"insp", from:["bladerunner"], to:"ghostshell", t:"La città del futuro sotto la pioggia",
  p:["Tutto comincia da un libro: Ma gli androidi sognano pecore elettriche? di Philip K. Dick, del 1968, la storia di un cacciatore di androidi che si chiede che cosa distingua un essere umano da una macchina. Blade Runner ne è l'adattamento.",
     "Blade Runner di Ridley Scott inventò nel 1982 l'immagine della metropoli del futuro: grattacieli giganti, insegne al neon, folle multietniche, pioggia continua e macchine che decidono cosa sia umano.",
     "In Giappone quell'immaginario esplose nei manga e negli anime cyberpunk. Ghost in the Shell di Mamoru Oshii ne riprese l'atmosfera, spostandola in una città asiatica ispirata a Hong Kong, e la stessa domanda: cosa rende umano un essere artificiale?",
     "Il cerchio poi si è chiuso: Ghost in the Shell, a sua volta, ha ispirato Matrix. Né l'uno né l'altro sono tratti dal libro di Dick: Ghost in the Shell nasce dal manga di Masamune Shirow, Matrix da Ghost in the Shell, dal romanzo Neuromante di William Gibson e dalla filosofia di Jean Baudrillard. Ma la domanda di Dick, che cosa ci rende umani, è arrivata a entrambi passando per Blade Runner."]},
 {id:"espressionismo", type:"insp", from:["caligari"], to:"frankenstein", t:"Le ombre tedesche a Hollywood",
  p:["Il gabinetto del dottor Caligari portò nel 1920 l'espressionismo al cinema: scenografie dipinte e distorte, ombre nette, un sonnambulo che uccide per conto di un ipnotizzatore folle.",
     "Negli anni seguenti molti registi e tecnici tedeschi arrivarono a Hollywood, e la Universal costruì il suo cinema dell'orrore su quel modello visivo. James Whale, il regista di Frankenstein, conosceva bene Caligari e il Golem.",
     "Il laboratorio gotico, le ombre sui muri, la creatura che cammina rigida come il sonnambulo Cesare: il mostro più famoso di Hollywood è figlio dell'espressionismo tedesco."]},
 {id:"natura", type:"tema", films:["pompoko", "mononoke"], t:"La guerra tra la natura e l'uomo",
  p:["Pom Poko di Takahata racconta una comunità di tanuki che cerca di fermare la costruzione di una città nuova sulle colline di Tokyo, con scherzi, trasformazioni e un finale malinconico.",
     "Tre anni dopo Principessa Mononoke di Miyazaki racconta la stessa guerra in chiave epica: gli dei della foresta contro una città di fabbri che taglia gli alberi per il ferro.",
     "Due film dello stesso studio, due registi, lo stesso tema: uno con l'ironia, l'altro con la tragedia. Nessuno dei due dà una risposta semplice, e in entrambi la natura perde qualcosa."]},
 {id:"robot", type:"tema", films:["gigante", "walle", "wildrobot"], t:"Robot che imparano ad amare",
  p:["Nel 1999 Il gigante di ferro di Brad Bird raccontò un robot venuto dallo spazio, costruito come un'arma, che grazie a un bambino sceglie di non esserlo: «Tu sei ciò che scegli di essere».",
     "Nel 2008 WALL•E della Pixar portò sullo schermo un piccolo robot spazzino rimasto solo su una Terra abbandonata, che si innamora e salva l'umanità quasi senza parlare.",
     "Nel 2024 Il robot selvaggio della DreamWorks ha raccontato un'assistente robotica naufragata su un'isola che diventa madre di un'oca. Tre epoche, tre studi diversi, la stessa idea: una macchina può imparare a voler bene."]},
 {id:"kubrick", type:"insp", from:["2001"], to:"interstellar", t:"L'odissea che ispirò Nolan",
  p:["2001: Odissea nello spazio di Stanley Kubrick ha cambiato il modo di raccontare lo spazio: silenzi, tempi lunghi, effetti realizzati senza computer e un finale che apre domande invece di dare risposte.",
     "Christopher Nolan lo ha sempre indicato come uno dei film più importanti della sua vita, e nel 2018 ne ha presentato a Cannes una nuova copia in pellicola 70 mm.",
     "Interstellar ne riprende l'ambizione: un viaggio oltre i confini conosciuti, effetti costruiti il più possibile dal vero, e il tempo e lo spazio come i veri protagonisti."]},
 {id:"doppio", type:"insp", from:["perfectblue"], to:"cignonero", t:"L'attrice e il suo doppio",
  p:["In Perfect Blue Mima, una cantante che diventa attrice, perde il confine tra sé stessa e la propria immagine: un doppio che la perseguita, allucinazioni, specchi e una realtà sempre meno affidabile.",
     "Darren Aronofsky conosceva bene il film di Satoshi Kon: aveva acquistato i diritti di Perfect Blue per poter ricreare una scena in Requiem for a Dream.",
     "Il cigno nero racconta una ballerina che si sdoppia sotto la pressione di un ruolo, tra specchi e allucinazioni. Aronofsky ha parlato di semplici somiglianze, ma per molti critici il debito verso Kon è evidente."]},
 {id:"oscar2002", type:"oscar", a:"shrek", b:"monsters", w:"shrek", yr:2002, t:"Il primo Oscar per l'animazione",
  p:["Nel 2002 l'Academy assegnò per la prima volta l'Oscar al miglior film d'animazione. In gara c'erano Shrek della DreamWorks, Monsters & Co. della Pixar e Jimmy Neutron.",
     "Era la sfida tra i due studi rivali, dopo la guerra delle formiche: da una parte l'orco che prendeva in giro le fiabe Disney, dall'altra i mostri dell'armadio di Pete Docter.",
     "Vinse Shrek: la prima statuetta della storia per l'animazione andò alla DreamWorks di Katzenberg, l'ex dirigente della Disney."]},
 {id:"oscar2003", type:"oscar", a:"spirited", b:"lilo", w:"spirited", yr:2003, t:"Miyazaki batte la Disney",
  p:["Nel 2003 La città incantata gareggiava agli Oscar contro Lilo & Stitch, L'era glaciale, Spirit e Il pianeta del tesoro. Curiosamente era proprio la Disney a distribuire il film di Miyazaki negli Stati Uniti, grazie all'insistenza di John Lasseter.",
     "Vinse Miyazaki, che non andò alla cerimonia. È ancora oggi l'unico film d'animazione non in lingua inglese ad aver vinto l'Oscar, insieme al suo Il ragazzo e l'airone vent'anni dopo.",
     "Lilo & Stitch era uno dei Classici Disney più originali del periodo, ma quella sera la Disney applaudì il film che aveva portato in America."]},
 {id:"oscar2009", type:"oscar", a:"walle", b:"kungfupanda", w:"walle", yr:2009, t:"Il robot contro il panda",
  p:["Nel 2009 si sfidarono di nuovo Pixar e DreamWorks: WALL•E, quasi muto per la prima metà, contro Kung Fu Panda, il campione d'incassi pieno di battute. In gara c'era anche Bolt della Disney.",
     "Kung Fu Panda aveva sbancato gli Annie Awards, i premi dell'animazione, ma all'Oscar vinse WALL•E, che fu candidato in tutto a sei statuette.",
     "Molti critici considerano quell'anno uno dei più alti della storia della Pixar: il robot spazzino era già un classico."]},
 {id:"oscar2014", type:"oscar", a:"frozen", b:"sialzailvento", w:"frozen", yr:2014, t:"La regina dei ghiacci contro il vento",
  p:["Nel 2014 Frozen era il fenomeno dell'anno: canzoni ovunque, incassi record, il ritorno della Disney alla grande fiaba musicale. In gara c'era anche Si alza il vento, il film che Miyazaki aveva presentato come il suo ultimo.",
     "Gli altri candidati erano I Croods, Cattivissimo me 2 ed Ernest & Celestine. Vinse Frozen, che portò a casa anche l'Oscar per la canzone Let It Go.",
     "Per Miyazaki non fu l'addio definitivo: dieci anni dopo sarebbe tornato agli Oscar e avrebbe vinto con Il ragazzo e l'airone."]},
 {id:"barbenheimer", type:"oscar", a:"barbie", b:"oppenheimer", w:"oppenheimer", yr:2024, t:"Barbenheimer",
  p:["Il 21 luglio 2023 uscirono lo stesso giorno due film opposti: Barbie di Greta Gerwig, tutto rosa e ironia, e Oppenheimer di Christopher Nolan, tre ore sulla bomba atomica. Invece di farsi la guerra, il pubblico li trasformò in un evento da vedere in coppia, con meme, vestiti e doppie proiezioni.",
     "Insieme superarono i due miliardi e mezzo di dollari d'incasso nel mondo. Barbie fu il film più visto dell'anno.",
     "Agli Oscar del 2024 erano entrambi candidati come miglior film. Vinse Oppenheimer, con sette statuette; Barbie si consolò con l'Oscar per la canzone What Was I Made For? di Billie Eilish."]},
 {id:"kimba", type:"rival", a:"releone", b:"kimba", t:"Il leone di Tezuka e il leone Disney",
  p:["Nel 1994 Il re leone fu presentato come il primo Classico Disney con una storia originale. Ma in Giappone e tra gli appassionati molti notarono le somiglianze con Kimba, il leone bianco, la serie di Osamu Tezuka degli anni Sessanta.",
     "Un cucciolo erede al trono dopo la morte del padre, un babbuino saggio, un uccello consigliere, il volto del padre che appare tra le nuvole, perfino un nome molto vicino, Simba e Kimba: le coincidenze erano tante. Centinaia di fumettisti giapponesi firmarono una lettera di protesta.",
     "La Disney ha sempre negato di essersi ispirata alla serie. La casa di produzione di Tezuka, morto nel 1989, scelse di non fare causa."], d:["1994", "1965"], order:["kimba","releone"]},
 {id:"pesci", type:"rival", a:"nemo", b:"sharktale", t:"La guerra dei pesci",
  p:["Nel 2003 Alla ricerca di Nemo della Pixar diventò il film d'animazione con l'incasso più alto della storia fino ad allora e vinse l'Oscar.",
     "L'anno dopo la DreamWorks uscì con Shark Tale, anche lui ambientato in una barriera corallina piena di pesci parlanti. Era un altro round della rivalità tra Katzenberg e la Pixar, cominciata con la guerra delle formiche.",
     "I due film erano molto diversi, uno commovente e l'altro una commedia di gangster piena di star, ma il paragone fu inevitabile: Shark Tale ottenne la candidatura all'Oscar, che andò però a un altro film Pixar, Gli Incredibili."], d:["2003", "2004"]},
 {id:"zoo", type:"rival", a:"madagascar", b:"thewild", t:"Fuga dallo zoo di New York",
  p:["Nel maggio 2005 la DreamWorks fece uscire Madagascar: un leone, una zebra, una giraffa e un ippopotamo dello zoo di Central Park finiscono per sbaglio in Africa.",
     "Undici mesi dopo arrivò The Wild, distribuito dalla Disney: un leone dello zoo di New York, con i suoi amici, parte per l'Africa a cercare il figlio. Il progetto era in sviluppo da anni, ma arrivando dopo fu accusato di essere una copia.",
     "Madagascar diventò una serie di grande successo, The Wild fu un flop: anche in questa sfida il primo ad arrivare in sala ebbe la meglio."], d:["maggio 2005", "aprile 2006"]},
 {id:"atlantide", type:"rival", a:"atlantis", b:"nadia", t:"Due viaggi verso Atlantide",
  p:["Nel 1990 la serie Nadia di Hideaki Anno raccontava un giovane inventore, una ragazza misteriosa con una pietra azzurra al collo, il sottomarino Nautilus e una civiltà perduta legata ad Atlantide.",
     "Undici anni dopo la Disney uscì con Atlantis: un giovane studioso, una principessa con un cristallo al collo, un enorme sottomarino e la città perduta di Atlantide. In Giappone le somiglianze sembrarono troppe.",
     "La Disney ha sempre negato di conoscere la serie, e i suoi autori hanno indicato come fonti Jules Verne e i film d'avventura classici, le stesse a cui si era ispirata anche Nadia."], d:["2001", "1990"], order:["nadia","atlantis"]},
 {id:"impatto", type:"rival", a:"deepimpact", b:"armageddon", t:"La corsa per salvare la Terra",
  p:["Nel 1998 due studi rivali prepararono quasi in contemporanea lo stesso film: un corpo celeste diretto verso la Terra e una missione disperata per fermarlo. Deep Impact, con una cometa, uscì a maggio; Armageddon, con un asteroide, a luglio.",
     "I due film erano opposti nel tono: Deep Impact drammatico e attento alla scienza, Armageddon spettacolare ed esplosivo, con Bruce Willis e la canzone degli Aerosmith.",
     "Il primo arrivò in sala prima e andò bene, ma il secondo incassò di più e fu il film più visto dell'anno nel mondo. Gli scienziati, invece, preferirono di gran lunga Deep Impact."], d:["maggio 1998", "luglio 1998"]}
,
 {id:"hpsaga", type:"saga", films:["harrypotter", "hpazkaban", "hpdoni1", "hpdoni2"], t:"Dieci anni a Hogwarts",
  p:["Nel 1999 la Warner Bros. comprò i diritti dei romanzi di J.K. Rowling, quando ne erano usciti solo i primi. La scrittrice pose una condizione: il cast doveva essere tutto britannico. Per Harry si cercò a lungo, finché il produttore David Heyman notò Daniel Radcliffe tra il pubblico di un teatro londinese.",
     "In dieci anni si alternarono quattro registi: Chris Columbus girò i primi due film, Alfonso Cuarón il terzo, Mike Newell il quarto e David Yates gli ultimi quattro. Il cast adulto riunì il meglio del teatro inglese, da Maggie Smith ad Alan Rickman, a cui Rowling rivelò in anticipo un segreto su Piton che nemmeno i registi conoscevano.",
     "Tutta la saga fu girata negli studi di Leavesden, a nord di Londra. Quando le riprese finirono, i set non vennero smontati: oggi sono un museo visitabile, con la Sala Grande, Diagon Alley e il modellino del castello usato per le riprese."]},
 {id:"kfpsaga", type:"saga", films:["kungfupanda", "kungfupanda2", "kungfupanda3", "kungfupanda4"], t:"Il Guerriero Dragone",
  p:["Nel 2008 la DreamWorks presentò Po, un panda goffo che lavora nel ristorante di noodle del padre e viene scelto per sbaglio come Guerriero Dragone. Il film fu un successo enorme e arrivò fino agli Oscar.",
     "Il secondo e il terzo capitolo, nel 2011 e nel 2016, sono diretti da Jennifer Yuh Nelson, la prima donna a firmare da sola un film d'animazione di uno studio di Hollywood: raccontano le origini di Po e il ritrovamento del padre e di un intero villaggio di panda.",
     "Nel 2024 il quarto film, diretto da Mike Mitchell, ha messo Po davanti a una nuova sfida: scegliere chi prenderà il suo posto."]},
 {id:"gattoshrek", type:"saga", films:["shrek", "shrek2", "gatto2"], t:"Il gatto nato nella palude di Shrek",
  p:["Nel 2001 Shrek prese in giro le fiabe classiche, e la Disney in particolare, con un orco brontolone come eroe. Vinse il primo Oscar per il miglior film d'animazione.",
     "Nel 2004 Shrek 2 introdusse un nuovo personaggio: il Gatto con gli stivali, spadaccino vanitoso con la voce originale di Antonio Banderas, capace di disarmare chiunque con due occhioni enormi. Fu subito il preferito del pubblico.",
     "Il gatto ebbe un film tutto suo nel 2011 e un seguito nel 2022, L'ultimo desiderio, con uno stile pittorico ispirato a Spider-Man: Un nuovo universo, che lo portò fino agli Oscar."]},
 {id:"bebopsaga", type:"saga", films:["bebop", "bebopfilm"], t:"Dalla tv al cinema",
  p:["Nel 1998 la tv giapponese trasmise Cowboy Bebop, ma solo in parte: alcuni episodi furono giudicati troppo violenti e la serie completa, di 26 episodi, andò in onda più tardi su un canale satellitare. All'estero diventò un culto.",
     "Nel 2001 Shin'ichirō Watanabe e la sua squadra portarono la Bebop al cinema con una storia nuova, ambientata tra due episodi della serie, sempre con le musiche di Yoko Kanno."]},
 {id:"oscar2011", type:"oscar", a:"toystory3", b:"dragontrainer", w:"toystory3", yr:2011, t:"I giocattoli contro i draghi",
  p:["Nel 2011 la Pixar presentò Toy Story 3, il capitolo con cui Andy cresce e lascia i suoi giocattoli; la DreamWorks rispose con Dragon Trainer, considerato il suo film più maturo fino a quel momento. In gara c'era anche L'illusionista di Sylvain Chomet.",
     "Vinse Toy Story 3, che fu candidato anche come miglior film dell'anno: era solo il terzo film d'animazione a riuscirci, dopo La bella e la bestia e Up."]},
 {id:"oscar2015", type:"oscar", a:"bighero6", b:"dragontrainer2", w:"bighero6", yr:2015, t:"Il robot gonfiabile batte il drago",
  p:["Nel 2015 Dragon Trainer 2 sembrava il favorito: aveva vinto il Golden Globe e il premio Annie per il miglior film d'animazione. In gara c'erano anche La storia della principessa splendente di Isao Takahata, Boxtrolls e Song of the Sea.",
     "All'Oscar vinse invece Big Hero 6 della Disney, con il robot infermiere Baymax e la città immaginaria di San Fransokyo."]},
 {id:"oscar2017", type:"oscar", a:"zootropolis", b:"oceania", w:"zootropolis", yr:2017, t:"Disney contro Disney",
  p:["Nel 2016 i Walt Disney Animation Studios fecero uscire due film nello stesso anno: Zootropolis a febbraio e Oceania a novembre. Entrambi arrivarono agli Oscar dell'anno dopo.",
     "Vinse Zootropolis, la commedia poliziesca sugli animali di una grande città. Oceania era candidato anche per la canzone «How Far I'll Go» di Lin-Manuel Miranda. In gara c'erano anche Kubo e la spada magica, La mia vita da Zucchina e La tartaruga rossa."]},
 {id:"anastasiafox", type:"rival", a:"hercules", b:"anastasia", t:"La Fox sfida la Disney",
  p:["A metà degli anni Novanta la Disney dominava l'animazione. La 20th Century Fox decise di sfidarla aprendo un proprio studio d'animazione a Phoenix e affidandolo a Don Bluth e Gary Goldman, due animatori usciti dalla Disney alla fine degli anni Settanta.",
     "Nel 1997 la Disney fece uscire Hercules in estate, la Fox rispose a novembre con Anastasia, un musical in pieno stile Disney, con una principessa, un cattivo soprannaturale e un animaletto buffo. Anastasia incassò bene e fu candidato a due Oscar.",
     "La sfida durò poco: dopo l'insuccesso di Titan A.E., nel 2000, la Fox chiuse lo studio di Phoenix."], d:["giugno 1997", "novembre 1997"]},
 {id:"budterence", type:"tema", films:["trinita", "arrabbiamo"], t:"Bud Spencer e Terence Hill",
  p:["Carlo Pedersoli e Mario Girotti, in arte Bud Spencer e Terence Hill, si erano già incontrati in alcuni western alla fine degli anni Sessanta. Con Lo chiamavano Trinità..., nel 1970, la loro coppia diventò comica: uno grosso e brontolone, l'altro agile e sorridente, e scazzottate al posto delle sparatorie.",
     "Con ...altrimenti ci arrabbiamo!, nel 1974, la coppia lasciò il West per una commedia d'azione moderna. Insieme hanno girato più di quindici film, amatissimi in Italia e in Germania."]},
 {id:"fantasy2001", type:"twin", a:"harrypotter", b:"signoreanelli", t:"Il Natale del fantasy",
  p:["Alla fine del 2001, a un mese di distanza, uscirono i primi capitoli di due grandi saghe tratte da romanzi fantasy: Harry Potter e la pietra filosofale a novembre e Il Signore degli Anelli – La Compagnia dell'Anello a dicembre.",
     "Furono i due film con il maggiore incasso dell'anno e aprirono un decennio in cui il fantastico diventò il genere più redditizio di Hollywood: otto film per Harry Potter, tre per la trilogia di Peter Jackson e poi la trilogia dello Hobbit."], d:["16 novembre 2001", "19 dicembre 2001"]},
 {id:"apesaga", type:"saga", films:["pianetascimmie", "altrafaccia", "fugascimmie", "planetburton", "albascimmie", "revolution", "warscimmie", "regnoscimmie"], t:"Il pianeta delle scimmie, dal 1968 a oggi",
  p:["Il romanzo di Pierre Boulle, del 1963, arrivò alla Fox grazie al produttore Arthur P. Jacobs, che per convincere lo studio girò un provino con Edward G. Robinson truccato da scimmia. Alla sceneggiatura lavorò Rod Serling, il creatore di Ai confini della realtà, a cui si deve il finale sulla spiaggia.",
     "Il successo del 1968 portò quattro seguiti in cinque anni, sempre più economici ma con un'idea forte: il tempo che si richiude su sé stesso, con le scimmie che arrivano nel passato e preparano il futuro da cui provengono. Nel 2001 Tim Burton provò un rifacimento, che non ebbe seguito.",
     "Nel 2011 la saga ripartì da capo con Cesare, interpretato da Andy Serkis in motion capture e animato dalla Weta Digital, lo studio del Signore degli Anelli. Tre film raccontano la sua vita e nel 2024 Il regno del pianeta delle scimmie ha aperto un nuovo ciclo, molte generazioni dopo."]},
 {id:"evasaga", type:"saga", films:["nge", "evadeathrebirth", "evadeathtrue", "endeva", "eva1", "eva2", "eva3", "eva301"], t:"Ventisei anni di Evangelion",
  p:["Nel 1995 lo studio Gainax trasmise Neon Genesis Evangelion, scritto da Hideaki Anno dopo anni di depressione. Gli ultimi due episodi, fatti con tempi e soldi finiti, abbandonarono la trama e divisero il pubblico: Anno ricevette anche minacce.",
     "Nel 1997 arrivarono i film: Death and Rebirth, con un riassunto e solo l'inizio del nuovo finale, poi The End of Evangelion, che raccontava gli ultimi episodi in un altro modo. Nel 1998 il riassunto venne rimontato in Death(True)².",
     "Dieci anni dopo Anno fondò il suo studio, Khara, e ricominciò tutto con la tetralogia Rebuild: il primo film rifà la serie, poi la storia cambia strada. L'ultimo capitolo, 3.0+1.0, è uscito nel 2021 e ha chiuso Evangelion per sempre."]},
 {id:"amicimieisaga", type:"saga", films:["amicimiei", "amicimiei2", "amicimiei3"], t:"Le zingarate di Amici miei",
  p:["Amici miei era un progetto di Pietro Germi, che lo scrisse con Benvenuti, De Bernardi e Pinelli ma morì nel 1974, prima delle riprese. Mario Monicelli lo diresse e nei titoli di testa lo presentò come «un film di Pietro Germi».",
     "Il successo fu tale che Monicelli tornò nel 1982 con l'Atto II, fatto in gran parte di ricordi del Perozzi di Philippe Noiret, morto nel primo film. Nel 1985 l'Atto III fu diretto da Nanni Loy e chiuse la storia con gli amici, ormai anziani, in una casa di riposo."]},
 {id:"trecolori", type:"saga", films:["filmblu", "filmbianco", "filmrosso"], t:"I tre colori della bandiera francese",
  p:["Dopo il Decalogo, dieci film sui comandamenti girati per la tv polacca, Krzysztof Kieślowski e lo sceneggiatore Krzysztof Piesiewicz pensarono a una trilogia sui valori della Rivoluzione francese: libertà, uguaglianza, fraternità.",
     "I tre film furono girati quasi senza pause tra il 1992 e il 1993, in Francia, Polonia e Svizzera, e presentati in tre festival diversi: Venezia, Berlino e Cannes. Alla fine di Film rosso i protagonisti dei tre film si ritrovano tra i sopravvissuti di un naufragio.",
     "Kieślowski annunciò il ritiro subito dopo. Morì nel 1996, a 54 anni, durante un'operazione al cuore."]},
 {id:"gladiatoresaga", type:"saga", films:["gladiatore", "gladiatore2"], t:"Ventiquattro anni dopo",
  p:["Il gladiatore riportò al cinema il kolossal romano, un genere che non si girava più dagli anni Sessanta. Ridley Scott iniziò le riprese senza una sceneggiatura completa e i dialoghi venivano riscritti ogni giorno. Il film vinse cinque Oscar.",
     "Si parlò di un seguito per anni: il cantautore Nick Cave ne scrisse una versione in cui Massimo tornava dall'aldilà, mai realizzata. Scott tornò davvero nel 2024, a 86 anni, con la storia del figlio di Lucilla e un Colosseo allagato per una battaglia navale."]},
 {id:"pinocchiovite", type:"tema", films:["pinocchio", "pinocchiocomencini", "pinocchiodalo", "pinocchiogarrone", "pinocchiozemeckis", "pinocchiodeltoro"], t:"Le tante vite di Pinocchio",
  p:["Carlo Collodi pubblicò Le avventure di Pinocchio a puntate tra il 1881 e il 1883. Nel 1940 la Disney ne fece il suo secondo lungometraggio, con il Grillo Parlante come coscienza e un burattino molto più buono di quello del libro.",
     "In Italia la versione più amata è lo sceneggiato di Comencini del 1972, che tornò alla Toscana povera di Collodi. Poi sono arrivati il Pinocchio animato di Enzo D'Alò, quello di Garrone con Benigni nei panni di Geppetto e, nello stesso anno 2022, due film opposti.",
     "Robert Zemeckis rifece il film Disney con Tom Hanks, mentre Guillermo del Toro portò il burattino nell'Italia fascista e vinse l'Oscar per l'animazione. Ogni epoca ha trovato nel libro di Collodi la sua storia."]},
 {id:"yojimbopugno", type:"insp", from:["yojimbo"], to:"pugno", t:"Il samurai che diventò pistolero",
  p:["Nel 1961 Akira Kurosawa girò La sfida del samurai, con Toshirō Mifune nei panni di un ronin che mette una contro l'altra due bande di un villaggio. Il film si ispirava ai western americani e ai romanzi di Dashiell Hammett.",
     "Tre anni dopo Sergio Leone riprese la stessa storia, quasi scena per scena, e la portò nel West con Clint Eastwood. Non aveva comprato i diritti: Kurosawa gli scrisse che era un bel film, ma era il suo.",
     "La Toho fece causa e vinse: Kurosawa ottenne i diritti di distribuzione in Giappone e una parte degli incassi nel mondo, che gli fruttarono più del suo film. Per un pugno di dollari diede intanto inizio allo spaghetti western."]},
 {id:"frankjunior", type:"insp", from:["frankenstein"], to:"frankjr", t:"Lo stesso laboratorio, quarant'anni dopo",
  p:["Nel 1931 la Universal portò sullo schermo Frankenstein con Boris Karloff. Le macchine elettriche del laboratorio, piene di scintille e archi luminosi, erano state costruite da Kenneth Strickfaden.",
     "Nel 1974 Mel Brooks e Gene Wilder vollero rendere omaggio a quei film girando in bianco e nero, con le stesse luci e le stesse inquadrature. Brooks rintracciò Strickfaden, che conservava ancora le macchine originali nel suo garage, e le usò di nuovo sul set di Frankenstein Junior."]}

];
const LKICO = {
 insp:`<svg viewBox="0 0 40 40" aria-hidden="true"><defs><radialGradient id="lkiB" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#f6c64e"/><stop offset="1" stop-color="#d9861d"/></radialGradient></defs><g stroke="#e3a032" stroke-width="2.6" stroke-linecap="round"><path d="M20 2.5v3.5M6.5 8l2.6 2.5M33.5 8l-2.6 2.5M2.8 19.5h3.6M33.6 19.5h3.6"/></g><path d="M20 9.5a9.6 9.6 0 0 0-5.6 17.4c1 .8 1.6 1.9 1.6 3.1v.8h8v-.8c0-1.2.6-2.3 1.6-3.1A9.6 9.6 0 0 0 20 9.5z" fill="url(#lkiB)" stroke="#a0522d" stroke-width="2"/><path d="M17.3 24.5l1.4-6.2h2.6l1.4 6.2" fill="none" stroke="#a0522d" stroke-width="1.5" stroke-linejoin="round"/><path d="M15.4 13.6a6 6 0 0 1 3.8-2" stroke="#fff" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".85"/><rect x="15.6" y="32.4" width="8.8" height="2.6" rx="1.3" fill="#a0522d"/><rect x="16.8" y="35.6" width="6.4" height="2.4" rx="1.2" fill="#7a3d22"/></svg>`,
 twin:`<svg viewBox="0 0 48 36" aria-hidden="true"><g transform="rotate(-12 17 19)"><path d="M4 9h26v6a3 3 0 0 0 0 6v6H4v-6a3 3 0 0 0 0-6z" fill="#c4683a" stroke="#7a3d22" stroke-width="1.6" stroke-linejoin="round"/><path d="M11 10.5v15" stroke="#f5d9b8" stroke-width="1.4" stroke-dasharray="2 2"/><path d="M19.5 14.2l1.1 2.3 2.5.3-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.3z" fill="#fde7c4"/></g><g transform="rotate(10 31 19)"><path d="M18 9h26v6a3 3 0 0 0 0 6v6H18v-6a3 3 0 0 0 0-6z" fill="#efc15a" stroke="#8c5e18" stroke-width="1.6" stroke-linejoin="round"/><path d="M25 10.5v15" stroke="#8c5e18" stroke-width="1.4" stroke-dasharray="2 2" opacity=".6"/><path d="M33.5 14.2l1.1 2.3 2.5.3-1.8 1.8.4 2.5-2.2-1.2-2.2 1.2.4-2.5-1.8-1.8 2.5-.3z" fill="#fff8e4"/></g></svg>`,
 rival:`<svg viewBox="6 0 72 50" aria-hidden="true"><defs><linearGradient id="lkvR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a3d"/><stop offset=".5" stop-color="#e3261b"/><stop offset="1" stop-color="#8e0d0a"/></linearGradient></defs><g transform="skewX(-14) translate(10 0)" stroke-linejoin="miter" stroke-miterlimit="10"><path d="M2 5h14l6 23 6-23h13L28 44H15z" fill="#140806" stroke="#140806" stroke-width="7"/><path d="M2 5h14l6 23 6-23h13L28 44H15z" fill="#fff" stroke="#fff" stroke-width="3.2"/><path d="M2 5h14l6 23 6-23h13L28 44H15z" fill="url(#lkvR)"/><path d="M61 6H37l-7 7v12l6 6h12v4H29l-3 9h24l8-7V25l-6-5H41v-4h17z" fill="#140806" stroke="#140806" stroke-width="7"/><path d="M61 6H37l-7 7v12l6 6h12v4H29l-3 9h24l8-7V25l-6-5H41v-4h17z" fill="#fff" stroke="#fff" stroke-width="3.2"/><path d="M61 6H37l-7 7v12l6 6h12v4H29l-3 9h24l8-7V25l-6-5H41v-4h17z" fill="url(#lkvR)"/><path d="M5 7.5h8.5l1.3 5M39 8.5h18" stroke="#ffd0a8" stroke-width="1.4" fill="none" opacity=".8"/></g></svg>`,
 saga:`<svg viewBox="0 0 48 24" aria-hidden="true"><rect x="3" y="6.5" width="23" height="11" rx="5.5" fill="none" stroke="#a0522d" stroke-width="3.4"/><rect x="22" y="6.5" width="23" height="11" rx="5.5" fill="none" stroke="#d8a34a" stroke-width="3.4"/></svg>`,
 tema:`<svg viewBox="0 0 52 30" aria-hidden="true"><defs><linearGradient id="lktA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ccc6e"/><stop offset="1" stop-color="#3f7a35"/></linearGradient><linearGradient id="lktB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4ec9c"/><stop offset="1" stop-color="#6da34a"/></linearGradient></defs><path d="M26 15C21 7 16 4 11 4a11 11 0 0 0 0 22c5 0 10-3 15-11z" fill="none" stroke="#2f5a28" stroke-width="7.4" stroke-linecap="round"/><path d="M26 15C21 7 16 4 11 4a11 11 0 0 0 0 22c5 0 10-3 15-11z" fill="none" stroke="url(#lktA)" stroke-width="4.6" stroke-linecap="round"/><path d="M26 15c5 8 10 11 15 11a11 11 0 0 0 0-22c-5 0-10 3-15 11z" fill="none" stroke="#2f5a28" stroke-width="7.4" stroke-linecap="round"/><path d="M26 15c5 8 10 11 15 11a11 11 0 0 0 0-22c-5 0-10 3-15 11z" fill="none" stroke="url(#lktB)" stroke-width="4.6" stroke-linecap="round"/><path d="M22.6 10.2C24 12.3 25 13.6 26 15" fill="none" stroke="#2f5a28" stroke-width="7.4"/><path d="M22 9.4C23.6 11.6 24.9 13.4 26.4 15.6" fill="none" stroke="url(#lktA)" stroke-width="4.6"/><path d="M7 9.5a6 6 0 0 1 5-2.6" stroke="#f3ffd9" stroke-width="1.6" stroke-linecap="round" fill="none"/><path d="M41 7a6 6 0 0 1 5 2.6" stroke="#f3ffd9" stroke-width="1.6" stroke-linecap="round" fill="none"/></svg>`,
 oscar:`<svg viewBox="0 0 20 40" aria-hidden="true"><defs><linearGradient id="lkoG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c4"/><stop offset=".45" stop-color="#e2b54f"/><stop offset="1" stop-color="#8c5e18"/></linearGradient></defs><g fill="url(#lkoG)" stroke="#7a5212" stroke-width=".6"><circle cx="10" cy="4.2" r="2.9"/><path d="M6.4 8.3Q10 6.9 13.6 8.3L12.7 15.5 13.1 22.4 11.9 30.2H8.1L6.9 22.4 7.3 15.5z"/><rect x="5.2" y="30.2" width="9.6" height="2.6" rx=".5"/><rect x="3" y="32.8" width="14" height="6" rx="1.2"/></g><path d="M7.4 14.6l5.2-1.4" stroke="#8c5e18" stroke-width=".9" stroke-linecap="round"/><path d="M8.3 9.6l.4 9" stroke="#fff6d6" stroke-width=".9" stroke-linecap="round" opacity=".8"/><path d="M5 35.8h10" stroke="#8c5e18" stroke-width=".7" opacity=".6"/></svg>`
};
const LKL = {twin:"Usciti insieme", rival:"Versus", insp:"Ispirazione", saga:"Saga", tema:"Stesso tema", oscar:"Sfida agli Oscar"};
const linksOf = id => LINKS.filter(l => l.a === id || l.b === id || l.to === id || (l.from && l.from.includes(id)) || (l.films && l.films.includes(id)));
const lkFilms = l => l.type === "insp" ? [...l.from, l.to] : l.films ? [...l.films] : [l.a, l.b];
const lkDone = l => lkFilms(l).every(id => { const f = byId(id); return f && placed(f); }); // il collegamento si scopre quando tutte le carte sono incollate
const LKSEEN = new Set(); const LKKEY = "albumfilm.links2";
try { const cur = localStorage.getItem(LKKEY), old = localStorage.getItem("albumfilm.links");
  if (cur) JSON.parse(cur).forEach(k => LKSEEN.add(k));
  else if (old) { // passaggio al nuovo sistema: i collegamenti dei film appena aggiunti tornano da scoprire
    const NEWF = ["kimba","nadia","armageddon","deepimpact","atlantis","sharktale","thewild","cignonero","oppenheimer"];
    JSON.parse(old).forEach(k => { const l = LINKS.find(x => x.id === k); if (l && !lkFilms(l).some(id => NEWF.includes(id))) LKSEEN.add(k); });
    localStorage.setItem(LKKEY, JSON.stringify([...LKSEEN])); }
} catch(e) {}
try { const rs = JSON.parse(localStorage.getItem("albumfilm.lkreset") || "[]");
  if (rs.length) { LINKS.forEach(l => { if (lkFilms(l).some(id => rs.includes(id))) LKSEEN.delete(l.id); }); localStorage.setItem(LKKEY, JSON.stringify([...LKSEEN])); localStorage.removeItem("albumfilm.lkreset"); }
} catch(e) {}
const saveLK = () => { try { localStorage.setItem(LKKEY, JSON.stringify([...LKSEEN])); } catch(e) {} };
// ruolo dell'altra carta rispetto a quella aperta
const lkRole = (l, id, other) => l.type === "twin" ? "Uscito insieme" : l.type === "rival" ? "Rivale" : l.type === "saga" ? (l.films.indexOf(other) < l.films.indexOf(id) ? "Prima" : "Dopo") : l.type === "tema" ? "Stesso tema" : l.type === "oscar" ? (other === l.w ? "Ha vinto" : "Ha perso") : (other === l.to ? "Ha ispirato" : (id === l.to ? "Ispirato da" : "Insieme a"));
const miniHTML = (f, on) => on ? `<span class="lkmini"><span class="card${rc(f)}">${pic(f)}</span></span>` : `<span class="lkmini off"><b>?</b></span>`;
function linksHTML(f){
  const ls = linksOf(f.id); if (!ls.length) return "";
  return `<section class="lks"><h4><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Collegamenti</h4>${ls.map(l => {
    const others = lkFilms(l).filter(x => x !== f.id), done = lkDone(l);
    return `<button class="lk${done ? " on" : ""}" type="button" data-lk="${l.id}" ${done ? "" : "aria-disabled=\"true\""}><span class="lkt"><i class="lkti">${LKICO[l.type]}</i>${LKL[l.type]}</span><span class="lkm">${others.map(o => { const of = byId(o); return `<span class="lko">${miniHTML(of, isFound(of))}<em>${lkRole(l, f.id, o)}</em></span>`; }).join("")}</span><span class="lkn">${done ? esc(l.t) : "Trova l'altra carta per scoprire la storia"}</span></button>`; }).join("")}</section>`;
}
// pagina della storia: una grafica diversa per ogni tipo di legame
const story = document.createElement("div"); story.className = "story"; story.hidden = true; story.setAttribute("role", "dialog"); story.setAttribute("aria-modal", "true"); document.body.appendChild(story);
function openStory(id){
  const l = LINKS.find(x => x.id === id); if (!l || !lkDone(l)) return;
  const poster = (fid, cap) => { const f = byId(fid); return `<figure class="spf"><span class="card${rc(f)}">${pic(f)}</span><figcaption><b>${esc(f.t)}</b><span>${cap || f.y}</span></figcaption></figure>`; };
  let head;
  const ico = (t, extra) => `<span class="sico i-${t}">${LKICO[t]}${extra || ""}</span>`;
  if (l.type === "insp") head = `<div class="shd s-insp"><div class="sfrom">${l.from.map(x => poster(x)).join("")}</div>${ico("insp")}${poster(l.to)}</div>`;
  else if (l.type === "rival") { const o = l.order || [l.a, l.b]; head = `<div class="shd s-rival">${poster(o[0], l.d && (o[0] === l.a ? l.d[0] : l.d[1]))}${ico("rival")}${poster(o[1], l.d && (o[1] === l.a ? l.d[0] : l.d[1]))}</div>`; }
  else if (l.type === "saga" || l.type === "tema") head = `<div class="shd s-chain s-${l.type}${l.films.length > 3 ? " s-many" : ""}">${l.films.map((x, k) => (k ? ico(l.type) : "") + poster(x)).join("")}</div>`;
  else if (l.type === "oscar") head = `<div class="shd s-oscar">${[l.a, l.b].map((x, k) => (k ? `<span class="sico i-oscar"><b>Oscar</b>${LKICO.oscar}<b>${l.yr}</b></span>` : "") + poster(x, x === l.w ? "★ Ha vinto" : "Candidato").replace('<figure class="spf"', `<figure class="spf${x === l.w ? " win" : ""}"`)).join("")}</div>`;
  else head = `<div class="shd s-twin">${poster(l.a, l.d && l.d[0])}${ico("twin")}${poster(l.b, l.d && l.d[1])}</div>`;
  story.className = "story t-" + l.type;
  story.innerHTML = `<div class="sbox"><button class="sclose" type="button" aria-label="Chiudi">×</button><p class="skind">${LKL[l.type]}</p><h3>${esc(l.t)}</h3>${head}${(l.type === "saga" || l.type === "tema") && l.films.length > 3 ? `<p class="shint">Scorri per vedere tutti i ${l.films.length} film</p>` : ""}<div class="stext">${l.p.map(x => `<p>${esc(x)}</p>`).join("")}</div></div>`;
  story.hidden = false; requestAnimationFrame(() => story.classList.add("on"));
  const bx = story.querySelector(".sbox"); bx.scrollTop = 0;
  anim(bx, [{transform:"translateY(30px)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)");
  const ps = story.querySelectorAll(".spf");
  if (l.type === "saga" || l.type === "tema") ps.forEach((p, k) => anim(p, [{transform:"translateY(18px) scale(.9)", opacity:0},{transform:"none", opacity:1}], 520, "cubic-bezier(.2,1,.3,1)", 120 + k*200));
  if (l.type === "oscar") { ps.forEach((p, k) => anim(p, [{transform:`translateX(${k ? 60 : -60}px)`, opacity:0},{transform:"none", opacity:1}], 600, "cubic-bezier(.2,.9,.3,1)", 150)); const w = story.querySelector(".spf.win"); if (w) anim(w, [{transform:"scale(1)"},{transform:"scale(1.06)"},{transform:"scale(1)"}], 700, "ease-in-out", 900); }
  if (l.type === "twin") ps.forEach((p, k) => anim(p, [{transform:`translateX(${k ? 40 : -40}px)`, opacity:0},{transform:"none", opacity:1}], 600, "cubic-bezier(.2,.9,.3,1)", 150));
  if (l.type === "rival") ps.forEach((p, k) => anim(p, [{transform:`translateX(${k ? 120 : -120}px) rotate(${k ? 8 : -8}deg)`, opacity:0},{transform:`translateX(${k ? -6 : 6}px)`, opacity:1, offset:.7},{transform:"none", opacity:1}], 650, "cubic-bezier(.3,1.2,.5,1)", 150));
  if (l.type === "insp") { ps.forEach((p, k) => anim(p, [{transform:"translateY(16px)", opacity:0},{transform:"none", opacity:1}], 500, "ease-out", 150 + k*250)); }
  story.querySelector(".sclose").focus({preventScroll:true});
}
let lkResume = false;
function closeStory(){ story.classList.remove("on"); setTimeout(() => { story.hidden = true; story.innerHTML = ""; if (lkResume) { lkResume = false; setTimeout(lkTry, 250); } }, 300); }
story.addEventListener("click", e => { if (e.target === story || e.target.closest(".sclose")) closeStory(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !story.hidden) closeStory(); });
// avviso alla scoperta di un nuovo collegamento
const lkNote = document.createElement("div"); lkNote.className = "lknote"; lkNote.hidden = true; lkNote.setAttribute("role", "dialog"); document.body.appendChild(lkNote);
let lkQueue = [];
function checkFirstFilms(){
  try { const nw = DIRS.filter(d => { const f = rgFF(d); return f && placed(f) && !RG.ffnoted.has(d.id); }); if (!nw.length) return;
    nw.forEach(d => RG.ffnoted.add(d.id)); saveRG();
    // un avviso alla volta: aspetta che i collegamenti abbiano finito, poi prende il turno e lo tiene fino alla chiusura
    (async () => { for (const d of nw) { while (lkBusy() || !lkNote.hidden || lkQueue.length || NOTEFF) await new Promise(r => setTimeout(r, 400));
      NOTEFF = true; try { await new Promise(r => setTimeout(r, 300)); await rgFFNote(d, rgFF(d)); } finally { NOTEFF = false; } }
      lkTry(); })(); } catch(e) {}
}
async function rgFFNote(d, f){
  const o = document.createElement("div"); o.className = "rgnote";
  o.innerHTML = `<div class="rgnbox"><div class="rgffn"><div class="rgnffp"><img src="${esc(f.img)}" alt=""></div><div class="rgnffc">${rgCard(d)}</div></div><p class="rgnk">Primo film scoperto</p><h4>${esc(f.t)}</h4><p>È il film d'esordio di ${esc(d.t)} (${d.f}). Lo trovi anche nella sua scheda.</p></div>`;
  document.body.appendChild(o);
  const bx = o.querySelector(".rgnbox");
  if (!RM()) { o.animate([{background:"rgba(8,7,6,0)"},{background:"rgba(8,7,6,.55)"}], {duration:800, fill:"forwards"});
    bx.animate([{transform:"scale(.2)", opacity:0},{transform:"scale(1.04)", opacity:1, offset:.7},{transform:"scale(1)", opacity:1}], {duration:520, delay:80, easing:"cubic-bezier(.2,.9,.3,1)", fill:"both"}); }
  else o.style.background = "rgba(8,7,6,.55)";
  return new Promise(r => o.addEventListener("click", async () => { if (o._c) return; o._c = true;
    if (!RM()) { o.animate([{background:"rgba(8,7,6,.55)"},{background:"rgba(8,7,6,0)"}], {duration:360, fill:"forwards"}); await bx.animate([{transform:"scale(1)", opacity:1},{transform:"scale(.2)", opacity:0}], {duration:340, easing:"cubic-bezier(.5,0,.75,0)", fill:"forwards"}).finished; } o.remove(); r(); }));
}
function checkLinks(){
  checkFirstFilms();
  const nw = LINKS.filter(l => !LKSEEN.has(l.id) && lkDone(l)); if (!nw.length) return;
  nw.forEach(l => LKSEEN.add(l.id)); saveLK(); lkQueue.push(...nw); lkTotal += nw.length; stats(); lkTry();
}
let lkTotal = 0, lkShown = 0, lkWait = null;
// l'avviso aspetta che non ci siano altre finestre aperte (bustine, edicola, storie...)
function lkBusy(){
  if (inserting || placingAll || !pk.hidden || !story.hidden || document.querySelector(".rpanel:not([hidden])")) return true;
  return [...document.querySelectorAll(".kiosk, .dpo, .rgnote, .pinfx, .rginfo, .b0veil, .ffx, .v2found")].some(el => !el.hidden && getComputedStyle(el).display !== "none");
}
let NOTEFF = false;
function lkTry(){
  clearTimeout(lkWait);
  if (!lkQueue.length || !lkNote.hidden) return;
  if (lkBusy() || NOTEFF) { lkWait = setTimeout(lkTry, 700); return; }
  nextNote();
}
function nextNote(){
  const l = lkQueue.shift(); if (!l) { lkNote.hidden = true; lkTotal = lkShown = 0; return; }
  lkShown++; lkNote._t = performance.now();
  const ids = lkFilms(l), sym = `<i class="lnico i-${l.type}">${LKICO[l.type]}</i>`;
  lkNote.innerHTML = `<div class="lnbox"><span class="lnnew">New</span><p class="lnhead">${LKL[l.type]}</p><div class="lnm">${l.type === "insp" ? `${l.from.map(x => miniHTML(byId(x), true)).join("")}<span class="lns">${sym}</span>${miniHTML(byId(l.to), true)}` : ids.length > 2 ? `${miniHTML(byId(ids[0]), true)}<span class="lns">${sym}</span>${miniHTML(byId(ids[ids.length - 1]), true)}` : ids.map(x => miniHTML(byId(x), true)).join(`<span class="lns">${sym}</span>`)}</div><h4>${esc(l.t)}</h4><div class="lnb"><button type="button" class="lnread" data-lk="${l.id}">Leggi la storia</button><button type="button" class="lnlater">${lkQueue.length ? "Avanti" : "Dopo"}</button></div></div>`;
  lkNote.hidden = false; requestAnimationFrame(() => lkNote.classList.add("on"));
  const ms = lkNote.querySelectorAll(".lkmini"), bx = lkNote.querySelector(".lnbox");
  anim(bx, [{transform:"scale(.2)", opacity:0},{transform:"scale(1.04)", opacity:1, offset:.7},{transform:"scale(1)", opacity:1}], 520, "cubic-bezier(.2,.9,.3,1)");

}
lkNote.addEventListener("click", e => {
  const r = e.target.closest(".lnread"), d = e.target.closest(".lnlater");
  if (!r && !d && e.target !== lkNote) return;
  if (performance.now() - (lkNote._t || 0) < 900 || lkNote._c) return; // evita che un tocco rimasto lo chiuda subito
  lkNote._c = true; lkNote.classList.remove("on");
  const bx = lkNote.querySelector(".lnbox"); if (bx && !RM()) anim(bx, [{transform:"scale(1)", opacity:1},{transform:"scale(.2)", opacity:0}], 320, "cubic-bezier(.5,0,.75,0)");
  setTimeout(() => { lkNote.hidden = true; lkNote._c = false; if (r) { lkResume = true; openStory(r.dataset.lk); } else if (lkQueue.length) setTimeout(nextNote, 180); else nextNote(); }, 330);
});
story.addEventListener("transitionend", () => {}, {passive:true});
const _closeStory = closeStory;
// alla prima apertura i collegamenti già completi si considerano visti, senza avvisi a raffica
setTimeout(() => { if (!localStorage.getItem(LKKEY)) { LINKS.filter(lkDone).forEach(l => LKSEEN.add(l.id)); saveLK(); } try { stats(); } catch(e) {} }, 0);
const settleScroll = () => new Promise(res => { let last = -1, same = 0; const t0 = performance.now();
  const tick = () => { const y = scrollY; same = y === last ? same + 1 : 0; last = y; const t = performance.now() - t0;
    if ((same > 8 && t > 150) || t > 1800) res(); else requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
// anteprima: la carta esce come da una bustina e poi si incolla, senza toccare la collezione
function openDemo(id, replay){
  if (S || inserting) return;
  const f = byId(id), g = geo();
  S = {g, state:"front", step:0, busy:false, packs:[], cards:[], demo:id, replay:!!replay};
  area.innerHTML = `<div class="pc" style="left:${g.cx-g.W/2}px;top:${g.cy-g.H/2}px;width:${g.W}px;height:${g.H}px;z-index:30"><div class="flip"><div class="face"><div class="card${rc(f)}">${pic(f, true)}</div></div><div class="face back">${backHTML(f)}</div></div></div>`;
  const el = area.querySelector(".pc"); const c = {f, el, fl: el.querySelector(".flip"), pack:0, t:stackT(0)};
  el.style.transform = c.t; S.cards = [c];
  dots3.style.opacity = 0; hint.style.top = (g.cy + g.H/2 + 34) + "px"; bLater.hidden = true;
  pk.hidden = false; requestAnimationFrame(() => pk.classList.add("on"));
  anim(el, [{transform:"translateY(60px) scale(.9)", opacity:0},{transform:c.t, opacity:1}], 500, "cubic-bezier(.2,.85,.25,1)").then(() => frontHint(c));
}
/* ---------- leggendarie: un'animazione per ogni film, alla scoperta e all'incollaggio ---------- */
THEMES.push(...["intolerance","ultimarisata","febbreoro","aurora","giovanna","uomomacchina","lucicitta","grandeillusione","regolagioco","ombrerosse","viacolvento","vitameravigliosa","terzouomo","cantando","viaggiotokyo","finestracortile","sentieri","vertigo","qualcunopiace","avventura","gattopardo","stranamore","rublev","algeri","persona","laureato","chinatown","padrino2","cuculo","rocky","impero","toro","fanny","americagiu","goodfellas","schindler","shawshank","moodlove","mulholland","oldboy","petroliere","cavaliereoscuro","moonlight"].map(i => "lx-" + i));
// particella dentro lo sfondo dell'animazione, si rimuove da sola
const lp = (fx, cls, css, kf, o) => { const e = mk(fx, cls, css); e.animate(kf, Object.assign({fill:"forwards"}, o)).finished.then(() => e.remove()).catch(() => {}); return e; };
// particella sulla pagina dell'album (coordinate del documento)
const lxp = (cls, x, y, css, kf, o) => dp("lxp " + cls, x, y, css, kf, o);
const lat = (fx, ms, fn) => setTimeout(() => { if (fx.isConnected) fn(); }, ms);
const cardOf = c => c.el.querySelector(".face .card");
// strato sopra la carta, per ciò che deve passarle davanti
const ltop = fx => { const e = document.createElement("div"); e.className = "fx lxtop"; area.appendChild(e); fx._extra.push(e); return e; };
function ltitle(fx, txt, cls = "", delay = 1000){
  const g = S.g;
  lat(fx, delay, () => { const t = mk(fx, "ftitle lxt " + cls, {top:Math.max(6, g.cy - g.H/2 - 58)+"px"}); t.textContent = txt; t.animate([{opacity:0, transform:"translateY(10px)"},{opacity:1, transform:"none"}], {duration:900, fill:"forwards", easing:"cubic-bezier(.2,.8,.3,1)"}); });
}
// entrata della carta: le trasformazioni si sommano alla posizione nella pila
const cin = (c, kf, dur, ease = "cubic-bezier(.2,.8,.3,1)") => c.el.animate(kf.map(k => Object.assign({}, k, {transform:(c.t + " " + (k.transform || "")).trim()})), {duration:dur, easing:ease});
const lglow = (el, rgb, dur = 1600, size = 60, keep = true) => el.animate([{boxShadow:`0 0 0 0 rgba(${rgb},0)`},{boxShadow:`0 0 ${size}px ${size/5}px rgba(${rgb},.9)`, offset:.35},{boxShadow: keep ? `0 0 ${size*.4}px 2px rgba(${rgb},.45)` : `0 0 0 0 rgba(${rgb},0)`}], {duration:dur, fill: keep ? "forwards" : "none"});
const lring = (P, col, sc = 2.2, dur = 800, delay = 0) => dp("hitring", P.cx - P.w*.6, P.cy - P.w*.6, {width:P.w*1.2+"px", height:P.w*1.2+"px", borderColor:col, boxShadow:`0 0 24px ${col}`}, [{transform:"scale(.5)", opacity:1},{transform:`scale(${sc})`, opacity:0}], {duration:dur, delay, easing:"cubic-bezier(.1,.7,.3,1)"});
const sglow = (slot, rgb, dur = 1500) => lglow(slot.querySelector(".card"), rgb, dur, 40, false);
const lflash = (P, rgb, sc = 2.4, dur = 700) => lxp("lflash", P.cx - P.w, P.cy - P.w, {width:P.w*2+"px", height:P.w*2+"px", background:`radial-gradient(circle,rgba(${rgb},.95),rgba(${rgb},0) 65%)`}, [{transform:"scale(.3)", opacity:1},{transform:`scale(${sc/2})`, opacity:0}], {duration:dur, easing:"ease-out"});
// un filtro che parte dalla traiettoria e si scioglie a fine volo
const lfilt = (kf, from, to = "none") => kf.map((k, i) => ({...k, filter: i < kf.length - 1 ? from : to}));
// cielo stellato
function lstars(fx, n = 50, h = 60){ for (let k = 0; k < n; k++) { const s = mk(fx, "lxstar", {left:rnd(0, 100)+"%", top:rnd(0, h)+"%", width:rnd(1, 2.6)+"px"}); s.style.height = s.style.width; s.animate([{opacity:rnd(.2, .5)},{opacity:1}], {duration:rnd(700, 1900), direction:"alternate", iterations:Infinity}); } }
// neve che scende, con un po' di vento
function lsnow(fx, ms = 40, wind = 40, big = 1){ const g = S.g; loopFx(fx, ms, () => { const s = rnd(2, 6)*big; lp(fx, "lsnow", {left:rnd(-10, 100)+"%", top:"-12px", width:s+"px", height:s+"px", opacity:rnd(.5, 1)}, [{transform:"translate(0,0)"},{transform:`translate(${rnd(wind*.5, wind*1.6)}px,${g.vh + 30}px)`}], {duration:rnd(2600, 4800), easing:"linear"}); }); }
// profilo di città: palazzi con finestre che si accendono una alla volta
function lcity(fx, col, win, h = .32, light = true){ const g = S.g; let x = -10; const wrap = mk(fx, "lcity", {height:(g.vh*h)+"px"});
  while (x < g.vw + 10) { const w = rnd(26, 70), hh = rnd(.35, 1); const b = document.createElement("i"); Object.assign(b.style, {left:x+"px", width:w+"px", height:(hh*100)+"%", background:col}); wrap.appendChild(b);
    if (light) for (let k = 0; k < Math.floor(w*hh/9); k++) { const wd = document.createElement("u"); Object.assign(wd.style, {left:rnd(4, w - 8)+"px", top:rnd(6, 95)+"%", background:win}); b.appendChild(wd); wd.animate([{opacity:0},{opacity:1}], {duration:200, delay:rnd(100, 2200), fill:"both"}); }
    x += w + rnd(0, 6); }
  return wrap; }
const lsvg = (fx, cls, x, y, w, svg, css = {}) => mk(fx, cls, Object.assign({left:x+"px", top:y+"px", width:w+"px"}, css), svg);

/* sagome */
const LX_COL = `<svg viewBox="0 0 60 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="currentColor"><path d="M8 300V70h44v230z"/><path d="M2 70h56v-10H2zM4 60h52l-4-8H8z"/><g opacity=".35" fill="#000"><rect x="14" y="80" width="4" height="210"/><rect x="28" y="80" width="4" height="210"/><rect x="42" y="80" width="4" height="210"/></g><path d="M10 52c0-14 6-22 16-24 2-8 10-12 18-10 8 2 12 10 10 18l-2 16h-6l-1-8-3 8h-5l-1-6h-8l-2 6h-6l-2-8-2 8z"/><path d="M50 30c6 2 8 10 6 18l-3-1c1-6 0-11-4-13z"/></g></svg>`;
const LX_CABIN = `<svg viewBox="0 0 120 90" aria-hidden="true"><path fill="#3b2a1e" d="M10 44 60 10l50 34v40H10z"/><path fill="#5a4030" d="M18 48h84v36H18z"/><path fill="#2a1d14" d="M50 58h20v26H50z"/><rect x="26" y="56" width="14" height="12" fill="#ffd27a"/><rect x="80" y="56" width="14" height="12" fill="#ffd27a"/><path fill="#f4f7fb" d="M4 46 60 6l56 40-6 3L60 14 10 49z"/><rect x="78" y="14" width="10" height="20" fill="#2a1d14"/></svg>`;
const LX_FORK = `<svg viewBox="0 0 30 90" aria-hidden="true"><g fill="#c9ced4"><rect x="13.5" y="0" width="3" height="56" rx="1.5"/><rect x="8" y="50" width="2" height="16"/><rect x="12" y="50" width="2" height="18"/><rect x="16" y="50" width="2" height="18"/><rect x="20" y="50" width="2" height="16"/></g><ellipse cx="15" cy="76" rx="14" ry="11" fill="#d9a35c"/><ellipse cx="12" cy="72" rx="6" ry="3" fill="#f0c98a"/></svg>`;
const LX_DOVE = `<svg viewBox="0 0 80 50" aria-hidden="true"><g fill="#fbfbf7"><path d="M8 30c10-6 24-8 36-4 6-4 12-6 18-4l10-4-6 8c-2 8-10 14-22 14-14 0-26-2-36-10z"/><path class="wa" d="M30 26C26 12 34 2 48 0c-2 10-6 18-14 26z"/><path d="M8 30 0 26l4 8z"/></g><circle cx="64" cy="22" r="1.3" fill="#222"/></svg>`;
const LX_BIRD = `<svg viewBox="0 0 60 30" aria-hidden="true"><g fill="currentColor"><path d="M2 18c8-2 16-2 24 0 6-2 12-2 18 0l12-4-8 8c-6 4-18 6-30 4z"/><path class="wa" d="M22 17C18 6 24 0 34 0c0 8-4 13-10 17z"/><path d="M2 18-0 26l8-6z"/></g></svg>`;
const LX_CASTLE = `<svg viewBox="0 0 200 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><path fill="currentColor" d="M0 80V52h20V36l6-10 6 10v16h24V40h60V24l8-14 8 14v16h24V30l6-10 6 10v22h32v28z"/></svg>`;
const LX_MESA = `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 120V96h30V58h8l4-10h22l4 10h8v38h60V86h14V40h10l3-8h16l3 8h8v46h18v10h70V70h10V30h6l4-8h20l4 8h6v40h10v26h60v24z"/></svg>`;
const LX_COACH = `<svg viewBox="0 0 220 70" aria-hidden="true"><g fill="currentColor"><path d="M118 16h70l10 10v24h-90V26z"/><path d="M114 12h80v6h-80z"/><circle cx="128" cy="56" r="12"/><circle cx="184" cy="56" r="12"/><path d="M60 40h52v4H60z"/><g class="hs"><path d="M8 30c4-10 14-14 24-12l12-8 4 4-6 8c8 0 14 6 14 14l-4 22h-6l-2-16-14 2-4 14h-6l2-16c-6-2-12-6-14-12z"/><path d="M58 30c4-10 14-14 24-12l12-8 4 4-6 8c8 0 14 6 14 14l-4 22h-6l-2-16-14 2-4 14h-6l2-16c-6-2-12-6-14-12z"/></g></g></svg>`;
const LX_TARA = `<svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="currentColor"><path d="M0 140v-12c80-6 160-8 240-6 60 1 110 4 160 8v10z"/><path d="M196 126V84h116v42z"/><path d="M186 86l68-30 68 30z"/><rect x="228" y="56" width="8" height="16"/><path d="M172 126V98h26v28zM310 126V98h26v28z"/><path d="M168 100l17-9 17 9zM306 100l17-9 17 9z"/></g><g fill="rgba(255,190,110,.6)"><rect x="210" y="92" width="8" height="12"/><rect x="230" y="92" width="8" height="12"/><rect x="270" y="92" width="8" height="12"/><rect x="290" y="92" width="8" height="12"/><rect x="179" y="106" width="6" height="9"/><rect x="323" y="106" width="6" height="9"/><rect x="246" y="108" width="16" height="18"/></g><g fill="currentColor"><rect x="202" y="86" width="4" height="40"/><rect x="222" y="86" width="4" height="40"/><rect x="242" y="86" width="4" height="22"/><rect x="262" y="86" width="4" height="22"/><rect x="282" y="86" width="4" height="40"/><rect x="302" y="86" width="4" height="40"/><path d="M196 86h116v4H196z"/><path d="M92 128l-4-50h12l-2 50z"/><circle cx="70" cy="62" r="20"/><circle cx="94" cy="50" r="24"/><circle cx="120" cy="60" r="20"/><circle cx="56" cy="76" r="14"/><circle cx="134" cy="76" r="14"/><circle cx="96" cy="74" r="20"/><path d="M60 84h76l-6 6H66z"/><path d="M80 86c-4 6-6 14-6 22M112 86c4 6 6 14 6 22" stroke="currentColor" stroke-width="2" fill="none" opacity=".7"/><path d="M140 128c0-7 2-10 4-12l-2-14c0-5 2-8 5-9-2-2-2-5 0-7 3-2 6 0 6 3 0 2-1 4-2 4 3 1 5 4 5 8l-2 15c4 3 8 7 8 12z"/></g></svg>`;
const LX_BELL = `<svg viewBox="0 0 60 70" aria-hidden="true"><path fill="url(#lxbg)" d="M30 4c-12 0-18 10-18 24 0 14-4 22-10 28h56c-6-6-10-14-10-28C48 14 42 4 30 4z"/><defs><linearGradient id="lxbg" x1="0" x2="1"><stop offset="0" stop-color="#8a6a1e"/><stop offset=".45" stop-color="#f6d77a"/><stop offset="1" stop-color="#9a7424"/></linearGradient></defs><rect x="2" y="54" width="56" height="5" rx="2.5" fill="#b88a2a"/><circle cx="30" cy="64" r="5" fill="#7a5a1a"/><rect x="27" y="0" width="6" height="6" rx="2" fill="#7a5a1a"/></svg>`;
const LX_WING = `<svg viewBox="0 0 100 120" aria-hidden="true"><path fill="#fffdf6" d="M96 20C70 0 30 4 8 30c10 0 18 2 24 6-14 2-26 10-30 22 12-4 22-4 30-2-12 6-20 16-22 28 12-8 24-12 36-12-8 8-12 18-12 30 16-18 40-30 62-36z" opacity=".95"/><path d="M96 20C80 30 66 50 60 74" stroke="#e8dcc0" stroke-width="2" fill="none"/></svg>`;
const LX_WHEEL = `<svg viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><circle cx="100" cy="100" r="92"/><circle cx="100" cy="100" r="84" stroke-width="1.4"/>${Array.from({length:15}, (_, k) => { const a = k/15*Math.PI*2; return `<path d="M100 100L${(100 + Math.cos(a)*92).toFixed(1)} ${(100 + Math.sin(a)*92).toFixed(1)}" stroke-width="1.4"/>`; }).join("")}</g>${Array.from({length:15}, (_, k) => { const a = k/15*Math.PI*2; return `<rect x="${(100 + Math.cos(a)*92 - 6).toFixed(1)}" y="${(100 + Math.sin(a)*92 - 4).toFixed(1)}" width="12" height="9" rx="2" fill="currentColor"/>`; }).join("")}<circle cx="100" cy="100" r="8" fill="currentColor"/></svg>`;
const LX_LAMP = `<svg viewBox="0 0 40 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#1b1d22"><rect x="17" y="40" width="6" height="160"/><rect x="11" y="186" width="18" height="14" rx="3"/><path d="M8 40h24l-4-20H12z"/><rect x="16" y="10" width="8" height="10"/><rect x="2" y="70" width="36" height="4" rx="2"/></g><path d="M12 22h16l3 16H9z" fill="#ffe7a0"/></svg>`;
const LX_TRAIN = `<svg viewBox="0 0 260 30" aria-hidden="true"><g fill="currentColor"><path d="M4 8h40v16H4zM48 10h50v14H48zM102 10h50v14h-50zM156 10h50v14h-50zM210 10h48v14h-48z"/><rect x="8" y="2" width="8" height="8"/><circle cx="14" cy="26" r="3.5"/><circle cx="34" cy="26" r="3.5"/><circle cx="60" cy="26" r="3"/><circle cx="86" cy="26" r="3"/><circle cx="114" cy="26" r="3"/><circle cx="140" cy="26" r="3"/><circle cx="168" cy="26" r="3"/><circle cx="194" cy="26" r="3"/><circle cx="222" cy="26" r="3"/><circle cx="246" cy="26" r="3"/></g></svg>`;
const LX_CHAND = `<svg viewBox="0 0 160 130" aria-hidden="true"><g fill="none" stroke="#d8b25a" stroke-width="2.4"><path d="M80 0v40"/><path d="M20 70c20 20 100 20 120 0"/><path d="M36 54c16 14 72 14 88 0"/><path d="M80 40v40"/></g><g fill="#f3d27a"><circle cx="80" cy="42" r="6"/><circle cx="80" cy="84" r="5"/></g>${[20,40,60,80,100,120,140].map((x, i) => `<g><rect x="${x - 2}" y="${i % 2 ? 52 : 62}" width="4" height="10" fill="#fff6dc"/><path class="lcf" d="M${x} ${i % 2 ? 44 : 54}q-3 5 0 8q3-3 0-8z" fill="#ffcf6a"/><path d="M${x} ${i % 2 ? 76 : 86}l-4 10 4 12 4-12z" fill="rgba(220,240,255,.85)"/></g>`).join("")}</svg>`;
const LX_B52 = `<svg viewBox="0 0 140 60" aria-hidden="true"><g fill="currentColor"><path d="M4 30q0-4 10-4h106q14 0 18 4-4 4-18 4H14q-10 0-10-4z"/><path d="M56 27 30 2h10l40 25zM56 33 30 58h10l40-25z"/><path d="M10 28 2 14h6l10 14zM10 32 2 46h6l10-14z"/><rect x="40" y="10" width="8" height="3" rx="1.5"/><rect x="40" y="47" width="8" height="3" rx="1.5"/><rect x="50" y="17" width="8" height="3" rx="1.5"/><rect x="50" y="40" width="8" height="3" rx="1.5"/></g></svg>`;
const LX_BOMB = `<svg viewBox="0 0 120 60" aria-hidden="true"><path fill="#5e6470" d="M10 30c0-12 20-18 60-18 26 0 40 8 44 18-4 10-18 18-44 18-40 0-60-6-60-18z"/><path fill="#7b8290" d="M20 26c8-6 30-8 54-8 18 0 30 4 36 10-14-2-30-2-48-2-18 0-30 0-42 0z"/><path fill="#3e434d" d="M10 30 0 14h12l10 12zM10 30 0 46h12l10-12z"/><g fill="#222"><path d="M58 4c4 0 8 2 8 6h-16c0-4 4-6 8-6z"/><rect x="44" y="9" width="28" height="3" rx="1.5"/></g><text x="74" y="36" font-size="9" font-family="sans-serif" fill="#e8e1cf">HI THERE</text></svg>`;
const LX_BALLOON = `<svg viewBox="0 0 60 90" aria-hidden="true"><path fill="#cfc6b4" d="M30 2C14 2 4 14 4 28c0 16 14 28 22 36h8c8-8 22-20 22-36C56 14 46 2 30 2z"/><g stroke="#8a826f" fill="none" stroke-width="1.2"><path d="M30 2v62M16 6c-6 20 0 40 12 58M44 6c6 20 0 40-12 58"/><path d="M26 64l-4 14M34 64l4 14"/></g><rect x="20" y="76" width="20" height="10" fill="#6d6555"/></svg>`;
const LX_PHONE = `<svg viewBox="0 0 70 70" aria-hidden="true"><g fill="#1c1a17"><path d="M8 20c0-8 10-12 27-12s27 4 27 12v6H48v-6c-4-2-8-2-13-2s-9 0-13 2v6H8z"/><path d="M14 30h42l8 30H6z"/></g><circle cx="35" cy="45" r="11" fill="#e8dcc0"/><circle cx="35" cy="45" r="4" fill="#1c1a17"/></svg>`;
const LX_BRIDGE = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor"><path d="M150 300V60h16v-30h12v30h44V30h12v30h16v240h-30V160c0-30-40-30-40 0v140z"/><path d="M0 120c60 0 110 20 150 60v-10C110 128 60 108 0 108zM400 120c-60 0-110 20-150 60v-10c40-42 90-62 150-62z"/><path d="M0 170h400v8H0z"/></g></svg>`;
const LX_DERRICK = `<svg viewBox="0 0 80 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><path d="M30 0h20L74 200M30 0 6 200"/><path d="M26 30h28M22 60h36M18 90h44M14 120h52M10 150h60M8 180h64"/><path d="M26 30l32 30-40 30 48 30-56 30 64 30M54 30 22 60l40 30-48 30 56 30-64 30" stroke-width="1.6"/></g></svg>`;
const LX_KEY = `<svg viewBox="0 0 60 24" aria-hidden="true"><g fill="#2a6cff"><circle cx="11" cy="12" r="9"/><rect x="18" y="9.5" width="38" height="5" rx="2"/><rect x="44" y="14" width="4" height="7"/><rect x="51" y="14" width="4" height="9"/></g><circle cx="11" cy="12" r="4" fill="#0b0d1a"/></svg>`;
const LX_JOKER = `<div class="ljk"><b>J<br>O<br>K<br>E<br>R</b><i>✦</i><b class="r">J<br>O<br>K<br>E<br>R</b></div>`;

// effetto sotto la figurina appena incollata: vive dentro la casella, dietro la carta
function lu(slot, P, cls, x, y, css, kf, o){
  const card = slot.querySelector(".card"); if (card) { card.style.position = "relative"; card.style.zIndex = 2; } if (getComputedStyle(slot).position === "static") slot.style.position = "relative";
  const e = document.createElement("div"); e.className = "lxu " + cls; Object.assign(e.style, {left:(x - P.x)+"px", top:(y - P.y)+"px"}, css); slot.prepend(e);
  e.animate(kf, Object.assign({fill:"forwards"}, o)).finished.then(() => e.remove()).catch(() => {}); return e;
}
// lingue di fuoco che tremolano dentro un contenitore, con il bagliore alla base
function fillFire(box, n = 9, normal = false){
  const gl = document.createElement("i"); gl.className = "lflg"; box.appendChild(gl);
  for (let k = 0; k < n; k++) { const t = (k + .5)/n, w = rnd(.16, .3), h = Math.max(.3, 1 - Math.abs(t - .5)*1.3*rnd(.7, 1.2));
    const e = document.createElement("i"); e.className = "lfl" + (normal ? " lnb" : ""); Object.assign(e.style, {left:`calc(${t*100}% - ${w*50}%)`, width:(w*100)+"%", height:(h*100)+"%"}); box.appendChild(e);
    e.animate([{transform:"scaleY(.82) scaleX(1.05) translateX(0)", opacity:.85},{transform:`scaleY(1.12) scaleX(.9) translateX(${rnd(-3,3)}px)`, opacity:1}], {duration:rnd(160, 320), direction:"alternate", iterations:Infinity, easing:"ease-in-out", delay:-rnd(0, 300)}); }
  for (let k = 0; k < Math.ceil(n/2); k++) { const t = (k + .5)/Math.ceil(n/2), e = document.createElement("i"); e.className = "lfl core"; Object.assign(e.style, {left:`calc(${t*100}% - 7%)`, width:"14%", height:rnd(25, 45)+"%"}); box.appendChild(e);
    e.animate([{transform:"scaleY(.8)"},{transform:"scaleY(1.15)"}], {duration:rnd(140, 260), direction:"alternate", iterations:Infinity, delay:-rnd(0, 200)}); }
  return box;
}
// prepara un incollaggio fatto a mano: misure della casella e della carta in mano
function lprep(ti, slot){
  const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect(); ti.style.visibility = "hidden";
  return {x:r1.left + scrollX, y:r1.top + scrollY, w:r1.width, h:r1.height, cx:r1.left + r1.width/2 + scrollX, cy:r1.top + r1.height/2 + scrollY, dx:(r0.left + r0.width/2) - (r1.left + r1.width/2), dy:(r0.top + r0.height/2) - (r1.top + r1.height/2), s0:r0.width/r1.width};
}
const lfill = (f, slot) => { slot.innerHTML = filledSlot(f); return slot.querySelector(".card"); };
// una copia della figurina che si muove sopra la pagina, posata sulla casella
function lcard(f, P, z = 31){ const e = document.createElement("div"); e.className = "fly"; Object.assign(e.style, {left:P.x+"px", top:P.y+"px", width:P.w+"px", zIndex:z}); e.innerHTML = `<div class="card${rc(f)}">${pic(f)}</div>`; document.body.appendChild(e); return e; }
// sfondo western: cielo al tramonto, sole basso, le guglie della Monument Valley, deserto con cactus
function lwest(fx){
  const g = S.g;
  mk(fx, "wsky"); mk(fx, "wsun", {left:(g.vw*.7)+"px", top:(g.vh*.5)+"px"});
  lsvg(fx, "wbutte far", 0, g.vh*.47, g.vw, LX_MESAFAR, {height:(g.vh*.12)+"px"});
  lsvg(fx, "wbutte", 0, g.vh*.4, g.vw, LX_BUTTES3, {height:(g.vh*.26)+"px"});
  mk(fx, "wground");
  for (let k = 0; k < 18; k++) mk(fx, "wbrush", {left:rnd(0, 100)+"%", top:(g.vh*rnd(.7, .97))+"px", transform:`scale(${rnd(.6, 1.4)})`});
  lsvg(fx, "wcactus", g.vw*.04, g.vh*.62, Math.min(70, g.vw*.13), LX_CACTUS);
  lsvg(fx, "wcactus", g.vw*.86, g.vh*.7, Math.min(46, g.vw*.09), LX_CACTUS);
}
const LX_BUTTES = `<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 100V80l30-6h40l6-14h50l8 14h40l20 6 30-4V56l6-6h44l6 6v20l40 4h20l6-8h34l6 8h24v20z"/></svg>`;
const LX_BUTTES2 = `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 120v-10l22-14 14-4 4-58 6-6h34l4 6 4 54 10-2 2-30 4-4 4 4 2 32 16 4 18 18zM150 120l20-22 8-4V60l6-8h60l6 8v34l10 6 18 20zM290 120l18-16 14-4 4-54 6-6h30l4 6 4 52 8-2 2-26 4-4 4 4 2 30 10 6v14z"/><path fill="rgba(255,190,120,.18)" d="M40 34h6v56h-6zM184 52h12v42h-12zM326 46h6v50h-6z"/></svg>`;
const LX_CACTUS = `<svg viewBox="0 0 40 80" aria-hidden="true"><path fill="#2a1408" d="M16 80V10c0-6 8-6 8 0v70zM16 44H8c-4 0-6-2-6-6V24c0-4 6-4 6 0v12h8zM24 36h8V20c0-4 6-4 6 0v16c0 4-2 6-6 6h-8z"/></svg>`;
const LX_ARROW = `<svg viewBox="0 0 100 14" aria-hidden="true"><path fill="#555" d="M0 7 12 1v12z"/><rect x="11" y="6" width="74" height="2.2" rx="1" fill="#6b4422"/><path fill="#c8161d" d="M84 7 100 0l-5 7 5 7z"/><path fill="#efe6d2" d="M78 7l14-6-3 6z"/></svg>`;
const LX_DOVE2 = `<svg viewBox="0 0 120 80" aria-hidden="true"><g class="dw2"><path fill="#e3e7ea" d="M58 40C42 12 18 4 2 10c14 6 26 16 36 32z"/><path d="M14 12c10 6 18 14 24 24M24 10c8 6 14 14 18 24" stroke="#c9d0d6" stroke-width="1.2" fill="none"/></g><path fill="#f2f2ee" d="M36 48 18 40l2 10-6 4 22 0z"/><ellipse cx="60" cy="46" rx="24" ry="11" fill="#fff"/><circle cx="83" cy="38" r="8" fill="#fff"/><path d="M90 37l8 2-8 3z" fill="#e8a040"/><circle cx="85" cy="36" r="1.4" fill="#222"/><path d="M56 56l-3 9M64 56l3 9" stroke="#e8a040" stroke-width="2.2" stroke-linecap="round"/><g class="dw1"><path fill="#fff" d="M62 40c16-28 40-36 56-30-14 6-26 16-36 32z"/><path d="M106 12c-10 6-18 14-24 24M96 10c-8 6-14 14-18 24" stroke="#dde2e6" stroke-width="1.2" fill="none"/></g></svg>`;
const LX_HAT = `<svg viewBox="0 0 80 46" aria-hidden="true"><ellipse cx="40" cy="40" rx="38" ry="6" fill="#0d0d12"/><path fill="#15151c" d="M14 40C14 14 24 4 40 4s26 10 26 36z"/><path fill="#26262f" d="M20 22c2-10 10-15 20-15 6 0 10 2 13 5-12-2-24 2-33 10z"/><rect x="14" y="30" width="52" height="7" fill="#050507"/></svg>`;
const LX_CANE = `<svg viewBox="0 0 40 160" aria-hidden="true"><path d="M30 158V30C30 12 22 4 13 4S2 12 2 20" fill="none" stroke="#1a120c" stroke-width="5" stroke-linecap="round"/><path d="M30 150V32" stroke="#4a3424" stroke-width="1.4"/></svg>`;
const LX_BAT = `<svg viewBox="0 0 60 26" aria-hidden="true"><path fill="currentColor" d="M30 7c1.6-3 3.6-3 4.4 0 1.8 1 2.6 2.8 2.6 4.6C43 6 51 3.4 59 4.4c-4 2-6 5.6-6 9.6-3-2-7-2-9 1-2-2-5-2-7 1-2.2-2.2-4.4-3-7-3s-4.8.8-7 3c-2-3-5-3-7-1-2-3-6-3-9-1 0-4-2-7.6-6-9.6C9 3.4 17 6 23 11.6c0-1.8.8-3.6 2.6-4.6.8-3 2.8-3 4.4 0z"/></svg>`;
const LX_WATCH = `<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 0v34" stroke="#c9a24a" stroke-width="2" stroke-dasharray="3 2"/><circle cx="30" cy="36" r="4" fill="none" stroke="#c9a24a" stroke-width="2.4"/><circle cx="30" cy="68" r="26" fill="#c9a24a"/><circle cx="30" cy="68" r="21" fill="#f6efdc"/><g stroke="#3a2a14" stroke-width="1.2">${Array.from({length:12}, (_, k) => { const a = k/12*Math.PI*2; return `<path d="M${(30 + Math.sin(a)*17).toFixed(1)} ${(68 - Math.cos(a)*17).toFixed(1)}L${(30 + Math.sin(a)*20).toFixed(1)} ${(68 - Math.cos(a)*20).toFixed(1)}"/>`; }).join("")}</g><path class="wh" d="M30 68V52" stroke="#1a120c" stroke-width="1.8" stroke-linecap="round"/><path d="M30 68l9 5" stroke="#1a120c" stroke-width="2.2" stroke-linecap="round"/><circle cx="30" cy="68" r="2" fill="#1a120c"/></svg>`;
const LX_GIRL = `<svg viewBox="0 0 30 60" aria-hidden="true"><circle cx="15" cy="8" r="6" fill="#3a3a3a"/><path fill="#c8101d" d="M8 16h14l5 28H3z"/><path fill="#a00c16" d="M14 16h2l1 28h-4z"/><g class="lg" fill="#2a2a2a"><rect x="9" y="44" width="4" height="14" rx="1.5"/><rect x="17" y="44" width="4" height="14" rx="1.5"/></g></svg>`;
const LX_MAP = `<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><g fill="rgba(120,170,220,.35)" stroke="rgba(160,200,240,.6)" stroke-width=".6"><path d="M10 20C20 10 45 8 60 14c6 6-2 16-10 20-4 6-8 12-12 16-4-4-12-8-16-14-6-4-12-8-12-16z"/><path d="M44 54c8-2 14 4 12 12-2 10-6 20-10 26-4-8-6-20-6-30 0-4 2-7 4-8z"/><path d="M88 18c12-8 42-10 72-6 18 2 30 10 26 18-6 6-18 6-26 12-10 4-20 2-30-2-10 2-20-2-26-6-6 0-12-4-16-8z"/><path d="M92 40c10-2 20 2 22 10 2 10-4 22-10 30-4-6-8-16-12-22-4-6-4-14 0-18z"/><path d="M160 66c8-4 20-2 22 6-2 6-12 8-20 4-4-2-4-6-2-10z"/></g></svg>`;
const LX_BLUEBOX = `<svg viewBox="0 0 100 90" aria-hidden="true"><path fill="#3f63ff" d="M10 28 50 12l40 16-40 16z"/><path fill="#1c35b8" d="M10 28v42l40 16V44z"/><path fill="#2948e0" d="M90 28v42L50 86V44z"/><path fill="#0b0d1a" d="M66 58l6-2v10l-2 8-2-8-2 1z"/><path d="M10 28 50 44 90 28" stroke="#7a95ff" stroke-width="1" fill="none"/></svg>`;
const LX_SPIRAL = `<svg viewBox="-100 -100 200 200" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width=".7">${Array.from({length:22}, (_, k) => `<ellipse rx="${90 - k*2.4}" ry="${40 + k*1.5}" transform="rotate(${k*17})"/>`).join("")}</g><path fill="none" stroke="#fff" stroke-width="1.2" d="${Array.from({length:120}, (_, i) => { const a = i/120*Math.PI*8, r = 4 + i*.72; return `${i ? "L" : "M"}${(Math.cos(a)*r).toFixed(1)} ${(Math.sin(a)*r).toFixed(1)}`; }).join("")}"/></svg>`;
const LX_PEAKS = `<svg viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true"><path fill="#7d93ad" d="M0 100V60l30-26 22 18 34-40 30 30 26-20 40 44 30-30 36 34 34-46 38 42 30-24 30 26v32z"/><path fill="#e8eff7" d="M86 12l-14 16 8-2 6 6 6-8 10 4zM252 22l-12 14 6-2 6 6 6-6 8 2zM330 26l-10 12 6-2 6 4 6-6z"/></svg>`;
const LX_PEAKS2 = `<svg viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true"><path fill="#c3d2e2" d="M0 120V70l40-40 30 26 46-50 40 44 30-22 44 48 36-30 40 34 40-46 54 56v50z"/><path fill="#f4f8fc" d="M40 30 28 42l8 0 6 8 8-10 8 4zM116 6 98 26l10-2 8 10 8-12 12 6zM270 46l-12 12 8-2 6 6 6-6 8 2zM350 32l-14 16 8-2 8 8 6-10 10 4z"/><path fill="rgba(90,110,140,.25)" d="M116 6l40 44-30 26zM350 32l54 56-40-6z"/><path fill="#eef3f8" d="M0 100c60-10 140-14 200-8s140 6 200-2v30H0z"/></svg>`;
const LX_STREET = `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="rgba(70,48,26,.55)" d="M150 300 196 150h8l46 150z"/><g fill="rgba(40,26,12,.88)"><path d="M174 150V40h10v-18h8v18h16V22h8v18h10v110h-12V96c0-14-28-14-28 0v54z"/><path d="M0 70c70 2 130 30 174 80v-6C130 96 70 64 0 62zM400 70c-70 2-130 30-174 80v-6c44-48 104-80 174-82z"/><path d="M0 150h400v4H0z" opacity=".6"/></g><g fill="#2a1a0c"><path d="M0 0h70l80 150v150H0z"/><path d="M400 0h-70l-80 150v150h150z"/></g><g fill="rgba(255,205,130,.55)">${Array.from({length:14}, (_, i) => { const r = Math.floor(i/2), x = i % 2 ? 22 : 44; return `<rect x="${x + r*4}" y="${40 + r*34}" width="10" height="16"/><rect x="${400 - x - 10 - r*4}" y="${40 + r*34}" width="10" height="16"/>`; }).join("")}</g><path d="M70 0 150 150M330 0 250 150" stroke="rgba(0,0,0,.4)" stroke-width="2"/></svg>`;
function lxCasbah(){ let out = ""; const rows = 6;
  for (let r = 0; r < rows; r++) { const y = 40 + r*24, n = 10 + r*2; for (let k = 0; k < n; k++) { const w = rnd(26, 46), x = (k/n)*420 - 20 + rnd(-6, 6), h = rnd(24, 40), yy = y + rnd(-6, 6) + Math.abs(x - 200)*.12;
    out += `<rect x="${x.toFixed(0)}" y="${yy.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${r % 2 ? "#e6e6e2" : "#d2d2ce"}"/><rect x="${(x + w - 7).toFixed(0)}" y="${yy.toFixed(0)}" width="7" height="${h.toFixed(0)}" fill="#a8a8a4"/>`;
    if (Math.random() < .7) out += `<rect x="${(x + w*.3).toFixed(0)}" y="${(yy + h*.3).toFixed(0)}" width="4" height="7" fill="#3a3a38"/>`;
    if (Math.random() < .3) out += `<path d="M${(x + w*.55).toFixed(0)} ${(yy + h).toFixed(0)}v-10a5 5 0 0 1 10 0v10z" fill="#4a4a48"/>`; } }
  out += `<rect x="296" y="4" width="16" height="60" fill="#ececea"/><rect x="306" y="4" width="6" height="60" fill="#b4b4b0"/><path d="M294 6h20l-10-12z" fill="#d8d8d4"/>`;
  return `<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${out}</svg>`; }

// volo con scia: la scia si interrompe vicino alla casella, così nulla resta sopra la carta appena incollata
function flyIn2(f, ti, slot, o){
  if (o.trail) { const t = o.trail; o.trail = (x, y, w) => { const r = slot.getBoundingClientRect(), cx = r.left + r.width/2 + scrollX, cy = r.top + r.height/2 + scrollY; if (Math.hypot(x - cx, y - cy) < r.width*1.25) return; t(x, y, w); }; }
  return flyIn(f, ti, slot, o);
}
// riflesso tremolante sull'acqua: brevi lame di luce che si allargano verso chi guarda
function lglints(parent, cx, top, bottom, w, col){
  const n = Math.max(8, Math.round((bottom - top)/7));
  for (let k = 0; k < n; k++) { const t = k/n, ww = w*(.3 + t*.9)*rnd(.55, 1.15), y = top + (bottom - top)*t;
    const e = mk(parent, "lglint", {left:(cx - ww/2 + rnd(-w*.12*t, w*.12*t))+"px", top:y+"px", width:ww+"px", height:(1.4 + t*2.6)+"px", background:col});
    e.animate([{opacity:.12, transform:"scaleX(.55)"},{opacity:1 - t*.45, transform:"scaleX(1.15)"}], {duration:rnd(500, 1100), direction:"alternate", iterations:Infinity, delay:-rnd(0, 1000), easing:"ease-in-out"}); }
}
// catena di montagne con le cime innevate: neve e versanti calcolati sugli stessi punti, così tutto combacia
function lxRange(W, H, n, body, snow, cap = .32, hi = [.06, .4]){
  const pts = [[0, H*rnd(.5, .65)]];
  for (let i = 1; i < n*2; i++) { const peak = i % 2 === 1; pts.push([i/(n*2)*W + rnd(-W/(n*7), W/(n*7)), peak ? H*rnd(hi[0], hi[1]) : H*rnd(.5, .72)]); }
  pts.push([W, H*rnd(.5, .65)]);
  const P = p => p[0].toFixed(1) + " " + p[1].toFixed(1), L = (a, b, t) => [a[0] + (b[0] - a[0])*t, a[1] + (b[1] - a[1])*t];
  let out = `<path fill="${body}" d="M0 ${H}L${pts.map(P).join("L")}L${W} ${H}Z"/>`;
  for (let i = 1; i < pts.length - 1; i += 2) { const p = pts[i], l = pts[i - 1], r = pts[i + 1];
    out += `<path fill="rgba(0,0,0,.16)" d="M${P(p)}L${P(r)}L${P(L(p, [p[0] + (r[0] - p[0])*.25, H], 1))}Z"/>`;
    const a = L(p, l, cap), b = L(p, r, cap*rnd(.8, 1.1)), z = (t, pull) => L(L(a, b, t), p, pull);
    out += `<path fill="${snow}" d="M${P(p)}L${P(a)}L${P(z(.2, .28))}L${P(z(.38, .05))}L${P(z(.55, .3))}L${P(z(.75, .08))}L${P(b)}Z"/>`; }
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
}
// voluta di fumo: un filo sinuoso e sfumato che sale torcendosi
const LX_WISP = c => `<svg viewBox="0 0 40 140" aria-hidden="true"><path d="M20 140C6 112 34 92 20 70C8 52 32 36 18 14C14 8 18 2 22 0" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
function lwispFx(parent, x, y, h, col, dur){ const e = mk(parent, "lwisp", {left:x+"px", top:y+"px", height:h+"px", width:(h*.29)+"px"}, LX_WISP(col));
  e.animate([{transform:"translate(-50%,10%) scaleX(.6) skewX(0deg)", opacity:0},{opacity:.85, offset:.25},{transform:`translate(calc(-50% + ${rnd(-30,30)}px),-60%) scaleX(1.6) skewX(${rnd(-25,25)}deg)`, opacity:0}], {duration:dur, easing:"ease-out", fill:"forwards"}).finished.then(() => e.remove()); }
function lwispPage(x, y, h, col, dur, delay = 0){ const e = dp("lxp lwisp", x, y, {height:h+"px", width:(h*.29)+"px", zIndex:33}, [{transform:"translate(-50%,10%) scaleX(.6) skewX(0deg)", opacity:0},{opacity:.9, offset:.25},{transform:`translate(calc(-50% + ${rnd(-30,30)}px),-70%) scaleX(1.7) skewX(${rnd(-25,25)}deg)`, opacity:0}], {duration:dur, delay, easing:"ease-out"}); e.innerHTML = LX_WISP(col); }
const LX_DOVE3 = `<svg viewBox="0 0 200 130" aria-hidden="true"><g class="dwl"><path fill="#fbfbf8" d="M92 50C72 36 42 26 6 28l12 7-10 5 14 5-9 6 15 4-7 6 16 2c18 2 38-2 55-10z"/><path d="M84 48C64 40 40 34 16 34M80 54C62 48 42 44 22 45M76 58C60 55 44 54 30 55" stroke="#dfe3e6" stroke-width="1.3" fill="none"/></g><g class="dwr"><path fill="#fbfbf8" d="M108 50c20-14 50-24 86-22l-12 7 10 5-14 5 9 6-15 4 7 6-16 2c-18 2-38-2-55-10z"/><path d="M116 48c20-8 44-14 68-14M120 54c18-6 38-10 58-9M124 58c16-3 32-4 46-3" stroke="#dfe3e6" stroke-width="1.3" fill="none"/></g><path fill="#f4f4f1" d="M90 86l-12 26 12-5 10 9 10-9 12 5-12-26z"/><path d="M92 92l-6 14M100 92v16M108 92l6 14" stroke="#dcdfe2" stroke-width="1.2"/><ellipse cx="100" cy="62" rx="12" ry="30" fill="#fff"/><circle cx="100" cy="28" r="10" fill="#fff"/><path d="M100 13l-4 7h8z" fill="#e8a040"/><circle cx="96" cy="26" r="1.4" fill="#2a2a2a"/><circle cx="104" cy="26" r="1.4" fill="#2a2a2a"/></svg>`;
const LX_HORSE = `<path d="M6 22C8 16 14 13 22 13l12-1c4-4 8-8 12-9l4-2-1 4c3 1 5 3 6 6l-3 1c-2-2-4-2-5-1-1 4-3 7-5 9l2 6 6 8-3 1-7-8-4-2-8 1-6 4-8 6-3-2 7-7c-4-1-8-1-10 1l-6 5-1-3 5-5z"/><path d="M6 22C2 22 0 27 1 31" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
const LX_COACH2 = `<svg viewBox="0 0 250 80" aria-hidden="true"><g fill="currentColor"><g class="hs"><g transform="translate(0 28) scale(1.15)">${LX_HORSE}</g><g transform="translate(62 30) scale(1.1)">${LX_HORSE}</g></g><path d="M58 44 132 34M118 46l14-10" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M146 24h68c4 0 6 3 6 6v18c0 7-4 11-11 11h-58c-7 0-11-4-11-11V30c0-3 2-6 6-6z"/><path d="M150 16h60v8h-60z"/><path d="M128 38h18v10h-18z"/><circle cx="135" cy="28" r="4"/><path d="M131 32h8v8h-8z"/><path d="M137 22l8-4 1 2-8 4z"/></g><g fill="rgba(255,200,140,.45)"><rect x="156" y="30" width="18" height="12" rx="2"/><rect x="184" y="30" width="18" height="12" rx="2"/></g><g fill="none" stroke="currentColor" stroke-width="2.6"><circle class="wh" cx="206" cy="64" r="14"/><circle class="wh" cx="156" cy="66" r="11"/></g><g stroke="currentColor" stroke-width="1.4"><path class="wh" d="M206 50v28M192 64h28M196 54l20 20M216 54l-20 20"/><path class="wh" d="M156 55v22M145 66h22M148 58l16 16M164 58l-16 16"/></g></svg>`;
const LX_BUTTES3 = `<svg viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><g fill="currentColor"><path d="M10 140c20-22 34-28 50-30V52c0-6 4-10 10-10h26c4 0 6 4 6 10v56h6V74c0-4 2-6 4-6s4 2 4 6v34c14 2 30 10 50 32z"/><path d="M160 140c16-16 26-22 38-24l2-30 4-6h64l4 6 2 30c12 2 24 8 38 24z"/><path d="M296 140c18-20 30-26 42-28V60c0-6 4-10 10-10h22c4 0 6 4 6 10v50c12 2 22 10 28 30z"/><path d="M326 112V84c0-4 2-6 4-6s4 2 4 6v28z"/></g><g fill="rgba(255,190,120,.28)"><path d="M60 52c0-6 4-10 10-10h4v68H60zM200 86l4-6h8v36h-12zM338 60c0-6 4-10 10-10h4v62h-14z"/></g><g fill="rgba(0,0,0,.18)"><path d="M96 42c4 0 6 4 6 10v56h-6zM268 80l4 6 2 30h-6zM370 50c4 0 6 4 6 10v50h-6z"/></g></svg>`;
const LX_MESAFAR = `<svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 60V44h40l6-10h70l6 10h60l20-4h40l4-12h56l4 12h40l10 6h44v14z"/></svg>`;
const LX_TUMBLE = (() => { let p = ""; for (let i = 0; i < 30; i++) { const a = rnd(0, 6.283), b = a + rnd(1.5, 3.5), r1 = rnd(20, 46), r2 = rnd(20, 46), c = rnd(0, 30); p += `<path d="M${(50 + Math.cos(a)*r1).toFixed(1)} ${(50 + Math.sin(a)*r1).toFixed(1)}Q${(50 + Math.cos((a + b)/2)*c).toFixed(1)} ${(50 + Math.sin((a + b)/2)*c).toFixed(1)} ${(50 + Math.cos(b)*r2).toFixed(1)} ${(50 + Math.sin(b)*r2).toFixed(1)}"/>`; } return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#8a5a2a" stroke-width="2.2" stroke-linecap="round">${p}</g><g fill="none" stroke="#b07a40" stroke-width="1.2">${p.slice(0, p.length/2)}</g><circle cx="50" cy="50" r="46" fill="none" stroke="#7a4a20" stroke-width="2" stroke-dasharray="6 9"/></svg>`; })();
const LX_CHAND2 = (() => { let s = `<path d="M100 0v34" stroke="#b8923a" stroke-width="2.4"/><g fill="#d8b25a"><circle cx="100" cy="38" r="5"/><path d="M95 42h10l-2 46h-6z"/><circle cx="100" cy="62" r="6"/><circle cx="100" cy="92" r="8"/><path d="M96 100h8l-4 14z"/></g>`;
  const arm = (x, y0, y1, dip) => `<path d="M100 ${y0}Q${(100 + x)/2} ${dip} ${x} ${y1}" stroke="#d8b25a" stroke-width="2.6" fill="none"/><path d="M${x - 6} ${y1}h12l-2 4h-8z" fill="#c8a24a"/><rect x="${x - 2.5}" y="${y1 - 12}" width="5" height="12" fill="#fff6dc"/><path class="lcf" d="M${x} ${y1 - 21}q-4 6 0 9q4-3 0-9z" fill="#ffcf6a"/><path d="M${x} ${y1 + 4}l-3 7 3 8 3-8z" fill="rgba(215,235,255,.9)"/>`;
  [20, 48, 76, 124, 152, 180].forEach(x => { s += arm(x, 90, 80, 122); }); [44, 72, 128, 156].forEach(x => { s += arm(x, 60, 52, 80); });
  for (let k = 0; k < 9; k++) { const x = 30 + k*17.5; s += `<path d="M${x} ${96 + Math.abs(x - 100)*.12}l-2.4 6 2.4 7 2.4-7z" fill="rgba(215,235,255,.85)"/>`; }
  return `<svg viewBox="0 0 200 124" aria-hidden="true">${s}</svg>`; })();
const LX_B52S = `<svg viewBox="0 0 160 40" aria-hidden="true"><g fill="currentColor"><path d="M4 22c0-4 6-6 16-6h120c10 0 16 3 18 6-2 3-8 5-18 5H20c-10 0-16-2-16-5z"/><path d="M8 16 2 1h12l10 15z"/><path d="M2 21h16v3H2z"/><path d="M62 21l34 10h9L80 21z"/><path d="M72 28h14v4H72zM90 31h14v4H90z"/></g><path fill="rgba(200,220,255,.75)" d="M140 18h8l4 3h-12z"/></svg>`;
function lflap(el, ms){
  el.querySelectorAll(".dwl").forEach(w => w.animate([{transform:"scaleX(1) rotate(0deg)"},{transform:"scaleX(.35) rotate(10deg)"}], {duration:ms, direction:"alternate", iterations:Infinity, easing:"ease-in-out"}));
  el.querySelectorAll(".dwr").forEach(w => w.animate([{transform:"scaleX(1) rotate(0deg)"},{transform:"scaleX(.35) rotate(-10deg)"}], {duration:ms, direction:"alternate", iterations:Infinity, easing:"ease-in-out"}));
}
function lgallop(co){ co.querySelectorAll(".hs").forEach(h => h.animate([{transform:"translateY(0)"},{transform:"translateY(-3px)"}], {duration:130, direction:"alternate", iterations:Infinity})); co.querySelectorAll(".wh").forEach(w => w.animate([{transform:"rotate(0deg)"},{transform:"rotate(360deg)"}], {duration:500, iterations:Infinity, easing:"linear"})); }
// due ali d'angelo alle spalle della carta: la radice è dietro la carta, le punte si alzano ai lati
function lwings(parent, cx, cy, spread, wi, delay, page){
  [-1, 1].forEach(k => { const rx = cx + k*spread*.5, ry = cy, w = mk(parent, "vmwing2" + (k > 0 ? " r" : ""), {left:(k < 0 ? rx - wi*.96 : rx - wi*.04)+"px", top:(ry - wi*.2)+"px", width:wi+"px"}, LX_WING);
    w.animate([{transform:`rotate(${-k*40}deg) scale(.3)`, opacity:0},{transform:`rotate(${k*34}deg) scale(1.04)`, opacity:1, offset:.65},{transform:`rotate(${k*26}deg) scale(1)`, opacity:1}], {duration:1300, delay, fill:"both", easing:"cubic-bezier(.2,.8,.3,1)"});
    w.animate([{transform:"rotate(0deg)"},{transform:`rotate(${k*7}deg)`}], {duration:900, delay:delay + 1300, direction:"alternate", iterations:Infinity, easing:"ease-in-out", composite:"add"}); });
}
const LX_ISLAND = `<svg viewBox="0 0 300 90" aria-hidden="true"><path fill="#3e4548" d="M0 90l10-12 18-4 12-18 18-6 12-20 16-8 14-14 16 6 14 20 18 6 18-10 14 14 20 6 18 14 22 2 22 12 38 12z"/><path fill="#646d72" d="M100 8 86 22l10 18 16-10zM166 30l-16 10 12 12 14-6zM70 30 58 50l14 6zM200 50l-10 8 16 4z"/><path fill="#252b2d" d="M100 8l16 6 14 20-18-4zM166 30l14 14-4 2zM218 64l22 2-10 8z"/><path fill="rgba(255,255,255,.08)" d="M0 90l10-12 18-4 12-18 6 4-14 18-16 4z"/></svg>`;

Object.assign(FXC, {
  // Intolerance: le colonne della Babilonia di Griffith salgono ai lati, quattro fili per le quattro epoche si intrecciano attorno alla carta
  intolerance: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-intolerance");
      mk(fx, "lxsepia");
      const w = Math.min(150, g.vw*.2), h = Math.min(g.vh*.8, w*5);
      [0, 1].forEach(k => { const p = lsvg(fx, "ibab", k ? g.vw - w*1.05 : w*.05, g.vh - h, w, LX_COL, {height:h+"px", transform: k ? "scaleX(-1)" : ""}); p.animate([{translate:"0 105%"},{translate:"0 0"}], {duration:1500, delay:k*160, easing:"cubic-bezier(.2,.8,.3,1)", fill:"backwards"}); });
      ["#d8b25a","#8fb4d9","#c0574a","#efe6d2"].forEach((col, k) => { const r = mk(fx, "ithread", {left:g.cx+"px", top:g.cy+"px", width:(g.W*1.55)+"px", height:(g.H*1.2)+"px", borderColor:col});
        r.animate([{transform:`translate(-50%,-50%) rotate(${k*45}deg) scale(.3)`, opacity:0},{transform:`translate(-50%,-50%) rotate(${k*45 + 120}deg) scale(1)`, opacity:.85, offset:.5},{transform:`translate(-50%,-50%) rotate(${k*45 + 230}deg) scale(1.04)`, opacity:.3}], {duration:2800, delay:k*90, fill:"both", easing:"ease-out"}); });
      cin(c, [{opacity:0, transform:"scale(.86)", filter:"sepia(1) brightness(.5)"},{opacity:1, transform:"scale(1)", filter:"sepia(1)", offset:.5},{opacity:1, filter:"sepia(0)"}], 2400);
      ltitle(fx, "Intolerance · 1916", "t-int", 900);
    },
    // la culla che dondola, il filo conduttore del film: la carta oscilla come un pendolo prima di posarsi
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1700, ease:"ease-in-out",
      decorate: fly => fly.style.transformOrigin = "50% -60%",
      kf: P => lfilt([{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.3}px,${-P.h*.5}px) scale(1.15) rotate(-16deg)`, offset:.35},{transform:"translate(0,-8px) scale(1.04) rotate(12deg)", offset:.55},{transform:"rotate(-7deg)", offset:.72},{transform:"rotate(3deg)", offset:.86},{transform:"none"}], "sepia(1)"),
      after: async P => { ["#d8b25a","#8fb4d9","#c0574a","#efe6d2"].forEach((col, k) => lring(P, col, 2 + k*.25, 1000, k*120)); await wait2(1100); } })
  },

  // Aurora: la notte sul lago con la luna riflessa, poi il sole che spunta dall'orizzonte e accende una scia d'oro sull'acqua
  aurora: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("lx-aurora"), hz = Math.round(Math.min(g.vh*.86, Math.max(g.vh*.64, g.cy + g.H/2 + 24))), R = Math.min(g.vw, g.vh)*.22;
      const sky = mk(fx, "asky"); lstars(fx, 40, 45);
      const moon = mk(fx, "amoon", {left:(g.vw*.8)+"px", top:(g.vh*.1)+"px"});
      const glow = mk(fx, "aglowhz", {top:(hz - g.vh*.4)+"px", height:(g.vh*.4)+"px"});
      const sun = mk(fx, "asun", {left:(g.cx - R*2.6)+"px", top:(hz - R*2.6)+"px", width:(R*5.2)+"px", height:(R*5.2)+"px"});
      sun.animate([{transform:`translateY(${R*2.3}px)`},{transform:`translateY(${R*2.3}px)`, offset:.3},{transform:`translateY(${-R*.35}px)`}], {duration:3200, fill:"forwards", easing:"cubic-bezier(.3,.1,.3,1)"});
      mk(fx, "alake", {top:hz+"px"});
      const ml = mk(fx, "lgwrap"); lglints(ml, g.vw*.8 + 27, hz + 6, Math.min(g.vh, hz + g.vh*.3), 50, "rgba(255,250,225,.85)");
      ml.animate([{opacity:1},{opacity:1, offset:.35},{opacity:0}], {duration:3200, fill:"forwards"});
      const sl = mk(fx, "lgwrap"); lglints(sl, g.cx, hz + 3, g.vh, R*1.5, "rgba(255,206,120,.95)");
      sl.animate([{opacity:0},{opacity:0, offset:.45},{opacity:1}], {duration:3200, fill:"forwards"});
      mk(fx, "ahzline", {top:(hz - 1)+"px"}).animate([{opacity:0},{opacity:0, offset:.4},{opacity:1}], {duration:3200, fill:"forwards"});
      for (let k = 0; k < 10; k++) mk(fx, "areed", {left:(k < 5 ? rnd(0, 16) : rnd(84, 100))+"%", top:(hz - rnd(50, 110))+"px", height:rnd(80, 150)+"px", transform:`rotate(${rnd(-8, 8)}deg)`});
      glow.animate([{opacity:0},{opacity:0, offset:.25},{opacity:1}], {duration:3200, fill:"forwards"});
      sky.animate([{filter:"none"},{filter:"none", offset:.35},{filter:"sepia(.55) hue-rotate(-25deg) brightness(1.7)"}], {duration:3200, fill:"forwards"});
      moon.animate([{opacity:1},{opacity:1, offset:.35},{opacity:0}], {duration:3200, fill:"forwards"});
      cin(c, [{opacity:0, transform:"translateY(40px)", filter:"brightness(.5) saturate(.4)"},{opacity:1, transform:"translateY(0)", filter:"brightness(.75) saturate(.6)", offset:.45},{filter:"none"}], 2800);
      ltitle(fx, "Sunrise · 1927", "t-aur", 1600);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1600, every:110, ease:"ease-in-out",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.6}px,${P.dy*.6 - 20}px) scale(1.1) rotate(3deg)`, offset:.3},{transform:`translate(${P.dx*.3}px,${P.dy*.3 + 10}px) scale(1.1) rotate(-3deg)`, offset:.55},{transform:"translate(0,-6px) rotate(1deg)", offset:.82},{transform:"none"}],
      trail: (x, y, w) => lxp("aripple", x, y + w*.6, {width:w*.9+"px", height:w*.24+"px", zIndex:29}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.9},{transform:"translate(-50%,-50%) scale(1.8)", opacity:0}], {duration:1000, easing:"ease-out"}),
      after: async (P, slot) => {
        lu(slot, P, "asun2", P.cx - P.w*1.6, P.cy - P.w*1.6, {width:P.w*3.2+"px", height:P.w*3.2+"px"}, [{transform:"translateY(30%) scale(.5)", opacity:0},{transform:"none", opacity:1, offset:.45},{opacity:0}], {duration:2000, easing:"ease-out"});
        for (let k = 0; k < 4; k++) lu(slot, P, "aripple strong", P.cx, P.y + P.h*.98, {width:P.w*1.1+"px", height:P.w*.32+"px"}, [{transform:"translate(-50%,-50%) scale(.5)", opacity:1},{transform:"translate(-50%,-50%) scale(2.6)", opacity:0}], {duration:1500, delay:k*280, easing:"ease-out"});
        await wait2(1700); } })
  },

  // L'uomo con la macchina da presa: diagonali costruttiviste, l'obiettivo che si apre come un occhio, tre immagini che diventano una
  uomomacchina: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-uomomacchina"), top = ltop(fx);
      for (let k = 0; k < 5; k++) { const b = mk(fx, "umbar", {top:(k*22 - 10)+"%", background: k % 2 ? "#c8161d" : "#efe6d2"}); b.animate([{transform:"translateX(-120%) rotate(-28deg)"},{transform:"translateX(0) rotate(-28deg)"}], {duration:700, delay:k*90, easing:"cubic-bezier(.2,.8,.3,1)", fill:"both"}); }
      const sz = Math.max(g.vw, g.vh)*1.6, iris = mk(top, "umiris", {left:(g.cx - sz/2)+"px", top:(g.cy - sz/2)+"px", width:sz+"px", height:sz+"px"});
      iris.animate([{transform:"rotate(0deg)", ["--h"]:"0%"},{transform:"rotate(80deg)", ["--h"]:"34%"}], {duration:1100, easing:"cubic-bezier(.4,0,.2,1)", fill:"forwards"});
      iris.animate([{opacity:1},{opacity:1, offset:.6},{opacity:0}], {duration:1700, fill:"forwards"});
      [-1, 1].forEach(k => { const gh = mk(fx, "umghost", {left:(g.cx - g.W/2)+"px", top:(g.cy - g.H/2)+"px", width:g.W+"px", height:g.H+"px", backgroundImage:`url("${c.f.img}")`});
        gh.animate([{transform:`translate(${k*g.W*.6}px,${-k*20}px) rotate(${k*8}deg)`, opacity:0},{opacity:.55, offset:.3},{transform:"none", opacity:0}], {duration:1800, delay:600, easing:"ease-in-out", fill:"both"}); });
      cin(c, [{opacity:0, transform:"scale(.6)"},{opacity:0, transform:"scale(.6)", offset:.3},{opacity:1, transform:"scale(1.04)", offset:.7},{transform:"none"}], 1800);
      ltitle(fx, "Человек с киноаппаратом · 1929", "t-umk", 1200);
    },
    // una lunga pellicola scorre dal basso verso l'alto per tutto lo schermo, rallenta e si ferma con il fotogramma della carta sulla casella; la carta resta incollata e la pellicola riparte e scorre via
    insert: async (f, ti, slot) => {
      const P = lprep(ti, slot), fh = P.h*1.14, off = (fh - P.h)/2, N = Math.ceil(innerHeight*2/fh) + 6, k0 = Math.floor(N/2);
      const top = P.y - off - k0*fh, sTy = scrollY + innerHeight - top, eTy = scrollY - (top + N*fh);
      const strip = lxp("umfilm", P.x - P.w*.17, top, {width:P.w*1.34+"px", height:fh*N+"px", zIndex:33}, [{transform:`translateY(${sTy}px)`, easing:"cubic-bezier(.2,.5,.3,1)"},{transform:"translateY(0)", offset:.42},{transform:"translateY(0)", offset:.58, easing:"cubic-bezier(.6,0,.8,.5)"},{transform:`translateY(${eTy}px)`}], {duration:3000});
      strip.innerHTML = Array.from({length:N}, (_, k) => `<div class="umfr${k === k0 ? " me" : ""}" style="height:${P.h}px;top:${k*fh + off}px;background-image:url('${f.img}')${k !== k0 ? `;filter:grayscale(1) brightness(${rnd(.35, .7).toFixed(2)})` : ""}"></div>`).join("");
      await wait2(1300);
      lfill(f, slot); strip.querySelector(".me").style.opacity = 0;
      lxp("umshut", P.x, P.y, {width:P.w+"px", height:P.h+"px", zIndex:34}, [{transform:"scaleY(0)", opacity:1},{transform:"scaleY(1)", opacity:1, offset:.4},{transform:"scaleY(0)", opacity:1}], {duration:260});
      lring(P, "#c8161d", 2.4, 900);
      await wait2(1700); }
  },

  // Luci della città: lo skyline si accende, i fari incrociano il cielo; bombetta e bastone appoggiati accanto alla carta, che appare con l'iride del muto
  lucicitta: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-lucicitta");
      [-1, 1].forEach(k => { const b = mk(fx, "lcbeam", {left:(g.cx + k*g.vw*.3)+"px", height:(g.vh*1.2)+"px"}); b.animate([{transform:`rotate(${k*30}deg)`},{transform:`rotate(${-k*25}deg)`}], {duration:2600, direction:"alternate", iterations:Infinity, easing:"ease-in-out"}); });
      lcity(fx, "#14161f", "#ffe08a", .4);
      const ground = g.cy + g.H/2 + 6, hw = Math.min(80, g.W*.3);
      const cane = lsvg(fx, "lccane", g.cx + g.W*.5 - hw*.15, ground - hw*1.9, hw*.5, LX_CANE);
      const hat = lsvg(fx, "lchat", g.cx - g.W*.5 - hw*.55, ground - hw*.55, hw, LX_HAT);
      [hat, cane].forEach((e, k) => e.animate([{opacity:0, transform:"translateY(-30px) rotate(-8deg)"},{opacity:1, transform:"translateY(4px) rotate(2deg)", offset:.7},{opacity:1, transform:"none"}], {duration:800, delay:1300 + k*250, fill:"both", easing:"ease-out"}));
      cin(c, [{clipPath:"circle(0% at 50% 50%)"},{clipPath:"circle(0% at 50% 50%)", offset:.25},{clipPath:"circle(75% at 50% 50%)"}], 1800, "ease-in-out");
      ltitle(fx, "City Lights · 1931", "t-city", 1300);
    },
    // petali del fiore della fioraia lungo il volo; poi l'iride del cinema muto si stringe dolcemente attorno alla carta e si riapre
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1300, every:70, kf: P => arc(P, 90, 1.2, -4),
      trail: (x, y, w) => lxp("lcpet", x + rnd(-w*.3, w*.3), y + rnd(-20, 20), {transform:`rotate(${rnd(0,360)}deg)`, zIndex:29}, [{opacity:.95},{transform:`translate(${rnd(-30,30)}px,${rnd(30,80)}px) rotate(${rnd(90,300)}deg)`, opacity:0}], {duration:1100, easing:"ease-out"}),
      after: async P => {
        const ov = document.createElement("div"); ov.className = "lciris2"; const big = Math.hypot(innerWidth, innerHeight), small = Math.hypot(P.w, P.h)/2 + 10;
        Object.assign(ov.style, {["--cx"]:(P.cx - scrollX)+"px", ["--cy"]:(P.cy - scrollY)+"px"}); document.body.appendChild(ov);
        ov.animate([{["--rp"]:big+"px", opacity:1},{["--rp"]:small+"px", opacity:1, offset:.4},{["--rp"]:small+"px", opacity:1, offset:.65},{["--rp"]:big+"px", opacity:1}], {duration:2200, easing:"cubic-bezier(.45,0,.25,1)", fill:"forwards"}).finished.then(() => ov.remove());
        const fl = lxp("lcflower", P.x + P.w*.78, P.y + P.h*.04, {}, [{opacity:0, transform:"scale(.3) rotate(-40deg)"},{opacity:1, transform:"scale(1) rotate(0)", offset:.3},{opacity:1, offset:.8},{opacity:0}], {duration:2100}); fl.textContent = "✿";
        await wait2(2100); } })
  },

  // Via col vento: il cielo rosso del tramonto su Tara e le parole del titolo che attraversano lo schermo spinte dal vento
  viacolvento: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("lx-viacolvento");
      mk(fx, "vvsky"); lsvg(fx, "vvtara", 0, g.vh*.72, g.vw, LX_TARA, {height:(g.vh*.28)+"px"});
      ["GONE", "WITH THE", "WIND"].forEach((w, k) => { const t = mk(fx, "vvword", {top:(g.vh*(.16 + k*.2))+"px"}); t.textContent = w;
        t.animate([{transform:"translateX(110vw)"},{transform:"translateX(-130%)"}], {duration:2200, delay:k*380, easing:"cubic-bezier(.3,.2,.7,.8)", fill:"both"}); });
      loopFx(fx, 120, () => lp(fx, "vvleaf", {left:"-4%", top:rnd(10, 90)+"%"}, [{transform:"translate(0,0) rotate(0)", opacity:0},{opacity:.9, offset:.15},{transform:`translate(${g.vw*1.1}px,${rnd(-80,80)}px) rotate(${rnd(300,700)}deg)`, opacity:0}], {duration:rnd(1600, 2400), easing:"ease-in-out"}));
      cin(c, [{opacity:0, transform:"scale(.9)"},{opacity:0, transform:"scale(.9)", offset:.5},{opacity:1, transform:"none"}], 2200);
      ltitle(fx, "Gone with the Wind · 1939", "t-vv", 2000);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1400, every:60, kf: P => arc(P, 70, 1.15, -8),
      trail: (x, y) => lxp("vvleaf", x - rnd(10, 40), y + rnd(-30, 30), {}, [{opacity:.9},{transform:`translate(${-rnd(40,100)}px,${rnd(-30,30)}px) rotate(${rnd(180,500)}deg)`, opacity:0}], {duration:1000}),
      after: async (P, slot) => { lxp("vvfire", P.cx - P.w*1.3, P.cy - P.w*1.1, {width:P.w*2.6+"px", height:P.w*2.2+"px"}, [{opacity:0},{opacity:1, offset:.3},{opacity:.6, offset:.6},{opacity:0}], {duration:1600}); sglow(slot, "255,110,40", 1500); await wait2(1300); } })
  },

  // La vita è meravigliosa: notte di neve a Bedford Falls, le stelle che parlano, la campanella e due ali che si aprono alle spalle della carta
  vitameravigliosa: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("lx-vitameravigliosa");
      lstars(fx, 40, 50);
      [[.3, .14], [.62, .1]].forEach(([x, y], k) => { const s = mk(fx, "vmstar", {left:(g.vw*x)+"px", top:(g.vh*y)+"px"}); s.animate([{transform:"scale(.6)", opacity:.5},{transform:"scale(1.4)", opacity:1}], {duration:220 + k*90, direction:"alternate", iterations:8, fill:"forwards"}); });
      lcity(fx, "#1b2233", "#ffd98a", .25); mk(fx, "vmsnowbank"); lsnow(fx, 45, 25, .9);
      lwings(fx, g.cx, g.cy - g.H*.22, g.W*.42, Math.min(g.W*.85, 260), 1200);
      const bw = 60, bl = lsvg(fx, "vmbell", g.cx - bw/2, Math.max(4, g.cy - g.H/2 - 110), bw, LX_BELL);
      bl.animate([0,1,2,3,4,5,6].map(i => ({transform:`rotate(${i === 6 ? 0 : (i % 2 ? -1 : 1)*22*(1 - i/7)}deg)`})), {duration:1200, delay:1000, fill:"both"});
      cin(c, [{opacity:0, transform:"translateY(-20px)", filter:"brightness(1.8)"},{opacity:1, transform:"none", filter:"none"}], 1400);
      ltitle(fx, "It's a Wonderful Life · 1946", "t-vm", 2300);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1200, kf: P => arc(P, 80, 1.15, -4),
      trail: (x, y, w) => lxp("lsnow", x + rnd(-w*.4, w*.4), y, {width:"5px", height:"5px", zIndex:29}, [{opacity:1},{transform:`translate(${rnd(-20,20)}px,${rnd(30,60)}px)`, opacity:0}], {duration:900}),
      after: async (P, slot) => {
        const b = dp("lxp vmbell", P.cx - 22, P.y - 60, {width:"44px"}, [{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.85},{opacity:0}], {duration:2000}); b.innerHTML = LX_BELL;
        b.firstChild.animate([0,1,2,3,4,5,6].map(i => ({transform:`rotate(${i === 6 ? 0 : (i % 2 ? -1 : 1)*24*(1 - i/7)}deg)`})), {duration:1300, delay:150});
        [0, 1, 2].forEach(k => lxp("vmwave", P.cx - 30, P.y - 68, {}, [{transform:"scale(.4)", opacity:.8},{transform:"scale(2.2)", opacity:0}], {duration:900, delay:200 + k*300, easing:"ease-out"}));
        const wrap = lu(slot, P, "lgwrap2", P.x, P.y, {width:P.w+"px", height:P.h+"px"}, [{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:2400});
        lwings(wrap, P.w/2, P.h*.28, P.w*.4, P.w*.95, 200, true);
        await wait2(2300); } })
  },

  // Il terzo uomo: inquadratura storta, ciottoli bagnati, un'ombra lunga sul muro e la ruota del Prater
  terzouomo: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-terzouomo");
      const ww = Math.min(g.vh*.7, 420), wh = lsvg(fx, "tuwheel", g.vw*.62 - ww/2, g.vh*.1, ww, LX_WHEEL);
      wh.animate([{transform:"rotate(0deg)"},{transform:"rotate(40deg)"}], {duration:6000, fill:"forwards"});
      mk(fx, "tucobble");
      const sh = mk(fx, "tushadow", {left:(g.vw*.08)+"px", bottom:(g.vh*.18)+"px", height:(g.vh*.12)+"px"}, SHADOW);
      sh.animate([{transform:"scale(.4) skewX(-12deg)", opacity:0},{transform:"scale(1) skewX(-12deg)", opacity:.85, offset:.6},{transform:"scale(1.15) skewX(-14deg)", opacity:.85}], {duration:2400, delay:400, fill:"both", easing:"ease-out"});
      loopFx(fx, 110, () => lp(fx, "tuglint", {left:rnd(0, 100)+"%", top:rnd(78, 98)+"%"}, [{opacity:0},{opacity:1},{opacity:0}], {duration:500}));
      cin(c, [{opacity:0, transform:"rotate(-14deg) scale(.9)"},{opacity:1, transform:"rotate(-6deg) scale(1)", offset:.6},{transform:"rotate(-6deg)", offset:.85},{transform:"none"}], 2600);
      ltitle(fx, "The Third Man · 1949", "t-tu", 900);
    },
    // la cetra di Anton Karas: le corde vibrano sopra la casella quando la carta arriva, di sbieco
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1200, kf: P => arc(P, 80, 1.15, -10).map((k, i, a) => i < a.length - 1 ? {...k, transform:k.transform + " rotate(-6deg)"} : k),
      after: async P => {
        for (let k = 0; k < 6; k++) { const s = lxp("tustring", P.x - P.w*.2, P.y + P.h*(.15 + k*.14), {width:P.w*1.4+"px"}, [{opacity:0},{opacity:.9, offset:.1},{opacity:.9, offset:.8},{opacity:0}], {duration:1500, delay:k*60});
          s.animate(Array.from({length:12}, (_, i) => ({transform:`scaleY(${i % 2 ? 4 : 1}) translateY(${i % 2 ? (k % 2 ? 1 : -1) : 0}px)`})), {duration:600, delay:k*60, iterations:2}); }
        await wait2(1400); } })
  },

  // Viaggio a Tokyo: la calma di Ozu, i pannelli di carta che scorrono, colline lontane e un treno che passa all'orizzonte
  viaggiotokyo: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-viaggiotokyo"), top = ltop(fx);
      mk(fx, "vthills"); mk(fx, "vthorizon");
      for (let k = 0; k < 6; k++) { const p = mk(fx, "vtpole", {left:(g.vw*(k/5))+"px", top:(g.vh*.78 - 46)+"px"}); p.animate([{transform:"translateX(0)"},{transform:`translateX(${-g.vw/5}px)`}], {duration:2600, iterations:Infinity, easing:"linear"}); }
      const tr = lsvg(fx, "vttrain", 0, g.vh*.78 - 24, 260, LX_TRAIN);
      tr.animate([{transform:"translateX(-280px)"},{transform:`translateX(${g.vw + 20}px)`}], {duration:6000, fill:"forwards", easing:"linear"});
      loopFx(fx, 160, () => { const b = tr.getBoundingClientRect(); if (b.right < 0) return; lp(fx, "vtsmoke", {left:(b.right - 22)+"px", top:(b.top - 8)+"px"}, [{transform:"scale(.4)", opacity:.65},{transform:"translate(-50px,-40px) scale(2.2)", opacity:0}], {duration:2200, easing:"ease-out"}); });
      const pw = g.W*.62, ph = g.H*1.15;
      [-1, 1].forEach(k => { const p = mk(top, "vtshoji", {left:(k < 0 ? g.cx - pw : g.cx)+"px", top:(g.cy - ph/2)+"px", width:pw+"px", height:ph+"px"});
        p.animate([{transform:"translateX(0)", opacity:1},{transform:"translateX(0)", opacity:1, offset:.3},{transform:`translateX(${k*pw*1.05}px)`, opacity:1, offset:.8},{transform:`translateX(${k*pw*1.05}px)`, opacity:0}], {duration:2600, fill:"forwards", easing:"ease-in-out"}); });
      ltitle(fx, "東京物語 · 1953", "t-ozu", 1700);
    },
    // la carta arriva in treno: un trenino entra lungo i binari sotto la casella, si ferma, la carta sale al suo posto e il treno riparte sbuffando
    insert: async (f, ti, slot) => {
      const P = lprep(ti, slot), tw = Math.max(160, P.w*1.8), ty = P.y + P.h + 10, sx = -(P.cx - scrollX) - tw, ex = innerWidth - (P.cx - scrollX) + tw;
      lxp("vttrack", P.cx - innerWidth, ty + tw*.105, {width:innerWidth*2+"px", zIndex:30}, [{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.9},{opacity:0}], {duration:3000});
      const tr = lxp("vttrain2", P.cx - tw/2, ty, {width:tw+"px", zIndex:31}, [{transform:`translateX(${sx}px)`},{transform:"translateX(0)", offset:.4, easing:"ease-out"},{transform:"translateX(0)", offset:.62, easing:"ease-in"},{transform:`translateX(${ex}px)`}], {duration:3000}); tr.innerHTML = LX_TRAIN;
      const sm = setInterval(() => { if (!tr.isConnected) return clearInterval(sm); const b = tr.getBoundingClientRect(); lxp("vtsmoke", b.right - 24 + scrollX, b.top - 6 + scrollY, {zIndex:30}, [{transform:"scale(.4)", opacity:.6},{transform:"translate(-40px,-40px) scale(2)", opacity:0}], {duration:1800, easing:"ease-out"}); }, 140);
      const cd = lcard(f, P, 32); cd.style.transformOrigin = "50% 100%";
      cd.animate([{transform:`translate(${sx}px,${P.h*.25}px) scale(.42)`},{transform:`translate(0,${P.h*.25}px) scale(.42)`, offset:.4, easing:"ease-out"},{transform:`translate(0,${P.h*.25}px) scale(.42)`, offset:.47},{transform:"translate(0,-10px) scale(1.03)", offset:.6},{transform:"none", offset:.66},{transform:"none"}], {duration:3000, fill:"forwards"});
      await wait2(2000); lfill(f, slot); cd.remove(); await wait2(1000); }
  },

  // La finestra sul cortile: la carta diventa una delle finestre della palazzina di fronte; sotto, il giardino del cortile
  finestracortile: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-finestracortile"), top = ltop(fx);
      mk(fx, "fcsky");
      const wall = mk(fx, "fcbld2", {top:(g.cy - g.H/2 - g.H*.5)+"px", bottom:(g.vh*.12)+"px"});
      const ww = g.W*.42, wh = g.H*.4, gx = g.W*.12, gy = g.H*.1, wt = g.H*.5;
      for (let r = -2; r <= 3; r++) for (let k = -3; k <= 3; k++) {
        const x = k === 0 ? null : (k < 0 ? g.cx - g.W/2 - gx - ww + (k + 1)*(ww + gx) : g.cx + g.W/2 + gx + (k - 1)*(ww + gx)), y = wt + r*(wh + gy);
        if (x === null) { if (r === 0 || r === 1) continue; const lit = Math.random() < .5; mk(wall, "fcwin3" + (lit ? " lit" : ""), {left:(g.cx - g.W/2)+"px", top:y+"px", width:g.W+"px", height:wh+"px"}, lit ? `<i style="left:${rnd(10, 60)}%"></i>` : ""); continue; }
        const lit = Math.random() < .5; mk(wall, "fcwin3" + (lit ? " lit" : ""), {left:x+"px", top:y+"px", width:ww+"px", height:wh+"px"}, lit ? `<i style="left:${rnd(10, 60)}%"></i>` : ""); }
      mk(fx, "fcframe", {left:(g.cx - g.W/2 - 8)+"px", top:(g.cy - g.H/2 - 8)+"px", width:(g.W + 16)+"px", height:(g.H + 16)+"px"});
      mk(fx, "fcyard2");
      for (let k = 0; k < 9; k++) mk(fx, "fcbush", {left:(k*12 - 4)+"%", width:rnd(60, 110)+"px", height:rnd(40, 70)+"px"});
      const R = Math.min(g.vw, g.vh)*.2, W = g.vw, H = g.vh;
      const bin = mk(top, "fcbino", {}, `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><mask id="lxbm"><rect width="${W}" height="${H}" fill="#fff"/><g class="bh"><circle cx="${-R*.82}" cy="0" r="${R}" fill="#000"/><circle cx="${R*.82}" cy="0" r="${R}" fill="#000"/></g></mask></defs><rect width="${W}" height="${H}" fill="rgba(8,5,5,.94)" mask="url(#lxbm)"/></svg>`);
      bin.querySelector(".bh").animate([{transform:`translate(${W*.15}px,${H*.2}px)`},{transform:`translate(${W*.8}px,${H*.3}px)`, offset:.3},{transform:`translate(${W*.3}px,${H*.65}px)`, offset:.55},{transform:`translate(${g.cx}px,${g.cy}px)`, offset:.8},{transform:`translate(${g.cx}px,${g.cy}px) scale(2.6)`}], {duration:2600, easing:"ease-in-out", fill:"forwards"});
      bin.animate([{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:2800, fill:"forwards"});
      ltitle(fx, "Rear Window · 1954", "t-rw", 2300);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1500, ease:"ease-in-out", kf: P => arc(P, 70, 1.2, -2),
      decorate: () => {
        const r1 = slot.firstElementChild.getBoundingClientRect(), W = innerWidth, H = innerHeight, R = Math.max(r1.width, r1.height)*.62, cx = r1.left + r1.width/2, cy = r1.top + r1.height/2;
        const ov = document.createElement("div"); ov.className = "fcbino2"; ov.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><mask id="lxbm2"><rect width="${W}" height="${H}" fill="#fff"/><g class="bh"><circle cx="${-R*.8}" cy="0" r="${R}" fill="#000"/><circle cx="${R*.8}" cy="0" r="${R}" fill="#000"/></g></mask></defs><rect width="${W}" height="${H}" fill="rgba(12,8,8,.88)" mask="url(#lxbm2)"/></svg>`; document.body.appendChild(ov);
        ov.querySelector(".bh").animate([{transform:`translate(${W*.85}px,${H*.25}px)`},{transform:`translate(${W*.2}px,${H*.4}px)`, offset:.3},{transform:`translate(${cx}px,${cy}px)`, offset:.7},{transform:`translate(${cx}px,${cy}px)`, offset:.88},{transform:`translate(${cx}px,${cy}px) scale(4)`}], {duration:2300, easing:"ease-in-out", fill:"forwards"});
        ov.animate([{opacity:0},{opacity:1, offset:.08},{opacity:1, offset:.85},{opacity:0}], {duration:2300, fill:"forwards"}).finished.then(() => ov.remove()); },
      after: async P => { await wait2(350); lflash(P, "255,255,255", 4, 650); lxp("fcafter", P.cx - P.w*.35, P.cy - P.w*.35, {width:P.w*.7+"px", height:P.w*.7+"px"}, [{opacity:0},{opacity:.8, offset:.2},{opacity:0, transform:"scale(1.8)"}], {duration:1400, easing:"ease-out"}); await wait2(900); } })
  },

  // Sentieri selvaggi: tutto è buio, poi una porta si apre sul deserto della Monument Valley, come nella prima inquadratura
  sentieri: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("lx-sentieri"), top = ltop(fx);
      lwest(fx);
      const dw = g.W*1.4, dh = g.H*1.32, door = mk(top, "sedoor", {left:g.cx+"px", top:(g.cy - dh/2)+"px", width:"0px", height:dh+"px"});
      door.animate([{left:g.cx+"px", width:"0px"},{left:g.cx+"px", width:"0px", offset:.12},{left:(g.cx - dw/2)+"px", width:dw+"px", offset:.5},{left:(g.cx - dw/2)+"px", width:dw+"px", opacity:1, offset:.8},{left:(g.cx - dw/2)+"px", width:dw+"px", opacity:0}], {duration:3000, easing:"ease-in-out", fill:"forwards"});
      cin(c, [{opacity:0, transform:"translateY(40px) scale(.45)"},{opacity:0, transform:"translateY(40px) scale(.45)", offset:.2},{opacity:1, transform:"translateY(20px) scale(.6)", offset:.45},{transform:"none"}], 2800, "ease-in-out");
      ltitle(fx, "The Searchers · 1956", "t-lwest", 2000);
    },
    // un rotolacampo attraversa la parte bassa dello schermo, dove stanno le carte in mano, mentre la carta vola alla casella; all'arrivo polvere e tramonto
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1500, ease:"cubic-bezier(.3,.1,.3,1)", kf: P => arc(P, 70, 1.1, -3),
      decorate: () => { const s = Math.min(90, innerWidth*.18), y = scrollY + innerHeight - s - 18;
        const tw = dp("lxp setumble2", scrollX - s, y, {width:s+"px", height:s+"px", zIndex:29}, [{transform:"translate(0,0) rotate(0)"},{transform:`translate(${innerWidth*.3}px,-34px) rotate(240deg)`, offset:.25},{transform:`translate(${innerWidth*.5}px,0) rotate(400deg)`, offset:.42},{transform:`translate(${innerWidth*.72}px,-24px) rotate(600deg)`, offset:.62},{transform:`translate(${innerWidth*.88}px,0) rotate(740deg)`, offset:.8},{transform:`translate(${innerWidth + s*2}px,-10px) rotate(960deg)`}], {duration:3000, easing:"linear"}); tw.innerHTML = LX_TUMBLE;
        for (let k = 0; k < 8; k++) dp("lxp ordust", scrollX + innerWidth*(k/8), y + s*.8, {width:"40px", height:"22px", zIndex:28}, [{opacity:0},{opacity:0, offset:Math.max(.01, k/8*.9)},{opacity:.7, offset:Math.min(.99, k/8*.9 + .05)},{opacity:0, transform:"translate(-20px,-14px) scale(1.8)"}], {duration:3000}); },
      after: async (P, slot) => {
        lu(slot, P, "sesunset", P.cx - P.w*1.5, P.cy - P.w*1.2, {width:P.w*3+"px", height:P.w*2.4+"px"}, [{opacity:0},{opacity:1, offset:.35},{opacity:0}], {duration:1800});
        for (let k = 0; k < 14; k++) lu(slot, P, "ordust", P.cx + rnd(-P.w*.6, P.w*.6), P.y + P.h*.92, {width:rnd(30, 60)+"px", height:rnd(20, 36)+"px"}, [{transform:"translate(-50%,-50%) scale(.4)", opacity:.9},{transform:`translate(calc(-50% + ${rnd(-110,110)}px),calc(-50% - ${rnd(10,50)}px)) scale(2)`, opacity:0}], {duration:1300, easing:"ease-out"});
        await wait2(1600); } })
  },

  // La donna che visse due volte: spirali che girano e la carta che subisce l'effetto vertigine
  vertigo: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-vertigo");
      const sz = Math.max(g.vw, g.vh)*1.1;
      const sp = mk(fx, "vgspiral", {left:(g.cx - sz/2)+"px", top:(g.cy - sz/2)+"px", width:sz+"px", height:sz+"px"}, LX_SPIRAL);
      sp.animate([{transform:"rotate(0deg) scale(.4)", opacity:0},{transform:"rotate(180deg) scale(1)", opacity:.9, offset:.4},{transform:"rotate(540deg) scale(1.1)", opacity:.7}], {duration:3200, fill:"forwards", easing:"ease-out"});
      cin(c, [{opacity:0, transform:"perspective(500px) translateZ(-300px) rotate(-30deg)"},{opacity:1, transform:"perspective(500px) translateZ(80px) rotate(4deg)", offset:.45},{transform:"perspective(500px) translateZ(-40px)", offset:.7},{transform:"perspective(500px) translateZ(0)"}], 2200, "ease-in-out");
      ltitle(fx, "Vertigo · 1958", "t-vg", 1300);
    },
    // un vortice si apre attorno alla casella: la carta ci scende dentro girando, in un'unica spirale continua
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:2000, ease:"linear",
      decorate: () => { const r1 = slot.firstElementChild.getBoundingClientRect(), sz = Math.max(r1.width, r1.height)*3.2, cx = r1.left + r1.width/2 + scrollX, cy = r1.top + r1.height/2 + scrollY;
        const v = dp("lxp vgvortex", cx - sz/2, cy - sz/2, {width:sz+"px", height:sz+"px", zIndex:29}, [{transform:"rotate(0deg) scale(.3)", opacity:0},{transform:"rotate(-200deg) scale(1)", opacity:.9, offset:.3},{transform:"rotate(-560deg) scale(.7)", opacity:.8, offset:.85},{transform:"rotate(-700deg) scale(.2)", opacity:0}], {duration:2100, easing:"ease-in-out"}); v.innerHTML = LX_SPIRAL; },
      kf: P => { const R = Math.min(170, Math.max(90, Math.hypot(P.dx, P.dy)*.45)); return Array.from({length:31}, (_, i) => { const t = i/30, e = t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2, a = e*Math.PI*4, r = (1 - e)*R;
        return i === 30 ? {transform:"none"} : {transform:`translate(${P.dx*(1 - e) + Math.sin(a)*r}px,${P.dy*(1 - e) - Math.cos(a)*r*.6 + r*.6}px) scale(${P.s0 + (1 - P.s0)*e}) rotate(${e*720}deg)`}; }); },
      after: async P => { lring(P, "#e8492a", 2.6, 1000); await wait2(800); } })
  },

  // A qualcuno piace caldo: un locale jazz anni Venti, raggi art déco, note e paillettes
  qualcunopiace: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-qualcunopiace");
      const sz = Math.max(g.vw, g.vh)*1.4, fan = mk(fx, "qpfan", {left:(g.cx - sz/2)+"px", top:(g.cy + g.H*.4 - sz/2)+"px", width:sz+"px", height:sz+"px"});
      fan.animate([{transform:"scale(.2)", opacity:0},{transform:"scale(1)", opacity:1}], {duration:1200, easing:"cubic-bezier(.2,.8,.3,1)", fill:"both"});
      loopFx(fx, 140, () => { const n = mk(fx, "qpnote", {left:rnd(5, 95)+"%", top:"95%"}); n.textContent = NOTES[Math.random()*4 | 0]; n.animate([{transform:"translateY(0) rotate(0)", opacity:0},{opacity:1, offset:.15},{transform:`translate(${rnd(-40,40)}px,${-g.vh*rnd(.4,.8)}px) rotate(${rnd(-30,30)}deg)`, opacity:0}], {duration:rnd(1800, 2600), fill:"forwards"}).finished.then(() => n.remove()); });
      loopFx(fx, 60, () => lp(fx, "qpseq", {left:(g.cx + rnd(-g.W*.6, g.W*.6))+"px", top:(g.cy + rnd(-g.H*.6, g.H*.6))+"px"}, [{transform:"scale(0) rotate(0)", opacity:1},{transform:"scale(1) rotate(45deg)", opacity:1, offset:.4},{transform:"scale(0) rotate(90deg)", opacity:0}], {duration:600}));
      cin(c, [{opacity:0, transform:"translateY(30px) rotate(-6deg)"},{opacity:1, transform:"translateY(-8px) rotate(3deg)", offset:.5},{transform:"rotate(-2deg)", offset:.75},{transform:"none"}], 1400);
      ltitle(fx, "Some Like It Hot · 1959", "t-qp", 900);
    },
    // a passo di charleston, con le note dietro; all'arrivo la battuta finale più famosa del cinema
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1400, every:90, ease:"linear",
      kf: P => [0, .25, .5, .75, 1].map((t, i) => i === 4 ? {transform:"none"} : {transform:`translate(${P.dx*(1 - t)}px,${P.dy*(1 - t) - (i % 2 ? 40 : 0)}px) scale(${P.s0 + (1.1 - P.s0)*t}) rotate(${i % 2 ? 8 : -8}deg)`}),
      trail: (x, y) => { const n = lxp("lxnote", x + rnd(-30, 30), y, {color:"#e8b84a"}, [{opacity:0},{opacity:1, offset:.2},{opacity:0, transform:`translateY(${-rnd(30,60)}px)`}], {duration:1000}); n.textContent = NOTES[Math.random()*4 | 0]; },
      after: async P => { const t = lxp("qpline", P.cx, P.y - 14, {}, [{transform:"translate(-50%,-100%) scale(.6)", opacity:0},{transform:"translate(-50%,-100%) scale(1)", opacity:1, offset:.2},{opacity:1, offset:.8},{transform:"translate(-50%,-140%)", opacity:0}], {duration:1800, easing:"cubic-bezier(.2,1.3,.3,1)"}); t.textContent = "Nobody's perfect!"; await wait2(1600); } })
  },

  // L'avventura: il mare grigio delle Eolie sotto un cielo velato, lo scoglio di Lisca Bianca, i gabbiani; la carta affiora dalla foschia
  avventura: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-avventura"), hz = g.vh*.6;
      mk(fx, "av2sky"); mk(fx, "av2sea", {top:hz+"px"});
      const sw = mk(fx, "av2swell", {top:hz+"px"}); sw.animate([{backgroundPosition:"0 0, 0 0"},{backgroundPosition:"-240px 4px, 200px -3px"}], {duration:7000, iterations:Infinity, direction:"alternate", easing:"ease-in-out"});
      const rw = Math.min(g.vw*.55, 360);
      lsvg(fx, "av2rock", g.vw - rw*.9, hz - rw*.28, rw, LX_ISLAND);
      const fo = mk(fx, "av2foam", {left:(g.vw - rw*.9)+"px", top:(hz + rw*.02)+"px", width:(rw*.95)+"px"}); fo.animate([{opacity:.4, transform:"scaleX(.96)"},{opacity:.85, transform:"scaleX(1.04)"}], {duration:1600, direction:"alternate", iterations:Infinity, easing:"ease-in-out"});
      mk(fx, "av2haze", {top:(hz - g.vh*.08)+"px"});
      for (let k = 0; k < 4; k++) { const b = mk(fx, "av2gull", {left:(g.vw*rnd(.05, .4))+"px", top:(g.vh*rnd(.12, .35))+"px"}, `<svg viewBox="0 0 30 10" aria-hidden="true"><path d="M1 8Q8 0 15 7Q22 0 29 8" fill="none" stroke="#3a4248" stroke-width="1.6"/></svg>`); b.animate([{transform:"translate(0,0) scaleY(1)"},{transform:`translate(${rnd(40,90)}px,${rnd(-14,14)}px) scaleY(.7)`}], {duration:rnd(2400, 3400), direction:"alternate", iterations:Infinity, easing:"ease-in-out"}); }
      cin(c, [{opacity:0, filter:"blur(10px) grayscale(1) brightness(1.2)", transform:"scale(.97)"},{opacity:.8, filter:"blur(4px) grayscale(.7)", offset:.45},{opacity:1, filter:"none", transform:"none"}], 2600, "ease-in-out");
      ltitle(fx, "L'avventura · 1960", "t-av", 1500);
    },
    // un unico banco di foschia scivola sulla casella: la carta ci entra e svanisce, poi la foschia passa e la lascia al suo posto
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:2200, ease:"ease-in-out",
      decorate: () => { const r1 = slot.firstElementChild.getBoundingClientRect(), w = Math.max(r1.width*4, 420), h = r1.height*2.2, x = r1.left + r1.width/2 + scrollX - w/2, y = r1.top + r1.height/2 + scrollY - h/2;
        dp("lxp avbank", x, y, {width:w+"px", height:h+"px", zIndex:31}, [{transform:"translateX(-60%)", opacity:0},{transform:"translateX(-22%)", opacity:1, offset:.3},{transform:"translateX(0%)", opacity:1, offset:.6},{transform:"translateX(45%)", opacity:0}], {duration:2900, easing:"ease-in-out"}); },
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`, opacity:1, filter:"none"},{transform:`translate(${P.dx*.5}px,${P.dy*.5 - 50}px) scale(1.08)`, opacity:.15, filter:"blur(6px)", offset:.42},{transform:"translate(0,-8px) scale(1.03)", opacity:.15, filter:"blur(6px)", offset:.62},{transform:"none", opacity:1, filter:"none"}],
      after: async () => wait2(800) })
  },

  // Il Gattopardo: il gran ballo, il lampadario di cristallo che scende con le candele accese, le coppie che volteggiano nel valzer
  gattopardo: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-gattopardo");
      mk(fx, "gpwall");
      const cw = Math.min(300, g.vw*.62), ch = lsvg(fx, "gpchand2", g.cx - cw/2, Math.max(-cw*.25, g.cy - g.H/2 - cw*.62), cw, LX_CHAND2);
      ch.animate([{transform:"translateY(-120%)"},{transform:"translateY(3%)", offset:.7},{transform:"translateY(0)"}], {duration:1600, fill:"both", easing:"ease-out"});
      ch.querySelectorAll(".lcf").forEach(fl => fl.animate([{opacity:.7, transform:"scaleY(.9)"},{opacity:1, transform:"scaleY(1.1)"}], {duration:rnd(150, 300), direction:"alternate", iterations:Infinity}));
      for (let k = 0; k < 6; k++) { const p = mk(fx, "gpcouple", {left:(g.cx)+"px", top:(g.vh*.82)+"px"}, `<svg viewBox="0 0 40 70" aria-hidden="true"><g fill="rgba(30,10,8,.8)"><circle cx="14" cy="8" r="5"/><path d="M8 16h12l2 30-4 24h-4l-2-22-2 22H6L4 46z"/><circle cx="27" cy="10" r="4.6"/><path d="M22 18h10l8 52H14z"/></g></svg>`);
        p.animate(Array.from({length:9}, (_, i) => { const a = (k/6 + i/8)*Math.PI*2; return {transform:`translate(${Math.cos(a)*g.vw*.38}px,${Math.sin(a)*18}px) scale(${.8 + Math.sin(a)*.2}) rotate(${Math.sin(a*3)*5}deg)`}; }), {duration:4000, iterations:Infinity}); }
      loopFx(fx, 80, () => lp(fx, "gpspark", {left:rnd(0, 100)+"%", top:rnd(0, 40)+"%"}, [{opacity:0, transform:"scale(.2)"},{opacity:1, transform:"scale(1)"},{opacity:0, transform:"scale(.2)"}], {duration:700}));
      cin(c, [{opacity:0, transform:"rotate(-180deg) scale(.4)"},{opacity:1, transform:"rotate(10deg) scale(1.03)", offset:.7},{transform:"none"}], 1800);
      ltitle(fx, "Il Gattopardo · 1963", "t-gp", 1200);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1900, ease:"linear",
      kf: P => Array.from({length:17}, (_, i) => { const t = i/16, a = t*Math.PI*4, r = (1 - t)*90; return i === 16 ? {transform:"none"} : {transform:`translate(${P.dx*(1 - t) + Math.cos(a)*r}px,${P.dy*(1 - t) + Math.sin(a)*r*.5 - Math.sin(t*Math.PI)*80}px) scale(${P.s0 + (1.1 - P.s0)*t}) rotate(${Math.sin(a)*10}deg)`}; }),
      after: async (P, slot) => {
        const cw = P.w*1.25, ch = dp("lxp gpchand2", P.cx - cw/2, P.y - cw*.7, {width:cw+"px", zIndex:33}, [{transform:"translateY(-50px)", opacity:0},{transform:"none", opacity:1, offset:.25},{opacity:1, offset:.8},{opacity:0}], {duration:2300, easing:"ease-out"}); ch.innerHTML = LX_CHAND2;
        ch.querySelectorAll(".lcf").forEach(fl => fl.animate([{opacity:.7},{opacity:1}], {duration:rnd(150, 280), direction:"alternate", iterations:Infinity}));
        lu(slot, P, "gpglow", P.cx - P.w*1.5, P.cy - P.w*1.5, {width:P.w*3+"px", height:P.w*3+"px"}, [{opacity:0, transform:"scale(.5)"},{opacity:1, transform:"scale(1)", offset:.35},{opacity:0, transform:"scale(1.1)"}], {duration:2200});
        for (let k = 0; k < 16; k++) lu(slot, P, "gpspark gold", P.cx + rnd(-P.w*1.4, P.w*1.4), P.cy + rnd(-P.h*.9, P.h*.9), {}, [{opacity:0, transform:"scale(.2)"},{opacity:1, transform:"scale(1.4)"},{opacity:0, transform:"scale(.2)"}], {duration:900, delay:k*70});
        await wait2(2100); } })
  },

  // Andrej Rublëv: il bianco e nero, la mongolfiera del prologo, la grande campana che oscilla dietro la carta; poi il colore delle icone
  rublev: {
    hold: 3200,
    reveal(c){
      const g = S.g, fx = fxStart("lx-rublev");
      mk(fx, "rbsky");
      const bw = Math.min(90, g.vw*.18), ba = lsvg(fx, "rbballoon", g.vw*.1, g.vh, bw, LX_BALLOON);
      ba.animate([{transform:"translateY(0) rotate(-4deg)"},{transform:`translateY(${-g.vh*1.3}px) rotate(6deg)`}], {duration:4200, fill:"forwards", easing:"ease-in"});
      const belw = g.W*1.35, bel = lsvg(fx, "rbbell", g.cx - belw/2, g.cy - g.H/2 - belw*.62, belw, LX_BELL);
      bel.animate([{opacity:0},{opacity:.85}], {duration:900, fill:"forwards"});
      bel.animate([{transform:"rotate(-7deg)"},{transform:"rotate(7deg)"}], {duration:1500, direction:"alternate", iterations:Infinity, easing:"ease-in-out"});
      lat(fx, 900, () => [0, 1, 2].forEach(k => lp(fx, "rbwave", {left:g.cx+"px", top:(g.cy - g.H/2)+"px", width:(g.W*.8)+"px", height:(g.W*.8)+"px"}, [{transform:"translate(-50%,-50%) scale(.3)", opacity:.6},{transform:"translate(-50%,-50%) scale(2.4)", opacity:0}], {duration:1600, delay:k*500})));
      const halo = mk(fx, "rbhalo", {left:(g.cx - g.W*.85)+"px", top:(g.cy - g.W*.85)+"px", width:(g.W*1.7)+"px", height:(g.W*1.7)+"px"});
      halo.animate([{opacity:0, transform:"scale(.6)"},{opacity:0, offset:.55},{opacity:1, transform:"scale(1)"}], {duration:2800, fill:"forwards"});
      cin(c, [{opacity:0, filter:"grayscale(1) contrast(1.2)", transform:"scale(.95)"},{opacity:1, filter:"grayscale(1) contrast(1.2)", transform:"none", offset:.55},{filter:"none"}], 2800, "ease-in-out");
      ltitle(fx, "Андрей Рублёв · 1966", "t-rb", 900);
    },
    // la campana fusa da Boriska suona sopra la casella e la carta prende colore
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1300, kf: P => lfilt(arc(P, 80, 1.15, -3), "grayscale(1)", "grayscale(1)"),
      after: async (P, slot) => {
        const b = dp("lxp vmbell", P.cx - P.w*.4, P.y - P.w*.78, {width:P.w*.8+"px"}, [{opacity:0},{opacity:1, offset:.1},{opacity:1, offset:.85},{opacity:0}], {duration:2000}); b.innerHTML = LX_BELL;
        b.firstChild.animate([0,1,2,3,4].map(i => ({transform:`rotate(${i === 4 ? 0 : (i % 2 ? -1 : 1)*14*(1 - i/5)}deg)`})), {duration:1500});
        [0, 1, 2].forEach(k => lring(P, "#e8c766", 2.8, 1000, 200 + k*380));
        lu(slot, P, "rbhalo", P.cx - P.w*1.2, P.cy - P.w*1.2, {width:P.w*2.4+"px", height:P.w*2.4+"px"}, [{opacity:0},{opacity:0, offset:.3},{opacity:1, offset:.7},{opacity:0}], {duration:2000});
        slot.querySelector(".card").animate([{filter:"grayscale(1)"},{filter:"grayscale(1)", offset:.35},{filter:"grayscale(0) brightness(1.15)", offset:.8},{filter:"none"}], {duration:1800});
        await wait2(1900); } })
  },

  // La battaglia di Algeri: cinegiornale in bianco e nero, la Casbah bianca sulla collina, la didascalia battuta a macchina
  algeri: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-algeri");
      mk(fx, "alsky");
      lsvg(fx, "alcasbah2", 0, g.vh*.5, g.vw, lxCasbah(), {height:(g.vh*.5)+"px"});
      mk(fx, "grain"); mk(fx, "alvig");
      const cap = mk(fx, "alcap2", {top:(g.cy + g.H/2 + 16)+"px"}, "<span></span>"); typeText(cap.firstChild, "ALGER · 1957", 70);
      c.el.animate([0,1,2,3,4,5,6,7,8,9,10].map(i => ({transform:`${c.t} translate(${i === 10 ? 0 : rnd(-6,6)}px,${i === 10 ? 0 : rnd(-4,4)}px) rotate(${i === 10 ? 0 : rnd(-1,1)}deg)`, opacity: i < 2 ? 0 : 1, filter: i === 10 ? "none" : "grayscale(1) contrast(1.4)"})), {duration:1600, easing:"linear"});
      ltitle(fx, "La battaglia di Algeri · 1966", "t-al", 1000);
    },
    // la carta arriva tremando come ripresa a mano; sulla casella passano i fotogrammi del cinegiornale e sotto si batte la didascalia
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1300, ease:"linear",
      kf: P => Array.from({length:11}, (_, i) => { const t = i/10; return i === 10 ? {transform:"none", filter:"grayscale(1) contrast(1.3)"} : {transform:`translate(${P.dx*(1 - t) + rnd(-6,6)}px,${P.dy*(1 - t) - Math.sin(t*Math.PI)*70 + rnd(-6,6)}px) scale(${P.s0 + (1.1 - P.s0)*t}) rotate(${rnd(-2,2)}deg)`, filter:"grayscale(1) contrast(1.4)"}; }),
      after: async (P, slot) => {
        const card = slot.querySelector(".card");
        card.animate([{filter:"grayscale(1) contrast(1.4)", transform:"translate(2px,-1px)"},{filter:"grayscale(1) contrast(1.4) brightness(1.4)", transform:"translate(-2px,1px)", offset:.1},{filter:"grayscale(1) contrast(1.4)", transform:"none", offset:.2},{filter:"grayscale(1) contrast(1.4)", offset:.65},{filter:"none"}], {duration:2000});
        lxp("algrain", P.x - 8, P.y - 8, {width:(P.w + 16)+"px", height:(P.h + 16)+"px"}, [{opacity:.9},{opacity:.9, offset:.6},{opacity:0}], {duration:1500});
        const cap = lxp("alcap3", P.cx, P.y + P.h + 6, {}, [{opacity:1},{opacity:1, offset:.85},{opacity:0}], {duration:2000}); cap.innerHTML = "<span></span>"; typeText(cap.firstChild, "CASBAH · 1957", 55);
        await wait2(2000); } })
  },

  // Persona: il proiettore si accende, la pellicola scorre, due metà di volto che si fondono in una sola
  persona: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-persona");
      const arcl = mk(fx, "psarc", {left:(g.cx - 40)+"px", top:(g.cy - 40)+"px"});
      arcl.animate([{opacity:0, transform:"scale(.2)"},{opacity:1, transform:"scale(1.2)", offset:.15},{opacity:.6, transform:"scale(1)", offset:.25},{opacity:0, transform:"scale(8)"}], {duration:1100, fill:"forwards"});
      [-1, 1].forEach(k => { const s = mk(fx, "psstrip", {left: k < 0 ? "6%" : "auto", right: k > 0 ? "6%" : "auto"}); s.animate([{backgroundPositionY:"0px"},{backgroundPositionY:(k*400)+"px"}], {duration:1600, iterations:Infinity, easing:"linear"}); });
      const cnt = mk(fx, "pscount", {left:(g.cx - 60)+"px", top:(g.cy - 60)+"px"});
      ["3", "2", "1"].forEach((n, k) => lat(fx, k*280, () => { cnt.textContent = n; }));
      lat(fx, 840, () => cnt.remove());
      [0, 1].forEach(k => { const h = mk(fx, "pshalf", {left:(g.cx - g.W/2 + (k ? g.W/2 : 0))+"px", top:(g.cy - g.H/2)+"px", width:(g.W/2)+"px", height:g.H+"px", backgroundImage:`url("${c.f.img}")`, backgroundSize:`${g.W}px ${g.H}px`, backgroundPosition: k ? `${-g.W/2}px 0` : "0 0", zIndex:3});
        h.animate([{transform:`translateX(${(k ? 1 : -1)*g.W*.7}px)`, opacity:0, filter:"grayscale(1)"},{opacity:0, offset:.3},{transform:`translateX(${(k ? 1 : -1)*g.W*.3}px)`, opacity:.9, offset:.55},{transform:"none", opacity:.9, filter:"grayscale(1)", offset:.85},{opacity:0}], {duration:2400, fill:"forwards", easing:"ease-in-out"}); });
      cin(c, [{opacity:0},{opacity:0, offset:.75},{opacity:1}], 2400);
      ltitle(fx, "Persona · 1966", "t-ps", 2000);
    },
    // le due metà della carta, in bianco e nero, scivolano dai lati con lo stesso passo e si uniscono nella casella; poi torna il colore
    insert: async (f, ti, slot) => {
      const P = lprep(ti, slot), d = Math.max(P.w*1.6, 140);
      const hs = [0, 1].map(k => lxp("pshalf", P.x + (k ? P.w/2 : 0), P.y, {width:(P.w/2 + .5)+"px", height:P.h+"px", backgroundImage:`url("${f.img}")`, backgroundSize:`${P.w}px ${P.h}px`, backgroundPosition: k ? `${-P.w/2}px 0` : "0 0", zIndex:33}, [{transform:`translateX(${(k ? 1 : -1)*d}px)`, opacity:0},{opacity:1, offset:.3},{transform:"none", opacity:1, offset:.75},{transform:"none", opacity:1}], {duration:1500, easing:"cubic-bezier(.45,0,.25,1)"}));
      await wait2(1450); const card = lfill(f, slot);
      card.animate([{filter:"grayscale(1)"},{filter:"none"}], {duration:900});
      lxp("psseam", P.cx - 1, P.y, {height:P.h+"px", zIndex:34}, [{opacity:.9, transform:"scaleY(1)"},{opacity:0, transform:"scaleY(1.2)"}], {duration:600});
      await wait2(900); }
  },

  // Il laureato: sott'acqua in piscina, riflessi e bolle
  laureato: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-laureato");
      mk(fx, "lapool");
      const cau = mk(fx, "lacaus"); cau.animate([{backgroundPosition:"0 0, 0 0"},{backgroundPosition:"80px 40px, -60px 70px"}], {duration:3000, iterations:Infinity, direction:"alternate", easing:"ease-in-out"});
      loopFx(fx, 70, () => { const s = rnd(4, 16); lp(fx, "labub", {left:rnd(0, 100)+"%", top:"102%", width:s+"px", height:s+"px"}, [{transform:"translate(0,0)"},{transform:`translate(${rnd(-30,30)}px,${-g.vh*1.1}px)`}], {duration:rnd(1800, 3200), easing:"ease-in"}); });
      cin(c, [{opacity:0, transform:"translateY(-120px) rotate(-6deg)", filter:"blur(3px) hue-rotate(-20deg)"},{opacity:1, transform:"translateY(14px) rotate(3deg)", offset:.55},{transform:"translateY(-6px) rotate(-1deg)", filter:"none", offset:.8},{transform:"none"}], 2200, "ease-out");
      ltitle(fx, "The Graduate · 1967", "t-la", 1100);
    },
    // un tuffo: bolle in scia; all'arrivo lo spruzzo e i cerchi d'acqua si aprono sotto la carta
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1200, every:45, kf: P => arc(P, 110, 1.15, -4),
      trail: (x, y, w) => { const s = rnd(4, 10); lxp("labub", x + rnd(-w*.4, w*.4), y + rnd(-10, 30), {width:s+"px", height:s+"px", zIndex:29}, [{opacity:.9},{transform:`translateY(${-rnd(30,70)}px)`, opacity:0}], {duration:900}); },
      after: async (P, slot) => {
        lu(slot, P, "lawater", P.cx - P.w*1.3, P.cy - P.h*.9, {width:P.w*2.6+"px", height:P.h*1.8+"px"}, [{opacity:0, transform:"scale(.6)"},{opacity:1, transform:"scale(1)", offset:.25},{opacity:0, transform:"scale(1.1)"}], {duration:1600});
        for (let k = 0; k < 3; k++) lu(slot, P, "aripple strong blue", P.cx, P.cy, {width:P.w*1.3+"px", height:P.w*1.3+"px"}, [{transform:"translate(-50%,-50%) scale(.6)", opacity:1},{transform:"translate(-50%,-50%) scale(2.4)", opacity:0}], {duration:1200, delay:k*200, easing:"ease-out"});
        for (let k = 0; k < 24; k++) { const a = rnd(-Math.PI, 0), r = rnd(60, 150); lu(slot, P, "csdrop", P.cx + rnd(-P.w*.4, P.w*.4), P.y + P.h*.1, {background:"#8fd0f4"}, [{transform:"translate(0,0)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`, opacity:1, offset:.5},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r + 90}px)`, opacity:0}], {duration:1000, easing:"ease-out"}); }
        await wait2(1300); } })
  },

  // Il padrino – Parte II: nel buio, la carta scende appesa ai fili come una marionetta
  padrino2: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-padrino2");
      mk(fx, "p2glow", {left:(g.cx - g.W*1.2)+"px", top:(g.cy - g.H*.8)+"px", width:(g.W*2.4)+"px", height:(g.H*1.6)+"px"});
      const st = mk(fx, "p2strings", {left:(g.cx - g.W*.4)+"px", width:(g.W*.8)+"px", height:(g.cy - g.H/2 + 10)+"px"}, "<i></i><i></i><i></i><i></i>");
      st.animate([{transform:"translateY(-100%)"},{transform:"none", offset:.6},{transform:"translateY(-6px)", offset:.8},{transform:"none"}], {duration:2200, fill:"forwards", easing:"ease-in-out"});
      st.animate([{opacity:1},{opacity:1, offset:.8},{opacity:0}], {duration:3200, fill:"forwards"});
      cin(c, [{opacity:1, transform:`translateY(${-g.vh}px) rotate(-3deg)`},{transform:"translateY(0) rotate(2deg)", offset:.6},{transform:"translateY(-10px) rotate(-1deg)", offset:.8},{transform:"none"}], 2200, "ease-in-out");
      ltitle(fx, "The Godfather Part II · 1974", "t-gf", 1600);
    },
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1600, ease:"ease-in-out",
      kf: P => [{transform:`translate(${P.dx}px,${P.dy}px) scale(${P.s0})`},{transform:`translate(${P.dx*.5}px,${-P.h*1.1}px) scale(1.05) rotate(-4deg)`, offset:.35},{transform:`translate(0,${-P.h*.9}px) scale(1.02) rotate(3deg)`, offset:.55},{transform:"translate(0,6px) rotate(-1deg)", offset:.85},{transform:"none"}],
      decorate: fly => { const s = document.createElement("div"); s.className = "p2fly"; s.innerHTML = "<i></i><i></i><i></i>"; fly.appendChild(s); },
      after: async P => { lxp("p2glow2", P.cx - P.w, P.cy - P.w, {width:P.w*2+"px", height:P.w*2+"px"}, [{opacity:0},{opacity:1, offset:.3},{opacity:0}], {duration:1200}); await wait2(900); } })
  },

  // Toro scatenato: il ring in bianco e nero, il paletto d'angolo e le corde, i flash dei fotografi che esplodono, il rallentatore
  toro: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-toro");
      mk(fx, "trspot"); mk(fx, "trfloor");
      for (let k = 0; k < 3; k++) mk(fx, "trrope3", {top:(g.cy + g.H*(.04 + k*.12))+"px"});
      loopFx(fx, 90, () => { const x = rnd(0, 100), y = rnd(55, 98); lp(fx, "trflash2", {left:x+"%", top:y+"%"}, [{transform:"translate(-50%,-50%) scale(.2) rotate(0)", opacity:1},{transform:"translate(-50%,-50%) scale(1.3) rotate(20deg)", opacity:1, offset:.25},{transform:"translate(-50%,-50%) scale(1) rotate(30deg)", opacity:0}], {duration:420}); });
      loopFx(fx, 900, () => lp(fx, "gfwhite", {}, [{opacity:.35},{opacity:0}], {duration:180}));
      cin(c, [{opacity:0, transform:"translateX(-120px) rotate(-8deg) scale(.9)", filter:"grayscale(1) blur(4px)"},{opacity:1, transform:"translateX(-30px) rotate(-2deg)", filter:"grayscale(1) blur(1px)", offset:.5},{transform:"none", filter:"grayscale(1)", offset:.85},{filter:"none"}], 2600, "cubic-bezier(.2,.6,.3,1)");
      ltitle(fx, "Raging Bull · 1980", "t-tr", 1000);
    },
    // un colpo al rallentatore: gocce che volano lentissime e una raffica di flash a bordo ring
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1900, ease:"cubic-bezier(.1,.9,.2,1)", hit:.35, kf: P => lfilt(arc(P, 50, 1.2, -6), "grayscale(1)"),
      onHit: P => { lflash(P, "255,255,255", 2.6, 400); for (let k = 0; k < 26; k++) { const a = rnd(-Math.PI*.8, Math.PI*.2), r = rnd(60, 180); lxp("trdrop", P.cx, P.cy, {}, [{transform:"translate(0,0) scale(1)", opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(.5)`, opacity:0}], {duration:rnd(1600, 2200), easing:"cubic-bezier(.1,.8,.2,1)"}); }
        for (let k = 0; k < 10; k++) lxp("trflash2", P.cx + rnd(-P.w*1.8, P.w*1.8), P.cy + rnd(-P.h*1.1, P.h*1.1), {}, [{transform:"translate(-50%,-50%) scale(.2)", opacity:1},{transform:"translate(-50%,-50%) scale(1.3)", opacity:1, offset:.25},{transform:"translate(-50%,-50%) scale(1)", opacity:0}], {duration:420, delay:k*150}); },
      after: async () => wait2(700) })
  },

  // Fanny e Alexander: il Natale a lume di candela, la lanterna magica che proietta la sua luce e il teatrino che apre il sipario
  fanny: {
    hold: 3000,
    reveal(c){
      const g = S.g, fx = fxStart("lx-fanny"), top = ltop(fx);
      const lw = Math.min(70, g.vw*.15), lyy = g.vh*.78;
      const lan = mk(fx, "falantern", {left:(g.vw*.02)+"px", top:lyy+"px", width:lw+"px", height:(lw*.8)+"px"}, "<i></i><b></b>");
      lan.animate([{opacity:0, transform:"translateY(14px)"},{opacity:1, transform:"none"}], {duration:600, fill:"both"});
      const beam = mk(fx, "fabeam2", {left:(g.vw*.02 + lw)+"px", top:(lyy + lw*.4 - 60)+"px", width:(g.vw*.9)+"px", height:"120px"});
      beam.animate([{opacity:0, transform:"scaleX(0)"},{opacity:0, transform:"scaleX(0)", offset:.35},{opacity:.85, transform:"scaleX(1)"}], {duration:1400, fill:"forwards"});
      for (let k = 0; k < 7; k++) { const cd = mk(fx, "facand2", {left:(10 + k*13.5)+"%", bottom:(3 + (k % 2)*2)+"%", height:(46 + (k % 3)*14)+"px"}, "<i></i>"); cd.firstChild.animate([{transform:"scaleY(.9) rotate(-2deg)"},{transform:"scaleY(1.1) rotate(2deg)"}], {duration:rnd(200, 340), direction:"alternate", iterations:Infinity}); }
      loopFx(fx, 120, () => lp(fx, "gpspark", {left:rnd(0, 100)+"%", top:rnd(0, 60)+"%"}, [{opacity:0, transform:"scale(.2)"},{opacity:.9, transform:"scale(1)"},{opacity:0, transform:"scale(.2)"}], {duration:900}));
      const pw = g.W*1.45, ph = g.H*1.25, x0 = g.cx - pw/2, y0 = g.cy - ph/2;
      mk(fx, "faprosc", {left:(x0 - 14)+"px", top:(y0 - 30)+"px", width:(pw + 28)+"px", height:(ph + 44)+"px"});
      [-1, 1].forEach(k => { const cu = mk(top, "facurt", {left:(k < 0 ? x0 : g.cx)+"px", top:y0+"px", width:(pw/2)+"px", height:ph+"px", transformOrigin: k < 0 ? "0 0" : "100% 0"});
        cu.animate([{transform:"scaleX(1)"},{transform:"scaleX(1)", offset:.25},{transform:"scaleX(.14) skewY(" + (k*4) + "deg)"}], {duration:1800, easing:"ease-in-out", fill:"forwards"}); });
      ltitle(fx, "Fanny och Alexander · 1982", "t-fa", 1500);
    },
    // una lanterna magica si accende accanto alla casella e proietta la carta: prima un'immagine di luce tremolante, poi la figurina vera
    insert: async (f, ti, slot) => {
      const P = lprep(ti, slot), lw = Math.max(50, P.w*.5), lx = P.x - lw - P.w*.35, ly = P.cy - lw*.4;
      const lan = lxp("falantern", lx, ly, {width:lw+"px", height:(lw*.8)+"px", zIndex:33}, [{opacity:0, transform:"translateY(10px)"},{opacity:1, transform:"none", offset:.12},{opacity:1, offset:.85},{opacity:0}], {duration:2800}); lan.innerHTML = "<i></i><b></b>";
      lxp("fabeam3", lx + lw*.9, P.y - P.h*.08, {width:(P.x + P.w - lx - lw*.9)+"px", height:P.h*1.16+"px", zIndex:32}, [{opacity:0, transform:"scaleX(0)"},{opacity:0, transform:"scaleX(0)", offset:.12},{opacity:.9, transform:"scaleX(1)", offset:.3},{opacity:.9, offset:.7},{opacity:0}], {duration:2800});
      await wait2(800);
      const card = lfill(f, slot);
      card.animate([{opacity:0, filter:"sepia(1) brightness(1.7) blur(3px)"},{opacity:.6, filter:"sepia(1) brightness(1.6) blur(1px)", offset:.25},{opacity:.3, offset:.32},{opacity:.8, filter:"sepia(.6) brightness(1.3)", offset:.5},{opacity:1, filter:"none"}], {duration:1600, easing:"ease-in-out"});
      lu(slot, P, "faglow", P.cx - P.w*1.3, P.cy - P.w*1.3, {width:P.w*2.6+"px", height:P.w*2.6+"px"}, [{opacity:0},{opacity:1, offset:.4},{opacity:0}], {duration:2000});
      await wait2(2000); }
  },

  // Quei bravi ragazzi: neon rosso, fermo immagine con il lampo bianco, come nelle presentazioni del film
  goodfellas: {
    hold: 2800,
    reveal(c){
      const g = S.g, fx = fxStart("lx-goodfellas");
      const neon = mk(fx, "gfneon", {top:(g.cy + g.H/2 + 20)+"px"}); neon.textContent = "COPACABANA";
      neon.animate([{opacity:0},{opacity:1, offset:.1},{opacity:.2, offset:.15},{opacity:1, offset:.22},{opacity:1}], {duration:1400, delay:300, fill:"both"});
      for (let k = 0; k < 7; k++) { const d = mk(fx, "gfdoor", {left:"100%"}); d.animate([{transform:"translateX(0)"},{transform:`translateX(${-g.vw*1.4}px)`}], {duration:1400, delay:k*170, easing:"linear", fill:"both"}); }
      cin(c, [{opacity:0, transform:"translateX(180px)"},{opacity:1, transform:"translateX(0)", offset:.45},{transform:"none", offset:.55, filter:"brightness(3) contrast(.6)"},{transform:"scale(1.02)", filter:"none", offset:.62},{transform:"none"}], 2200, "ease-out");
      lat(fx, 1250, () => lp(fx, "gfwhite", {}, [{opacity:.9},{opacity:0}], {duration:400}));
      ltitle(fx, "Goodfellas · 1990", "t-gfl", 1500);
    },
    // sopra la casella si accende l'insegna del Copacabana; la carta entra come in una carrellata e si blocca nel fermo immagine con il lampo
    insert: (f, ti, slot) => flyIn2(f, ti, slot, {dur:1300, ease:"cubic-bezier(.3,.1,.3,1)", kf: P => arc(P, 50, 1.1, 0),
      decorate: () => { const r1 = slot.firstElementChild.getBoundingClientRect(); const s = dp("lxp gfneon2", r1.left + r1.width/2 + scrollX, r1.top + scrollY - 16, {zIndex:33}, [{opacity:0},{opacity:0, offset:.2},{opacity:1, offset:.26},{opacity:.2, offset:.3},{opacity:1, offset:.36},{opacity:1, offset:.88},{opacity:0}], {duration:3200}); s.textContent = "COPA"; },
      after: async (P, slot) => {
        lu(slot, P, "gfred", P.cx - P.w*1.5, P.cy - P.w*1.5, {width:P.w*3+"px", height:P.w*3+"px"}, [{opacity:0},{opacity:1, offset:.3},{opacity:0}], {duration:1900});
        lxp("gfwhite2", P.x - 6, P.y - 6, {width:(P.w + 12)+"px", height:(P.h + 12)+"px"}, [{opacity:1},{opacity:0}], {duration:500});
        const card = slot.querySelector(".card"); card.animate([{transform:"scale(1.08)", filter:"contrast(1.3) saturate(1.3)"},{transform:"scale(1.08)", filter:"contrast(1.3) saturate(1.3)", offset:.6},{transform:"none", filter:"none"}], {duration:1200});
        lxp("gffreeze", P.x, P.y + P.h + 8, {width:P.w+"px"}, [{opacity:0},{opacity:1, offset:.15},{opacity:1, offset:.8},{opacity:0}], {duration:1500}).textContent = "FREEZE";
        await wait2(1500); } })
  }
});
// attende che gli effetti sotto la carta finiscano prima di ridisegnare la casella
const lxuDone = el => Promise.all([...el.querySelectorAll(".lxu")].flatMap(e => e.getAnimations().map(a => a.finished.catch(() => {}))));

/* ---------- Spider-Man: Across the Spider-Verse — come il primo film, più le macchie della Macchia ---------- */
function xSpotSVG(rim = true){
  const n = 14, pts = []; for (let i = 0; i < n; i++) { const a = i/n*Math.PI*2, r = 38 + Math.random()*10; pts.push([50 + Math.cos(a)*r, 50 + Math.sin(a)*r]); }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], mx = (p[0] + q[0])/2, my = (p[1] + q[1])/2; d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
  const drops = Array.from({length:5}, () => { const a = Math.random()*Math.PI*2, r = 46 + Math.random()*8; return `<circle cx="${(50 + Math.cos(a)*r).toFixed(1)}" cy="${(50 + Math.sin(a)*r).toFixed(1)}" r="${(1.5 + Math.random()*3).toFixed(1)}"/>`; }).join("");
  return `<svg viewBox="-6 -6 112 112" aria-hidden="true"><g fill="#08080b"><path d="${d} Z"${rim ? ' stroke="rgba(255,255,255,.75)" stroke-width="2.5"' : ""}/>${drops}</g><ellipse cx="42" cy="38" rx="14" ry="7" fill="rgba(255,255,255,.07)" transform="rotate(-25 42 38)"/></svg>`;
}
const xSpotIn = (e, delay = 0) => e.animate([{transform:"translate(-50%,-50%) scale(0) rotate(-30deg)"},{transform:"translate(-50%,-50%) scale(1.25,.85) rotate(4deg)", offset:.55},{transform:"translate(-50%,-50%) scale(.92,1.08)", offset:.8},{transform:"translate(-50%,-50%) scale(1)"}], {duration:520, delay, easing:"cubic-bezier(.2,1.3,.3,1)", fill:"backwards"});
FXC.across = {
  hold: 3000,
  reveal(c){
    FXC.spiderverse.reveal(c);
    const fx = S.fx, g = S.g;
    // il titolo del primo film viene sostituito appena compare
    const t0 = Date.now(), tt = setInterval(() => { if (Date.now() - t0 > 8000) return clearInterval(tt); const t = document.querySelector(".t-spider"); if (t && !t._ok) { t._ok = 1; t.textContent = "Spider-Man: Across the Spider-Verse · 2023"; clearInterval(tt); } }, 30);
    // le macchie: buchi neri che si aprono intorno alla carta, saltano da un punto all'altro e si richiudono
    const P = [[-1.15,-.15],[1.12,.1],[-.7,-.72],[.75,-.78],[-.8,.8],[.85,.78],[0,-1.02],[0,1.05]];
    P.forEach(([px, py], k) => {
      const s = g.W*rnd(.22, .42), e = mk(fx, "xspot", {left:(g.cx + px*g.W*.62)+"px", top:(g.cy + py*g.H*.62)+"px", width:s+"px", height:s+"px", zIndex:6}, xSpotSVG());
      xSpotIn(e, 900 + k*170);
      // alcune si spostano: si stringono in un punto e riappaiono più in là
      if (k % 2 === 0) setTimeout(() => { if (!fx.isConnected) return;
        e.animate([{transform:"translate(-50%,-50%) scale(1)"},{transform:"translate(-50%,-50%) scale(0) rotate(90deg)"}], {duration:260, easing:"ease-in", fill:"forwards"}).finished.then(() => { if (!fx.isConnected) return;
          e.style.left = (g.cx + rnd(-1.2, 1.2)*g.W*.6)+"px"; e.style.top = (g.cy + (Math.random() < .5 ? -1 : 1)*rnd(.6, 1)*g.H*.6)+"px"; xSpotIn(e); }); }, 2400 + k*260);
    });
    // una goccia d'inchiostro che cola dal bordo di una macchia
    loopFx(fx, 650, () => { const sp = fx.querySelectorAll(".xspot"); if (!sp.length) return; const e = sp[Math.random()*sp.length | 0], r = e.getBoundingClientRect(), ar = area.getBoundingClientRect();
      const d = mk(fx, "xdrop", {left:(r.left - ar.left + r.width*rnd(.3, .7))+"px", top:(r.top - ar.top + r.height*.85)+"px", zIndex:4});
      d.animate([{transform:"scaleY(.2)", opacity:1},{transform:"translateY(22px) scaleY(1.4)", opacity:1, offset:.7},{transform:"translateY(34px) scaleY(.6)", opacity:0}], {duration:900, easing:"ease-in", fill:"forwards"}).finished.then(() => d.remove()); });
  },
  async insert(f, ti, slot){
    // un buco nero si apre sopra la casella e da lì cala la ragnatela
    await wait2(450);
    const r = slot.getBoundingClientRect(), hole = dp("xspot page", r.left + r.width/2 + scrollX, Math.max(70, r.top - 40) + scrollY, {width:r.width*.9+"px", height:r.width*.9+"px", zIndex:30},
      [{transform:"translate(-50%,-50%) scale(0) rotate(-40deg)", opacity:1},{transform:"translate(-50%,-50%) scale(1.15,.9)", opacity:1, offset:.12},{transform:"translate(-50%,-50%) scale(1)", opacity:1, offset:.2},{transform:"translate(-50%,-50%) scale(1)", opacity:1, offset:.75},{transform:"translate(-50%,-50%) scale(0) rotate(60deg)", opacity:1}], {duration:2600, easing:"ease-in-out"});
    hole.innerHTML = xSpotSVG();
    await FXC.spiderverse.insert(f, ti, slot);
    // a carta posata, qualche macchia schizza fuori da sotto e si richiude
    const r1 = slot.firstElementChild.getBoundingClientRect(), Q = {x:r1.left + scrollX, y:r1.top + scrollY, w:r1.width, h:r1.height};
    [[-.08,.15],[1.06,.35],[.15,1.02],[.95,-.04],[.5,1.08]].forEach(([px, py], k) => {
      const s = Q.w*rnd(.28, .42), e = lu(slot, Q, "xspot", Q.x + px*Q.w, Q.y + py*Q.h, {position:"absolute", width:s+"px", height:s+"px", zIndex:1},
        [{transform:"translate(-50%,-50%) scale(0)"},{transform:"translate(-50%,-50%) scale(1.2,.85)", offset:.2},{transform:"translate(-50%,-50%) scale(1)", offset:.35},{transform:"translate(-50%,-50%) scale(1)", offset:.75},{transform:"translate(-50%,-50%) scale(0) rotate(80deg)"}], {duration:1500, delay:k*110, easing:"ease-out"});
      e.innerHTML = xSpotSVG(); });
    await wait2(1700);
  }
};
async function replayInsert(id){
  const f = byId(id); if (!f || inserting) return;
  if (VIEW !== "home") go("home");
  const slot = $("s" + f.n); if (!slot) return;
  slot.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"}); await settleScroll();
  // l'animazione parte dalla carta stessa, staccata dalla sua casella
  const r = slot.querySelector(".card").getBoundingClientRect();
  slot.innerHTML = emptySlot(f.n);
  const fake = document.createElement("div"); fake.className = "ti demo";
  fake.innerHTML = `<div class="tcard"><div class="card${rc(f)}">${pic(f)}</div></div>`;
  Object.assign(fake.style, {position:"fixed", left:r.left+"px", top:r.top+"px", width:r.width+"px", zIndex:17});
  document.body.appendChild(fake);
  inserting = true;
  try { if (FXC[f.id] && FXC[f.id].insert && !RM()) await FXC[f.id].insert(f, fake, slot); else await genericInsert(f, fake, slot); }
  finally { fake.remove(); await lxuDone(slot); slot.innerHTML = slotHTML(f, f.n); }
  try { if (isFF(f)) await ffStarFx(slot); } finally { inserting = false; }
}
async function demoInsert(id){
  const f = byId(id), slot = $("s" + f.n); if (!slot) return;
  if (VIEW !== "home") go("home");
  slot.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"}); await settleScroll();
  const prev = slot.innerHTML; slot.innerHTML = emptySlot(f.n);
  const fake = document.createElement("div"); fake.className = "ti demo";
  fake.innerHTML = `<div class="tcard"><div class="card${rc(f)}">${pic(f)}</div><b>${pad(f.n)}</b></div>`;
  Object.assign(fake.style, {position:"fixed", left:"calc(50% - 35px)", bottom:"96px", zIndex:17});
  document.body.appendChild(fake);
  await anim(fake, [{transform:"translateY(40px)", opacity:0},{transform:"translateY(0)", opacity:1}], 450, "cubic-bezier(.2,1.2,.3,1)");
  await wait(350);
  inserting = true; await FXC[id].insert(f, fake, slot); inserting = false;
  fake.remove();
  await wait(1800);
  await anim(slot, [{opacity:1},{opacity:0}], 300); slot.innerHTML = prev; anim(slot, [{opacity:0},{opacity:1}], 300);
}
async function later(){
  if (!S || S.busy || S.state !== "intro") return;
  S.busy = true; setHint("");
  const g = S.g;
  pk.classList.remove("on");
  await Promise.all(S.packs.map((p,k) => { const r = p.btn.getBoundingClientRect(); return anim(p.el, [{transform:p.t},{transform:`translate(${r.left + r.width/2 - g.cx}px,${r.top + r.height/2 - g.cy}px) rotate(0deg) scale(${r.width/g.PW})`}], 600, "cubic-bezier(.4,0,.2,1)", k*60); }));
  (S.btns || S.packs.map(p => p.btn)).forEach(b => b && (b.style.visibility = "")); pk.hidden = true; area.innerHTML = ""; S = null; $("pkSkip").hidden = true;
}
// un tocco durante un'animazione la porta subito alla fine; durante lo strappo salta tutta la sequenza
function tapPk(onIntro){
  if (!S) return;
  if (S.busy) { if (S.state === "tearing") FAST = true; skipAnims(); return; }
  if (S.state === "intro") return onIntro();
  advance();
}
$("shelf").addEventListener("click", e => {
  if (e.target.closest("#bKiosk")) return openKiosk();
  const expand = b => b.dataset.ps ? b.dataset.ps.split(",").map(i => ({i:+i, btn:b})) : [{i:+b.dataset.p, btn:b}];
  if (e.target.closest("#bOpenAll")) return openPacks([...$("shelf").querySelectorAll("button.pack")].flatMap(expand));
  const b = e.target.closest("button.pack"); if (b) openPacks(expand(b));
});
area.addEventListener("click", e => {
  if (!S) return;
  if (S.state === "intro") { if (e.target.closest(".opk")) { if (S.busy) { skipAnims(); setTimeout(tearAll, 40); } else tearAll(); } return; }
  if (!S.busy && S.state !== "intro") { const el = e.target.closest(".pc"); if (el && S.cards[S.step] && el !== S.cards[S.step].el) return; }
  tapPk(() => {});
});
area.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && S) { e.preventDefault(); S.state === "intro" && !S.busy ? tearAll() : tapPk(() => {}); } });
bLater.addEventListener("click", later);
// salta tutta l'apertura e porta subito alle carte in mano da sistemare
async function skipOpen(){
  if (!S || S.demo) return;
  S.cards.forEach(c => seen.add(c.f.id)); save();
  FAST = true; skipAnims();
  S.state = "done"; S.busy = true; $("pkSkip").hidden = true;
  await finishReveal();
}
$("pkSkip").addEventListener("click", e => { e.stopPropagation(); skipOpen(); });
$("pkVeil").addEventListener("click", () => tapPk(later));

/* ---------- vassoio e incollaggio ---------- */
const tray = $("tray"), titems = $("titems"), tlabel = $("tlabel");
let TRAYMODE = null;
const trayMsg = () => { if (TRAYMODE) return temaMsg(); const n = trayFilms().length; tlabel.textContent = n ? `${n === 1 ? "1 figurina" : n + " figurine"} da incollare` : ""; };
function showTray(enter){
  if (TRAYMODE) return;
  const items = trayOrder();
  if (!items.length) { tray.hidden = true; document.body.classList.remove("placing"); return; }
  titems.innerHTML = items.map(f => `<div class="ti" data-id="${esc(f.id)}"><div class="tcard"><div class="card${rc(f)}">${pic(f)}</div><b>${pad(f.n)}</b></div><button class="tdraw" type="button" data-id="${esc(f.id)}" title="Metti nel cassetto: non l'hai ancora visto">Non visto</button></div>`).join("");
  trayMsg();
  tray.hidden = false; document.body.classList.add("placing");
  if (enter) {
    anim(tray, [{transform:"translateY(105%)"},{transform:"translateY(0)"}], 650, "cubic-bezier(.2,.85,.25,1)");
    [...titems.children].forEach((el,k) => anim(el, [{transform:"translateY(50px) scale(.8)", opacity:0},{transform:"translateY(0) scale(1)", opacity:1}], 700, "cubic-bezier(.2,1.2,.3,1)", 200 + k*110));
  }
}
/* effetti d'impatto quando la carta tocca la casella */
function landFx(slot, kind){
  if (RM()) return;
  const r = slot.firstElementChild.getBoundingClientRect(), cx = r.left + r.width/2 + scrollX, cy = r.top + r.height/2 + scrollY;
  const add = (cls, css) => { const e = document.createElement("div"); e.className = cls; Object.assign(e.style, css); document.body.appendChild(e); return e; };
  const leg = LEGLIKE(kind);
  const cols = kind === "myth" ? GOLD : leg ? PAL : ["#ffffff","#e9edf1","#c7ced6","#f6f7f9"];
  const rings = leg ? 2 : 1;
  for (let k = 0; k < rings; k++) {
    const w = r.width*1.1, e = add("hitring" + (kind === "myth" ? " myth" : leg ? " leg" : ""), {left:(cx - w/2)+"px", top:(cy - w/2)+"px", width:w+"px", height:w+"px"});
    e.animate([{transform:"scale(.4)", opacity:.95},{transform:`scale(${leg ? 2.8 : 1.9})`, opacity:0}], {duration:leg ? 750 : 650, delay:k*130, easing:"cubic-bezier(.1,.7,.3,1)", fill:"forwards"}).finished.then(() => e.remove());
  }
  if (leg) {
    const fl = add("hitflash", {left:r.left + scrollX + "px", top:r.top + scrollY + "px", width:r.width+"px", height:r.height+"px"});
    fl.animate([{opacity:.95},{opacity:0}], {duration:420, easing:"ease-out", fill:"forwards"}).finished.then(() => fl.remove());
    $("album").animate([{transform:"translate(0,0)"},{transform:"translate(-9px,6px)"},{transform:"translate(8px,-6px)"},{transform:"translate(-6px,4px)"},{transform:"translate(4px,-2px)"},{transform:"translate(-2px,1px)"},{transform:"translate(0,0)"}], {duration:480, easing:"ease-out"});
    [...(slot.parentElement ? slot.parentElement.children : [])].forEach(o => { if (o === slot) return; const b = o.getBoundingClientRect(), vx = (b.left + b.width/2 + scrollX) - cx, vy = (b.top + b.height/2 + scrollY) - cy, d = Math.hypot(vx, vy) || 1, m = Math.max(2, 14 - d/40);
      o.animate([{transform:"translate(0,0)"},{transform:`translate(${vx/d*m}px,${vy/d*m}px) rotate(${(Math.random()-.5)*3}deg)`, offset:.25},{transform:"translate(0,0)"}], {duration:600, easing:"cubic-bezier(.2,.8,.3,1)"}); });
  }
  const n = leg ? 30 : 12;
  for (let k = 0; k < n; k++) {
    const a = Math.random()*Math.PI*2, dist = r.width*(leg ? .7 + Math.random()*1.1 : .55 + Math.random()*.45), sz = leg ? 3 + Math.random()*6 : 2 + Math.random()*3, c = cols[k % cols.length];
    const e = add("hitspark", {left:cx+"px", top:cy+"px", width:sz+"px", height:sz+"px", background:c, color:c});
    const ex = Math.cos(a)*dist, ey = Math.sin(a)*dist;
    e.animate([{transform:"translate(-50%,-50%) scale(.3)", opacity:1},{transform:`translate(calc(-50% + ${ex*.75}px),calc(-50% + ${ey*.75}px)) scale(1)`, opacity:1, offset:.4},{transform:`translate(calc(-50% + ${ex}px),calc(-50% + ${ey + (leg ? 50 : 20)}px)) scale(.3)`, opacity:0}], {duration:(leg ? 900 : 700) + Math.random()*500, easing:"cubic-bezier(.15,.7,.3,1)", fill:"forwards"}).finished.then(() => e.remove());
  }
}
/* ---------- cassetto ---------- */
const renderSlotOf = f => { const sl = $("s" + f.n); if (sl) sl.innerHTML = slotHTML(f, f.n); return sl; };
function afterTrayChange(){
  trayMsg(); stats(true);
  if (!trayFilms().length) { anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 450, "cubic-bezier(.4,0,.6,1)").then(() => { if (!trayFilms().length) { tray.hidden = true; document.body.classList.remove("placing"); } }); }
}
async function toDrawer(id){
  if (inserting) return;
  const f = byId(id), ti = titems.querySelector(`.ti[data-id="${CSS.escape(id)}"]`); if (!f || !ti) return;
  inserting = true;
  const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = $("nDrawer").getBoundingClientRect();
  const fly = document.createElement("div"); fly.className = "fly"; fly.style.position = "fixed";
  Object.assign(fly.style, {left:r0.left+"px", top:r0.top+"px", width:r0.width+"px"});
  fly.innerHTML = `<div class="card${rc(f)}">${pic(f)}</div>`; document.body.appendChild(fly);
  ti.style.visibility = "hidden";
  const dx = (r1.left + r1.width/2) - (r0.left + r0.width/2), dy = (r1.top + r1.height/2) - (r0.top + r0.height/2);
  await anim(fly, [{transform:"translate(0,0) scale(1) rotate(0)", opacity:1, filter:"grayscale(0)"},{transform:`translate(${dx*.5}px,${dy - 60}px) scale(.8) rotate(-6deg)`, opacity:1, filter:"grayscale(.6)", offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.25) rotate(4deg)`, opacity:0, filter:"grayscale(1)"}], 700, "cubic-bezier(.4,.1,.3,1)");
  fly.remove();
  drawer.add(id); save();
  const sl = renderSlotOf(f); if (sl) { const g = sl.querySelector(".ghost .pic"); if (g) anim(g, [{opacity:0, transform:"scale(.96)"},{opacity:1, transform:"scale(1)"}], 600, "ease-out"); }
  anim($("nDrawer").querySelector("svg"), [{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"scale(1)"}], 420, "ease-out");
  await anim(ti, [{width:"70px", marginRight:"0px", opacity:1},{width:"0px", marginRight:"-16px", opacity:0}], 360, "cubic-bezier(.4,0,.2,1)");
  ti.remove(); renderSpine(); afterTrayChange();
  inserting = false;
}
const drw = $("drw"), dgrid = $("dgrid");
function renderDrawer(){
  const items = window.V2DSORT ? window.V2DSORT(drawerFilms()) : drawerFilms().sort((a,b) => a.n - b.n);
  dgrid.innerHTML = items.length ? items.map(f => `<div class="di" data-id="${esc(f.id)}"><div class="dcard"><div class="card${rc(f)}" data-id="${esc(f.id)}" role="button" tabindex="0" aria-label="${esc(f.t)}: apri la figurina">${pic(f)}</div></div><div class="dmeta"><b>${esc(f.t)}</b><span>${rk(f)}${pad(f.n)}</span></div></div>`).join("") : `<p class="dempty">Il cassetto è vuoto.</p>`;
}
function openDrawer(){
  if (inserting || S) return;
  renderDrawer(); drw.hidden = false;
  requestAnimationFrame(() => drw.classList.add("on"));
  anim($("drwSheet"), [{transform:"translateY(100%)"},{transform:"translateY(0)"}], 520, "cubic-bezier(.2,.85,.25,1)");
  $("drwClose").focus({preventScroll:true});
}
async function closeDrawer(){
  if (drw.hidden) return;
  drw.classList.remove("on");
  await anim($("drwSheet"), [{transform:"translateY(0)"},{transform:"translateY(100%)"}], 380, "cubic-bezier(.4,0,.6,1)");
  drw.hidden = true;
}
async function backToHand(id){
  const f = byId(id), di = dgrid.querySelector(`.di[data-id="${CSS.escape(id)}"]`); if (!f) return;
  drawer.delete(id); save();
  renderSlotOf(f);
  if (di) await anim(di, [{opacity:1, transform:"translateY(0) scale(1)"},{opacity:0, transform:"translateY(30px) scale(.9)"}], 380, "cubic-bezier(.4,0,.2,1)");
  renderDrawer(); stats(true); refreshView();
  const wasHidden = tray.hidden; showTray(wasHidden); stats(false);
}
$("drwClose").addEventListener("click", closeDrawer);
$("drwVeil").addEventListener("click", closeDrawer);
// nel cassetto si può consultare ogni carta: si apre in primo piano e si gira per leggere il retro
dgrid.addEventListener("click", e => { const c = e.target.closest(".dcard .card"); if (c) openCard(c); });
// toccare una carta in mano porta alla sua casella e la fa pulsare
titems.addEventListener("click", e => {
  if (TRAYMODE) return temaHandTap(e);
  const b = e.target.closest(".tdraw"); if (b) return toDrawer(b.dataset.id);
  const t = e.target.closest(".ti"); if (!t || inserting) return;
  const f = byId(t.dataset.id), sl = f && $("s" + f.n); if (!sl) return;
  sl.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"});
  anim(t.querySelector(".tcard"), [{transform:"translateY(0)"},{transform:"translateY(-8px)"},{transform:"translateY(0)"}], 380, "cubic-bezier(.3,.7,.2,1)");
  sl.classList.remove("target"); void sl.offsetWidth; sl.classList.add("target");
  clearTimeout(sl._t); sl._t = setTimeout(() => sl.classList.remove("target"), 2600);
});
// volo standard dalla mano alla casella, diverso per rarità
async function genericInsert(f, ti, slot){
  const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect();
  const fly = document.createElement("div");
  fly.className = "fly";
  // ancorata al documento: se la pagina scorre, la carta resta sulla sua casella
  Object.assign(fly.style, {left:(r1.left + scrollX)+"px", top:(r1.top + scrollY)+"px", width:r1.width+"px"});
  fly.innerHTML = `<div class="card${rc(f)}">${pic(f)}</div>`;
  document.body.appendChild(fly);
  ti.style.visibility = "hidden";
  const dx = (r0.left + r0.width/2) - (r1.left + r1.width/2), dy = (r0.top + r0.height/2) - (r1.top + r1.height/2), s0 = r0.width/r1.width;
  const shadow = (y,b,o) => `drop-shadow(0px ${y}px ${b}px rgba(0,0,0,${o}))`;
  const F = (bl,br,y,b,o) => `blur(${bl}px) brightness(${br}) ${shadow(y,b,o)}`;
  const start = `translate(${dx}px,${dy}px) scale(${s0})`;
  let kf, dur, hit = 0;
  if (LEGLIKE(f.r)) {
    // leggendaria: si alza, prende la rincorsa e viene sbattuta nella casella
    kf = [
      {transform:`${start} rotate(0deg)`, filter:F(3,.62,2,6,.15), easing:"cubic-bezier(.2,.8,.3,1)"},
      {transform:`translate(${dx*.3}px,${dy*.3 - 150}px) scale(1.75) rotate(-8deg)`, filter:F(0,1.08,50,50,.35), offset:.4, easing:"ease-in-out"},
      {transform:`translate(${dx*.26}px,${dy*.26 - 165}px) scale(1.82) rotate(-12deg)`, filter:F(0,1.12,60,56,.38), offset:.64, easing:"cubic-bezier(.7,0,1,.6)"},
      {transform:"translate(0px,0px) scale(.86) rotate(2.5deg)", filter:F(0,1,0,2,.45), offset:.8, easing:"cubic-bezier(.2,.9,.3,1)"},
      {transform:"translate(0px,0px) scale(1.06) rotate(-1deg)", filter:F(0,1,3,8,.15), offset:.9},
      {transform:"translate(0px,0px) scale(1) rotate(0deg)", filter:F(0,1,2,6,.1)}
    ];
    dur = 1600; hit = .8;
  } else if (f.r === "rare") {
    // rara: vola facendo un giro su sé stessa e si posa con un lampo d'argento
    // il giro mostra davvero fronte e retro: la rotazione sta su un elemento interno, l'ombra su quello esterno
    fly.innerHTML = `<div class="fflip"><div class="card${rc(f)}">${pic(f)}</div><div class="cback"><b>Album</b><i>dei film</i><span>${pad(f.n)}</span></div></div>`;
    kf = [
      {transform:`${start}`, filter:F(3,.62,2,6,.15)},
      {transform:`translate(${dx*.4}px,${dy*.4 - 90}px) scale(1.32)`, filter:F(0,1.05,30,32,.3), offset:.5},
      {transform:"translate(0px,-14px) scale(1.12)", filter:F(0,1,18,22,.24), offset:.78},
      {transform:"translate(0px,0px) scale(.95)", filter:F(0,1,2,4,.12), offset:.88},
      {transform:"translate(0px,0px) scale(1)", filter:F(0,1,2,6,.1)}
    ];
    dur = 1350; hit = .86;
    if (!RM()) fly.firstElementChild.animate([{transform:"perspective(900px) rotateY(0deg)"},{transform:"perspective(900px) rotateY(180deg)", offset:.5},{transform:"perspective(900px) rotateY(360deg)", offset:.78},{transform:"perspective(900px) rotateY(360deg)"}], {duration:dur, easing:"linear", fill:"forwards"});
  } else {
    kf = [
      {transform:`${start} rotate(0deg)`, filter:F(3,.62,2,6,.15)},
      {transform:`translate(${dx*.4}px,${dy*.4 - 70}px) scale(1.28) rotate(-5deg)`, filter:F(0,1,26,30,.28), offset:.48},
      {transform:"translate(0px,-14px) scale(1.12) rotate(1.5deg)", filter:F(0,1,18,22,.24), offset:.74},
      {transform:"translate(0px,0px) scale(.95) rotate(0deg)", filter:F(0,1,2,4,.12), offset:.88},
      {transform:"translate(0px,0px) scale(1) rotate(0deg)", filter:F(0,1,2,6,.1)}
    ];
    dur = 1150;
  }
  if (FASTALL) dur = Math.round(dur*.45);
  if (hit) setTimeout(() => landFx(slot, f.r), RM() ? 0 : dur*hit);
  await anim(fly, kf, dur, f.r === "com" ? "cubic-bezier(.33,.0,.2,1)" : "linear");
  slot.innerHTML = filledSlot(f);
  slot.classList.remove("stick"); void slot.offsetWidth; slot.classList.add("stick");
  { const cp = slot.querySelector(".cap"); if (cp && !RM() && !FASTALL) anim(cp, [{opacity:0, transform:"translateY(4px)"},{opacity:1, transform:"none"}], 420, "cubic-bezier(.2,.7,.3,1)", 160); }
  fly.remove();
}
let inserting = false;
// animazione "esordio": stella con l'1 quando si incolla il primo film di un regista
const isFF = f => { try { return DIRS.some(d => rgFF(d) === f); } catch(e) { return false; } };
async function ffStarFx(slot){
  if (RM() || FASTALL || !slot) return;
  // come il cuoricino di Biancaneve: una stellina dorata compare sulla carta e sale svanendo, con un bagliore leggero
  const card = slot.querySelector(".card") || slot, r = card.getBoundingClientRect();
  const cx = r.left + r.width/2, cy = r.top + r.height*.45, S = Math.max(40, Math.min(72, r.width*.4));
  const o = document.createElement("div"); o.className = "ffx ffmini";
  o.innerHTML = `<i class="ffmg" style="left:${cx}px;top:${cy}px;width:${S*2.6}px;height:${S*2.6}px"></i><svg class="ffms" viewBox="0 0 100 100" style="left:${cx}px;top:${cy}px;width:${S}px;height:${S}px" aria-hidden="true"><defs><linearGradient id="ffmg1" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#f2c14e"/><stop offset="1" stop-color="#b8801c"/></linearGradient></defs><path d="M50 4l13.6 29.4 32.2 3.4-24 21.8 6.8 31.8L50 74.2 21.4 90.4l6.8-31.8-24-21.8 32.2-3.4z" fill="url(#ffmg1)"/><text x="50" y="66" text-anchor="middle">1</text></svg>`;
  document.body.appendChild(o);
  o.querySelector(".ffms").animate([{opacity:0, transform:"translate(-50%,-50%) scale(.3)"},{opacity:1, transform:"translate(-50%,-50%) scale(1.15)", offset:.3},{opacity:0, transform:"translate(-50%,-50%) translateY(-50px) scale(.9)"}], {duration:1050, easing:"ease-out", fill:"both"});
  o.querySelector(".ffmg").animate([{opacity:0, transform:"translate(-50%,-50%) scale(.5)"},{opacity:.5, transform:"translate(-50%,-50%) scale(1)", offset:.3},{opacity:0, transform:"translate(-50%,-50%) scale(1.25)"}], {duration:900, easing:"ease-out", fill:"both"});
  if (card.classList.contains("card")) card.animate([{boxShadow:"0 0 0 0 rgba(242,193,78,0)"},{boxShadow:"0 0 18px 2px rgba(242,193,78,.35)", offset:.35},{boxShadow:"0 0 0 0 rgba(242,193,78,0)"}], {duration:900, easing:"ease-out"});
  await wait(1050); o.remove();
}
async function tryInsert(n, slot){
  if (inserting) return;
  const f = trayFilms().find(x => x.n === n);
  if (!f) {
    anim(slot.firstElementChild, [{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(6px)"},{transform:"translateX(-3px)"},{transform:"translateX(0)"}], 420, "ease-out");
    tlabel.textContent = `Non è la casella giusta`;
    clearTimeout(tryInsert.t); tryInsert.t = setTimeout(trayMsg, 2200);
    return;
  }
  inserting = true;
  const ti = titems.querySelector(`.ti[data-id="${CSS.escape(f.id)}"]`);
  if (FXC[f.id] && FXC[f.id].insert && !RM() && !FASTALL) {
    await FXC[f.id].insert(f, ti, slot);
    placedS.add(f.id); save(); renderSpine(); stats(true);
    if (isFF(f)) await ffStarFx(slot);
    await anim(ti, [{width:"70px", marginRight:"0px", opacity:1},{width:"0px", marginRight:"-16px", opacity:0}], FASTALL ? 160 : 380, "cubic-bezier(.4,0,.2,1)");
    ti.remove(); trayMsg();
    if (!trayFilms().length) { await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 500, "cubic-bezier(.4,0,.6,1)"); tray.hidden = true; document.body.classList.remove("placing"); }
    inserting = false; return;
  }
  await genericInsert(f, ti, slot);
  placedS.add(f.id); save();
  renderSpine(); stats(true);
  if (isFF(f)) await ffStarFx(slot);
  await anim(ti, [{width:"70px", marginRight:"0px", opacity:1},{width:"0px", marginRight:"-16px", opacity:0}], FASTALL ? 160 : 380, "cubic-bezier(.4,0,.2,1)");
  ti.remove(); trayMsg();
  if (!trayFilms().length) {
    await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 500, "cubic-bezier(.4,0,.6,1)");
    tray.hidden = true; document.body.classList.remove("placing");
  }
  inserting = false;
}
// riordina la mano con uno scorrimento morbido delle carte verso il nuovo posto
// la mano si sfoglia: frecce, rotella del mouse e trascinamento
const tArrows = () => { const m = titems.scrollWidth - titems.clientWidth; $("tPrev").hidden = titems.scrollLeft < 4; $("tNext").hidden = titems.scrollLeft > m - 4 || m < 4; };
titems.addEventListener("scroll", tArrows, {passive:true});
addEventListener("resize", tArrows);
new MutationObserver(() => requestAnimationFrame(tArrows)).observe(titems, {childList:true});
$("tPrev").addEventListener("click", () => titems.scrollBy({left:-titems.clientWidth*.7, behavior:"smooth"}));
$("tNext").addEventListener("click", () => titems.scrollBy({left:titems.clientWidth*.7, behavior:"smooth"}));
titems.addEventListener("wheel", e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && titems.scrollWidth > titems.clientWidth) { titems.scrollLeft += e.deltaY; e.preventDefault(); } }, {passive:false});
{ let dn = null; titems.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; dn = {x:e.clientX, s:titems.scrollLeft, moved:false}; });
  addEventListener("pointermove", e => { if (!dn) return; const d = e.clientX - dn.x; if (Math.abs(d) > 5) dn.moved = true; if (dn.moved) titems.scrollLeft = dn.s - d; });
  addEventListener("pointerup", () => { if (dn && dn.moved) { const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; titems.addEventListener("click", stop, {capture:true, once:true}); } dn = null; }); }
// incolla tutte le carte in mano una dopo l'altra, ognuna con la sua animazione
let placingAll = false, FASTALL = false, SKIPALL = false;
async function placeAll(){
  // durante l'incollo lo stesso pulsante diventa "salta": le carte rimaste finiscono subito al loro posto
  if (placingAll) { SKIPALL = true; skipAnims(); return; }
  if (inserting) return;
  placingAll = true; FASTALL = true; SKIPALL = false; const b = $("bAll"); b.classList.add("skip"); b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5l8 7-8 7zM12 5l8 7-8 7z" fill="currentColor"/></svg>Salta`; b.title = "Salta le animazioni e incolla subito tutte le carte";
  try {
    if (TRAYMODE) {
      while (!SKIPALL && TRAYMODE && titems.children.length) { const ti = titems.firstElementChild, sl = $("ts" + ti.dataset.tn); if (!sl) break;
        sl.scrollIntoView({behavior:"auto", block:"center"}); await wait2(60); if (SKIPALL) break; await temaInsert(+ti.dataset.tn, sl); }
    } else {
      for (const f of trayOrder()) { if (SKIPALL) break; if (!trayFilms().includes(f)) continue; const sl = $("s" + f.n); if (!sl) continue;
        sl.scrollIntoView({behavior:"auto", block:"center"}); await wait2(60); if (SKIPALL) break; await tryInsert(f.n, sl); }
    }
    if (SKIPALL) { while (inserting) await wait2(30); await placeRest(); }
  } finally { placingAll = false; FASTALL = false; SKIPALL = false; b.classList.remove("skip"); b.innerHTML = `Salta <svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 1v12l8-6zM10 1v12l8-6z" fill="currentColor"/></svg>`; b.title = "Incolla subito tutte le carte in mano"; }
}
async function placeRest(){
  if (TRAYMODE) { const a = ALLB.find(x => x.id === TRAYMODE);
    if (a && a.sh) { [...titems.children].forEach(ti => SHS.placed.add(ti.dataset.id)); saveSH(); }
    else { if (a) [...titems.children].forEach(ti => TP.add(a.id + ":" + ti.dataset.id)); saveTP(); }
    titems.innerHTML = ""; await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 400, "cubic-bezier(.4,0,.6,1)"); tray.hidden = true; tray.classList.remove("tmode"); document.body.classList.remove("placing"); TRAYMODE = null; renderTemi(); temiBadge(); try { renderShelf(); } catch(e) {}
    if (a) { await checkPin(a); await checkDirUnlock(a); } return; }
  trayFilms().forEach(f => placedS.add(f.id)); save();
  titems.innerHTML = ""; renderAlbum(); renderSpine(); stats(true);
  await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 400, "cubic-bezier(.4,0,.6,1)"); tray.hidden = true; document.body.classList.remove("placing");
}
$("bAll").addEventListener("click", placeAll);
$("bSort").addEventListener("click", () => {
  traySorted = !traySorted;
  const bs = $("bSort"); bs.setAttribute("aria-pressed", traySorted);
  const els = [...titems.children], before = new Map(els.map(e => [e.dataset.id, e.getBoundingClientRect().left]));
  trayOrder().forEach(f => { const e = titems.querySelector(`.ti[data-id="${CSS.escape(f.id)}"]`); if (e) titems.appendChild(e); });
  [...titems.children].forEach((e,k) => { const dx = before.get(e.dataset.id) - e.getBoundingClientRect().left; if (dx) e.animate([{transform:`translateX(${dx}px) translateY(0)`},{transform:`translateX(${dx/2}px) translateY(-14px)`, offset:.5},{transform:"translateX(0) translateY(0)"}], {duration: RM() ? 1 : 560, delay: RM() ? 0 : k*40, easing:"cubic-bezier(.3,.7,.2,1)"}); });
});
$("album").addEventListener("click", e => {
  const b = e.target.closest("button.card"); if (b) return openCard(b);
  if (e.target.closest(".empty.ghost")) return openDrawer();
  const em = e.target.closest(".empty");
  if (em && document.body.classList.contains("placing")) tryInsert(+em.dataset.n, em.parentElement);
});

addEventListener("pointermove", e => { const c = e.target.closest && e.target.closest(".card.r-myth, .card.r-leg, .card.r-rare"); if (!c) return; const b = c.getBoundingClientRect();
  c.style.setProperty("--hx", ((e.clientX-b.left)/b.width*100).toFixed(1)+"%"); c.style.setProperty("--hy", ((e.clientY-b.top)/b.height*100).toFixed(1)+"%"); }, {passive:true});
dgrid.addEventListener("keydown", e => { const c = e.target.closest(".dcard .card"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCard(c); } });
addEventListener("keydown", e => { if (e.key !== "Escape") return; if (!stage.hidden) closeCard(); else if (!drw.hidden) closeDrawer(); else if (S) later(); });
addEventListener("resize", () => { if (!stage.hidden && !vbusy) { big.style.transition = "none"; layout(); } });

/* ---------- utilità di prova ---------- */
$("bUndo").addEventListener("click", () => {
  const p = [...PACKS].reverse().find(p => p.some(f => seen.has(f.id)));
  if (!p || S || inserting) return;
  p.forEach(f => { seen.delete(f.id); placedS.delete(f.id); drawer.delete(f.id); }); save(); renderAll();
});
let armed = false;
$("bReset").addEventListener("click", e => {
  if (S || inserting) return;
  if (!armed) { armed = true; e.target.textContent = "Sicuro? Tocca di nuovo per azzerare"; setTimeout(() => { armed = false; e.target.textContent = "Azzera la collezione"; }, 4000); return; }
  armed = false; e.target.textContent = "Azzera la collezione";
  seen.clear(); placedS.clear(); drawer.clear(); save(); renderAll();
});


/* ---------- esporta / importa progressi (per passare alla nuova app) ---------- */
(() => {
  const box = $("xio"), ta = box.querySelector("textarea"), T = box.querySelector("h3"), M = box.querySelector(".xmsg"),
        b1 = box.querySelector(".xb1"), b2 = box.querySelector(".xb2"), fi = box.querySelector("input[type=file]");
  let mode = "";
  const close = () => { box.hidden = true; mode = ""; };
  box.querySelector(".xclose").addEventListener("click", close);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  const dump = () => { const data = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("albumfilm")) data[k] = localStorage.getItem(k); }
    return JSON.stringify({app:"album-dei-film", v:1, at:new Date().toISOString(), data}); };
  $("bExport").addEventListener("click", () => {
    mode = "exp"; T.textContent = "Esporta progressi";
    M.textContent = "Qui ci sono le tue carte, gli album, le bustine aperte e i collegamenti scoperti. Salva il file oppure copia il testo: nella nuova app userai «Importa progressi».";
    ta.value = dump(); ta.readOnly = true; b1.textContent = "Salva file"; b2.textContent = "Copia testo"; b1.hidden = b2.hidden = false; box.hidden = false;
  });
  $("bImport").addEventListener("click", () => {
    mode = "imp"; T.textContent = "Importa progressi";
    M.textContent = "Incolla il testo esportato oppure scegli il file. Attenzione: sostituisce la collezione di questo browser.";
    ta.value = ""; ta.readOnly = false; b1.textContent = "Scegli file"; b2.textContent = "Importa"; b1.hidden = b2.hidden = false; box.hidden = false; ta.focus();
  });
  b1.addEventListener("click", async () => {
    if (mode === "exp") {
      const name = `album-dei-film-progressi-${new Date().toISOString().slice(0, 10)}.json`, blob = new Blob([ta.value], {type:"application/json"});
      try { const dl = window.claude && claude.use ? await claude.use("downloads") : null;
        if (dl) { await dl.save({filename:name, data:ta.value}); M.textContent = "File salvato."; return; } } catch(e) { /* rifiutato o non disponibile: si prova in altro modo */ }
      try { const file = new File([blob], name, {type:"application/json"});
        if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:"Progressi Album dei film"}); return; } } catch(e) { if (e && e.name === "AbortError") return; }
      try { const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        M.textContent = "Se il file non si è salvato, usa «Copia testo» e incollalo in una nota."; } catch(e) { M.textContent = "Il salvataggio non è riuscito: usa «Copia testo»."; }
    } else fi.click();
  });
  fi.addEventListener("change", async () => { const f = fi.files && fi.files[0]; if (f) ta.value = await f.text(); fi.value = ""; });
  let armedI = false;
  b2.addEventListener("click", async () => {
    if (mode === "exp") {
      try { await navigator.clipboard.writeText(ta.value); M.textContent = "Testo copiato. Incollalo in una nota o in un messaggio per conservarlo."; }
      catch(e) { ta.select(); try { document.execCommand("copy"); M.textContent = "Testo copiato."; } catch(_) { M.textContent = "Seleziona il testo e copialo a mano."; } }
      return;
    }
    let o; try { o = JSON.parse(ta.value.trim()); } catch(e) { M.textContent = "Il testo non è valido: controlla di averlo incollato tutto."; return; }
    if (!o || o.app !== "album-dei-film" || !o.data) { M.textContent = "Questo non sembra un salvataggio dell'Album dei film."; return; }
    if (!armedI) { armedI = true; b2.textContent = "Sicuro? Tocca di nuovo"; setTimeout(() => { armedI = false; if (mode === "imp") b2.textContent = "Importa"; }, 4000); return; }
    armedI = false;
    Object.keys(localStorage).filter(k => k.startsWith("albumfilm")).forEach(k => localStorage.removeItem(k));
    Object.entries(o.data).forEach(([k, v]) => { if (k.startsWith("albumfilm")) localStorage.setItem(k, v); });
    location.reload();
  });
})();
/* ---------- viste: album, collezione filtrata, ricerca ---------- */
FILMS.forEach(f => { f.anim = /anima/i.test(f.g); f.short = /cortometraggio/i.test(f.g); f.it = /Italia/.test(f.p); });
const found = () => FILMS.filter(f => f.n && (placed(f) || seen.has(f.id)));
const statusOf = f => placed(f) ? "" : drawer.has(f.id) ? "da vedere" : "in mano";
const resCard = f => { const st = statusOf(f); return `<div class="slot${st === "da vedere" ? " dv" : ""}"><button class="card${rc(f)}" type="button" data-id="${esc(f.id)}" aria-label="${esc(f.t)}, ${f.y}: apri la figurina">${pic(f)}</button><div class="cap"><b>${esc(f.t)}</b><span>${rk(f)}${f.y}</span></div>${st ? `<div class="cap"><span class="tag">${st}</span><span>${pad(f.n)}</span></div>` : ""}</div>`; };
const FS = {sort:"year", type:"all", rar:"all", by:"none", single:false};
const isFound = f => placed(f) || seen.has(f.id);
function passType(f){ return FS.type === "short" ? f.short : FS.type === "anim" ? f.anim : FS.type === "live" ? !f.anim : FS.type === "it" ? f.it : true; }
const byT = (a,b) => a.t.localeCompare(b.t, "it", {sensitivity:"base"}), byY = (a,b) => a.y - b.y || byT(a,b);
function renderFilter(){
  const grouped = FS.by !== "none";
  $("vFilter").querySelectorAll(".gonly").forEach(e => e.hidden = !grouped);
  if (!grouped && FS.sort === "done") { FS.sort = "year"; $("vFilter").querySelectorAll('.chip[data-g="sort"]').forEach(x => x.setAttribute("aria-pressed", x.dataset.v === "year")); }
  const tot = found().length;
  if (!grouped) {
    $("cSets").innerHTML = "";
    let list = found().filter(passType);
    if (FS.rar !== "all") list = list.filter(f => f.r === FS.rar);
    list.sort(FS.sort === "az" ? byT : byY);
    $("fCount").textContent = tot ? `${list.length} di ${tot} figurine trovate` : "Non hai ancora trovato figurine: apri una bustina.";
    $("fRes").innerHTML = list.length ? list.map(resCard).join("") : (tot ? `<p class="rempty">Nessuna figurina corrisponde a questi filtri.</p>` : "");
    return;
  }
  $("fRes").innerHTML = "";
  // i set contano tutte le figurine del gruppo; il filtro rarità nasconde le mancanti per non svelarne la rarità
  const map = new Map();
  FILMS.filter(f => f.n && passType(f)).forEach(f => CK[FS.by](f).forEach(k => { if (!map.has(k)) map.set(k, []); map.get(k).push(f); }));
  let sets = [...map.entries()].map(([name, films]) => ({name, films:films.sort(FS.sort === "az" ? byT : byY), got:films.filter(isFound).length}));
  const singles = sets.filter(x => x.films.length < 2).length;
  if (!FS.single && FS.by !== "format") sets = sets.filter(x => x.films.length > 1);
  if (FS.rar !== "all") sets = sets.map(x => ({...x, show:x.films.filter(f => isFound(f) && f.r === FS.rar)})).filter(x => x.show.length);
  sets.sort(FS.sort === "done" ? (a,b) => b.got/b.films.length - a.got/a.films.length || b.films.length - a.films.length : FS.sort === "az" ? (a,b) => a.name.localeCompare(b.name, "it") : (a,b) => b.films.length - a.films.length || a.name.localeCompare(b.name, "it"));
  const done = sets.filter(x => x.got === x.films.length).length;
  $("fCount").textContent = `${sets.length} set · ${done} completati${!FS.single && singles && FS.by !== "format" ? ` · ${singles} da un film nascosti` : ""}`;
  $("cSets").innerHTML = sets.length ? sets.map(x => { const ok = x.got === x.films.length;
    return `<section class="cset${ok ? " done" : ""}"><div class="chd"><h3>${esc(x.name)}</h3><span class="cprog"><i style="width:${(x.got/x.films.length*100).toFixed(0)}%"></i></span><span class="ccount">${x.got} / ${x.films.length}${ok ? " · completo" : ""}</span></div><div class="grid cgrid">${(x.show || x.films).map(f => isFound(f) ? resCard(f) : `<div class="slot"><div class="empty locked"><div class="pic"><b>?</b></div></div><div class="cap"><span>da trovare</span><span>${pad(f.n)}</span></div></div>`).join("")}</div></section>`; }).join("") : `<p class="rempty">Nessun set corrisponde a questi filtri.</p>`;
}
const norm = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function renderSearch(){
  const q = norm($("q").value.trim());
  if (!q) { $("sRes").innerHTML = `<p class="rempty">Scrivi il titolo di un film, il nome di un regista o un anno.</p>`; return; }
  const list = found().filter(f => norm([f.t, f.o, f.d, f.y, f.g].join(" ")).includes(q)).sort((a,b) => a.y - b.y);
  $("sRes").innerHTML = list.length ? list.map(resCard).join("") : `<p class="rempty">Nessuna figurina trovata per “${esc($("q").value.trim())}”. Forse il film è ancora in una bustina.</p>`;
}
let VIEW = "home";
const VIEWS = {home:"vHome", filter:"vFilter", temi:"vTemi", search:"vSearch"};
function go(v){
  setTimeout(() => { try { rgTrayUpdate(); } catch(e) {} }, 0);
  VIEW = v;
  Object.entries(VIEWS).forEach(([k, id]) => $(id).hidden = k !== v);
  [["nHome","home"],["nFilter","filter"],["nTemi","temi"],["nSearch","search"]].forEach(([id,k]) => { if (k === v) $(id).setAttribute("aria-current","page"); else $(id).removeAttribute("aria-current"); });
  if (v === "filter") renderFilter();
  if (v === "temi") renderTemi();
  if (v === "search") { renderSearch(); setTimeout(() => $("q").focus(), 50); }
  // il vassoio resta visibile solo nell'album, dove si incolla
  if (v !== "temi") TEMA = null;
  if (TRAYMODE && v !== "temi") { TRAYMODE = null; tray.classList.remove("tmode"); tray.hidden = true; document.body.classList.remove("placing"); showTray(false); }
  if (v === "home" && !inserting) showTray(false);
  tray.style.display = v === "home" || (v === "temi" && TRAYMODE) ? "" : "none";
  scrollTo({top:0, behavior:"auto"});
  anim($(VIEWS[v]), [{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"translateY(0)"}], 320, "ease-out");
}
/* ---------- collezioni: i film raggruppati in set ---------- */
const STUDIO = {gertie:["Indipendente"], "2001":["MGM"], bladerunner:["Warner Bros.","The Ladd Company"], gigante:["Warner Bros."], spiderman:["Columbia / Sony Pictures","Marvel"], onda:["Rat Pack Filmproduktion"], kingkong:["RKO"], spiderverse:["Columbia / Sony Pictures","Marvel"], alien:["20th Century Fox"], metropolis:["UFA"], biancaneve:["Disney"], perfectdays:["Master Mind"], digimon:["Toei Animation"], wargame:["Toei Animation"], steamboat:["Disney"], dbz:["Toei Animation"], walle:["Pixar","Disney"], wildrobot:["DreamWorks Animation"], donnie:["Flower Films"], boyhood:["IFC Films"], sorpasso:["Fair Film"], perfectblue:["Madhouse"], pulp:["Miramax"], godzilla:["Toho"], nosferatu:["Prana Film"], kane:["RKO","Mercury Productions"], ladri:["Produzioni De Sica"], vacanze:["Paramount"], dolcevita:["Riama Film","Pathé"], taxi:["Columbia / Sony Pictures"], grease:["Paramount"], akira:["Tokyo Movie Shinsha"], bttf:["Amblin","Universal"], goonies:["Amblin","Warner Bros."], toystory:["Pixar","Disney"], spirited:["Studio Ghibli"], madmax:["Warner Bros.","Kennedy Miller Mitchell"], coco:["Pixar","Disney"], dune:["Legendary Pictures","Warner Bros."], pinocchio:["Disney"], casablanca:["Warner Bros."], settesamurai:["Toho"], psyco:["Shamley Productions","Paramount"], padrino:["Paramount"], starwars:["Lucasfilm","20th Century Fox"], totoro:["Studio Ghibli"], caligari:["Decla-Bioscop"], oz:["MGM"], fantasia:["Disney"], buono:["PEA"], conuts:["Toei Animation"], dragontrainer:["DreamWorks Animation"], airone:["Studio Ghibli"], frankenstein:["Universal"], cenerentola:["Disney"], giungla:["Disney"], insideout:["Pixar","Disney"], broly:["Toei Animation"], gatto2:["DreamWorks Animation"], insideout2:["Pixar","Disney"], cabiria:["Itala Film"], monello:["Charles Chaplin Productions", "First National"], tempimoderni:["Charles Chaplin Productions", "United Artists"], roma:["Excelsa Film"], viale:["Paramount"], ottoemezzo:["Cineriz"], squalo:["Universal"], shining:["Warner Bros.", "Hawk Films"], releone:["Disney"], mononoke:["Studio Ghibli"], matrix:["Warner Bros.", "Village Roadshow"], shrek:["DreamWorks Animation"], howl:["Studio Ghibli"], parasite:["Barunson E&A", "CJ Entertainment"], eeaao:["A24"], dumbo:["Disney"], alice:["Disney"], lilli:["Disney"], carica101:["Disney"], fantozzi:["Rizzoli Film"], ghostbusters:["Columbia Pictures"], laputa:["Studio Ghibli"], sirenetta:["Disney"], kiki:["Studio Ghibli"], mammaaereo:["20th Century Fox"], aladdin:["Disney"], porco:["Studio Ghibli"], ssj:["Toei Animation"], jumanji:["TriStar Pictures"], nemo:["Pixar", "Disney"], incredibili:["Pixar", "Disney"], madagascar:["DreamWorks Animation"], ratatouille:["Pixar", "Disney"], kungfupanda:["DreamWorks Animation"], ponyo:["Studio Ghibli"], up:["Pixar", "Disney"], toystory3:["Pixar", "Disney"], frozen:["Disney"], battagliadei:["Toei Animation"], dragontrainer2:["DreamWorks Animation"], zootropolis:["Disney"], lalaland:["Lionsgate", "Summit Entertainment"], soul:["Pixar", "Disney"], superhero:["Toei Animation"], barbie:["Warner Bros.", "Mattel Films"]};
const GENRES = [["Animazione",/anima/i],["Fantascienza",/fantascienza/i],["Drammatico",/drammatico/i],["Commedia",/commedia/i],["Horror",/horror/i],["Thriller",/thriller|noir/i],["Avventura",/avventura|fantastico/i],["Azione",/azione|supereroi|gangster/i],["Musical",/musical/i],["Muto",/muto/i],["Kaiju",/kaiju/i]];
const CK = {
  dir: f => f.d.replace(/\s*\(.*?\)/g, "").split(/,\s*/),
  studio: f => STUDIO[f.id] || ["Altro"],
  genre: f => GENRES.filter(([, re]) => re.test(f.g)).map(([n]) => n),
  country: f => f.p.split(/,\s*/),
  format: f => [f.short ? "Cortometraggi" : f.anim ? "Lungometraggi d'animazione" : "Film dal vero"]
};
/* ---------- album a tema: set completi da collezionare ---------- */
// "titolo|anno|id della figurina, se esiste già"
const TEMI = [
 {id:"disney", img:"disney", t:"Disney Classic", s:"Dal 1937, quando Biancaneve dimostrò che un cartone animato poteva reggere un intero film, la Disney ha dato vita a un classico dopo l'altro.", cls:"tdis", list:`§Epoca d'oro^1937–1942^Walt Disney scommette tutto sul primo lungometraggio animato e vince: cinque capolavori che fissano le regole del cinema d'animazione.;Biancaneve e i sette nani|1937|biancaneve;Pinocchio|1940|pinocchio;Fantasia|1940|fantasia;Dumbo|1941|dumbo;Bambi|1942|bambi;§Epoca di guerra^1942–1949^Con la Seconda guerra mondiale mancano soldi e animatori: lo studio realizza film a episodi, corti musicali cuciti insieme.;Saludos Amigos|1942;I tre caballeros|1944;Musica maestro|1946;Bongo e i tre avventurieri|1947;Lo scrigno delle sette perle|1948;Le avventure di Ichabod e Mr. Toad|1949;§Epoca d'argento^1950–1967^Con Cenerentola tornano le grandi fiabe. È l'ultimo periodo seguito da Walt in persona, morto nel 1966 durante Il libro della giungla.;Cenerentola|1950|cenerentola;Alice nel Paese delle Meraviglie|1951|alice;Le avventure di Peter Pan|1953|peterpan;Lilli e il vagabondo|1955|lilli;La bella addormentata nel bosco|1959|bellaaddormentata;La carica dei cento e uno|1961|carica101;La spada nella roccia|1963|spadaroccia;Il libro della giungla|1967|giungla;§Epoca di bronzo^1970–1977^Senza Walt, i suoi animatori storici continuano con storie più piccole e leggere, piene di animali parlanti.;Gli Aristogatti|1970|aristogatti;Robin Hood|1973|robinhood;Le avventure di Winnie the Pooh|1977;Le avventure di Bianca e Bernie|1977|biancabernie;§Medioevo^1981–1988^Il periodo più difficile: pochi incassi, film più cupi e lo studio d'animazione a un passo dalla chiusura.;Red e Toby nemiciamici|1981;Taron e la pentola magica|1985|taron;Basil l'investigatopo|1986|basil;Oliver & Company|1988;§Rinascimento^1989–1999^Con La sirenetta arrivano i musical in stile Broadway: un successo dopo l'altro, fino al trionfo de Il re leone.;La sirenetta|1989|sirenetta;Bianca e Bernie nella terra dei canguri|1990;La bella e la bestia|1991|bellabestia;Aladdin|1992|aladdin;Il re leone|1994|releone;Pocahontas|1995|pocahontas;Il gobbo di Notre Dame|1996|gobbo;Hercules|1997|hercules;Mulan|1998|mulan;Tarzan|1999|tarzan;§Epoca sperimentale^1999–2008^Finita la stagione dei musical, lo studio prova strade nuove, dalla fantascienza alla computer grafica, con risultati alterni.;Fantasia 2000|1999;Dinosauri|2000;Le follie dell'imperatore|2000|follieimperatore;Atlantis – L'impero perduto|2001|atlantis;Lilo & Stitch|2002|lilo;Il pianeta del tesoro|2002;Koda, fratello orso|2003;Mucche alla riscossa|2004;Chicken Little|2005;I Robinson – Una famiglia spaziale|2007;Bolt|2008|bolt;§Revival^2009–2019^Con la Pixar alla guida dello studio tornano le principesse e i grandi successi, fino a Frozen.;La principessa e il ranocchio|2009;Rapunzel|2010|rapunzel;Winnie the Pooh|2011;Ralph Spaccatutto|2012|ralph;Frozen|2013|frozen;Big Hero 6|2014|bighero6;Zootropolis|2016|zootropolis;Oceania|2016|oceania;Ralph spacca Internet|2018;Frozen II|2019;§Nuova epoca^dal 2020^Gli ultimi film, tra storie originali e seguiti dei grandi successi del Revival.;Raya e l'ultimo drago|2021;Encanto|2021|encanto;Strange World|2022;Wish|2023;Oceania 2|2024|oceania2;Zootropolis 2|2025;Hexed|2026`},
 {id:"cortidisney", img:"disneyshort", t:"Cortometraggi Disney", s:"Tutti i corti animati Disney, dal muto a Roger Rabbit, divisi per serie", cls:"tdis", list:`§Silent era;Newman Laugh-O-Grams|1921;Little Red Riding Hood|1922;The Four Musicians of Bremen|1922;Jack and the Beanstalk|1922;Goldie Locks and the Three Bears|1922;Puss in Boots|1922;Jack the Giant Killer|1922;Cinderella|1922;Tommy Tucker's Tooth|1922;Alice's Wonderland|1923;Alice's Day at Sea|1924;Alice's Spooky Adventure|1924;Alice's Wild West Show|1924;Alice's Fishy Story|1924;Alice and the Dog Catcher|1924;Alice the Peacemaker|1924;Alice Gets in Dutch|1924;Alice Hunting in Africa|1924;Alice and the Three Bears|1924;Alice the Piper|1924;Alice Cans the Cannibals|1925;Alice the Toreador|1925;Alice Gets Stung|1925;Alice Solves the Puzzle|1925;Alice's Egg Plant|1925;Alice Loses Out|1925;Alice Gets Stage Struck|1925;Alice Wins the Derby|1925;Alice Picks the Champ|1925;Alice's Tin Pony|1925;Alice Chops the Suey|1925;Alice the Jail Bird|1925;Alice Plays Cupid|1925;Alice Rattled by Rats|1925;Alice in the Jungle|1925;Alice on the Farm|1926;Alice's Balloon Race|1926;Alice's Orphan|1926;Alice's Little Parade|1926;Alice's Mysterious Mystery|1926;Clara Cleans Her Teeth|1926;Alice Charms the Fish|1926;Alice's Monkey Business|1926;Alice in the Wooly West|1926;Alice the Fire Fighter|1926;Alice Cuts the Ice|1926;Alice Helps the Romance|1926;Alice's Spanish Guitar|1926;Alice's Brown Derby|1926;Alice the Lumberjack|1926;Alice the Golf Bug|1927;Alice Foils the Pirates|1927;Alice at the Carnival|1927;Alice at the Rodeo|1927;Alice the Collegiate|1927;Alice in the Alps|1927;Alice's Auto Race|1927;Alice's Circus Daze|1927;Alice's Knaughty Knight|1927;Alice's Three Bad Eggs|1927;Alice's Picnic|1927;Alice's Channel Swim|1927;Alice in the Klondike|1927;Alice's Medicine Show|1927;Alice the Whaler|1927;Alice the Beach Nut|1927;Alice in the Big League|1927;Trolley Troubles|1927;Oh Teacher|1927;The Mechanical Cow|1927;Great Guns!|1927;All Wet|1927;The Ocean Hop|1927;The Banker's Daughter|1927;Empty Socks|1927;Rickety Gin|1927;Harem Scarem|1928;Neck 'n' Neck|1928;The Ole Swimmin' Hole|1928;Africa Before Dark|1928;Rival Romeos|1928;Bright Lights|1928;Sagebrush Sadie|1928;Ride 'Em Plowboy|1928;Ozzie of the Mounted|1928;Hungry Hobos|1928;Oh What a Knight|1928;Poor Papa|1928;The Fox Chase|1928;Tall Timber|1928;Sleigh Bells|1928;High Up|1928;Hot Dogs|1928;The Sky Scrapper|1928;§Mickey Mouse;Steamboat Willie|1928|steamboat;The Gallopin' Gaucho|1928;The Barn Dance|1929;Plane Crazy|1929;The Opry House|1929;When the Cat's Away|1929;The Barnyard Battle|1929;The Plowboy|1929;The Karnival Kid|1929;Mickey's Follies|1929;Mickey's Choo-Choo|1929;The Jazz Fool|1929;Jungle Rhythm|1929;The Haunted House|1929;Wild Waves|1929;Fiddlin' Around|1930;The Barnyard Concert|1930;The Cactus Kid|1930;The Fire Fighters|1930;The Shindig|1930;The Chain Gang|1930;The Gorilla Mystery|1930;The Picnic|1930;Pioneer Days|1930;The Birthday Party|1931;Traffic Troubles|1931;The Castaway|1931;The Moose Hunt|1931;The Delivery Boy|1931;Mickey Steps Out|1931;Blue Rhythm|1931;Fishin' Around|1931;The Barnyard Broadcast|1931;The Beach Party|1931;Mickey Cuts Up|1931;Mickey's Orphans|1931;The Duck Hunt|1932;The Grocery Boy|1932;The Mad Dog|1932;Barnyard Olympics|1932;Mickey's Revue|1932;Musical Farmer|1932;Mickey in Arabia|1932;Mickey's Nightmare|1932;Trader Mickey|1932;The Whoopee Party|1932;Touchdown Mickey|1932;The Wayward Canary|1932;The Klondike Kid|1932;Mickey's Good Deed|1932;Building a Building|1933;The Mad Doctor|1933;Mickey's Pal Pluto|1933;Mickey's Mellerdrammer|1933;Ye Olden Days|1933;The Mail Pilot|1933;Mickey's Mechanical Man|1933;Mickey's Gala Premier|1933;Puppy Love|1933;The Steeplechase|1933;The Pet Store|1933;Giantland|1933;Shanghaied|1934;Camping Out|1934;Playful Pluto|1934;Gulliver Mickey|1934;Mickey's Steam Roller|1934;Orphan's Benefit|1934;Mickey Plays Papa|1934;The Dognapper|1934;Two-Gun Mickey|1934;Mickey's Man Friday|1935;The Band Concert|1935;Mickey's Service Station|1935;Mickey's Kangaroo|1935;Mickey's Garden|1935;Mickey's Fire Brigade|1935;Pluto's Judgement Day|1935;On Ice|1935;Mickey's Polo Team|1936;Orphans' Picnic|1936;Mickey's Grand Opera|1936;Thru the Mirror|1936;Mickey's Rival|1936;Moving Day|1936;Alpine Climbers|1936;Mickey's Circus|1936;Donald and Pluto|1936;Mickey's Elephant|1936;The Worm Turns|1937;Don Donald|1937;Magician Mickey|1937;Moose Hunters|1937;Mickey's Amateurs|1937;Modern Inventions|1937;Hawaiian Holiday|1937;Clock Cleaners|1937;Lonesome Ghosts|1937;Boat Builders|1938;Mickey's Trailer|1938;The Whalers|1938;Mickey's Parrot|1938;Brave Little Tailor|1938;Society Dog Show|1939;Mickey's Surprise Party|1939;The Pointer|1939;Tugboat Mickey|1940;Pluto's Dream House|1940;Mr. Mouse Takes a Trip|1940;The Little Whirlwind|1941;A Gentleman's Gentleman|1941;Canine Caddy|1941;The Nifty Nineties|1941;Orphans' Benefit|1941;Lend a Paw|1941;Mickey's Birthday Party|1942;Symphony Hour|1942;Pluto and the Armadillo|1943;Squatter's Rights|1946;Mickey's Delayed Date|1947;Mickey Down Under|1948;Mickey and the Seal|1948;R'coon Dawg|1951;Pluto's Party|1952;Pluto's Christmas Tree|1952;The Simple Things|1953;Mickey's Christmas Carol|1983;The Prince and the Pauper|1990;Runaway Brain|1995;Get a Horse!|2013;§Silly Symphony;The Skeleton Dance|1929;El Terrible Toreador|1929;Springtime|1929;Hell's Bells|1929;The Merry Dwarfs|1929;Summer|1930;Autumn|1930;Cannibal Capers|1930;Frolicking Fish|1930;Arctic Antics|1930;Night|1930;Midnight in a Toy Shop|1930;Monkey Melodies|1930;Winter|1930;Playful Pan|1930;Birds of a Feather|1931;Mother Goose Melodies|1931;The China Plate|1931;The Busy Beavers|1931;The Cat's Nightmare|1931;Egyptian Melodies|1931;The Clock Shop|1931;The Spider and the Fly|1931;The Fox Hunt|1931;The Ugly Duckling|1931;The Bird Store|1932;The Bears and Bees|1932;Flowers and Trees|1932;Just Dogs|1932;Bugs in Love|1932;King Neptune|1932;Babes in the Woods|1932;Santa's Workshop|1932;Birds in the Spring|1933;Father Noah's Ark|1933;Old King Cole|1933;Lullaby Land|1933;The Pied Piper|1933;The Night Before Christmas|1933;The China Shop|1934;Grasshopper and the Ants|1934;Funny Little Bunnies|1934;The Wise Little Hen|1934;The Flying Mouse|1934;Peculiar Penguins|1934;The Goddess of Spring|1934;The Tortoise and the Hare|1935;The Golden Touch|1935;The Robber Kitten|1935;Water Babies|1935;The Cookie Carnival|1935;Who Killed Cock Robin?|1935;Music Land|1935;Three Orphan Kittens|1935;Cock o' the Walk|1935;Broken Toys|1935;Elmer Elephant|1936;Toby Tortoise Returns|1936;Three Blind Mouseketeers|1936;The Country Cousin|1936;Mother Pluto|1936;More Kittens|1936;Woodland Café|1937;Little Hiawatha|1937;The Old Mill|1937;Moth and the Flame|1938;Wynken, Blynken and Nod|1938;Farmyard Symphony|1938;Merbabies|1938;Mother Goose Goes Hollywood|1938;The Ugly Duckling|1939;§Donald;Donald's Ostrich|1937;Self Control|1938;Donald's Better Self|1938;Donald's Nephews|1938;Good Scouts|1938;Donald's Golf Game|1938;Donald's Lucky Day|1939;The Hockey Champ|1939;Donald's Cousin Gus|1939;Beach Picnic|1939;Sea Scouts|1939;Donald's Penguin|1939;The Autograph Hound|1939;Officer Duck|1939;The Riveter|1940;Donald's Dog Laundry|1940;Mr. Duck Steps Out|1940;Put-Put Troubles|1940;Donald's Vacation|1940;Window Cleaners|1940;Fire Chief|1940;Timber|1941;Golden Eggs|1941;A Good Time for a Dime|1941;Early to Bed|1941;Truant Officer Donald|1941;Old MacDonald Duck|1941;Donald's Camera|1941;Chef Donald|1941;The Village Smithy|1942;The New Spirit|1942;Donald's Snow Fight|1942;Donald Gets Drafted|1942;Donald's Garden|1942;Donald's Gold Mine|1942;The Vanishing Private|1942;Sky Trooper|1942;Bellboy Donald|1942;Der Fuehrer's Face|1943;The Spirit of '43|1943;Donald's Tire Trouble|1943;The Flying Jalopy|1943;Fall Out Fall In|1943;The Old Army Game|1943;Home Defense|1943;Trombone Trouble|1944;Donald Duck and the Gorilla|1944;Contrary Condor|1944;Commando Duck|1944;The Plastics Inventor|1944;Donald's Off Day|1944;The Clock Watcher|1945;The Eyes Have It|1945;Donald's Crime|1945;Duck Pimples|1945;Cured Duck|1945;Old Sequoia|1945;Donald's Double Trouble|1946;Wet Paint|1946;Dumb Bell of the Yukon|1946;Lighthouse Keeping|1946;Straight Shooters|1947;Sleepy Time Donald|1947;Clown of the Jungle|1947;Donald's Dilemma|1947;Bootle Beetle|1947;Wide Open Spaces|1947;Chip an' Dale|1947;Drip Dippy Donald|1948;Daddy Duck|1948;Donald's Dream Voice|1948;The Trial of Donald Duck|1948;Inferior Decorator|1948;Soup's On|1948;Three for Breakfast|1948;Tea for Two Hundred|1948;Donald's Happy Birthday|1949;Sea Salts|1949;Winter Storage|1949;Honey Harvester|1949;All in a Nutshell|1949;The Greener Yard|1949;Slide, Donald, Slide|1949;Toy Tinkers|1949;Lion Around|1950;Crazy Over Daisy|1950;Hook, Lion and Sinker|1950;Trailer Horn|1950;Bee at the Beach|1950;Out on a Limb|1950;Dude Duck|1951;Corn Chips|1951;Test Pilot Donald|1951;Lucky Number|1951;Out of Scale|1951;Bee on Guard|1951;Donald Applecore|1952;Let's Stick Together|1952;Uncle Donald's Ants|1952;Trick or Treat|1952;Don's Fountain of Youth|1953;The New Neighbor|1953;Rugged Bear|1953;Working for Peanuts|1953;Canvas Back Duck|1953;Spare the Rod|1954;Donald's Diary|1954;Dragon Around|1954;Grin and Bear It|1954;The Flying Squirrel|1954;Grand Canyonscope|1954;No Hunting|1955;Bearly Asleep|1955;Beezy Bear|1955;Up a Tree|1955;Chips Ahoy|1956;The Litterbug|1961;D.I.Y. Duck|2024;§Goofy;Goofy and Wilbur|1939;Goofy's Glider|1940;Baggage Buster|1941;The Art of Skiing|1941;The Art of Self Defense|1941;How to Play Baseball|1942;The Olympic Champ|1942;How to Swim|1942;How to Fish|1942;Victory Vehicles|1943;How to Be a Sailor|1944;How to Play Golf|1944;How to Play Football|1944;Tiger Trouble|1945;African Diary|1945;Hockey Homicide|1945;A Knight for a Day|1946;Double Dribble|1946;Foul Hunting|1947;They're Off|1948;The Big Wash|1948;Tennis Racquet|1949;Goofy Gymnastics|1949;Motor Mania|1950;Hold That Pose|1950;Lion Down|1951;Home Made Home|1951;Cold War|1951;Tomorrow We Diet!|1951;Get Rich Quick|1951;Fathers Are People|1951;No Smoking|1951;Father's Lion|1952;Hello Aloha|1952;Teachers Are People|1952;Two-Gun Goofy|1952;Man's Best Friend|1952;Two Weeks Vacation|1952;How to Be a Detective|1952;Father's Day Off|1953;For Whom the Bulls Toil|1953;Father's Week-end|1953;How to Dance|1953;How to Sleep|1953;How to Hook Up Your Home Theater|2007;§Pluto;Pluto's Quin-puplets|1937;Bone Trouble|1940;Pantry Pirate|1940;Pluto's Playmate|1941;Pluto Junior|1942;The Army Mascot|1942;The Sleepwalker|1942;T-Bone for Two|1942;Pluto at the Zoo|1942;Private Pluto|1943;Springtime for Pluto|1944;First Aiders|1944;Dog Watch|1945;Canine Casanova|1945;The Legend of Coyote Rock|1945;Canine Patrol|1945;Pluto's Kid Brother|1946;In Dutch|1946;The Purloined Pup|1946;Pluto's Housewarming|1947;Rescue Dog|1947;Mail Dog|1947;Pluto's Blue Note|1947;Bone Bandit|1948;Pluto's Purchase|1948;Cat Nap Pluto|1948;Pluto's Fledgling|1948;Pueblo Pluto|1949;Pluto's Surprise Package|1949;Pluto's Sweater|1949;Bubble Bee|1949;Sheep Dog|1949;Pluto's Heart Throb|1950;Pluto and the Gopher|1950;Wonder Dog|1950;Primitive Pluto|1950;Puss Cafe|1950;Pests of the West|1950;Food for Feudin'|1950;Camp Dog|1950;Cold Storage|1951;Plutopia|1951;Cold Turkey|1951;§Donald & Goofy;Polar Trappers|1938;The Fox Hunt|1938;Billposters|1940;No Sail|1945;Frank Duck Brings 'Em Back Alive|1946;Crazy with the Heat|1947;§Figaro;Figaro and Cleo|1943;Bath Day|1946;Figaro and Frankie|1947;§Chip 'n' Dale;Chicken in the Rough|1951;Two Chips and a Miss|1952;The Lone Chipmunks|1954;§Three Little Pigs;Three Little Pigs|1933;The Big Bad Wolf|1934;Three Little Wolves|1936;The Practical Pig|1939;§Humphrey the Bear;Hooked Bear|1956;In the Bag|1956;§Roger Rabbit;Tummy Trouble|1989;Roller Coaster Rabbit|1990;Trail Mix-Up|1993`},
 {id:"cortipixar", img:"pixarshort", t:"Cortometraggi Pixar", s:"I corti Pixar: originali, legati ai film, serie e SparkShorts", cls:"tpix", list:`§Cortometraggi originali;The Adventures of André & Wally B.|1984;Luxo Jr.|1986;Red's Dream|1987;Tin Toy|1988;Knick Knack|1989;Geri's Game|1997;For the Birds|2000;Boundin'|2003;One Man Band|2005;Lifted|2006;Presto|2008;Partly Cloudy|2009;Day & Night|2010;La Luna|2011;The Blue Umbrella|2013;Lava|2014;Sanjay's Super Team|2015;Piper|2016;Lou|2017;Bao|2018;Carl's Date|2023;§Legati ai film;Mike's New Car|2002;Exploring the Reef|2003;Jack-Jack Attack|2005;Mr. Incredible and Pals|2005;Mater and the Ghostlight|2006;Your Friend the Rat|2007;BURN-E|2008;Dug's Special Mission|2009;George and A.J.|2009;The Legend of Mor'du|2012;Party Central|2013;Riley's First Date?|2015;Marine Life Interviews|2016;Miss Fritter's Racing Skoool|2017;Dante's Lunch|2017;Auntie Edna|2018;Lamp Life|2020;22 vs. Earth|2021;Ciao Alberto|2021;§Toy Story Toons;Hawaiian Vacation|2011;Small Fry|2011;Partysaurus Rex|2012;§Cars Toons;Rescue Squad Mater|2008;Mater the Greater|2008;El Materdor|2008;Tokyo Mater|2008;Unidentified Flying Mater|2009;Monster Truck Mater|2010;Heavy Metal Mater|2010;Moon Mater|2010;Mater Private Eye|2010;Air Mater|2011;Time Travel Mater|2012;Hiccups|2013;Bugged|2013;Spinning|2013;The Radiator Springs 500½|2014;§SparkShorts;Purl|2019;Smash and Grab|2019;Kitbull|2019;Float|2019;Wind|2019;Loop|2020;Out|2020;Burrow|2020;Twenty Something|2021;Nona|2021;Self|2024;§Pixar Popcorn;To Fitness and Beyond|2021;Unparalleled Parking|2021;Dory Finding|2021;Soul of the City|2021;Fluffy Stuff with Ducky and Bunny: Love|2021;Chore Day the Incredibles Way|2021;A Day in the Life of the Dead|2021;Fluffy Stuff with Ducky and Bunny: Three Heads|2021;Dancing with the Cars|2021;Cookie Num Num|2021`},
 {id:"pixar", img:"pixar", t:"Pixar Animation", s:"Nata come reparto di computer grafica della Lucasfilm e comprata da Steve Jobs nel 1986, nel 1995 firma con Toy Story il primo film interamente in computer grafica.", cls:"tpix", list:`Toy Story|1995|toystory;A Bug's Life|1998|bugslife;Toy Story 2|1999|toystory2;Monsters & Co.|2001|monsters;Alla ricerca di Nemo|2003|nemo;Gli Incredibili|2004|incredibili;Cars|2006|cars;Ratatouille|2007|ratatouille;WALL•E|2008|walle;Up|2009|up;Toy Story 3|2010|toystory3;Cars 2|2011;Ribelle – The Brave|2012;Monsters University|2013;Inside Out|2015|insideout;Il viaggio di Arlo|2015;Alla ricerca di Dory|2016;Cars 3|2017;Coco|2017|coco;Gli Incredibili 2|2018;Toy Story 4|2019;Onward|2020;Soul|2020|soul;Luca|2021|luca;Red|2022|red;Lightyear|2022;Elemental|2023|elemental;Inside Out 2|2024|insideout2;Elio|2025;Hoppers|2026;Toy Story 5|2026`},
 {id:"db", img:"db", t:"Dragon Ball OAV", s:"Tra un arco e l'altro della serie di Akira Toriyama, la Toei portava Goku e compagni al cinema in avventure parallele, con nemici nuovi e battaglie da grande schermo.", cls:"tdb", list:`La leggenda delle sfere del drago|1986;La bella addormentata nel castello dei misteri|1987;Il torneo di Miifan|1988|miifan;Z – La vendetta divina|1989;Z – Il più forte del mondo|1990|dbzforte;Z – La super battaglia|1990;Z – Le origini del mito (special Bardock)|1990|bardock;Z – Il super Saiyan|1991;Z – Il destino dei Saiyan|1991|cooler;Z – Il ritorno di Cooler|1992|coolerritorno;Z – Il diabolico Cyborg 13|1992|android13;Z – Il leggendario Super Saiyan|1993|ssj;Z – La storia di Trunks (special)|1993|trunks;Z – Sfida alla leggenda|1993|bojack;Z – Il secondo avvento|1994;Z – Il guerriero di metallo|1994|biobroly;Z – Il diabolico guerriero degli inferi|1995|dbz;Z – L'eroe del pianeta Conuts|1995|conuts;Il cammino dell'eroe|1996|cammino;GT – 100 anni dopo (special)|1997|gt100;Super – La battaglia degli dei|2013|battagliadei;Super – La resurrezione di 'F'|2015|resurrezionef;Super – Broly|2018|broly;Super – Super Hero|2022|superhero`},
 {id:"ghibli", img:"ghibli", t:"Studio Ghibli", s:"Nato nel 1985 dopo il successo di Nausicaä, lo studio di Miyazaki e Takahata prende il nome dal ghibli, il vento caldo del Sahara.", cls:"tghi", list:`Nausicaä della Valle del vento|1984|nausicaa;Laputa – Castello nel cielo|1986|laputa;Il mio vicino Totoro|1988|totoro;Una tomba per le lucciole|1988|lucciole;Kiki – Consegne a domicilio|1989|kiki;Pioggia di ricordi|1991|pioggia;Porco Rosso|1992|porco;Si sente il mare|1993;Pom Poko|1994|pompoko;I sospiri del mio cuore|1995;Principessa Mononoke|1997|mononoke;I miei vicini Yamada|1999|yamada;La città incantata|2001|spirited;La ricompensa del gatto|2002;Il castello errante di Howl|2004|howl;I racconti di Terramare|2006;Ponyo sulla scogliera|2008|ponyo;Arrietty|2010;La collina dei papaveri|2011;Si alza il vento|2013|sialzailvento;La storia della principessa splendente|2013|kaguya;Quando c'era Marnie|2014;La tartaruga rossa|2016;Earwig e la strega|2020;Il ragazzo e l'airone|2023|airone`},
 {id:"bond", img:"bond", t:"007", s:"Dal 1962 l'agente segreto di Ian Fleming è la saga più lunga del cinema: sei attori, un solo nome, Bond. James Bond.", cls:"tbond", list:`§Sean Connery^1962–1967, 1971^Il primo Bond: ironico, elegante e spietato. Con lui nascono il martini, l'Aston Martin e i nemici della SPECTRE.;Agente 007 – Licenza di uccidere|1962;A 007, dalla Russia con amore|1963;Agente 007 – Missione Goldfinger|1964|goldfinger;Agente 007 – Thunderball (Operazione tuono)|1965;Agente 007 – Si vive solo due volte|1967;Agente 007 – Una cascata di diamanti|1971;§George Lazenby^1969^Un solo film, ma il più romantico e tragico della serie: Bond si sposa.;Agente 007 – Al servizio segreto di Sua Maestà|1969;§Roger Moore^1973–1985^Il Bond più leggero e scherzoso, tra gadget, battute e avventure sempre più spettacolari, fino allo spazio.;Agente 007 – Vivi e lascia morire|1973;Agente 007 – L'uomo dalla pistola d'oro|1974;La spia che mi amava|1977;Moonraker – Operazione spazio|1979;Solo per i tuoi occhi|1981;Octopussy – Operazione piovra|1983;007 – Bersaglio mobile|1985;§Timothy Dalton^1987–1989^Più duro e vicino ai romanzi di Ian Fleming, anticipa il Bond moderno.;007 – Zona pericolo|1987;007 – Vendetta privata|1989;§Pierce Brosnan^1995–2002^Il Bond dopo la Guerra fredda, tra azione e tecnologia, con Judi Dench come nuova M.;GoldenEye|1995;Il domani non muore mai|1997;Il mondo non basta|1999;La morte può attendere|2002;§Daniel Craig^2006–2021^Si riparte dall'inizio: un Bond più fragile e violento, con una storia che continua da un film all'altro.;Casino Royale|2006|casinoroyale;Quantum of Solace|2008;Skyfall|2012;Spectre|2015;No Time to Die|2021;§Fuori dalla serie ufficiale^1967, 1983^Due film su Bond non prodotti dalla Eon: la parodia con David Niven e il ritorno di Sean Connery.;Casino Royale|1967;Mai dire mai|1983`},
 {id:"gojira", img:"godzilla", t:"Godzilla", s:"Nato nel 1954 dalla paura della bomba atomica, il Re dei Mostri attraversa settant'anni di cinema giapponese e americano, diviso nelle sue ere.", cls:"tgod", list:`§Era Shōwa^1954–1975^Nasce dalla paura atomica del dopoguerra, poi Godzilla diventa l'eroe che difende il Giappone dagli altri mostri.;Godzilla|1954|godzilla;Godzilla Raids Again|1955;King Kong vs. Godzilla|1962;Mothra vs. Godzilla|1964;Ghidorah, the Three-Headed Monster|1964;Invasion of Astro-Monster|1965;Ebirah, Horror of the Deep|1966;Son of Godzilla|1967;Destroy All Monsters|1968;All Monsters Attack|1969;Godzilla vs. Hedorah|1971;Godzilla vs. Gigan|1972;Godzilla vs. Megalon|1973;Godzilla vs. Mechagodzilla|1974;Terror of Mechagodzilla|1975;§Era Heisei^1984–1995^Un nuovo inizio che ignora i seguiti degli anni Sessanta e Settanta: una sola storia continua, fino alla morte di Godzilla.;The Return of Godzilla|1984;Godzilla vs. Biollante|1989;Godzilla vs. King Ghidorah|1991;Godzilla vs. Mothra|1992;Godzilla vs. Mechagodzilla II|1993;Godzilla vs. SpaceGodzilla|1994;Godzilla vs. Destoroyah|1995;§Era Millennium^1999–2004^Quasi ogni film riparte dal 1954 e racconta una storia a sé, con un Godzilla diverso ogni volta.;Godzilla 2000: Millennium|1999;Godzilla vs. Megaguirus|2000;Godzilla, Mothra and King Ghidorah|2001;Godzilla Against Mechagodzilla|2002;Godzilla: Tokyo S.O.S.|2003;Godzilla: Final Wars|2004;§Era Reiwa^dal 2016^Shin Godzilla riporta il mostro alle origini, poi arrivano la trilogia animata e i film di Takashi Yamazaki.;Shin Godzilla|2016;Godzilla – Il pianeta dei mostri|2017;Godzilla – Minaccia sulla città|2018;Godzilla – Mangiatore di pianeti|2018;Godzilla Minus One|2023|godzillaminusone;Godzilla Minus Zero|2026;§Godzilla americano^1998^Il primo Godzilla di Hollywood, prodotto dalla TriStar e diretto da Roland Emmerich.;Godzilla|1998;§MonsterVerse^dal 2014^L'universo condiviso della Legendary Pictures, dove Godzilla incrocia la strada di Kong.;Godzilla|2014;Godzilla II – King of the Monsters|2019;Godzilla vs. Kong|2021;Godzilla e Kong – Il nuovo impero|2024`},
 {id:"mcu", img:"mcu", t:"Marvel Cinematic Universe", s:"Dal 2008, con Iron Man, i Marvel Studios costruiscono un universo condiviso in cui ogni film e ogni serie è un tassello di un'unica grande storia.", cls:"tmcu", list:`§Fase 1^2008–2012^Da Iron Man a The Avengers: i Marvel Studios presentano gli eroi uno alla volta e poi li riuniscono per la prima volta.;Iron Man|2008|ironman;L'incredibile Hulk|2008;Iron Man 2|2010;Thor|2011|thor;Captain America – Il primo vendicatore|2011|capamerica;The Avengers|2012|avengers;§Fase 2^2013–2015^Gli Avengers tornano ognuno per conto suo, arrivano i Guardiani della Galassia e Ant-Man, mentre entrano in scena le Gemme dell'Infinito.;Iron Man 3|2013;Thor: The Dark World|2013|thor2;Captain America: The Winter Soldier|2014;Guardiani della Galassia|2014|guardiani;Avengers: Age of Ultron|2015;Ant-Man|2015|antman;§Fase 3^2016–2019^La Saga dell'Infinito arriva al culmine: Thanos, Infinity War ed Endgame chiudono undici anni di storie.;Captain America: Civil War|2016;Doctor Strange|2016;Guardiani della Galassia Vol. 2|2017;Spider-Man: Homecoming|2017|homecoming;Thor: Ragnarok|2017|thor3;Black Panther|2018|blackpanther;Avengers: Infinity War|2018|infinitywar;Ant-Man and the Wasp|2018;Captain Marvel|2019;Avengers: Endgame|2019|endgame;Spider-Man: Far from Home|2019|farfromhome;§Fase 4^2021–2022^Dopo Endgame si apre il Multiverso e arrivano le serie su Disney+, che fanno parte della storia come i film.;WandaVision (serie)|2021;The Falcon and the Winter Soldier (serie)|2021;Loki (serie)|2021;Black Widow|2021;What If...? (serie)|2021;Shang-Chi e la leggenda dei Dieci Anelli|2021;Eternals|2021;Hawkeye (serie)|2021;Spider-Man: No Way Home|2021|nowayhome;Moon Knight (serie)|2022;Doctor Strange nel Multiverso della Follia|2022;Ms. Marvel (serie)|2022;Thor: Love and Thunder|2022|thor4;She-Hulk: Attorney at Law (serie)|2022;Werewolf by Night (special)|2022;Black Panther: Wakanda Forever|2022;Guardiani della Galassia: Holiday Special (special)|2022;§Fase 5^2023–2025^Il Multiverso si allarga e la squadra cambia, tra nuovi eroi e ritorni come Deadpool e Wolverine.;Ant-Man and the Wasp: Quantumania|2023;Guardiani della Galassia Vol. 3|2023;Secret Invasion (serie)|2023;The Marvels|2023;Echo (serie)|2024;Deadpool & Wolverine|2024|deadpoolwolverine;Agatha All Along (serie)|2024;Captain America: Brave New World|2025;Daredevil: Born Again (serie)|2025;Thunderbolts*|2025;Ironheart (serie)|2025;Eyes of Wakanda (serie)|2025;Marvel Zombies (serie)|2025;§Fase 6^dal 2025^Arrivano i Fantastici Quattro e la Saga del Multiverso corre verso Avengers: Doomsday.;I Fantastici Quattro – Gli inizi|2025;Wonder Man (serie)|2026;The Punisher: One Last Kill (special)|2026;Spider-Man: Brand New Day|2026|brandnewday;VisionQuest (serie)|2026;Avengers: Doomsday|2026`},
 {id:"dw", img:"dreamworks", t:"DreamWorks Animation", s:"Nata dalla DreamWorks fondata nel 1994 da Spielberg, Katzenberg e Geffen, sfida la Disney con l'ironia irriverente di Shrek, primo Oscar al film d'animazione.", cls:"tdw", list:`Z la formica|1998|antz;Il principe d'Egitto|1998|principeegitto;La strada per El Dorado|2000;Galline in fuga|2000|galline;Shrek|2001|shrek;Spirit – Cavallo selvaggio|2002|spirit;Sinbad – La leggenda dei sette mari|2003;Shrek 2|2004|shrek2;Shark Tale|2004|sharktale;Madagascar|2005|madagascar;Wallace & Gromit – La maledizione del coniglio mannaro|2005;La gang del bosco|2006;Giù per il tubo|2006;Shrek terzo|2007;Bee Movie|2007;Kung Fu Panda|2008|kungfupanda;Madagascar 2|2008;Mostri contro alieni|2009;Dragon Trainer|2010|dragontrainer;Shrek e vissero felici e contenti|2010;Megamind|2010;Kung Fu Panda 2|2011|kungfupanda2;Il gatto con gli stivali|2011;Madagascar 3 – Ricercati in Europa|2012;Le 5 leggende|2012|5leggende;I Croods|2013;Turbo|2013;Mr. Peabody e Sherman|2014;Dragon Trainer 2|2014|dragontrainer2;I pinguini di Madagascar|2014;Home – A casa|2015;Kung Fu Panda 3|2016|kungfupanda3;Trolls|2016;Baby Boss|2017;Capitan Mutanda|2017;Dragon Trainer – Il mondo nascosto|2019;Il piccolo yeti|2019;Trolls World Tour|2020;I Croods 2 – Una nuova era|2020;Spirit – Il ribelle|2021;Baby Boss 2 – Affari di famiglia|2021;Troppo cattivi|2022|troppocattivi;Il gatto con gli stivali 2 – L'ultimo desiderio|2022|gatto2;Trolls 3 – Tutti insieme|2023;Ruby Gillman – La ragazza con i tentacoli|2023;Kung Fu Panda 4|2024|kungfupanda4;Il robot selvaggio|2024|wildrobot;Dog Man|2025;Troppo cattivi 2|2025|troppocattivi2`}
].map(a => { let sec = null, n = 0; const items = [];
  // "§Nome" apre una sezione del raccoglitore (es. i corti Disney divisi per serie)
  a.list.split(";").forEach(x => { if (x[0] === "§") { sec = x.slice(1); return; } const [t, y, id] = x.split("|"); items.push({n:++n, t, y:+y, f:id ? FILMS.find(f => f.id === id) : null, sec}); sec = null; });
  return {...a, items}; });

/* ---------- cortometraggi: carte SH, bustine a parte nell'edicola, raccoglitori dei corti Pixar e Disney ---------- */
const SHSEC = {Originali:"Cortometraggi originali", Forky:"Forky Asks a Question", Popcorn:"Pixar Popcorn", Muto:"Il periodo muto", "Tre porcellini":"I tre porcellini", "Orso Humphrey":"L'orso Humphrey"};
// corti Disney: carte DS, numerate dopo i 96 Pixar (n continua per gli atlanti corti/atlasK.jpg)
const DSHORTS = `Muto|Newman Laugh-O-Grams||1921
Muto|Cappuccetto Rosso|Little Red Riding Hood|1922
Muto|I musicanti di Brema|The Four Musicians of Bremen|1922
Muto|Jack and the Beanstalk||1922
Muto|Goldie Locks and the Three Bears||1922
Muto|Il gatto con gli stivali|Puss in Boots|1922
Muto|Jack the Giant Killer||1922
Muto|Cenerentola|Cinderella|1922
Muto|Tommy Tucker's Tooth||1922
Muto|Il Paese delle Meraviglie di Alice|Alice's Wonderland|1923
Muto|Alice's Day at Sea||1924
Muto|Alice's Spooky Adventure||1924
Muto|Alice's Wild West Show||1924
Muto|Alice's Fishy Story||1924
Muto|Alice and the Dog Catcher||1924
Muto|Alice the Peacemaker||1924
Muto|Alice Gets in Dutch||1924
Muto|Alice Hunting in Africa||1924
Muto|Alice and the Three Bears||1924
Muto|Alice the Piper||1924
Muto|Alice Cans the Cannibals||1925
Muto|Alice the Toreador||1925
Muto|Alice Gets Stung||1925
Muto|Alice Solves the Puzzle||1925
Muto|Alice's Egg Plant||1925
Muto|Alice Loses Out||1925
Muto|Alice Gets Stage Struck||1925
Muto|Alice Wins the Derby||1925
Muto|Alice Picks the Champ||1925
Muto|Alice's Tin Pony||1925
Muto|Alice Chops the Suey||1925
Muto|Alice the Jail Bird||1925
Muto|Alice Plays Cupid||1925
Muto|Alice Rattled by Rats||1925
Muto|Alice in the Jungle||1925
Muto|Alice on the Farm||1926
Muto|Alice's Balloon Race||1926
Muto|Alice's Orphan||1926
Muto|Alice's Little Parade||1926
Muto|Alice's Mysterious Mystery||1926
Muto|Clara Cleans Her Teeth||1926
Muto|Alice Charms the Fish||1926
Muto|Alice's Monkey Business||1926
Muto|Alice in the Wooly West||1926
Muto|Alice the Fire Fighter||1926
Muto|Alice Cuts the Ice||1926
Muto|Alice Helps the Romance||1926
Muto|Alice's Spanish Guitar||1926
Muto|Alice's Brown Derby||1926
Muto|Alice the Lumberjack||1926
Muto|Alice the Golf Bug||1927
Muto|Alice Foils the Pirates||1927
Muto|Alice at the Carnival||1927
Muto|Alice at the Rodeo||1927
Muto|Alice the Collegiate||1927
Muto|Alice in the Alps||1927
Muto|Alice's Auto Race||1927
Muto|Alice's Circus Daze||1927
Muto|Alice's Knaughty Knight||1927
Muto|Alice's Three Bad Eggs||1927
Muto|Alice's Picnic||1927
Muto|Alice's Channel Swim||1927
Muto|Alice in the Klondike||1927
Muto|Alice's Medicine Show||1927
Muto|Alice the Whaler||1927
Muto|Alice the Beach Nut||1927
Muto|Alice in the Big League||1927
Muto|Trolley Troubles||1927
Muto|Oh Teacher||1927
Muto|The Mechanical Cow||1927
Muto|Great Guns!||1927
Muto|All Wet||1927
Muto|The Ocean Hop||1927
Muto|The Banker's Daughter||1927
Muto|Empty Socks||1927
Muto|Rickety Gin||1927
Muto|Harem Scarem||1928
Muto|Neck 'n' Neck||1928
Muto|The Ole Swimmin' Hole||1928
Muto|Africa Before Dark||1928
Muto|Rival Romeos||1928
Muto|Bright Lights||1928
Muto|Sagebrush Sadie||1928
Muto|Ride 'Em Plowboy||1928
Muto|Ozzie of the Mounted||1928
Muto|Hungry Hobos||1928
Muto|Oh What a Knight||1928
Muto|Poor Papa||1928
Muto|The Fox Chase||1928
Muto|Tall Timber||1928
Muto|Sleigh Bells||1928
Muto|High Up||1928
Muto|Hot Dogs||1928
Muto|The Sky Scrapper||1928
Topolino|Steamboat Willie||1928
Topolino|Topolino gaucho|The Gallopin' Gaucho|1928
Topolino|I due cavalieri di Minni|The Barn Dance|1929
Topolino|L'aereo impazzito|Plane Crazy|1929
Topolino|The Opry House||1929
Topolino|Via il gatto, Topolino balla|When the Cat's Away|1929
Topolino|Topolino contro i gatti|The Barnyard Battle|1929
Topolino|L'aratro di Topolino|The Plowboy|1929
Topolino|The Karnival Kid||1929
Topolino|Le follie di Topolino|Mickey's Follies|1929
Topolino|Il treno di Topolino|Mickey's Choo-Choo|1929
Topolino|Topolino pianista|The Jazz Fool|1929
Topolino|Topolino nella jungla|Jungle Rhythm|1929
Topolino|Topolino e gli spettri|The Haunted House|1929
Topolino|Topolino tra le foche|Wild Waves|1929
Topolino|Topolino violinista|Fiddlin' Around|1930
Topolino|Topolino direttore d'orchestra|The Barnyard Concert|1930
Topolino|Topolino vince il bandito|The Cactus Kid|1930
Topolino|Topolino pompiere|The Fire Fighters|1930
Topolino|Topolino ballerino|The Shindig|1930
Topolino|Fuga dalla prigione|The Chain Gang|1930
Topolino|Topolino e il gorilla|The Gorilla Mystery|1930
Topolino|Il picnic di Topolino|The Picnic|1930
Topolino|Topolino e i pellerossi|Pioneer Days|1930
Topolino|Il compleanno di Topolino|The Birthday Party|1931
Topolino|Topolino autista|Traffic Troubles|1931
Topolino|The Castaway||1931
Topolino|La prima caccia all'alce|The Moose Hunt|1931
Topolino|Il sabato inglese di Topolino|The Delivery Boy|1931
Topolino|Topolino va a passeggio|Mickey Steps Out|1931
Topolino|Rhythm e blues|Blue Rhythm|1931
Topolino|Topolino pescatore di frodo|Fishin' Around|1931
Topolino|Topolino impresario di radiofonia|The Barnyard Broadcast|1931
Topolino|Party sulla spiaggia|The Beach Party|1931
Topolino|Topolino, Minni e la primavera|Mickey Cuts Up|1931
Topolino|Gli orfani di Topolino|Mickey's Orphans|1931
Topolino|Topolino e la caccia all'anatra|The Duck Hunt|1932
Topolino|The Grocery Boy||1932
Topolino|Topolino attento al cane|The Mad Dog|1932
Topolino|Topolino campione olimpionico|Barnyard Olympics|1932
Topolino|La rivista di Topolino|Mickey's Revue|1932
Topolino|Musical Farmer||1932
Topolino|Topolino in Arabia|Mickey in Arabia|1932
Topolino|L'incubo di Topolino|Mickey's Nightmare|1932
Topolino|Trader Mickey||1932
Topolino|Una festa scatenata|The Whoopee Party|1932
Topolino|Topolino campione di football|Touchdown Mickey|1932
Topolino|Canarino impertinente|The Wayward Canary|1932
Topolino|Il ragazzo del Klondike|The Klondike Kid|1932
Topolino|Buon Natale Topolino|Mickey's Good Deed|1932
Topolino|Topolino costruttore|Building a Building|1933
Topolino|Topolino e lo scienziato pazzo|The Mad Doctor|1933
Topolino|Pluto, l'amico di Topolino|Mickey's Pal Pluto|1933
Topolino|La capanna dello zio Tom|Mickey's Mellerdrammer|1933
Topolino|Laggiù nel Medioevo|Ye Olden Days|1933
Topolino|Topolino pilota|The Mail Pilot|1933
Topolino|Topolino e il pugile meccanico|Mickey's Mechanical Man|1933
Topolino|Serata di Gala|Mickey's Gala Premier|1933
Topolino|Il primo amore|Puppy Love|1933
Topolino|Concorso ippico|The Steeplechase|1933
Topolino|Il negozio di animali|The Pet Store|1933
Topolino|Topolino nella terra dei giganti|Giantland|1933
Topolino|Topolino e i pirati|Shanghaied|1934
Topolino|Topolino in vacanza|Camping Out|1934
Topolino|Pluto si diverte|Playful Pluto|1934
Topolino|Topolino nel paese dei nani|Gulliver Mickey|1934
Topolino|Mickey's Steam Roller||1934
Topolino|Spettacolo di beneficenza|Orphan's Benefit|1934
Topolino|Topolino papà|Mickey Plays Papa|1934
Topolino|Il cane rapito|The Dognapper|1934
Topolino|Topolino nel Far West|Two-Gun Mickey|1934
Topolino|Topolino Robinson|Mickey's Man Friday|1935
Topolino|Il concerto bandistico|The Band Concert|1935
Topolino|Stazione di Servizio|Mickey's Service Station|1935
Topolino|Topolino e il canguro|Mickey's Kangaroo|1935
Topolino|Topolino giardiniere|Mickey's Garden|1935
Topolino|La brigata del fuoco|Mickey's Fire Brigade|1935
Topolino|Pluto e il Giorno del Giudizio|Pluto's Judgement Day|1935
Topolino|Pattinare che passione|On Ice|1935
Topolino|La squadra di polo di Topolino|Mickey's Polo Team|1936
Topolino|Picnic per gli Orfanelli|Orphans' Picnic|1936
Topolino|Topolino professore d'orchestra|Mickey's Grand Opera|1936
Topolino|Lo specchio magico|Thru the Mirror|1936
Topolino|Un rivale per Topolino|Mickey's Rival|1936
Topolino|Trasloco|Moving Day|1936
Topolino|Gli alpinisti|Alpine Climbers|1936
Topolino|Il circo di Topolino|Mickey's Circus|1936
Topolino|Paperino e Pluto|Donald and Pluto|1936
Topolino|L'elefante di Topolino|Mickey's Elephant|1936
Topolino|Una pozione combina-guai|The Worm Turns|1937
Topolino|Don Paperino|Don Donald|1937
Topolino|Topolino prestigiatore|Magician Mickey|1937
Topolino|Caccia all'alce|Moose Hunters|1937
Topolino|Dilettanti allo Sbaraglio|Mickey's Amateurs|1937
Topolino|L'uomo meccanico, con Paperino|Modern Inventions|1937
Topolino|Vacanze hawaiane|Hawaiian Holiday|1937
Topolino|L'orologio del campanile|Clock Cleaners|1937
Topolino|Topolino e i fantasmi|Lonesome Ghosts|1937
Topolino|Costruttori di barche|Boat Builders|1938
Topolino|La roulotte di Topolino|Mickey's Trailer|1938
Topolino|A caccia di balene|The Whalers|1938
Topolino|Il pappagallo di Topolino|Mickey's Parrot|1938
Topolino|Il piccolo sarto coraggioso|Brave Little Tailor|1938
Topolino|Eroe pubblico n. 1|Society Dog Show|1939
Topolino|Festa a sorpresa per Topolino|Mickey's Surprise Party|1939
Topolino|Pluto Cane da Punta|The Pointer|1939
Topolino|Topolino lupo di mare|Tugboat Mickey|1940
Topolino|La casa dei sogni di Pluto|Pluto's Dream House|1940
Topolino|Topolino va in vacanza|Mr. Mouse Takes a Trip|1940
Topolino|Il piccolo tifone|The Little Whirlwind|1941
Topolino|Un maggiordomo quasi perfetto|A Gentleman's Gentleman|1941
Topolino|Una talpa dispettosa|Canine Caddy|1941
Topolino|The Nifty Nineties||1941
Topolino|I divi del varietà|Orphans' Benefit|1941
Topolino|Qua la zampa|Lend a Paw|1941
Topolino|La festa di compleanno di Topolino|Mickey's Birthday Party|1942
Topolino|L'ora della sinfonia|Symphony Hour|1942
Topolino|Pluto e l'armadillo|Pluto and the Armadillo|1943
Topolino|Due scoiattoli dispettosi|Squatter's Rights|1946
Topolino|Topolino ritardatario|Mickey's Delayed Date|1947
Topolino|Topolino in Australia|Mickey Down Under|1948
Topolino|Topolino e la foca|Mickey and the Seal|1948
Topolino|L'orsetto lavatore|R'coon Dawg|1951
Topolino|La festa di Pluto|Pluto's Party|1952
Topolino|L'albero di Natale di Pluto|Pluto's Christmas Tree|1952
Topolino|Topolino a pesca|The Simple Things|1953
Topolino|Canto di Natale di Topolino|Mickey's Christmas Carol|1983
Topolino|Il principe e il povero|The Prince and the Pauper|1990
Topolino|Topolino e il cervello in fuga|Runaway Brain|1995
Topolino|Tutti in scena!|Get a Horse!|2013
Silly Symphony|La danza degli scheletri|The Skeleton Dance|1929
Silly Symphony|Toreador senza paura|El Terrible Toreador|1929
Silly Symphony|Quando torna primavera|Springtime|1929
Silly Symphony|La caverna dei diavoli|Hell's Bells|1929
Silly Symphony|Folletti in vacanza|The Merry Dwarfs|1929
Silly Symphony|Danza delle api|Summer|1930
Silly Symphony|Scoiattoli e corvi|Autumn|1930
Silly Symphony|Il leone e i cannibali|Cannibal Capers|1930
Silly Symphony|Oceano in festa|Frolicking Fish|1930
Silly Symphony|Si balla al Polo Nord|Arctic Antics|1930
Silly Symphony|Notte d'incubo|Night|1930
Silly Symphony|La befana del ragno|Midnight in a Toy Shop|1930
Silly Symphony|Il flirt delle scimmie|Monkey Melodies|1930
Silly Symphony|Inverno|Winter|1930
Silly Symphony|Il dio Pan|Playful Pan|1930
Silly Symphony|Squadriglia eroica|Birds of a Feather|1931
Silly Symphony|Alla corte di re Bum-bum|Mother Goose Melodies|1931
Silly Symphony|Porcellane che vivono|The China Plate|1931
Silly Symphony|Castorino senza paura|The Busy Beavers|1931
Silly Symphony|Guerra al micio|The Cat's Nightmare|1931
Silly Symphony|Il mistero della Sfinge|Egyptian Melodies|1931
Silly Symphony|La bottega dell'orologiaio|The Clock Shop|1931
Silly Symphony|The Spider and the Fly||1931
Silly Symphony|Caccia alla volpe|The Fox Hunt|1931
Silly Symphony|L'anitroccolo eroico|The Ugly Duckling|1931
Silly Symphony|The Bird Store||1932
Silly Symphony|Gli orsi e le api|The Bears and Bees|1932
Silly Symphony|Fiori e alberi|Flowers and Trees|1932
Silly Symphony|Solo cani|Just Dogs|1932
Silly Symphony|Bugs in Love||1932
Silly Symphony|Re Nettuno|King Neptune|1932
Silly Symphony|Nel paese delle fate|Babes in the Woods|1932
Silly Symphony|Papà Natale|Santa's Workshop|1932
Silly Symphony|La primavera|Birds in the Spring|1933
Silly Symphony|L'arca di Noè|Father Noah's Ark|1933
Silly Symphony|Nel regno della felicità|Old King Cole|1933
Silly Symphony|Ninna nanna|Lullaby Land|1933
Silly Symphony|Il pifferaio magico|The Pied Piper|1933
Silly Symphony|La notte di Natale|The Night Before Christmas|1933
Silly Symphony|Il negozio di porcellane|The China Shop|1934
Silly Symphony|La cicala e la formica|Grasshopper and the Ants|1934
Silly Symphony|I coniglietti buffi|Funny Little Bunnies|1934
Silly Symphony|La gallinella saggia|The Wise Little Hen|1934
Silly Symphony|Il Topo Volante|The Flying Mouse|1934
Silly Symphony|Pinguini innamorati|Peculiar Penguins|1934
Silly Symphony|La dea della primavera|The Goddess of Spring|1934
Silly Symphony|La lepre e la tartaruga|The Tortoise and the Hare|1935
Silly Symphony|Re Mida|The Golden Touch|1935
Silly Symphony|Il gattino brigante|The Robber Kitten|1935
Silly Symphony|Water Babies||1935
Silly Symphony|Carnevalesca|The Cookie Carnival|1935
Silly Symphony|Chi ha ucciso Cock Robin?|Who Killed Cock Robin?|1935
Silly Symphony|L'isola del jazz|Music Land|1935
Silly Symphony|I tre orfanelli|Three Orphan Kittens|1935
Silly Symphony|Gallo in passeggiata|Cock o' the Walk|1935
Silly Symphony|Giocattoli rotti|Broken Toys|1935
Silly Symphony|Elefante infelice|Elmer Elephant|1936
Silly Symphony|Il ritorno di Toby Tartaruga|Toby Tortoise Returns|1936
Silly Symphony|I tre moschettieri ciechi|Three Blind Mouseketeers|1936
Silly Symphony|Il cugino di campagna|The Country Cousin|1936
Silly Symphony|Pluto fra i pulcini|Mother Pluto|1936
Silly Symphony|Gattini in festa|More Kittens|1936
Silly Symphony|Rumba|Woodland Café|1937
Silly Symphony|Il piccolo Hiawatha|Little Hiawatha|1937
Silly Symphony|Il vecchio mulino|The Old Mill|1937
Silly Symphony|La falena e la fiamma|Moth and the Flame|1938
Silly Symphony|I pescatori di stelle|Wynken, Blynken and Nod|1938
Silly Symphony|Sinfonia della fattoria|Farmyard Symphony|1938
Silly Symphony|Sirenette in festa|Merbabies|1938
Silly Symphony|Tra le stelle di Hollywood|Mother Goose Goes Hollywood|1938
Silly Symphony|Il brutto anatroccolo|The Ugly Duckling|1939
Paperino|Paperino e lo struzzo|Donald's Ostrich|1937
Paperino|Self control|Self Control|1938
Paperino|Paperino e il diavolo|Donald's Better Self|1938
Paperino|I nipoti di Paperino|Donald's Nephews|1938
Paperino|Paperino e le Giovani Marmotte|Good Scouts|1938
Paperino|Una partita a golf|Donald's Golf Game|1938
Paperino|Il giorno fortunato di Paperino|Donald's Lucky Day|1939
Paperino|Hockey sul ghiaccio|The Hockey Champ|1939
Paperino|Il cugino di Paperino|Donald's Cousin Gus|1939
Paperino|Picnic sulla spiaggia|Beach Picnic|1939
Paperino|Capitan Paperino|Sea Scouts|1939
Paperino|Il pinguino di Paperino|Donald's Penguin|1939
Paperino|Paperino a caccia di autografi|The Autograph Hound|1939
Paperino|Paperino poliziotto|Officer Duck|1939
Paperino|Paperino rivettatore|The Riveter|1940
Paperino|Paperino e il lavaggio per cani|Donald's Dog Laundry|1940
Paperino|Paperino e l'appuntamento|Mr. Duck Steps Out|1940
Paperino|Problemi al motore|Put-Put Troubles|1940
Paperino|Le vacanze di Paperino|Donald's Vacation|1940
Paperino|I lavavetri|Window Cleaners|1940
Paperino|Il capo dei pompieri|Fire Chief|1940
Paperino|Paperino boscaiolo|Timber|1941
Paperino|Paperino e le uova d'oro|Golden Eggs|1941
Paperino|Paperino e la galleria del soldino|A Good Time for a Dime|1941
Paperino|Sogni d'oro Paperino|Early to Bed|1941
Paperino|Paperino acchiappasomari|Truant Officer Donald|1941
Paperino|Nella vecchia fattoria|Old MacDonald Duck|1941
Paperino|Paperino e la Fotografia|Donald's Camera|1941
Paperino|Disastri in cucina|Chef Donald|1941
Paperino|Paperino fabbro del villaggio|The Village Smithy|1942
Paperino|The New Spirit||1942
Paperino|Paperino e le palle di neve|Donald's Snow Fight|1942
Paperino|Paperino sotto le armi|Donald Gets Drafted|1942
Paperino|Il giardino di Paperino|Donald's Garden|1942
Paperino|La miniera d'oro di Paperino|Donald's Gold Mine|1942
Paperino|Segreto svanito|The Vanishing Private|1942
Paperino|Paperino paracadutista|Sky Trooper|1942
Paperino|Paperino fattorino|Bellboy Donald|1942
Paperino|Der Fuehrer's Face||1943
Paperino|The Spirit of '43||1943
Paperino|Paperino e la gomma bucata|Donald's Tire Trouble|1943
Paperino|Il macinino volante|The Flying Jalopy|1943
Paperino|Fall Out Fall In||1943
Paperino|Vecchio gioco delle armi|The Old Army Game|1943
Paperino|Paperino ammiraglio|Home Defense|1943
Paperino|Guai al trombone|Trombone Trouble|1944
Paperino|Paperino e il gorilla|Donald Duck and the Gorilla|1944
Paperino|Un condor per amico|Contrary Condor|1944
Paperino|Commando Duck||1944
Paperino|Paperino inventore|The Plastics Inventor|1944
Paperino|Una giornata sbagliata|Donald's Off Day|1944
Paperino|Una lunga giornata di lavoro|The Clock Watcher|1945
Paperino|Paperino ipnotizzatore|The Eyes Have It|1945
Paperino|Il reato di Paperino|Donald's Crime|1945
Paperino|I brividi della lettura|Duck Pimples|1945
Paperino|Paperino e la pazienza|Cured Duck|1945
Paperino|Paperino e la sequoia|Old Sequoia|1945
Paperino|Il sosia di Paperino|Donald's Double Trouble|1946
Paperino|Vernice fresca|Wet Paint|1946
Paperino|Un regalo per Paperina|Dumb Bell of the Yukon|1946
Paperino|Paperino guardiano del faro|Lighthouse Keeping|1946
Paperino|Tiro al bersaglio|Straight Shooters|1947
Paperino|Paperino sonnambulo|Sleepy Time Donald|1947
Paperino|Il clown della giungla|Clown of the Jungle|1947
Paperino|Il dilemma di Paperino|Donald's Dilemma|1947
Paperino|Paperino collezionista d'insetti|Bootle Beetle|1947
Paperino|Riposo, dolce riposo|Wide Open Spaces|1947
Paperino|Cip & Ciop|Chip an' Dale|1947
Paperino|Paperino e la goccia|Drip Dippy Donald|1948
Paperino|Professione Papà|Daddy Duck|1948
Paperino|La voce magica di Paperino|Donald's Dream Voice|1948
Paperino|Paperino in tribunale|The Trial of Donald Duck|1948
Paperino|Paperino pittore|Inferior Decorator|1948
Paperino|Tutti a tavola|Soup's On|1948
Paperino|Colazione per tre|Three for Breakfast|1948
Paperino|Picnic con le formiche|Tea for Two Hundred|1948
Paperino|Paperino compie gli anni|Donald's Happy Birthday|1949
Paperino|Una pesca acrobatica|Sea Salts|1949
Paperino|Provviste per l'inverno|Winter Storage|1949
Paperino|Paperino e il miele della discordia|Honey Harvester|1949
Paperino|Tutto in un guscio di noce|All in a Nutshell|1949
Paperino|Il recinto verde|The Greener Yard|1949
Paperino|Musica e baseball|Slide, Donald, Slide|1949
Paperino|Paperino ancora nei guai|Toy Tinkers|1949
Paperino|Il leone goloso|Lion Around|1950
Paperino|Pazzo per Paperina|Crazy Over Daisy|1950
Paperino|Paperino, i leoni la pesca|Hook, Lion and Sinker|1950
Paperino|Paperino e la roulotte|Trailer Horn|1950
Paperino|Ape dispettosa|Bee at the Beach|1950
Paperino|Lassù tra i rami|Out on a Limb|1950
Paperino|Paperino e il cavallo|Dude Duck|1951
Paperino|La guerra dei popcorn|Corn Chips|1951
Paperino|Paperino istruttore di volo|Test Pilot Donald|1951
Paperino|Il numero fortunato|Lucky Number|1951
Paperino|Fuori misura|Out of Scale|1951
Paperino|Ape di guardia|Bee on Guard|1951
Paperino|Il torsolo di mela di Paperino|Donald Applecore|1952
Paperino|Paperino e il socio in affari|Let's Stick Together|1952
Paperino|Paperino e le formiche|Uncle Donald's Ants|1952
Paperino|La notte di Halloween|Trick or Treat|1952
Paperino|Paperino e la fonte della giovinezza|Don's Fountain of Youth|1953
Paperino|Il nuovo vicino|The New Neighbor|1953
Paperino|Paperino a caccia|Rugged Bear|1953
Paperino|Noccioline a volontà|Working for Peanuts|1953
Paperino|Il grande scontro|Canvas Back Duck|1953
Paperino|Paperino e la psicologia infantile|Spare the Rod|1954
Paperino|Il diario di Paperino|Donald's Diary|1954
Paperino|Il drago e i paladini|Dragon Around|1954
Paperino|Operazione prosciutto|Grin and Bear It|1954
Paperino|Lo scoiattolo goloso|The Flying Squirrel|1954
Paperino|Gita al Grand Canyon|Grand Canyonscope|1954
Paperino|La stagione della caccia|No Hunting|1955
Paperino|Paperino, l'inverno e gli orsi|Bearly Asleep|1955
Paperino|L'orso goloso|Beezy Bear|1955
Paperino|In cima all'albero|Up a Tree|1955
Paperino|Due scoiattoli in barca|Chips Ahoy|1956
Paperino|Paperino e l'ecologia|The Litterbug|1961
Paperino|D.I.Y. Duck||2024
Pippo|Pippo e Wilbur|Goofy and Wilbur|1939
Pippo|Pippo e l'aliante|Goofy's Glider|1940
Pippo|Problemi di bagaglio|Baggage Buster|1941
Pippo|L'arte di sciare|The Art of Skiing|1941
Pippo|L'arte dell'autodifesa|The Art of Self Defense|1941
Pippo|Come giocare a baseball|How to Play Baseball|1942
Pippo|Il campione olimpico|The Olympic Champ|1942
Pippo|Impariamo a nuotare|How to Swim|1942
Pippo|Pippo e la pesca|How to Fish|1942
Pippo|I mezzi per vincere|Victory Vehicles|1943
Pippo|Pippo marinaio|How to Be a Sailor|1944
Pippo|Lezioni di golf|How to Play Golf|1944
Pippo|Il gioco del football|How to Play Football|1944
Pippo|Caccia alla tigre|Tiger Trouble|1945
Pippo|Caccia grossa|African Diary|1945
Pippo|Partita al massacro|Hockey Homicide|1945
Pippo|Cavaliere per un giorno|A Knight for a Day|1946
Pippo|Pippo e la partita di basket|Double Dribble|1946
Pippo|Caccia all'anatra|Foul Hunting|1947
Pippo|All'ippodromo|They're Off|1948
Pippo|Lavaggio difficile|The Big Wash|1948
Pippo|Partita a tennis|Tennis Racquet|1949
Pippo|Le esercitazioni di Pippo|Goofy Gymnastics|1949
Pippo|Motormania|Motor Mania|1950
Pippo|Pronti per la foto|Hold That Pose|1950
Pippo|Pippo e il leone|Lion Down|1951
Pippo|Casa dolce casa|Home Made Home|1951
Pippo|Attenti al raffreddore|Cold War|1951
Pippo|Domani a dieta!|Tomorrow We Diet!|1951
Pippo|La fortuna viene e va|Get Rich Quick|1951
Pippo|Il mestiere di papà|Fathers Are People|1951
Pippo|Vietato Fumare|No Smoking|1951
Pippo|Pippo e il leone|Father's Lion|1952
Pippo|Hello Aloha||1952
Pippo|Andiamo a scuola|Teachers Are People|1952
Pippo|Pippo pistolero|Two-Gun Goofy|1952
Pippo|Il migliore amico dell'uomo|Man's Best Friend|1952
Pippo|Una bella vacanza|Two Weeks Vacation|1952
Pippo|Pippo superdetective|How to Be a Detective|1952
Pippo|Un papà tuttofare|Father's Day Off|1953
Pippo|Pippo torero|For Whom the Bulls Toil|1953
Pippo|Un weekend con papà|Father's Week-end|1953
Pippo|Pippo e il ballo|How to Dance|1953
Pippo|Pippo e il dormire|How to Sleep|1953
Pippo|Pippo e l'Home Theater|How to Hook Up Your Home Theater|2007
Pluto|La famiglia Pluto|Pluto's Quin-puplets|1937
Pluto|Un problema di ossi|Bone Trouble|1940
Pluto|Pluto e l'arrosto|Pantry Pirate|1940
Pluto|Il compagno di giochi di Pluto|Pluto's Playmate|1941
Pluto|Il Piccolo Pluto|Pluto Junior|1942
Pluto|La mascotte dell'esercito|The Army Mascot|1942
Pluto|Pluto sonnambulo|The Sleepwalker|1942
Pluto|Un osso per due|T-Bone for Two|1942
Pluto|Pluto allo zoo|Pluto at the Zoo|1942
Pluto|La recluta Pluto|Private Pluto|1943
Pluto|Pluto e la primavera|Springtime for Pluto|1944
Pluto|Pronto Soccorso|First Aiders|1944
Pluto|Pluto marinaio|Dog Watch|1945
Pluto|Pluto il casanova|Canine Casanova|1945
Pluto|La leggenda della Roccia del Coyote|The Legend of Coyote Rock|1945
Pluto|Pluto babysitter|Canine Patrol|1945
Pluto|Il fratellino di Pluto|Pluto's Kid Brother|1946
Pluto|Pluto salva la città|In Dutch|1946
Pluto|Il cucciolo rapito|The Purloined Pup|1946
Pluto|Pluto trova un amico|Pluto's Housewarming|1947
Pluto|Cane da salvataggio|Rescue Dog|1947
Pluto|Pluto postino|Mail Dog|1947
Pluto|Pluto canterino|Pluto's Blue Note|1947
Pluto|Tutto per un osso|Bone Bandit|1948
Pluto|Missione salsiccia|Pluto's Purchase|1948
Pluto|Il sonnellino di Pluto|Cat Nap Pluto|1948
Pluto|Pluto istruttore di volo|Pluto's Fledgling|1948
Pluto|Gita al pueblo|Pueblo Pluto|1949
Pluto|Pacchetto a sorpresa|Pluto's Surprise Package|1949
Pluto|Il maglione di Pluto|Pluto's Sweater|1949
Pluto|La gomma coi botti|Bubble Bee|1949
Pluto|Il cane da pastore|Sheep Dog|1949
Pluto|Le pene d'amore di Pluto|Pluto's Heart Throb|1950
Pluto|Pluto e la talpa|Pluto and the Gopher|1950
Pluto|Super Pluto|Wonder Dog|1950
Pluto|Pluto e l'istinto primitivo|Primitive Pluto|1950
Pluto|Gatti in agguato|Puss Cafe|1950
Pluto|Che pesti quei coyote|Pests of the West|1950
Pluto|Un motivo per bisticciare|Food for Feudin'|1950
Pluto|Pluto al campeggio|Camp Dog|1950
Pluto|Cold Storage||1951
Pluto|Plutopia||1951
Pluto|Il tacchino conteso|Cold Turkey|1951
Paperino e Pippo|Caccia al polo|Polar Trappers|1938
Paperino e Pippo|Caccia alla volpe|The Fox Hunt|1938
Paperino e Pippo|Professione attacchino|Billposters|1940
Paperino e Pippo|Una gita in barca|No Sail|1945
Paperino e Pippo|Tarzan Pippo|Frank Duck Brings 'Em Back Alive|1946
Paperino e Pippo|Paperino e Pippo nel deserto dei miraggi|Crazy with the Heat|1947
Figaro|Figaro e Cleo|Figaro and Cleo|1943
Figaro|Il giorno del bagno|Bath Day|1946
Figaro|Figaro e Frankie|Figaro and Frankie|1947
Cip e Ciop|Cip & Ciop e il pulcino|Chicken in the Rough|1951
Cip e Ciop|Due scoiattoli e una miss|Two Chips and a Miss|1952
Cip e Ciop|Il bandito dell'albero solitario|The Lone Chipmunks|1954
Tre porcellini|I tre porcellini|Three Little Pigs|1933
Tre porcellini|Cappuccetto Rosso|The Big Bad Wolf|1934
Tre porcellini|I tre lupetti|Three Little Wolves|1936
Tre porcellini|Jimmy porcellino inventore|The Practical Pig|1939
Orso Humphrey|L'orso pescatore|Hooked Bear|1956
Orso Humphrey|Ripuliamo il Parco|In the Bag|1956
Roger Rabbit|Una grossa indigestione|Tummy Trouble|1989
Roger Rabbit|Le montagne russe|Roller Coaster Rabbit|1990
Roger Rabbit|Curve pericolose|Trail Mix-Up|1993`.split("\n").map((r, i) => { const [sec, t, o, y] = r.split("|"); return {id:"ds" + (i + 1), n:97 + i, k:i + 1, pf:"DS", sec, t, o:o || t, y:+y, st:"Disney"}; });
const SHORTS = `Originali|Le avventure di André & Wally B.|The Adventures of André & Wally B.|1984
Originali|Luxo Junior|Luxo Jr.|1986
Originali|Il sogno di Red|Red's Dream|1987
Originali|Tin Toy||1988
Originali|Knick Knack||1989
Originali|La partita di Geri|Geri's Game|1997
Originali|Pennuti spennati|For the Birds|2000
Originali|L'agnello rimbalzello|Boundin'|2003
Originali|One Man Band||2005
Originali|Stu - Anche un alieno può sbagliare|Lifted|2006
Originali|Presto||2008
Originali|Parzialmente nuvoloso|Partly Cloudy|2009
Originali|Quando il giorno incontra la notte|Day & Night|2010
Originali|La luna|La Luna|2011
Originali|L'ombrello blu|The Blue Umbrella|2013
Originali|Lava||2014
Originali|Il super team di Sanjay|Sanjay's Super Team|2015
Originali|Piper||2016
Originali|Lou||2017
Originali|Bao||2018
Originali|L'appuntamento di Carl|Carl's Date|2023
Legati ai film|La nuova macchina di Mike|Mike's New Car|2002
Legati ai film|Exploring the Reef||2003
Legati ai film|L'attacco di Jack-Jack|Jack-Jack Attack|2005
Legati ai film|Le avventure di Mr. Incredibile|Mr. Incredible and Pals|2005
Legati ai film|Carl Attrezzi e la luce fantasma|Mater and the Ghostlight|2006
Legati ai film|Il tuo amico topo|Your Friend the Rat|2007
Legati ai film|BURN·E|BURN-E|2008
Legati ai film|La missione speciale di Dug|Dug's Special Mission|2009
Legati ai film|George & A.J.|George and A.J.|2009
Legati ai film|La leggenda di Mor'du|The Legend of Mor'du|2012
Legati ai film|Centro feste|Party Central|2013
Legati ai film|Il primo appuntamento di Riley|Riley's First Date?|2015
Legati ai film|Alla ricerca di Dory - Interviste al Parco Oceanografico|Marine Life Interviews|2016
Legati ai film|La scuooola per piloti di Miss Fritter|Miss Fritter's Racing Skoool|2017
Legati ai film|Il pranzo di Dante - Un breve racconto|Dante's Lunch|2017
Legati ai film|Zietta Edna|Auntie Edna|2018
Legati ai film|Vita da lampada|Lamp Life|2020
Legati ai film|22 contro la Terra|22 vs. Earth|2021
Legati ai film|Ciao Alberto||2021
Special TV|Toy Story of Terror!||2013
Special TV|Toy Story: Tutto un altro mondo|Toy Story That Time Forgot|2014
Toy Story Toons|Vacanze hawaiane|Hawaiian Vacation|2011
Toy Story Toons|Buzz a sorpresa|Small Fry|2011
Toy Story Toons|Non c'è festa senza Rex|Partysaurus Rex|2012
Cars Toons|Cricchetto pompiere provetto|Rescue Squad Mater|2008
Cars Toons|Cricchetto audace d'impatto|Mater the Greater|2008
Cars Toons|Cricchetto torero perfetto|El Materdor|2008
Cars Toons|Cricchetto ninja-carro nervosetto|Tokyo Mater|2008
Cars Toons|Cricchetto U.F.O.|Unidentified Flying Mater|2009
Cars Toons|Cricchetto Monster Truck|Monster Truck Mater|2010
Cars Toons|Cricchetto Heavy Metal|Heavy Metal Mater|2010
Cars Toons|Cricchetto astronauta provetto|Moon Mater|2010
Cars Toons|Cricchetto investigatore furbetto|Mater Private Eye|2010
Cars Toons|Cricchetto pilota con brevetto|Air Mater|2011
Cars Toons|Cricchetto e la macchina del tempo|Time Travel Mater|2012
Cars Toons|Singhiozzo|Hiccups|2013
Cars Toons|Infastidito|Bugged|2013
Cars Toons|Un giocoliere da strapazzo|Spinning|2013
Cars Toons|Le 500 miglia e mezzo di Radiator Springs|The Radiator Springs 500½|2014
SparkShorts|Purl||2019
SparkShorts|Smash and Grab||2019
SparkShorts|Kitbull||2019
SparkShorts|Float||2019
SparkShorts|Wind||2019
SparkShorts|Loop||2020
SparkShorts|Out||2020
SparkShorts|La tana|Burrow|2020
SparkShorts|Vent'anni|Twenty Something|2021
SparkShorts|Nona||2021
SparkShorts|Self||2024
Forky|Che cosa sono i soldi?|What Is Money?|2019
Forky|Che cos'è un amico?|What Is a Friend?|2019
Forky|Che cos'è il tempo?|What Is Time?|2019
Forky|Che cos'è l'arte?|What Is Art?|2019
Forky|Che cos'è l'amore?|What Is Love?|2019
Forky|Che cos'è un leader?|What Is a Leader?|2019
Forky|Che cos'è un computer?|What Is a Computer?|2019
Forky|Che cos'è un animale domestico?|What Is a Pet?|2019
Forky|Che cos'è il formaggio?|What Is Cheese?|2020
Forky|Che cos'è la lettura?|What Is Reading?|2020
Popcorn|Verso il fitness e oltre|To Fitness and Beyond|2021
Popcorn|Parcheggio|Unparalleled Parking|2021
Popcorn|Le scoperte di Dory|Dory Finding|2021
Popcorn|Il Soul della città|Soul of the City|2021
Popcorn|Parlando di fuffa con Ducky & Bunny|Fluffy Stuff with Ducky and Bunny: Love|2021
Popcorn|Faccende di casa con Gli Incredibili|Chore Day the Incredibles Way|2021
Popcorn|Una giornata da defunto|A Day in the Life of the Dead|2021
Popcorn|Parlando di fuffa con Ducky & Bunny: Le tre teste|Fluffy Stuff with Ducky and Bunny: Three Heads|2021
Popcorn|Ballando con le ruote|Dancing with the Cars|2021
Popcorn|Biscotto Gnam Gnam|Cookie Num Num|2021
Dug Days|Scoiattolo!|Squirrel!|2021
Dug Days|Cuccioli|Puppies|2021
Dug Days|L'odore|Smell|2021
Dug Days|Fuochi d'artificio|Fireworks|2021
Dug Days|Scienza|Science|2021`.split("\n").map((r, i) => { const [sec, t, o, y] = r.split("|"); return {id:"sh" + (i + 1), n:i + 1, k:i + 1, pf:"SH", sec, t, o:o || t, y:+y, st:"Pixar", img:`corti/sh${String(i + 1).padStart(2, "0")}.jpg`}; }).concat(DSHORTS);
// retri scritti finora (gli altri mostrano solo la scheda tecnica)
const SHBACK = {
 13:{reg:"Teddy Newton", con:"Toy Story 3", premi:"Candidatura all'Oscar", why:"Due personaggi disegnati a mano che sono finestre su un mondo in computer grafica: il corto Pixar che mescola il 2D e il 3D.",
  ctx:"Giorno e Notte si incontrano e all'inizio si guardano con sospetto: dentro il corpo di ognuno si vede il proprio paesaggio, luminoso o notturno, che cambia con il suo umore. Poi scoprono che ciascuno contiene cose belle che l'altro non ha mai visto. Teddy Newton costruisce tutto su un'idea semplice: le sagome sono animate in modo tradizionale, mentre l'interno è un ambiente in 3D che si muove con loro. A metà del corto si sente una registrazione del filosofo Wayne Dyer sulla paura di ciò che non si conosce, il vero tema del film. La musica è di Michael Giacchino."}
};
const SHS = {found:new Set(), placed:new Set(), opened:new Set()};
try { const o = JSON.parse(localStorage.getItem("albumfilm.corti") || "{}"); Object.keys(SHS).forEach(k => (o[k] || []).forEach(x => SHS[k].add(x))); } catch(e) {}
const saveSH = () => { try { localStorage.setItem("albumfilm.corti", JSON.stringify(Object.fromEntries(Object.entries(SHS).map(([k, v]) => [k, [...v]])))); } catch(e) {} };
const shById = id => SHORTS.find(s => s.id === id);
// 32 bustine da 3 carte, mescolate sempre nello stesso modo
const shMix = (list, seed) => { const a = list.slice(); let s = seed; const rnd = () => (s = (s*9301 + 49297) % 233280) / 233280;
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd()*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  const p = []; for (let i = 0; i < a.length; i += 3) p.push(a.slice(i, i + 3)); return p; };
const SHPACKS = shMix(SHORTS.filter(s => s.st === "Pixar"), 11).concat(shMix(DSHORTS, 23));
// corti Pixar e Disney messi da parte: dati, carte e atlanti restano nel codice, basta CORTI_ON = true per riattivarli
const CORTI_ON = false;
const shPacks = () => CORTI_ON ? SHPACKS.map((p, i) => i).filter(i => !SHS.opened.has(i)) : [];
{ const cp = TEMI.find(a => a.id === "cortipixar"); if (cp) { cp.sh = true; cp.s = "Tutti i corti Pixar: originali, legati ai film, special, serie e SparkShorts";
  const px = SHORTS.filter(s => s.st === "Pixar"); cp.items = px.map((s, i) => ({n:s.k, t:s.t, y:s.y, f:null, shc:s, sec:i && px[i - 1].sec === s.sec ? null : (SHSEC[s.sec] || s.sec)})); } }
{ const cd = TEMI.find(a => a.id === "cortidisney"); if (cd) { cd.sh = true;
  cd.items = DSHORTS.map((s, i) => ({n:s.k, t:s.t, y:s.y, f:null, shc:s, sec:i && DSHORTS[i - 1].sec === s.sec ? null : (SHSEC[s.sec] || s.sec)})); } }
const shPos = s => { const q = Math.floor((s.n - 1) / 96), j = (s.n - 1) % 96; return `${q ? `background-image:url('corti/atlas${q}.jpg');` : ""}background-position:${((j % 12) / 11 * 100).toFixed(3)}% ${(Math.floor(j / 12) / 7 * 100).toFixed(3)}%`; };
const shCard = s => `<div class="shc"><div class="shin"><div class="shtop"><span class="shno">${s.pf} ${s.k}</span><span class="shsec">${esc(s.sec)}</span></div><div class="shpic"><i class="shsp" style="${shPos(s)}"></i></div><div class="shcap"><b>${esc(s.t)}</b>${s.o !== s.t ? `<i>${esc(s.o)}</i>` : ""}<span class="shy">${s.st} · ${s.y}</span></div></div></div>`;
const shBack = s => { const b = SHBACK[s.n] || {};
  return `<div class="shc"><div class="shin"><div class="shtop"><span class="shno">${s.pf} ${s.k}</span><span class="shsec">${esc(s.sec)}</span></div><div class="shpan"><div class="bks"><h3>${esc(s.t)}</h3>${s.o !== s.t ? `<p class="bko">${esc(s.o)}</p>` : ""}
  <dl><dt>Anno</dt><dd>${s.y}</dd>${b.reg ? `<dt>Regia</dt><dd>${esc(b.reg)}</dd>` : ""}<dt>Studio</dt><dd>${s.st}</dd><dt>Serie</dt><dd>${esc(SHSEC[s.sec] || s.sec)}</dd>${b.con ? `<dt>Uscito con</dt><dd>${esc(b.con)}</dd>` : ""}${b.premi ? `<dt>Premi</dt><dd>${esc(b.premi)}</dd>` : ""}</dl>
  ${b.why ? `<p class="bkw">${esc(b.why)}</p>` : ""}${b.ctx ? `<p class="bkc">${esc(b.ctx)}</p>` : ""}</div></div></div></div>`; };
const REEL = (() => { const C = "#e9e3d6", I = "#121316", D = "#1b2a35", S = "#9fe0ff";
  const h5 = (cx, cy, r, hr) => [0,72,144,216,288].map(a => { const t = (a - 90)*Math.PI/180; return `<circle cx="${(cx + r*Math.cos(t)).toFixed(2)}" cy="${(cy + r*Math.sin(t)).toFixed(2)}" r="${hr}" fill="${I}"/>`; }).join("");
  const hl = y => Array.from({length:9}, (_, i) => `<rect x="${9 + i*9.4}" y="${y}" width="4.6" height="3.2" rx=".8" fill="${I}"/>`).join("");
  const strip = `<g transform="rotate(-7 50 32)"><path d="M6 14 H86 l4 3.6 -4 3.6 4 3.6 -4 3.6 4 3.6 -4 3.6 4 3.6 -4 3.6 4 3.6 -4 3.6 V50 H6 Z" fill="${C}"/>${hl(16.2)}${hl(44.6)}${[0,1,2].map(i => `<rect x="${10 + i*25.5}" y="22.5" width="22" height="19" rx="1.6" fill="${I}"/><rect x="${10 + i*25.5}" y="22.5" width="22" height="19" rx="1.6" fill="none" stroke="${S}" stroke-width=".9" opacity=".8"/>`).join("")}</g><path d="M92 6 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4-3.6 -3.6-1.4 3.6-1.4z" fill="#fff"/>`;
  return `<svg class="spic" viewBox="0 0 100 84" aria-hidden="true"><circle cx="42" cy="38" r="32" fill="${C}"/><circle cx="42" cy="38" r="28" fill="none" stroke="${I}" stroke-width=".8" opacity=".25"/>${h5(42, 38, 17, 8)}<circle cx="42" cy="38" r="5" fill="${D}" stroke="${S}" stroke-width="1"/><g transform="translate(36 47) scale(.64)"><g style="filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))">${strip}</g></g></svg>`; })();
const sbagHTML = () => `<span class="dbag"><span class="bag sbag"><span class="crimp t"></span><span class="crimp b"></span><span class="sperf l"></span><span class="sperf r"></span><span class="swin"></span><span class="slbl">${REEL}<span class="stt"><span class="stt1">Cortometraggi</span><span class="stt2">dal cinema</span></span></span></span></span>`;
const MOVS = [
 {id:"espr", mov:true, t:"Espressionismo tedesco", s:"Nella Germania sconfitta dalla Prima guerra mondiale, tra crisi e inquietudine, Wiene, Murnau e Lang portano sullo schermo l'Espressionismo della pittura e del teatro: scenografie distorte, luci taglienti e ombre che raccontano l'angoscia di un'epoca.", cls:"mexp", list:`Il gabinetto del dottor Caligari|1920|caligari;Il Golem|1920;Destino|1921;Nosferatu il vampiro|1922|nosferatu;Il dottor Mabuse|1922;L'ultima risata|1924;Metropolis|1927|metropolis;M – Il mostro di Düsseldorf|1931`},
 {id:"neo", mov:true, t:"Neorealismo", s:"Nasce alla fine della Seconda guerra mondiale, con un Paese da ricostruire e gli studi di Cinecittà fuori uso: Rossellini, De Sica e Visconti escono per strada, girano tra le macerie con attori presi dalla vita e raccontano l'Italia vera, povera e ferita.", cls:"mneo", list:`Ossessione|1943;Roma città aperta|1945|roma;Sciuscià|1946;Paisà|1946;Germania anno zero|1948;La terra trema|1948;Ladri di biciclette|1948|ladri;Riso amaro|1949;Umberto D.|1952|umbertod`},
 {id:"nv", mov:true, t:"Nouvelle Vague", s:"Alla fine degli anni Cinquanta i giovani critici dei Cahiers du cinéma, Truffaut e Godard in testa, contestano il cinema francese di studio e passano alla regia: macchina a mano, set reali, budget minimi e una libertà che cambia il modo di fare film.", cls:"mnv", list:`I 400 colpi|1959|400colpi;Hiroshima mon amour|1959;Fino all'ultimo respiro|1960|finoallultimo;Tirate sul pianista|1960;Cléo dalle 5 alle 7|1962;Jules e Jim|1962|julesjim;Il disprezzo|1963|disprezzo;Bande à part|1964`}
].map(a => { let sec = null, n = 0; const items = [];
  // "§Nome" apre una sezione del raccoglitore (es. i corti Disney divisi per serie)
  a.list.split(";").forEach(x => { if (x[0] === "§") { sec = x.slice(1); return; } const [t, y, id] = x.split("|"); items.push({n:++n, t, y:+y, f:id ? FILMS.find(f => f.id === id) : null, sec}); sec = null; });
  return {...a, items}; });
const AUTH = [
 {id:"fellini", aut:true, t:"Federico Fellini", s:"Da Rimini a Cinecittà, il regista che ha trasformato ricordi e sogni in cinema: cinque Oscar e un aggettivo tutto suo, felliniano.", cls:"afel", list:`Luci del varietà (co-regia)|1950;Lo sceicco bianco|1952;L'amore in città (episodio)|1953;I vitelloni|1953|vitelloni;La strada|1954|lastrada;Il bidone|1955;Le notti di Cabiria|1957|nottidicabiria;La dolce vita|1960|dolcevita;Boccaccio '70 (episodio)|1962;8½|1963|ottoemezzo;Giulietta degli spiriti|1965;Tre passi nel delirio (episodio)|1968;Block-notes di un regista (film TV)|1969;Satyricon|1969;I clowns|1970;Roma|1972;Amarcord|1973|amarcord;Il Casanova di Federico Fellini|1976;Prova d'orchestra|1978;La città delle donne|1980;E la nave va|1983;Ginger e Fred|1986;Intervista|1987;La voce della luna|1990`},
 {id:"kurosawa", aut:true, t:"Akira Kurosawa", s:"Il regista che ha fatto conoscere il cinema giapponese al mondo: con Rashomon vince il Leone d'oro nel 1951, e i suoi samurai ispirano western e Guerre stellari.", cls:"akur", list:`Sanshiro Sugata|1943;Il più bello|1944;Sanshiro Sugata – Seconda parte|1945;Quelli che camminano sulla coda della tigre|1945;Coloro che fanno il domani (co-regia)|1946;Non rimpiango la mia giovinezza|1946;Una meravigliosa domenica|1947;L'angelo ubriaco|1948;Il duello silenzioso|1949;Cane randagio|1949;Scandalo|1950;Rashomon|1950|rashomon;L'idiota|1951;Vivere|1952;I sette samurai|1954|settesamurai;Testimonianza di un essere umano|1955;Il trono di sangue|1957;Bassifondi|1957;La fortezza nascosta|1958;I cattivi dormono in pace|1960;La sfida del samurai|1961|yojimbo;Sanjuro|1962;Anatomia di un rapimento|1963;Barbarossa|1965;Dodes'ka-den|1970;Uma no uta (documentario)|1970;Dersu Uzala – Il piccolo uomo delle grandi pianure|1975;Kagemusha – L'ombra del guerriero|1980;Ran|1985|ran;Sogni|1990;Rapsodia in agosto|1991;Madadayo – Il compleanno|1993`},
 {id:"miyazaki", aut:true, t:"Hayao Miyazaki", s:"Cofondatore dello Studio Ghibli, ha disegnato cieli, macchine volanti e foreste incantate; con La città incantata vince l'Orso d'oro e l'Oscar.", cls:"amiy", list:`Lupin III – Il castello di Cagliostro|1979|cagliostro;Nausicaä della Valle del vento|1984|nausicaa;Laputa – Castello nel cielo|1986|laputa;Il mio vicino Totoro|1988|totoro;Kiki – Consegne a domicilio|1989|kiki;Porco Rosso|1992|porco;On Your Mark (corto)|1995;Principessa Mononoke|1997|mononoke;La città incantata|2001|spirited;La caccia alla balena (corto)|2001;La grande passeggiata di Koro (corto)|2002;Mei e il Gattobus (corto)|2002;Il castello errante di Howl|2004|howl;In cerca di casa (corto)|2006;Monmon il ragno d'acqua (corto)|2006;Il giorno in cui comprai una stella (corto)|2006;Ponyo sulla scogliera|2008|ponyo;Mr. Dough e la principessa Uovo (corto)|2010;Si alza il vento|2013|sialzailvento;Boro il bruco (corto)|2018;Il ragazzo e l'airone|2023|airone`},
 {id:"takahata", aut:true, t:"Isao Takahata", s:"Cofondatore dello Studio Ghibli, ha usato l'animazione per raccontare la realtà, dalla guerra di Una tomba per le lucciole al tratto ad acquerello della Storia della principessa splendente.", cls:"atak", list:`La grande avventura del piccolo principe Valiant|1968|horus;Panda! Go, Panda!|1972;Panda! Go, Panda! – Il circo sotto la pioggia|1973;Jarinko Chie|1981;Goshu il violoncellista|1982;La storia dei canali di Yanagawa (documentario)|1987;Una tomba per le lucciole|1988|lucciole;Pioggia di ricordi|1991|pioggia;Pom Poko|1994|pompoko;I miei vicini Yamada|1999|yamada;Winter Days (episodio)|2003;La storia della principessa splendente|2013|kaguya`},
 {id:"spielberg", aut:true, t:"Steven Spielberg", s:"Con Lo squalo, nel 1975, inventa il blockbuster estivo; da allora alterna avventure, fantascienza e grandi film sulla Storia come Schindler's List.", cls:"aspi", list:`The Last Gun (corto)|1959;Fighter Squad (corto)|1961;Escape to Nowhere (corto)|1961;Firelight|1964;Amblin' (corto)|1968;Duel|1971|duel;Something Evil (film TV)|1972;Savage (film TV)|1973;Sugarland Express|1974;Lo squalo|1975|squalo;Incontri ravvicinati del terzo tipo|1977|incontri;1941 – Allarme a Hollywood|1979;I predatori dell'arca perduta|1981|predatori;E.T. l'extra-terrestre|1982|et;Ai confini della realtà (episodio)|1983;Indiana Jones e il tempio maledetto|1984|tempiomaledetto;Il colore viola|1985;L'impero del sole|1987;Indiana Jones e l'ultima crociata|1989|ultimacrociata;Always – Per sempre|1989;Hook – Capitan Uncino|1991|hook;Jurassic Park|1993|jurassic;Schindler's List|1993;Il mondo perduto – Jurassic Park|1997;Amistad|1997;Salvate il soldato Ryan|1998|ryan;A.I. – Intelligenza artificiale|2001;Minority Report|2002;Prova a prendermi|2002;The Terminal|2004;La guerra dei mondi|2005;Munich|2005;Indiana Jones e il regno del teschio di cristallo|2008;Le avventure di Tintin – Il segreto dell'Unicorno|2011;War Horse|2011;Lincoln|2012;Il ponte delle spie|2015;Il GGG – Il grande gigante gentile|2016;The Post|2017;Ready Player One|2018;West Side Story|2021;The Fabelmans|2022;Disclosure Day|2026`},
 {id:"kubrick", aut:true, t:"Stanley Kubrick", s:"Perfezionista leggendario, ha affrontato un genere diverso a ogni film, dalla guerra alla fantascienza all'horror, riscrivendone ogni volta le regole.", cls:"akub", list:`Day of the Fight (corto documentario)|1951;Flying Padre (corto documentario)|1951;Paura e desiderio|1953;The Seafarers (corto documentario)|1953;Il bacio dell'assassino|1955;Rapina a mano armata|1956;Orizzonti di gloria|1957;Spartacus|1960;Lolita|1962;Il dottor Stranamore|1964;2001: Odissea nello spazio|1968|2001;Arancia meccanica|1971|arancia;Barry Lyndon|1975|barrylyndon;Shining|1980|shining;Full Metal Jacket|1987;Eyes Wide Shut|1999`},
 {id:"hitchcock", aut:true, t:"Alfred Hitchcock", s:"Il maestro del brivido: dal muto inglese a Hollywood ha insegnato al pubblico la differenza tra sorpresa e suspense.", cls:"ahit", list:`Il labirinto delle passioni|1925;L'aquila della montagna|1926;Il pensionante|1927;Vinci per me!|1927;Il declino|1927;La moglie del fattore|1928;Virtù facile|1928;Tabarin di lusso|1928;L'isola del peccato|1929;Ricatto|1929;An Elastic Affair (corto)|1930;Giunone e il pavone|1930;Omicidio!|1930;Fiamma d'amore|1931;Mary (versione tedesca di Omicidio!)|1931;Ricco e strano|1931;Numero 17|1932;Vienna di Strauss|1934;L'uomo che sapeva troppo|1934;Il club dei 39|1935;L'agente segreto|1936;Sabotaggio|1936;Giovane e innocente|1937;La signora scompare|1938;La taverna della Giamaica|1939;Rebecca – La prima moglie|1940|rebecca;Il prigioniero di Amsterdam|1940;Il signore e la signora Smith|1941;Il sospetto|1941;Sabotatori|1942;L'ombra del dubbio|1943;Prigionieri dell'oceano|1944;The Fighting Generation (corto)|1944;Bon Voyage (corto)|1944;Aventure malgache (corto)|1944;Io ti salverò|1945;Notorious – L'amante perduta|1946|notorious;Il caso Paradine|1947;Nodo alla gola|1948;Il peccato di Lady Considine|1949;Paura in palcoscenico|1950;L'altro uomo|1951;Io confesso|1953;Il delitto perfetto|1954;La finestra sul cortile|1954|finestracortile;Caccia al ladro|1955;La congiura degli innocenti|1955;L'uomo che sapeva troppo|1956;Il ladro|1956;La donna che visse due volte|1958|vertigo;Intrigo internazionale|1959|intrigo;Psyco|1960|psyco;Gli uccelli|1963|uccelli;Marnie|1964;Il sipario strappato|1966;Topaz|1969;Frenzy|1972;Complotto di famiglia|1976`},
 {id:"nolan", aut:true, t:"Christopher Nolan", s:"Dal piccolo Following, girato nei fine settimana, a Oppenheimer: il regista che gioca con il tempo e la memoria e preferisce la pellicola e gli effetti dal vero.", cls:"anol", list:`Tarantella (corto, co-regia)|1989;Larceny (corto)|1996;Doodlebug (corto)|1997;Following|1998;Memento|2000|memento;Insomnia|2002;Batman Begins|2005|batmanbegins;The Prestige|2006;Il cavaliere oscuro|2008;Inception|2010|inception;Il cavaliere oscuro – Il ritorno|2012;Interstellar|2014|interstellar;Quay (corto documentario)|2015;Dunkirk|2017;Tenet|2020;Oppenheimer|2023|oppenheimer;The Odyssey|2026`},
 {id:"chaplin", aut:true, t:"Charlie Chaplin", s:"Bombetta, bastone e scarpe enormi: con il vagabondo Charlot ha fatto ridere e commuovere il mondo, scrivendo, dirigendo e musicando i suoi film.", cls:"acha", list:`Twenty Minutes of Love (corto)|1914;Caught in the Rain (corto)|1914;A Busy Day (corto)|1914;Her Friend the Bandit (corto)|1914;Mabel's Married Life (corto)|1914;Laughing Gas (corto)|1914;The Property Man (corto)|1914;The Face on the Barroom Floor (corto)|1914;Recreation (corto)|1914;The Masquerader (corto)|1914;His New Profession (corto)|1914;The Rounders (corto)|1914;The New Janitor (corto)|1914;Those Love Pangs (corto)|1914;Dough and Dynamite (corto)|1914;Gentlemen of Nerve (corto)|1914;His Musical Career (corto)|1914;His Trysting Place (corto)|1914;Getting Acquainted (corto)|1914;His Prehistoric Past (corto)|1914;His New Job (corto)|1915;A Night Out (corto)|1915;The Champion (corto)|1915;In the Park (corto)|1915;A Jitney Elopement (corto)|1915;The Tramp (corto)|1915;By the Sea (corto)|1915;Work (corto)|1915;A Woman (corto)|1915;The Bank (corto)|1915;Shanghaied (corto)|1915;A Night in the Show (corto)|1915;A Burlesque on Carmen (corto)|1915;Police (corto)|1916;The Floorwalker (corto)|1916;The Fireman (corto)|1916;The Vagabond (corto)|1916;One A.M. (corto)|1916;The Count (corto)|1916;The Pawnshop (corto)|1916;Behind the Screen (corto)|1916;The Rink (corto)|1916;Easy Street (corto)|1917;The Cure (corto)|1917;The Immigrant (corto)|1917;The Adventurer (corto)|1917;A Dog's Life (corto)|1918;The Bond (corto)|1918;Shoulder Arms (corto)|1918;Sunnyside (corto)|1919;A Day's Pleasure (corto)|1919;Il monello|1921|monello;La classe agiata (corto)|1921;Giorno di paga (corto)|1922;Il pellegrino (corto)|1923;La donna di Parigi|1923;La febbre dell'oro|1925;Il circo|1928;Luci della città|1931|lucicitta;Tempi moderni|1936|tempimoderni;Il grande dittatore|1940|dittatore;Monsieur Verdoux|1947;Luci della ribalta|1952;Un re a New York|1957;La contessa di Hong Kong|1967`},
 {id:"leone", aut:true, t:"Sergio Leone", s:"Ha portato il western in Italia e lo ha reinventato: primi piani estremi, silenzi lunghissimi e le musiche di Ennio Morricone.", cls:"aleo", list:`Gli ultimi giorni di Pompei (non accreditato)|1959;Il colosso di Rodi|1961;Per un pugno di dollari|1964|pugno;Per qualche dollaro in più|1965;Il buono, il brutto, il cattivo|1966|buono;C'era una volta il West|1968|west;Giù la testa|1971;C'era una volta in America|1984`},
 {id:"kon", aut:true, t:"Satoshi Kon", s:"Pochi film, tutti indimenticabili: nelle sue animazioni sogno, memoria e realtà si confondono fino a non distinguersi più.", cls:"akon", list:`Perfect Blue|1997|perfectblue;Millennium Actress|2001|millennium;Tokyo Godfathers|2003|tokyogodfathers;Paranoia Agent (serie)|2004|paranoia;Paprika – Sognando un sogno|2006|paprika;Ohayō (corto)|2008`},
 {id:"wilder", aut:true, t:"Billy Wilder", s:"Fuggito dalla Germania nazista, a Hollywood diventa il re della commedia brillante e del noir, da Viale del tramonto ad A qualcuno piace caldo.", cls:"awil", list:`Mauvaise Graine (co-regia)|1934;Frutto proibito|1942;I cinque segreti del deserto|1943;La fiamma del peccato|1944|fiammapeccato;Giorni perduti|1945;Death Mills (corto documentario)|1945;Il valzer dell'imperatore|1948;Scandalo internazionale|1948;Viale del tramonto|1950|viale;L'asso nella manica|1951;Stalag 17 – L'inferno dei vivi|1953;Sabrina|1954;Quando la moglie è in vacanza|1955|moglievacanza;L'aquila solitaria|1957;Arianna|1957;Testimone d'accusa|1957;A qualcuno piace caldo|1959|qualcunopiace;L'appartamento|1960|appartamento;Uno, due, tre!|1961;Irma la dolce|1963;Baciami, stupido|1964;Non per soldi... ma per denaro|1966;Vita privata di Sherlock Holmes|1970;Che cosa è successo tra mio padre e tua madre?|1972;Prima pagina|1974;Fedora|1978;Buddy Buddy|1981`},
 {id:"scorsese", aut:true, t:"Martin Scorsese", s:"Cresciuto a Little Italy, racconta New York, la fede, la colpa e la violenza; con The Departed vince finalmente l'Oscar per la regia.", cls:"asco", list:`Vesuvius VI (corto)|1959;What's a Nice Girl Like You Doing in a Place Like This? (corto)|1963;It's Not Just You, Murray! (corto)|1964;New York City... Melting Point (corto documentario)|1966;Chi sta bussando alla mia porta|1967;The Big Shave (corto)|1967;America 1929 – Sterminateli senza pietà|1972;Mean Streets|1973;Italianamerican (documentario)|1974;Alice non abita più qui|1974;Taxi Driver|1976|taxi;New York, New York|1977;L'ultimo valzer (documentario)|1978;American Boy (documentario)|1978;Toro scatenato|1980|toro;Re per una notte|1982;Fuori orario|1985;Il colore dei soldi|1986;L'ultima tentazione di Cristo|1988;New York Stories (episodio)|1989;Quei bravi ragazzi|1990|goodfellas;Made in Milan (corto documentario)|1990;Cape Fear – Il promontorio della paura|1991;L'età dell'innocenza|1993;Casinò|1995;Un secolo di cinema – Viaggio nel cinema americano (documentario)|1995;Kundun|1997;Al di là della vita|1999;Il mio viaggio in Italia (documentario)|1999;The Neighborhood (corto)|2001;Gangs of New York|2002;The Aviator|2004;Lady by the Sea: The Statue of Liberty (documentario)|2004;No Direction Home: Bob Dylan (documentario)|2005;The Departed – Il bene e il male|2006;Shine a Light (documentario)|2008;Shutter Island|2010;A Letter to Elia (documentario)|2010;Public Speaking (documentario)|2010;Hugo Cabret|2011;George Harrison: Living in the Material World (documentario)|2011;The Wolf of Wall Street|2013;The 50 Year Argument (documentario)|2014;Silence|2016;The Irishman|2019;Rolling Thunder Revue (documentario)|2019;Personality Crisis: One Night Only (documentario)|2022;Killers of the Flower Moon|2023`},
 {id:"cameron", aut:true, t:"James Cameron", s:"Da camionista che sognava il cinema ai record d'incasso di Titanic e Avatar: ogni suo film spinge la tecnologia un passo più in là.", cls:"acam", list:`Xenogenesis (corto, co-regia)|1978;Piraña paura|1982|pirana;Terminator|1984|terminator;Aliens – Scontro finale|1986|aliens;The Abyss|1989;Terminator 2 – Il giorno del giudizio|1991|terminator2;True Lies|1994;T2 3-D: Battle Across Time (corto, co-regia)|1996;Titanic|1997|titanic;Expedition: Bismarck (documentario)|2002;Misteri del Titanic (documentario)|2003;Aliens of the Deep (documentario)|2005;Last Mysteries of the Titanic (documentario)|2005;Avatar|2009|avatar;Avatar – La via dell'acqua|2022;Avatar – Fuoco e cenere|2025;Billie Eilish – Hit Me Hard and Soft: The Tour (film concerto)|2026`},
].map(a => { let sec = null, n = 0; const items = [];
  // "§Nome" apre una sezione del raccoglitore (es. i corti Disney divisi per serie)
  a.list.split(";").forEach(x => { if (x[0] === "§") { sec = x.slice(1); return; } const [t, y, id] = x.split("|"); items.push({n:++n, t, y:+y, f:id ? FILMS.find(f => f.id === id) : null, sec}); sec = null; });
  return {...a, items}; });
const TEMIV = TEMI.filter(a => CORTI_ON || !a.sh);
const ALLB = [...TEMIV, ...MOVS, ...AUTH];
// ordine delle righe: studi e saghe e autori in ordine alfabetico (gli autori per cognome), i movimenti per anno
const ROWS = {studi:[...TEMIV].sort((a, b) => a.t.localeCompare(b.t, "it")), mov:[...MOVS].sort((a, b) => a.t.localeCompare(b.t, "it")), aut:[...AUTH].sort((a, b) => a.t.split(" ").pop().localeCompare(b.t.split(" ").pop(), "it"))};
const ROWOPEN = new Set(); try { JSON.parse(localStorage.getItem("albumfilm.rows") || "[]").forEach(k => ROWOPEN.add(k)); } catch(e) {}
const MS = new Set(); try { JSON.parse(localStorage.getItem("albumfilm.mov") || "[]").forEach(k => MS.add(k)); } catch(e) {}
const saveMS = () => { try { localStorage.setItem("albumfilm.mov", JSON.stringify([...MS])); } catch(e) {} };
let TEMA = null;
const TP = new Set(); try { JSON.parse(localStorage.getItem("albumfilm.temi") || "[]").forEach(k => TP.add(k)); } catch(e) {}
const saveTP = () => { try { localStorage.setItem("albumfilm.temi", JSON.stringify([...TP])); } catch(e) {} };
// i movimenti si riempiono da soli con le carte trovate; "nuove" sono quelle non ancora viste nel raccoglitore
const inTema = (a, it) => it.shc ? SHS.placed.has(it.shc.id) : it.f && (a.mov ? isFound(it.f) : TP.has(a.id + ":" + it.f.id));
const temaNew = a => a.sh ? a.items.filter(it => SHS.found.has(it.shc.id) && !SHS.placed.has(it.shc.id)) : a.mov ? a.items.filter(it => it.f && isFound(it.f) && !MS.has(a.id + ":" + it.f.id)) : a.items.filter(it => it.f && it.f.n && isFound(it.f) && !inTema(a, it));
const temaGot = a => a.items.filter(it => inTema(a, it)).length;

/* ---------- registi: carte speciali, bustine esclusive e pagina dedicata ---------- */
const DIRS = [
 {id:"kurosawa", nf:30, t:"Akira Kurosawa", b:"1910–1998", p:"Giappone", f:1943, ff:"Sanshiro Sugata", nasc:"23 marzo 1910, Tokyo", mort:"6 settembre 1998, Tokyo", premi:"Leone d'oro (Rashomon), Palma d'oro (Kagemusha), Oscar alla carriera",
  why:"Il regista che ha fatto conoscere il cinema giapponese al mondo e ha insegnato a Hollywood come si gira l'azione.",
  ctx:["Figlio di un ex ufficiale, a Tokyo studia pittura e da ragazzo vive il cinema muto grazie al fratello maggiore Heigo, che commenta i film dal vivo in sala come benshi. Nel 1936 entra negli studi PCL come aiuto regista di Kajirō Yamamoto, che gli insegna a scrivere, montare e dirigere gli attori. Esordisce nel 1943 con Sanshiro Sugata, storia di un giovane judoka, girato in piena guerra e sotto la censura militare.",
   "Nel 1951 Rashomon vince a sorpresa il Leone d'oro a Venezia: un delitto raccontato da quattro testimoni che si contraddicono, e per la prima volta l'Occidente scopre il cinema giapponese. Seguono Vivere, I sette samurai, Il trono di sangue, La fortezza nascosta, La sfida del samurai: quasi sempre con Toshirō Mifune, il suo attore feticcio, e con un'idea di messa in scena fatta di pioggia battente, vento, teleobiettivi e più macchine da presa che riprendono insieme la stessa scena.",
   "Dopo un periodo difficile negli anni Settanta, culminato in un tentativo di suicidio, rinasce con Dersu Uzala, girato in Unione Sovietica, e poi con Kagemusha e Ran, prodotti anche grazie all'aiuto di Lucas, Coppola e del francese Serge Silberman. Il suo cinema ha generato remake e omaggi in tutto il mondo: I magnifici sette, Per un pugno di dollari, Guerre stellari. Lo chiamavano Tennō, l'imperatore."]},
 {id:"fellini", nf:19, t:"Federico Fellini", b:"1920–1993", p:"Italia", f:1950, ff:"Luci del varietà", nasc:"20 gennaio 1920, Rimini", mort:"31 ottobre 1993, Roma", premi:"4 Oscar al film straniero e Oscar alla carriera, Palma d'oro (La dolce vita)",
  why:"Ha trasformato i ricordi, i sogni e le ossessioni di un uomo in uno dei mondi più riconoscibili della storia del cinema.",
  ctx:["Cresciuto a Rimini tra il mare, il circo e i cinegiornali, a diciannove anni si trasferisce a Roma e lavora come vignettista per il giornale umoristico Marc'Aurelio, poi come autore per la radio, dove conosce Giulietta Masina, che sposerà nel 1943 e che resterà accanto a lui tutta la vita. Nel dopoguerra scrive con Roberto Rossellini Roma città aperta e Paisà, imparando il mestiere sul set del neorealismo.",
   "Debutta nel 1950 con Luci del varietà, firmato insieme ad Alberto Lattuada, e trova la sua voce con I vitelloni e La strada, che vince il primo Oscar per il miglior film straniero. La dolce vita, nel 1960, è uno scandalo e un trionfo: Palma d'oro a Cannes e una Roma notturna che diventa un mito mondiale. Con 8½ racconta la crisi di un regista che non sa più che film fare, e inventa un nuovo modo di mettere in scena la memoria e il desiderio.",
   "Negli anni successivi il suo cinema diventa sempre più personale e visionario: Satyricon, Roma, Amarcord, Il Casanova, E la nave va, quasi tutti costruiti nel Teatro 5 di Cinecittà con lo scenografo Danilo Donati e la musica di Nino Rota. Vince cinque Oscar, l'ultimo alla carriera pochi mesi prima di morire. Il suo nome è diventato un aggettivo: felliniano, per descrivere tutto ciò che è grottesco, onirico e malinconico insieme."]},
 {id:"takahata", nf:8, t:"Isao Takahata", b:"1935–2018", p:"Giappone", f:1968, ff:"La grande avventura del piccolo principe Valiant", nasc:"29 ottobre 1935, Ise (Mie)", mort:"5 aprile 2018, Tokyo", premi:"Candidatura all'Oscar (La storia della principessa splendente)",
  why:"Il cofondatore dello Studio Ghibli che ha dimostrato come l'animazione potesse raccontare la realtà con la stessa forza del cinema dal vero.",
  ctx:["Sopravvissuto da bambino al bombardamento di Okayama del 1945, studia letteratura francese all'Università di Tokyo e decide di lavorare nell'animazione dopo aver visto Il re e l'uccello di Paul Grimault. Nel 1959 entra alla Tōei Dōga, dove conosce un giovane animatore di nome Hayao Miyazaki: da quel momento lavoreranno insieme per decenni, prima in televisione con Heidi e Anna dai capelli rossi, poi al cinema.",
   "Il suo primo lungometraggio, La grande avventura del piccolo principe Valiant del 1968, è un'opera ambiziosa e collettiva che anticipa l'animazione d'autore giapponese, ma va male al botteghino. Nel 1985 fonda lo Studio Ghibli con Miyazaki e il produttore Toshio Suzuki. Se Miyazaki è il poeta del volo e della fantasia, Takahata è quello della realtà: Una tomba per le lucciole racconta la guerra con una durezza che pochi film dal vero hanno raggiunto, Pioggia di ricordi parla di una donna adulta e dei suoi ricordi d'infanzia, Pom Poko e I miei vicini Yamada sperimentano stili sempre diversi.",
   "Famoso per la lentezza e il perfezionismo, era l'unico regista del Ghibli a non disegnare: dirigeva gli animatori con le idee e con la ricerca. Il suo ultimo film, La storia della principessa splendente, gli richiede otto anni di lavoro e un tratto a carboncino e acquerello mai visto prima: viene candidato all'Oscar nel 2015. Muore nel 2018, salutato da Miyazaki come il compagno di una vita."]},
 {id:"spielberg", nf:35, t:"Steven Spielberg", b:"1946", p:"USA", f:1971, ff:"Duel", nasc:"18 dicembre 1946, Cincinnati (Ohio)", mort:"", premi:"3 Oscar (Schindler's List, Salvate il soldato Ryan), Leone d'oro alla carriera",
  why:"Il regista che ha inventato il blockbuster moderno e ha insegnato a intere generazioni a guardare il cielo con meraviglia.",
  ctx:["Da ragazzino gira film in super 8 con la cinepresa del padre, usando amici e familiari come attori. A diciassette anni proietta in un cinema di Phoenix il suo primo lungometraggio amatoriale, Firelight, una storia di luci nel cielo. Entra giovanissimo agli Universal Studios, dove dirige episodi di serie televisive, e nel 1971 gira Duel, il duello tra un automobilista e un camion senza volto: nato per la televisione, esce poi nei cinema europei e lo fa conoscere al mondo.",
   "Nel 1975 Lo squalo, nonostante uno squalo meccanico che non funziona quasi mai, diventa il film con l'incasso più alto della storia e inventa il blockbuster estivo. Seguono Incontri ravvicinati del terzo tipo, I predatori dell'arca perduta con l'amico George Lucas, E.T. l'extra-terrestre e Jurassic Park, che porta gli effetti digitali al grande pubblico. Quasi sempre accompagnato dalla musica di John Williams, racconta famiglie divise, bambini coraggiosi e adulti che tornano a stupirsi.",
   "Nel 1993 Schindler's List, girato in bianco e nero, gli vale l'Oscar per la regia e il miglior film; un secondo Oscar arriva con Salvate il soldato Ryan, con il suo sbarco in Normandia di venticinque minuti. Cofondatore della DreamWorks, produttore di decine di film e creatore della Shoah Foundation, è il regista che ha incassato di più nella storia. Con The Fabelmans, nel 2022, ha raccontato la propria infanzia e la nascita del suo amore per il cinema."]},
 {id:"miyazaki", nf:12, t:"Hayao Miyazaki", b:"1941", p:"Giappone", f:1979, ff:"Lupin III – Il castello di Cagliostro", nasc:"5 gennaio 1941, Tokyo", mort:"", premi:"2 Oscar (La città incantata, Il ragazzo e l'airone), Orso d'oro, Leone d'oro alla carriera",
  why:"Il più celebre regista d'animazione del mondo, che ha fatto del volo, della natura e dell'infanzia una poetica inconfondibile.",
  ctx:["Figlio di una famiglia che durante la guerra costruiva componenti per aerei da caccia, cresce disegnando velivoli e macchine volanti, passione che non lo abbandonerà mai. Nel 1963 entra alla Tōei Dōga come intercalatore e si fa notare subito per le idee e la velocità; lì conosce Isao Takahata, con cui lavorerà per decenni, anche in televisione con Heidi e Conan il ragazzo del futuro.",
   "Esordisce al cinema nel 1979 con Lupin III – Il castello di Cagliostro, un film d'avventura pieno di inseguimenti ammirato anche da Spielberg. Nel 1984 il successo di Nausicaä della Valle del vento, tratto dal suo manga, porta l'anno dopo alla nascita dello Studio Ghibli. Da lì escono Laputa, Il mio vicino Totoro, Kiki, Porco Rosso, Principessa Mononoke: film in cui convivono ragazze coraggiose, spiriti della natura, guerre insensate e il sogno di volare, quasi sempre con la musica di Joe Hisaishi.",
   "La città incantata, nel 2001, vince l'Orso d'oro a Berlino e l'Oscar, e diventa per anni il film più visto della storia del Giappone. Annuncia il ritiro più volte, l'ultima dopo Si alza il vento nel 2013, ma torna sempre al tavolo da disegno: Il ragazzo e l'airone, nel 2023, gli porta il secondo Oscar. Ancora oggi disegna a mano e diffida del digitale, convinto che l'animazione debba nascere dalla matita."]},
 {id:"chaplin", nf:11, t:"Charlie Chaplin", b:"1889–1977", p:"Regno Unito", f:1921, ff:"Il monello", nasc:"16 aprile 1889, Londra", mort:"25 dicembre 1977, Corsier-sur-Vevey (Svizzera)", premi:"Due Oscar onorari (1929 e 1972), Oscar per la musica di Luci della ribalta",
  why:"Con un bastone, una bombetta e un paio di scarpe troppo grandi ha creato il personaggio più famoso della storia del cinema.",
  ctx:["Cresce nella Londra più povera, tra un padre alcolizzato e una madre attrice di varietà che finisce in manicomio; a dieci anni è già sul palcoscenico. Nel 1913, durante una tournée americana con la compagnia di Fred Karno, viene scritturato da Mack Sennett alla Keystone: l'anno dopo nasce il Vagabondo, Charlot, e Chaplin inizia a dirigere da solo le sue comiche.",
   "In pochi anni diventa l'uomo più famoso del mondo e uno dei più pagati. Nel 1919 fonda la United Artists con Mary Pickford, Douglas Fairbanks e D. W. Griffith, per avere il pieno controllo dei propri film. Il monello, del 1921, è il suo primo lungometraggio e mescola risate e lacrime come nessuno aveva mai fatto; seguono La febbre dell'oro, Il circo e Luci della città, girato muto quando ormai il sonoro aveva conquistato le sale.",
   "Con Tempi moderni prende in giro la catena di montaggio, con Il grande dittatore deride Hitler mentre la guerra è già iniziata. Accusato di simpatie comuniste durante il maccartismo, nel 1952 gli viene negato il rientro negli Stati Uniti e si stabilisce in Svizzera con la famiglia. Torna a Hollywood solo nel 1972, per ricevere un Oscar onorario accolto da dodici minuti di applausi."]},
 {id:"hitchcock", nf:53, t:"Alfred Hitchcock", b:"1899–1980", p:"Regno Unito", f:1925, ff:"Il labirinto delle passioni", nasc:"13 agosto 1899, Londra", mort:"29 aprile 1980, Los Angeles", premi:"Premio Irving G. Thalberg, AFI Life Achievement Award, Rebecca Oscar al miglior film",
  why:"Il maestro del brivido: ha insegnato al cinema come far trattenere il fiato al pubblico, e lo ha fatto diventare il protagonista dei suoi film.",
  ctx:["Figlio di un commerciante di Leytonstone, educato dai gesuiti, entra nel cinema nel 1919 disegnando le didascalie dei film muti. Sul set impara tutto, dalla scenografia al montaggio, e nel 1925 dirige il suo primo film. Il pensionante, nel 1927, è già un thriller con un innocente accusato ingiustamente, uno dei temi che lo accompagneranno per tutta la vita. Con Ricatto firma uno dei primi film sonori britannici.",
   "Negli anni Trenta Il club dei 39 e La signora scompare lo rendono famoso anche in America. Il produttore David O. Selznick lo porta a Hollywood: il primo film americano, Rebecca, vince l'Oscar come miglior film. Da quel momento costruisce un cinema di suspense perfettamente controllato, in cui lo spettatore sa più dei personaggi e soffre con loro: Notorious, La finestra sul cortile, La donna che visse due volte, Intrigo internazionale.",
   "Con Psyco, girato in bianco e nero con la troupe della sua serie televisiva, cambia per sempre il cinema dell'orrore; con Gli uccelli porta la paura nella natura. La sua silhouette, le sue apparizioni a sorpresa nei film e la sigla di Alfred Hitchcock presenta lo rendono famoso quanto le sue star. Candidato cinque volte all'Oscar per la regia, non lo vince mai; nel 1980 la regina lo nomina baronetto, pochi mesi prima della morte."]},
 {id:"wilder", nf:25, t:"Billy Wilder", b:"1906–2002", p:"USA", f:1934, ff:"Mauvaise Graine", nasc:"22 giugno 1906, Sucha (oggi Polonia)", mort:"27 marzo 2002, Beverly Hills", premi:"6 Oscar (tra cui regia per Giorni perduti e L'appartamento), Palma d'oro (Giorni perduti)",
  why:"Ha saputo passare dal noir più cupo alla commedia più scatenata, sempre con dialoghi taglienti che ancora oggi si studiano.",
  ctx:["Nato in Galizia, nell'impero austro-ungarico, cresce a Vienna e lavora come giornalista prima di trasferirsi a Berlino, dove scrive sceneggiature per il cinema tedesco. Nel 1933, ebreo, fugge dal nazismo: a Parigi dirige il suo primo film, Mauvaise Graine, poi arriva a Hollywood senza parlare inglese. Gran parte della sua famiglia morirà nell'Olocausto.",
   "Impara la lingua e diventa uno sceneggiatore di successo in coppia con Charles Brackett. Dal 1942 dirige i propri copioni: La fiamma del peccato fissa le regole del noir, Giorni perduti racconta l'alcolismo senza sconti e vince Oscar e Palma d'oro, Viale del tramonto mette in scena il lato oscuro di Hollywood con una diva del muto dimenticata.",
   "Con lo sceneggiatore I. A. L. Diamond firma poi le sue commedie più celebri: A qualcuno piace caldo, con Marilyn Monroe, Jack Lemmon e Tony Curtis travestiti, e L'appartamento, che vince l'Oscar come miglior film. Ha diretto quattordici attori fino alla candidatura all'Oscar. Sulla sua scrivania teneva un cartello con una domanda: «Come lo farebbe Lubitsch?»."]},
 {id:"kubrick", nf:13, t:"Stanley Kubrick", b:"1928–1999", p:"USA", f:1953, ff:"Paura e desiderio", nasc:"26 luglio 1928, New York", mort:"7 marzo 1999, Childwickbury (Inghilterra)", premi:"Oscar per gli effetti speciali (2001: Odissea nello spazio), Leone d'oro alla carriera",
  why:"Ha affrontato ogni genere una volta sola, dalla guerra alla fantascienza all'horror, e ogni volta ha realizzato il film di riferimento.",
  ctx:["Cresciuto nel Bronx, è un ragazzo appassionato di scacchi e di fotografia: a diciassette anni vende la sua prima foto alla rivista Look, che lo assume come fotografo. Impara il cinema da solo, girando documentari con pochi soldi, e nel 1953 dirige il suo primo lungometraggio, Paura e desiderio, che in seguito ripudierà.",
   "Rapina a mano armata e Orizzonti di gloria lo impongono come talento; dopo Spartacus, l'unico film in cui non ha il controllo totale, decide di lavorare solo alle proprie condizioni e si trasferisce in Inghilterra. Lì gira Lolita, Il dottor Stranamore, che ride della bomba atomica, e 2001: Odissea nello spazio, che cambia per sempre la fantascienza.",
   "Lavora sempre più lentamente e con un perfezionismo leggendario, ripetendo le scene decine di volte: Arancia meccanica scandalizza, Barry Lyndon viene girato a lume di candela con obiettivi della NASA, Shining fa dell'horror un'opera d'autore, Full Metal Jacket racconta il Vietnam. Muore pochi giorni dopo aver consegnato Eyes Wide Shut: tredici film in quarantasei anni."]},
 {id:"leone", nf:7, t:"Sergio Leone", b:"1929–1989", p:"Italia", f:1961, ff:"Il colosso di Rodi", nasc:"3 gennaio 1929, Roma", mort:"30 aprile 1989, Roma", premi:"Nastri d'argento, omaggiato da registi di tutto il mondo",
  why:"Ha preso il genere più americano di tutti, il western, e lo ha reinventato in Italia, con primissimi piani, silenzi e la musica di Ennio Morricone.",
  ctx:["Figlio del regista Vincenzo Leone e dell'attrice Bice Valerian, cresce a Roma tra i set. Lavora per anni come aiuto regista, anche nei kolossal americani girati a Cinecittà come Quo vadis? e Ben-Hur, e debutta da solo nel 1961 con il peplum Il colosso di Rodi.",
   "Nel 1964 Per un pugno di dollari, ispirato a La sfida del samurai di Kurosawa e girato con pochi mezzi, diventa un successo enorme e lancia lo spaghetti western e Clint Eastwood. Con Per qualche dollaro in più e Il buono, il brutto, il cattivo completa la trilogia del dollaro: antieroi sporchi e senza nome, duelli lunghissimi, deserti spagnoli e le musiche di Ennio Morricone, suo compagno di scuola.",
   "Con C'era una volta il West trasforma il western in un'opera lirica sulla fine di un'epoca, con Giù la testa racconta la rivoluzione messicana. Dedica oltre dieci anni a C'era una volta in America, la sua epopea di gangster ebrei a New York. Muore a sessant'anni mentre prepara un film sull'assedio di Leningrado."]},
 {id:"scorsese", nf:26, t:"Martin Scorsese", b:"1942", p:"USA", f:1967, ff:"Chi sta bussando alla mia porta", nasc:"17 novembre 1942, New York", mort:"", premi:"Oscar per la regia (The Departed), Palma d'oro (Taxi Driver), Leone d'oro alla carriera",
  why:"Il regista che ha raccontato New York, la violenza e la colpa come nessun altro, e che ha dedicato la vita anche a salvare i film del passato.",
  ctx:["Figlio di immigrati siciliani, cresce a Little Italy. Asmatico, non può fare sport e passa l'infanzia al cinema, dove scopre i film americani e il neorealismo italiano; pensa di diventare prete, poi si iscrive alla scuola di cinema della New York University. Nel 1967 firma il suo primo lungometraggio, Chi sta bussando alla mia porta, con Harvey Keitel.",
   "Mean Streets, nel 1973, porta sullo schermo il suo quartiere e l'inizio del sodalizio con Robert De Niro. Taxi Driver vince la Palma d'oro, Toro scatenato è considerato uno dei film più belli degli anni Ottanta. Insieme alla montatrice Thelma Schoonmaker, al suo fianco per tutta la carriera, costruisce un cinema nervoso, musicale, pieno di energia e di senso del peccato.",
   "Con Quei bravi ragazzi e Casinò racconta la mafia dall'interno; negli anni Duemila lavora con Leonardo DiCaprio in Gangs of New York, The Aviator, The Departed, che gli vale finalmente l'Oscar, e The Wolf of Wall Street. Con la sua fondazione ha fatto restaurare centinaia di film d'epoca. Ha diretto ventisei lungometraggi di finzione e molti documentari musicali."]},
 {id:"cameron", nf:10, t:"James Cameron", b:"1954", p:"Canada", f:1982, ff:"Piraña paura", nasc:"16 agosto 1954, Kapuskasing (Ontario)", mort:"", premi:"3 Oscar per Titanic (film, regia, montaggio)",
  why:"Il regista che ha costruito da sé la tecnologia che gli serviva, e firmato tre dei film più visti della storia.",
  ctx:["Canadese trasferito in California da ragazzo, lascia l'università e fa il camionista; dopo aver visto Guerre stellari decide di fare cinema. Impara gli effetti speciali alla scuola di Roger Corman, costruendo modellini, e nel 1982 debutta alla regia con Piraña paura, un'esperienza che rinnega. Secondo il racconto che lui stesso fa spesso, l'idea del suo film successivo nasce da un incubo avuto durante una febbre.",
   "Terminator, girato con poco più di sei milioni di dollari, diventa un cult e lancia Arnold Schwarzenegger. Seguono Aliens – Scontro finale, The Abyss, dove inventa la prima creatura d'acqua in computer grafica, e Terminator 2, che porta il digitale a un livello mai visto prima. Le sue riprese sono famose per la difficoltà e per la pretesa di realismo assoluto.",
   "Titanic, nel 1997, diventa il film con il maggiore incasso della storia e vince undici Oscar; il record lo batte lui stesso nel 2009 con Avatar, girato con nuove macchine da presa in 3D sviluppate apposta. Esploratore degli abissi, nel 2012 scende da solo nella Fossa delle Marianne. Ha dedicato gli ultimi anni al mondo di Pandora."]},
 {id:"kon", nf:4, t:"Satoshi Kon", b:"1963–2010", p:"Giappone", f:1997, ff:"Perfect Blue", nasc:"12 ottobre 1963, Sapporo", mort:"24 agosto 2010, Tokyo", premi:"Gran premio del Japan Media Arts Festival (Millennium Actress, ex aequo con La città incantata)",
  why:"Con quattro film e una serie ha mostrato come l'animazione potesse confondere sogno, ricordo e realtà meglio di qualsiasi altro cinema.",
  ctx:["Nato a Sapporo e cresciuto in Hokkaidō, studia grafica a Tokyo e inizia come mangaka, assistente di Katsuhiro Ōtomo, l'autore di Akira. Lavora come scenografo e sceneggiatore nell'animazione, anche per il film collettivo Memories, prima di passare alla regia.",
   "Perfect Blue, nel 1997, racconta una cantante pop che diventa attrice e perde il confine tra sé e il personaggio: un thriller psicologico che influenzerà anche Il cigno nero di Darren Aronofsky. Millennium Actress segue la vita di un'attrice attraverso i film che ha interpretato, Tokyo Godfathers è una commedia di Natale con tre senzatetto, Paranoia Agent è una serie televisiva sulle paure collettive del Giappone moderno.",
   "Paprika, nel 2006, porta sullo schermo una macchina che permette di entrare nei sogni altrui: molti critici vi hanno visto un'anticipazione di Inception. Muore a quarantasei anni per un tumore, lasciando incompiuto il film The Dreaming Machine e una lettera d'addio pubblicata sul suo blog. Il suo montaggio, che passa da un piano di realtà all'altro senza stacchi, è ancora oggi un modello."]},
 {id:"nolan", nf:13, t:"Christopher Nolan", b:"1970", p:"Regno Unito", f:1998, ff:"Following", nasc:"30 luglio 1970, Londra", mort:"", premi:"2 Oscar per Oppenheimer (film e regia), nominato baronetto",
  why:"Il regista che ha riportato il pubblico in sala con film enormi ma personali, giocando con il tempo e girando il più possibile dal vero.",
  ctx:["Figlio di un pubblicitario inglese e di una hostess americana, cresce tra Londra e Chicago e gira i primi cortometraggi in Super 8 da bambino. Studia letteratura inglese all'University College di Londra, dove conosce Emma Thomas, sua futura moglie e produttrice di tutti i suoi film. Nel 1998 esordisce con Following, girato nei fine settimana con pochissimi soldi.",
   "Memento, raccontato al contrario, lo rende famoso; Insomnia gli apre Hollywood. Con Batman Begins e Il cavaliere oscuro trasforma il film di supereroi in un dramma criminale serio, mentre The Prestige e Inception mostrano il suo gusto per i rompicapi e i colpi di scena. Insieme al fratello Jonathan, sceneggiatore, costruisce storie in cui il tempo si piega, si ripete o si dilata.",
   "Difensore della pellicola e del grande formato IMAX, preferisce gli effetti realizzati dal vero alla computer grafica: in Tenet fa schiantare un vero aereo, in Oppenheimer ricrea un'esplosione nucleare senza digitale. Oppenheimer gli vale nel 2024 gli Oscar per il film e la regia; nel 2026 porta in sala The Odyssey, il primo grande film girato interamente con cineprese IMAX."]},
].sort((a, b) => a.f - b.f).map((d, i) => ({...d, r:i + 1, img:`registi/${d.id}.jpg`}));
const RG = {found:new Set(), placed:new Set(), b0:new Set(), opened:new Set(), noted:new Set(), ffnoted:new Set()};
try { const o = JSON.parse(localStorage.getItem("albumfilm.registi") || "{}"); Object.keys(RG).forEach(k => (o[k] || []).forEach(x => RG[k].add(x))); } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-1")) { [...TP].filter(k => k.startsWith("miyazaki:")).forEach(k => TP.delete(k)); saveTP(); ["found","placed","b0","opened","noted"].forEach(k => RG[k].delete("miyazaki")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-1", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-2")) { [...TP].filter(k => k.startsWith("spielberg:")).forEach(k => TP.delete(k)); saveTP(); ["found","placed","b0","opened","noted"].forEach(k => RG[k].delete("spielberg")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-2", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-3")) { ["found","placed","b0","opened"].forEach(k => RG[k].delete("spielberg")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-3", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-4")) { ["found","placed","b0","opened"].forEach(k => RG[k].delete("spielberg")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-4", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-5")) { [...TP].filter(k => k.startsWith("spielberg:") || k.startsWith("miyazaki:")).forEach(k => TP.delete(k)); saveTP(); ["found","placed","b0","opened","noted"].forEach(k => { RG[k].delete("spielberg"); RG[k].delete("miyazaki"); }); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-5", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-6")) { ["found","placed","b0","opened"].forEach(k => { RG[k].delete("spielberg"); RG[k].delete("miyazaki"); }); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-6", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-7")) { ["found","placed","b0","opened"].forEach(k => RG[k].delete("fellini")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-7", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-8")) { ["found","placed","b0","opened"].forEach(k => RG[k].delete("fellini")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-8", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-9")) { ["found","placed","b0","opened"].forEach(k => RG[k].delete("fellini")); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-9", "1"); } } catch(e) {}
// prova una tantum: rimette nelle bustine le ultime 3 carte regista trovate
try { if (!localStorage.getItem("albumfilm.prova-reg-11")) { [...RG.found].slice(-3).forEach(id => ["found","placed","b0","opened","noted"].forEach(k => RG[k].delete(id))); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-11", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-12")) { ["takahata","cameron","kon"].forEach(id => ["found","placed","b0","opened","noted"].forEach(k => RG[k].delete(id))); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-12", "1"); } } catch(e) {}
try { if (!localStorage.getItem("albumfilm.prova-reg-13")) { ["takahata","cameron","kon"].forEach(id => ["found","placed","b0","opened","noted"].forEach(k => RG[k].delete(id))); localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); localStorage.setItem("albumfilm.prova-reg-13", "1"); } } catch(e) {}
const saveRG = () => { try { localStorage.setItem("albumfilm.registi", JSON.stringify(Object.fromEntries(Object.entries(RG).map(([k, v]) => [k, [...v]])))); } catch(e) {} };
const dirById = id => DIRS.find(d => d.id === id);
const dirBinder = d => AUTH.find(a => a.id === d.id);
const DIRNEED = 5;
const dirUnlocked = d => { const a = dirBinder(d); return !!a && temaGot(a) >= DIRNEED; };
// le bustine dei registi non stanno più nell'edicola: si aprono dal raccoglitore dell'autore
const specialPacks = () => [];
const dirPacksLeft = () => DIRS.filter(d => dirUnlocked(d) && !RG.opened.has(d.id));
const CLAP = `<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M4 16h40v20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor"/><path d="M3 7.5L41 2l1.6 9.6L4.6 17z" fill="currentColor"/><path d="M10 6.5l5 8M18 5.4l5 8M26 4.2l5 8M34 3l5 8" stroke="#1c1712" stroke-width="2.6"/><path d="M8 24h32M8 30h22" stroke="#1c1712" stroke-width="1.6" opacity=".55"/></svg>`;
const CLAP2 = `<svg viewBox="0 -8 60 58" overflow="visible" aria-hidden="true"><defs><linearGradient id="cgG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b0"/><stop offset=".5" stop-color="#e2b23a"/><stop offset="1" stop-color="#9a6a12"/></linearGradient></defs><g transform="rotate(-14 8 18)"><rect x="5" y="9" width="50" height="9" rx="1.5" fill="#111"/><path d="M11 9h6l-4 9H7zM23 9h6l-4 9h-6zM35 9h6l-4 9h-6zM47 9h6l-4 9h-6z" fill="#f4efe4"/><rect x="5" y="9" width="50" height="9" rx="1.5" fill="none" stroke="url(#cgG)" stroke-width="1.2"/></g><rect x="5" y="20" width="50" height="9" rx="1" fill="#111"/><path d="M11 20h6l-4 9H7zM23 20h6l-4 9h-6zM35 20h6l-4 9h-6zM47 20h6l-4 9h-6z" fill="#f4efe4"/><rect x="5" y="29" width="50" height="19" rx="1.5" fill="#141414"/><rect x="5" y="20" width="50" height="28" rx="1.5" fill="none" stroke="url(#cgG)" stroke-width="1.4"/><path d="M9 34h42M9 40h42M30 34v12" stroke="url(#cgG)" stroke-width=".9" opacity=".85"/><path d="M11 37.4h7M33 37.4h9M11 43.4h10M33 43.4h6" stroke="#f4efe4" stroke-width="1.4" stroke-linecap="round" opacity=".75"/><circle cx="8" cy="19" r="2.6" fill="url(#cgG)" stroke="#111" stroke-width=".8"/></svg>`;
const rgCard = d => `<div class="rgcard"><div class="rgph"><img src="${d.img}" alt="Ritratto di ${esc(d.t)}" loading="lazy" onerror="this.parentNode.classList.add('nofoto');this.remove()"></div><div class="rgplate" style="--nl:${d.t.length}"><b>${esc(d.t)}</b><span>${d.b}</span></div><svg class="rgstar" viewBox="0 0 100 96" aria-hidden="true"><path d="M50 3l13.6 29.6 32.4 3.8-24 22.2 6.4 32L50 74.6 21.6 90.6l6.4-32L4 36.4l32.4-3.8z" fill="url(#rgP)" stroke="url(#rgB)" stroke-width="5" stroke-linejoin="round"/><path d="M36 30l4-9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/></svg><i class="rgshine"></i></div>`;
let DBK = 0; const dbagHTML = () => { const k = ++DBK; return `<span class="dbag"><span class="bag ybag dirbag"><span class="crimp t"></span><span class="crimp b"></span><span class="perf l"></span><span class="perf r"></span><span class="frm"></span><span class="lbl"><svg class="dstar" viewBox="0 0 100 100"><defs><linearGradient id="dsg${k}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dc95"/><stop offset=".5" stop-color="#c39437"/><stop offset="1" stop-color="#ecc870"/></linearGradient><linearGradient id="dsp${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9877d"/><stop offset="1" stop-color="#b9665e"/></linearGradient></defs><polygon points="50.00,5.00 60.78,38.17 95.65,38.17 67.44,58.67 78.21,91.83 50.00,71.34 21.79,91.83 32.56,58.67 4.35,38.17 39.22,38.17" fill="url(#dsg${k})" stroke="url(#dsg${k})" stroke-width="1.5" stroke-linejoin="round"/><polygon points="50.00,14.00 58.76,40.95 87.09,40.95 64.17,57.60 72.92,84.55 50.00,67.90 27.08,84.55 35.83,57.60 12.91,40.95 41.24,40.95" fill="url(#dsp${k})"/><circle cx="50" cy="53" r="14.5" fill="#231f1d" stroke="url(#dsg${k})" stroke-width="2.2"/><g transform="translate(50 53) scale(.88) translate(-12.8 -11.5)"><circle cx="7" cy="6.5" r="4" fill="url(#dsg${k})"/><circle cx="7.00" cy="4.40" r=".85" fill="#231f1d"/><circle cx="8.82" cy="7.55" r=".85" fill="#231f1d"/><circle cx="5.18" cy="7.55" r=".85" fill="#231f1d"/><circle cx="7" cy="6.5" r=".6" fill="#231f1d"/><circle cx="15.5" cy="6.5" r="4" fill="url(#dsg${k})"/><circle cx="15.50" cy="4.40" r=".85" fill="#231f1d"/><circle cx="17.32" cy="7.55" r=".85" fill="#231f1d"/><circle cx="13.68" cy="7.55" r=".85" fill="#231f1d"/><circle cx="15.5" cy="6.5" r=".6" fill="#231f1d"/><rect x="3" y="11" width="13.5" height="8.5" rx="1.6" fill="url(#dsg${k})"/><rect x="5" y="13" width="5" height="1.2" rx=".6" fill="#231f1d" opacity=".55"/><path d="M16.5 13.6 L22 10.8 Q22.6 10.5 22.6 11.2 V19.3 Q22.6 20 22 19.7 L16.5 16.9 Z" fill="url(#dsg${k})"/></g></svg><span class="l1">Album</span><span class="l2">dei film</span></span></span></span>`; };
// pagina dei registi nell'album principale
let AMODE = "film";
function setAMode(m){
  AMODE = m; setTimeout(rgTrayUpdate, 0); document.querySelectorAll("#atabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === m));
  $("album").hidden = m !== "film"; $("regPage").hidden = m !== "reg"; if (m === "reg") renderReg();
}
const rgHand = () => DIRS.filter(d => RG.found.has(d.id) && !RG.placed.has(d.id));
function renderReg(){
  const h = rgHand(), np = DIRS.filter(d => RG.placed.has(d.id)).length;
  $("regPage").innerHTML = `<section class="page rpage"><div class="hd"><h2>Registi</h2><span class="yrs">in ordine di primo film · ${np} / ${DIRS.length}</span></div>
    <p class="rgintro">Sistema almeno ${DIRNEED} film nel raccoglitore di un regista: la sua bustina speciale si apre lì.</p>
    <div class="grid rggrid">${DIRS.map(d => `<div class="slot rgslot" id="rg-${d.id}">${RG.placed.has(d.id) ? `<button class="rgbtn" type="button" data-dir="${d.id}" aria-label="${esc(d.t)}">${rgCard(d)}</button>${rgCap(d)}` : `<div class="empty rgemp" data-dir="${d.id}"><div class="pic"><b>R${d.r}</b></div></div><div class="cap"><span></span><span>${d.f}</span></div>`}</div>`).join("")}</div></section>`;
  rgTrayUpdate();
}
// la mano dei registi: le carte nuove salgono dal basso come nell'album
const rgTray = document.createElement("div"); rgTray.className = "rgtray"; rgTray.hidden = true; document.body.appendChild(rgTray);
function rgTrayUpdate(){
  const h = (() => { try { return rgHand(); } catch(e) { return []; } })(), show = AMODE === "reg" && VIEW === "home" && h.length > 0;
  document.body.classList.toggle("regmode", AMODE === "reg" && VIEW === "home");
  if (!show) { if (!rgTray.hidden) { anim(rgTray, [{transform:"translateY(0)"},{transform:"translateY(110%)"}], 380, "cubic-bezier(.4,0,.6,1)").then(() => { if (!rgHand().length || AMODE !== "reg" || VIEW !== "home") rgTray.hidden = true; }); } return; }
  const was = rgTray.hidden, cur = [...rgTray.querySelectorAll(".rghc")].map(b => b.dataset.dir).join();
  if (was || cur !== h.map(d => d.id).join()) rgTray.innerHTML = `<p class="rgtl">${h.length === 1 ? "1 carta regista" : h.length + " carte regista"}: tocca la casella giusta</p><div class="rgtrow">${h.map(d => `<button class="rghc" type="button" data-dir="${d.id}" aria-label="${esc(d.t)}, R${d.r}">${rgCard(d)}<b>R${d.r}</b></button>`).join("")}</div>`;
  const tl = rgTray.querySelector(".rgtl"); if (tl) tl.textContent = `${h.length === 1 ? "1 carta regista" : h.length + " carte regista"}: tocca la casella giusta`;
  if (was) { rgTray.hidden = false; anim(rgTray, [{transform:"translateY(110%)"},{transform:"translateY(0)"}], 650, "cubic-bezier(.2,.85,.25,1)");
    [...rgTray.querySelectorAll(".rghc")].forEach((el, k) => anim(el, [{transform:"translateY(50px) scale(.8)", opacity:0},{transform:"none", opacity:1}], 700, "cubic-bezier(.2,1.2,.3,1)", 200 + k*110)); }
}
rgTray.addEventListener("click", e => { const hc = e.target.closest(".rghc"); if (!hc) return;
  const s = $("rg-" + hc.dataset.dir); s.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"}); s.classList.remove("target"); void s.offsetWidth; s.classList.add("target"); setTimeout(() => s.classList.remove("target"), 2400);
  anim(hc.querySelector(".rgcard"), [{transform:"translateY(0)"},{transform:"translateY(-8px)"},{transform:"translateY(0)"}], 380, "cubic-bezier(.3,.7,.2,1)"); });
async function rgPlace(d, slot){
  const hc = rgTray.querySelector(`.rghc[data-dir="${d.id}"]`); if (!hc) return;
  const a = hc.querySelector(".rgcard").getBoundingClientRect(), b = slot.querySelector(".pic").getBoundingClientRect();
  RG.placed.add(d.id); saveRG();
  if (!RM()) {
    const fl = document.createElement("div"); fl.className = "rgfly"; fl.innerHTML = rgCard(d); Object.assign(fl.style, {left:a.left+"px", top:a.top+"px", width:a.width+"px", height:a.height+"px"}); document.body.appendChild(fl);
    hc.style.visibility = "hidden";
    await fl.animate([{transform:"none"},{transform:`translate(${(b.left - a.left)*.5}px,${(b.top - a.top)*.5 - 60}px) scale(${(b.width/a.width + 1)/2*1.15}) rotate(-4deg)`, offset:.55},{transform:`translate(${b.left - a.left}px,${b.top - a.top}px) scale(${b.width/a.width},${b.height/a.height})`}], {duration:1500, easing:"cubic-bezier(.35,0,.2,1)", fill:"forwards"}).finished;
    // la carta si posa: la casella mostra subito la carta, poi si toglie quella in volo (niente buco tra le due)
    slot.innerHTML = `<button class="rgbtn" type="button" data-dir="${d.id}" aria-label="${esc(d.t)}">${rgCard(d)}</button>${rgCap(d)}`;
    requestAnimationFrame(() => fl.remove());
    await anim(hc, [{width:hc.offsetWidth + "px", opacity:1},{width:"0px", marginRight:"-12px", opacity:0}], 380, "cubic-bezier(.4,0,.2,1)");
  }
  hc.remove();
  renderReg(); try { stats(); } catch(e) {}
  const s = $("rg-" + d.id); s.classList.add("rgstick"); setTimeout(() => s.classList.remove("rgstick"), 2200);
  if (!RM()) anim(s.querySelector(".rgcard"), [{transform:"scale(1.06)", filter:"brightness(1.45)"},{transform:"none", filter:"none"}], 1400, "cubic-bezier(.25,.8,.3,1)");
}
$("regPage").addEventListener("click", e => {
  const em = e.target.closest(".rgemp");
  if (em) { const d = dirById(em.dataset.dir);
    if (RG.found.has(d.id)) return rgPlace(d, em.parentElement);
    anim(em, [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}], 380, "ease-out"); return; }
  const pb = e.target.closest(".rgbtn"); if (pb) rgInfo(dirById(pb.dataset.dir));
});
// scheda del regista
const rgInfoEl = document.createElement("div"); rgInfoEl.className = "rginfo"; rgInfoEl.hidden = true; document.body.appendChild(rgInfoEl);
const rgFF = d => FILMS.find(f => f.y === d.f && f.d.includes(d.t.split(" ").pop()));
const rgFFgot = d => { const f = rgFF(d); return !!f && (seen.has(f.id) || placed(f)); };
// l'avviso "primo film scoperto" vale solo per i film incollati: chi l'ha avuto prima di incollarlo lo rivedrà quando lo incolla
try { let ch = false; DIRS.forEach(d => { const f = rgFF(d); if (RG.ffnoted.has(d.id) && !(f && placed(f))) { RG.ffnoted.delete(d.id); ch = true; } }); if (ch) saveRG(); } catch(e) {}
const rgBack = d => { const sur = d.t.split(" ").pop(), inAlb = FILMS.filter(f => f.d.includes(sur)).length;
  return `<div class="rgbk"><div class="rgbin"><div class="top"><span>R${d.r}</span><span>${d.b}</span></div><h3>${esc(d.t)}</h3><p class="orig">Regista · ${esc(d.p)}</p>
  <dl><dt>Nascita</dt><dd>${esc(d.nasc)}</dd>${d.mort ? `<dt>Morte</dt><dd>${esc(d.mort)}</dd>` : ""}<dt>Esordio</dt><dd>${rgFFgot(d) ? `${esc(d.ff)} (${d.f})` : "? ? ?"}</dd><dt>Film diretti</dt><dd>${d.nf} film</dd><dt>Nell'album</dt><dd>${inAlb === 1 ? "1 film" : inAlb + " film"}</dd><dt>Premi</dt><dd>${esc(d.premi)}</dd></dl>
  <p class="why">${esc(d.why)}</p>${d.ctx.map(x => `<p class="ctx">${esc(x)}</p>`).join("")}</div></div>`; };
function rgInfo(d){
  const ff = rgFF(d), got = rgFFgot(d);
  rgInfoEl.innerHTML = `<div class="rgibox"><div class="rgiflip" role="button" tabindex="0" aria-label="Gira la carta"><div class="rgifr">${rgCard(d)}</div>${rgBack(d)}</div><p class="rgihint">Tocca la carta per girarla</p>
    <div class="rgiff"><div class="rgffp${got ? "" : " off"}">${got ? `<img src="${esc(ff.img)}" alt="">` : `<span>?</span>`}</div><div><small>Primo film</small><b>${got ? esc(d.ff) : "? ? ?"}</b><span>${got ? d.f : "ancora da scoprire"}</span></div></div></div>`;
  rgInfoEl.hidden = false; requestAnimationFrame(() => rgInfoEl.classList.add("on"));
  anim(rgInfoEl.querySelector(".rgibox"), [{transform:"translateY(30px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)");
}
rgInfoEl.addEventListener("click", e => {
  const fl = e.target.closest(".rgiflip"); if (fl) { if (!getSelection().toString()) fl.classList.toggle("turned"); return; }
  if (e.target.closest(".rgibox")) return;
  rgInfoEl.classList.remove("on"); setTimeout(() => rgInfoEl.hidden = true, 250); });
// avviso: bustina speciale sbloccata
async function rgUnlockNote(d){
  if (!RM()) await wait2(450);
  const o = document.createElement("div"); o.className = "rgnote";
  o.innerHTML = `<div class="rgnbox"><div class="rgnbag">${dbagHTML()}${[0,1,2,3,4,5].map(k => `<i class="rgsp" style="--x:${[8,88,20,76,46,62][k]}%;--d:${k*.45}s"></i>`).join("")}</div><p class="rgnk">Bustina speciale sbloccata</p><h4>${esc(d.t)}</h4><p>Hai sistemato ${DIRNEED} film del regista. Tocca per aprire la sua bustina.</p></div>`;
  document.body.appendChild(o);
  const bx = o.querySelector(".rgnbox"), bag = o.querySelector(".dbag"), parts = [...bx.querySelectorAll(".rgnk, h4, p")];
  if (!RM()) {
    o.animate([{background:"rgba(8,7,6,0)", backdropFilter:"blur(0px)"},{background:"rgba(8,7,6,.55)", backdropFilter:"blur(3px)"}], {duration:900, easing:"ease-out", fill:"forwards"});
    bx.animate([{transform:"translateY(48px) scale(.94)", opacity:0, filter:"blur(6px)"},{transform:"none", opacity:1, filter:"blur(0)"}], {duration:850, delay:150, easing:"cubic-bezier(.22,1,.36,1)", fill:"both"});
    bag.animate([{transform:"translateY(26px) scale(.82) rotate(-6deg)", opacity:0},{transform:"translateY(-4px) scale(1.02) rotate(1.5deg)", opacity:1, offset:.7},{transform:"none", opacity:1}], {duration:1100, delay:450, easing:"cubic-bezier(.22,1,.36,1)", fill:"both"}).finished.then(() => bag.classList.add("float"));
    parts.forEach((el, k) => el.animate([{transform:"translateY(10px)", opacity:0},{transform:"none", opacity:1}], {duration:600, delay:700 + k*110, easing:"ease-out", fill:"both"}));
  } else o.style.background = "rgba(8,7,6,.55)";
  return new Promise(r => o.addEventListener("click", async () => { if (o._c) return; o._c = true;
    if (!RM()) { o.animate([{opacity:1},{opacity:0}], {duration:450, easing:"ease-in", fill:"forwards"}); await bx.animate([{transform:"none"},{transform:"translateY(24px) scale(.97)"}], {duration:450, easing:"ease-in", fill:"forwards"}).finished; }
    o.remove(); r(); }));
}
async function checkDirUnlock(a){
  const d = a.aut && dirById(a.id); if (!d || RG.opened.has(d.id) || RG.found.has(d.id) || !dirUnlocked(d)) return;
  if (checkDirUnlock.busy) return; checkDirUnlock.busy = true;
  try { RG.noted.add(d.id); saveRG();
    // l'avviso propone subito la bustina: toccandolo si apre qui, nel raccoglitore
    await rgUnlockNote(d); await openDirPack(d, true); } finally { checkDirUnlock.busy = false; }
}
// più bustine speciali aperte insieme, come le bustine normali
async function openDirPacks(list){
  const n = list.length, cols = Math.min(n, n > 6 ? 5 : n > 4 ? 3 : n), rows = Math.ceil(n / cols);
  const o = document.createElement("div"); o.className = "dpo multi";
  o.style.setProperty("--cols", cols); o.style.setProperty("--rows", rows);
  o.innerHTML = `<div class="dprow">${list.map(d => `<div class="dpst"><div class="dpcard"><div class="dpflip"><div class="dpback">${CLAP}</div><div class="dpfront">${rgCard(d)}</div></div></div><div class="dptop">${dbagHTML()}</div><div class="dpbody">${dbagHTML()}</div></div>`).join("")}</div><p class="dptxt">Tocca per aprirle tutte</p>`;
  document.body.appendChild(o); requestAnimationFrame(() => o.classList.add("on"));
  const sts = [...o.querySelectorAll(".dpst")], txt = o.querySelector(".dptxt");
  const tap = () => new Promise(r => o.addEventListener("click", r, {once:true}));
  if (!RM()) await Promise.all(sts.map((st, i) => anim(st, [{transform:"translateY(60px) scale(.8)", opacity:0},{transform:"none", opacity:1}], 600, "cubic-bezier(.2,1,.3,1)", i*90)));
  sts.forEach((st, i) => { st.style.animationDelay = (-i*.27) + "s"; st.classList.add("wob"); });
  await tap(); sts.forEach(st => st.classList.remove("wob")); txt.textContent = "";
  list.forEach(d => { RG.opened.add(d.id); RG.found.add(d.id); }); saveRG();
  // le bustine si strappano insieme: le carte escono coperte
  const tearOne = async (st, i) => {
    const top = st.querySelector(".dptop"), body = st.querySelector(".dpbody"), card = st.querySelector(".dpcard");
    if (RM()) { top.remove(); body.remove(); return; }
    await wait2(i*90);
    await anim(st, [{transform:"none"},{transform:"translateX(-5px) rotate(-2deg)"},{transform:"translateX(5px) rotate(2deg)"},{transform:"translateX(-3px)"},{transform:"none"}], 380, "ease-in-out");
    top.animate([{transform:"none"},{transform:"translate(40px,-70px) rotate(28deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.3,.6,.3,1)", fill:"forwards"});
    await wait2(220);
    await card.animate([{transform:"translateY(0)"},{transform:"translateY(-62%)"}], {duration:650, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"}).finished;
    body.animate([{transform:"none", opacity:1},{transform:"translateY(120px) rotate(-6deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.5,0,.8,.4)", fill:"forwards"});
  };
  await Promise.all(sts.map(tearOne));
  // le carte si raccolgono in un'unica pila al centro, come nelle bustine normali
  const vw = innerWidth, vh = innerHeight, W = Math.round(Math.min(250, vw*.62, (vh - 230)*2/3)), H = Math.round(W*1.5);
  const cx = vw/2, cy = Math.max(H/2 + 40, vh/2 - 40);
  const pile = document.createElement("div"); pile.className = "dppile"; o.appendChild(pile);
  const stT = k => { const q = Math.min(k, 2); return `translate(0px,${-q*16}px) scale(${1 - q*.045})`; };
  const stF = k => k ? "brightness(.42) blur(1.5px)" : "none";
  const cards = sts.map((st, k) => { const src = st.querySelector(".dpcard"), rr = src.getBoundingClientRect();
    const el = document.createElement("div"); el.className = "dppc"; el.innerHTML = `<div class="dpflip"><div class="dpback">${CLAP}</div><div class="dpfront">${rgCard(list[k])}</div></div>`;
    Object.assign(el.style, {left:(cx - W/2)+"px", top:(cy - H/2)+"px", width:W+"px", height:H+"px", zIndex:50 - k});
    pile.appendChild(el); src.style.visibility = "hidden";
    const from = `translate(${rr.left + rr.width/2 - cx}px,${rr.top + rr.height/2 - cy}px) scale(${rr.width/W})`;
    return {el, from, d:list[k], t:stT(k)}; });
  const row = o.querySelector(".dprow");
  if (!RM()) { row.animate([{opacity:1},{opacity:0}], {duration:400, fill:"forwards"});
    await Promise.all(cards.map((c, k) => c.el.animate([{transform:c.from, filter:"none"},{transform:`translate(0px,${-H*.08}px) scale(1.04)`, filter:"none", offset:.55},{transform:c.t, filter:stF(k), opacity:k > 2 ? 0 : 1}], {duration:800, delay:(cards.length - 1 - k)*90, easing:"cubic-bezier(.25,.8,.3,1)", fill:"forwards"}).finished)); }
  else { row.style.opacity = 0; cards.forEach((c, k) => { c.el.style.transform = c.t; c.el.style.filter = stF(k); if (k > 2) c.el.style.opacity = 0; }); }
  row.style.display = "none";
  const dots = document.createElement("div"); dots.className = "dpdots"; o.appendChild(dots);
  Object.assign(dots.style, {position:"fixed", left:0, right:0, top:(cy + H/2 + 18)+"px"});
  Object.assign(txt.style, {position:"fixed", left:0, right:0, top:(cy + H/2 + 36)+"px"});
  const setDots = s => dots.innerHTML = cards.map((c, i) => `<i class="${i < s ? "on" : ""}"></i>`).join("");
  // una alla volta: tocca per girare la carta, tocca per passare alla successiva
  for (let s = 0; s < cards.length; s++) {
    setDots(s); txt.textContent = "Tocca per girare la carta";
    await tap(); txt.textContent = "";
    const c = cards[s], fl = c.el.querySelector(".dpflip");
    if (!RM()) { c.el.animate([{transform:c.t},{transform:c.t + " scale(1.06)", offset:.45},{transform:c.t}], {duration:900, easing:"cubic-bezier(.3,.7,.2,1)"});
      setTimeout(() => c.el.classList.add("rev"), 380);
      await fl.animate([{transform:"rotateY(0)"},{transform:"rotateY(180deg)"}], {duration:900, easing:"cubic-bezier(.3,.7,.2,1)", fill:"forwards"}).finished; }
    else fl.style.transform = "rotateY(180deg)";
    c.el.classList.add("rev");
    txt.innerHTML = `<b>${esc(c.d.t)}</b><br>Incollala nella pagina Registi dell'album, casella R${c.d.r}`;
    await tap(); txt.textContent = "";
    const rest = cards.slice(s + 1);
    if (!RM()) { c.el.animate([{transform:c.t, opacity:1},{transform:`translate(0px,${vh*.55}px) scale(.32) rotate(7deg)`, opacity:0}], {duration:700, easing:"cubic-bezier(.55,0,.75,.3)", fill:"forwards"});
      if (rest.length) { await wait2(140); await Promise.all(rest.map((o2, k) => { const to = stT(k); const a = o2.el.animate([{transform:o2.t, filter:stF(k + 1), opacity:k + 1 > 2 ? 0 : 1},{transform:to, filter:stF(k), opacity:k > 2 ? 0 : 1}], {duration:700, delay:Math.min(k, 3)*60, easing:"cubic-bezier(.22,.9,.25,1)", fill:"forwards"}).finished; o2.t = to; return a; })); }
      else await wait2(450); }
    else { c.el.remove(); rest.forEach((o2, k) => { o2.t = stT(k); o2.el.style.transform = o2.t; o2.el.style.filter = stF(k); o2.el.style.opacity = k > 2 ? 0 : 1; }); }
  }
  o.classList.remove("on"); await wait2(250); o.remove();
  renderShelf(); stats(); try { temiBadge(); if (VIEW === "temi") renderTemi(); } catch(e) {} if (AMODE === "reg") renderReg();
}
// apertura della bustina speciale
async function openDirPack(d, here){
  const o = document.createElement("div"); o.className = "dpo";
  o.innerHTML = `<div class="dpst"><div class="dpcard"><div class="dpflip"><div class="dpback">${CLAP}</div><div class="dpfront">${rgCard(d)}</div></div></div><div class="dptop">${dbagHTML()}</div><div class="dpbody">${dbagHTML()}</div></div><p class="dptxt">Tocca la bustina per aprirla</p>`;
  document.body.appendChild(o); requestAnimationFrame(() => o.classList.add("on"));
  const st = o.querySelector(".dpst"), top = o.querySelector(".dptop"), body = o.querySelector(".dpbody"), card = o.querySelector(".dpcard"), flip = o.querySelector(".dpflip"), txt = o.querySelector(".dptxt");
  const tap = () => new Promise(r => o.addEventListener("click", r, {once:true}));
  if (!RM()) await anim(st, [{transform:"translateY(60px) scale(.8)", opacity:0},{transform:"none", opacity:1}], 600, "cubic-bezier(.2,1,.3,1)");
  st.classList.add("wob");
  await tap(); st.classList.remove("wob"); txt.textContent = "";
  RG.opened.add(d.id); RG.found.add(d.id); saveRG();
  if (!RM()) {
    await anim(st, [{transform:"none"},{transform:"translateX(-5px) rotate(-2deg)"},{transform:"translateX(5px) rotate(2deg)"},{transform:"translateX(-3px)"},{transform:"none"}], 420, "ease-in-out");
    top.animate([{transform:"none"},{transform:"translate(70px,-90px) rotate(28deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.3,.6,.3,1)", fill:"forwards"});
    await wait2(250);
    await card.animate([{transform:"translateY(0)"},{transform:"translateY(-62%)"}], {duration:700, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"}).finished;
    body.animate([{transform:"none", opacity:1},{transform:"translateY(140px) rotate(-6deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.5,0,.8,.4)", fill:"forwards"});
    await card.animate([{transform:"translateY(-62%)"},{transform:"translateY(-6%) scale(1.32)"}], {duration:650, easing:"cubic-bezier(.3,.7,.3,1)", fill:"forwards"}).finished;
    await flip.animate([{transform:"rotateY(0)"},{transform:"rotateY(180deg)"}], {duration:800, easing:"cubic-bezier(.45,.05,.25,1)", fill:"forwards"}).finished;
    o.classList.add("rev");
  } else { top.remove(); body.remove(); flip.style.transform = "rotateY(180deg)"; o.classList.add("rev"); }
  txt.innerHTML = here ? `<b>${esc(d.t)}</b><br>Incollala nella casella del regista, in cima al raccoglitore` : `<b>${esc(d.t)}</b><br>Incollala nella pagina Registi dell'album, casella R${d.r}`;
  await tap(); o.classList.remove("on"); await wait2(250); o.remove();
  renderShelf(); stats(); try { temiBadge(); if (VIEW === "temi") renderTemi(); } catch(e) {} if (AMODE === "reg") renderReg();
}
// bustine dei cortometraggi: si strappano insieme, poi le carte (3 per bustina) si girano una alla volta dalla pila
const SHBACKICO = `<svg viewBox="0 0 100 84" aria-hidden="true">${REEL.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")}</svg>`;
async function openShPacks(idx){
  const packs = idx.map(i => SHPACKS[i]), n = packs.length;
  // come per le bustine normali: aprendole tutte insieme se ne vede una sola, con le altre impilate dietro e il numero
  const o = document.createElement("div"); o.className = "dpo shp";
  const stack = n > 1 ? `<div class="shms">${Array.from({length:Math.min(4, n - 1)}, (_, i) => `<span class="ms" style="--i:${i + 1}">${sbagHTML()}</span>`).join("")}</div><em class="mcount">×${n}</em>` : "";
  o.innerHTML = `<div class="dprow"><div class="dpst">${stack}<div class="dpcard"><div class="dpflip"><div class="dpback">${SHBACKICO}</div><div class="dpfront">${shCard(packs[0][0])}</div></div></div><div class="dptop">${sbagHTML()}</div><div class="dpbody">${sbagHTML()}</div></div></div><p class="dptxt">${n > 1 ? `Tocca per aprire tutte e ${n} le bustine` : "Tocca la bustina per aprirla"}</p><button class="pkskip shskip" type="button">Salta ›</button>`;
  document.body.appendChild(o); requestAnimationFrame(() => o.classList.add("on"));
  const sts = [...o.querySelectorAll(".dpst")], txt = o.querySelector(".dptxt");
  // «Salta»: le carte risultano trovate e si torna subito all'album
  let skipped = false, closed = false;
  const markFound = () => { idx.forEach(i => SHS.opened.add(i)); packs.flat().forEach(c => SHS.found.add(c.id)); saveSH(); };
  const close = async () => { if (closed) return; closed = true; o.classList.remove("on"); await wait2(250); o.remove();
    renderShelf(); stats(); try { temiBadge(); if (VIEW === "temi") renderTemi(); } catch(e) {} };
  let tapR = null;
  o.querySelector(".shskip").addEventListener("click", e => { e.stopPropagation(); skipped = true; markFound(); o.style.pointerEvents = "none"; if (tapR) tapR(); close(); });
  const tap = () => skipped ? Promise.resolve() : new Promise(r => { tapR = r; o.addEventListener("click", r, {once:true}); });
  if (!RM()) await Promise.all(sts.map((st, i) => anim(st, [{transform:"translateY(60px) scale(.8)", opacity:0},{transform:"none", opacity:1}], 600, "cubic-bezier(.2,1,.3,1)", i*90)));
  sts.forEach((st, i) => { st.style.animationDelay = (-i*.27) + "s"; st.classList.add("wob"); });
  await tap(); if (skipped) return; sts.forEach(st => st.classList.remove("wob")); txt.textContent = "";
  markFound();
  const ms = [...o.querySelectorAll(".shms .ms")], mc = o.querySelector(".mcount");
  if (!RM()) { ms.forEach((m, i) => anim(m, [{transform:getComputedStyle(m).transform, opacity:1},{transform:"translate(0,0) rotate(0)", opacity:0}], 300, "cubic-bezier(.5,0,.7,.4)", i*30)); if (mc) anim(mc, [{transform:"scale(1)", opacity:1},{transform:"scale(.4)", opacity:0}], 250, "ease-in"); }
  setTimeout(() => { ms.forEach(m => m.remove()); if (mc) mc.remove(); }, RM() ? 0 : 420);
  const tearOne = async (st, i) => {
    const top = st.querySelector(".dptop"), body = st.querySelector(".dpbody"), card = st.querySelector(".dpcard");
    if (RM()) { top.remove(); body.remove(); return; }
    await wait2(i*90);
    await anim(st, [{transform:"none"},{transform:"translateX(-5px) rotate(-2deg)"},{transform:"translateX(5px) rotate(2deg)"},{transform:"translateX(-3px)"},{transform:"none"}], 380, "ease-in-out");
    top.animate([{transform:"none"},{transform:"translate(40px,-70px) rotate(28deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.3,.6,.3,1)", fill:"forwards"});
    await wait2(220);
    await card.animate([{transform:"translateY(0)"},{transform:"translateY(-55%)"}], {duration:650, easing:"cubic-bezier(.2,.8,.3,1)", fill:"forwards"}).finished;
    body.animate([{transform:"none", opacity:1},{transform:"translateY(120px) rotate(-6deg)", opacity:0}], {duration:600, easing:"cubic-bezier(.5,0,.8,.4)", fill:"forwards"});
  };
  await Promise.all(sts.map(tearOne)); if (skipped) return;
  // tutte le carte in un'unica pila al centro
  const list = packs.flat(), vw = innerWidth, vh = innerHeight, W = Math.round(Math.min(240, vw*.6, (vh - 230)/1.725)), H = Math.round(W*1.725);
  const cx = vw/2, cy = Math.max(H/2 + 40, vh/2 - 40);
  const pile = document.createElement("div"); pile.className = "dppile"; o.appendChild(pile);
  const stT = k => { const q = Math.min(k, 2); return `translate(0px,${-q*16}px) scale(${1 - q*.045})`; };
  const stF = k => k ? "brightness(.42) blur(1.5px)" : "none";
  const srcs = sts.map(st => st.querySelector(".dpcard").getBoundingClientRect());
  const cards = list.map((c, k) => { const rr = srcs[Math.min(srcs.length - 1, Math.floor(k/3))];
    const el = document.createElement("div"); el.className = "dppc"; el.innerHTML = `<div class="dpflip"><div class="dpback">${SHBACKICO}</div><div class="dpfront">${shCard(c)}</div></div>`;
    Object.assign(el.style, {left:(cx - W/2)+"px", top:(cy - H/2)+"px", width:W+"px", height:H+"px", zIndex:200 - k});
    pile.appendChild(el);
    return {el, from:`translate(${rr.left + rr.width/2 - cx}px,${rr.top + rr.height/2 - cy}px) scale(${rr.width/W})`, d:c, t:stT(k)}; });
  sts.forEach(st => st.querySelector(".dpcard").style.visibility = "hidden");
  const row = o.querySelector(".dprow");
  if (!RM()) { row.animate([{opacity:1},{opacity:0}], {duration:400, fill:"forwards"});
    await Promise.all(cards.map((c, k) => c.el.animate([{transform:c.from, filter:"none", opacity:1},{transform:`translate(0px,${-H*.08}px) scale(1.04)`, filter:"none", offset:.55},{transform:c.t, filter:stF(k), opacity:k > 2 ? 0 : 1}], {duration:800, delay:Math.min(cards.length - 1 - k, 12)*60, easing:"cubic-bezier(.25,.8,.3,1)", fill:"forwards"}).finished)); }
  else { row.style.opacity = 0; cards.forEach((c, k) => { c.el.style.transform = c.t; c.el.style.filter = stF(k); if (k > 2) c.el.style.opacity = 0; }); }
  row.style.display = "none";
  const dots = document.createElement("div"); dots.className = "dpdots"; o.appendChild(dots);
  Object.assign(dots.style, {position:"fixed", left:0, right:0, top:(cy + H/2 + 18)+"px"});
  Object.assign(txt.style, {position:"fixed", left:0, right:0, top:(cy + H/2 + 36)+"px"});
  const setDots = s => dots.innerHTML = cards.length > 18 ? `<span style="color:#d8ecf7;font-size:.8rem">${s + 1} / ${cards.length}</span>` : cards.map((c, i) => `<i class="${i < s ? "on" : ""}"></i>`).join("");
  for (let s = 0; s < cards.length; s++) {
    setDots(s); txt.textContent = "Tocca per girare la carta";
    await tap(); if (skipped) return; txt.textContent = "";
    const c = cards[s], fl = c.el.querySelector(".dpflip");
    if (!RM()) { c.el.animate([{transform:c.t},{transform:c.t + " scale(1.06)", offset:.45},{transform:c.t}], {duration:900, easing:"cubic-bezier(.3,.7,.2,1)"});
      setTimeout(() => c.el.classList.add("rev"), 380);
      await fl.animate([{transform:"rotateY(0)"},{transform:"rotateY(180deg)"}], {duration:900, easing:"cubic-bezier(.3,.7,.2,1)", fill:"forwards"}).finished; }
    else fl.style.transform = "rotateY(180deg)";
    c.el.classList.add("rev");
    txt.innerHTML = `<b>${esc(c.d.t)}</b><br>Inseriscila nel raccoglitore Cortometraggi ${c.d.st}, casella ${c.d.pf} ${c.d.k}`;
    await tap(); if (skipped) return; txt.textContent = "";
    const rest = cards.slice(s + 1);
    if (!RM()) { c.el.animate([{transform:c.t, opacity:1},{transform:`translate(0px,${vh*.55}px) scale(.32) rotate(7deg)`, opacity:0}], {duration:700, easing:"cubic-bezier(.55,0,.75,.3)", fill:"forwards"});
      if (rest.length) { await wait2(140); await Promise.all(rest.slice(0, 4).map((o2, k) => { const to = stT(k); const a = o2.el.animate([{transform:o2.t, filter:stF(k + 1), opacity:k + 1 > 2 ? 0 : 1},{transform:to, filter:stF(k), opacity:k > 2 ? 0 : 1}], {duration:700, delay:k*60, easing:"cubic-bezier(.22,.9,.25,1)", fill:"forwards"}).finished; o2.t = to; return a; })); rest.slice(4).forEach((o2, k) => o2.t = stT(k + 4)); }
      else await wait2(450); }
    else { c.el.remove(); rest.forEach((o2, k) => { o2.t = stT(k); o2.el.style.transform = o2.t; o2.el.style.filter = stF(k); o2.el.style.opacity = k > 2 ? 0 : 1; }); }
  }
  o.querySelector(".shskip").remove(); await close();
}
// casella 0 dei raccoglitori: il regista raccoglie i suoi film
async function dirToBinder(a, slot){
  const d = dirById(a.id); if (!d || !RG.found.has(d.id) || RG.b0.has(d.id) || inserting) return;
  inserting = true;
  RG.b0.add(d.id); saveRG(); renderTemi();
  const ns = $("tBody").querySelector(".aslot"), nc = ns && ns.querySelector(".rgcard");
  if (nc && !RM()) {
    ns.classList.add("b0glow");
    await nc.animate([{transform:"translateY(-40px) scale(1.18) rotate(-3deg)", opacity:0, filter:"brightness(1.4)"},{transform:"translateY(4px) scale(.98)", opacity:1, filter:"brightness(1.6)", offset:.6},{transform:"none", opacity:1, filter:"brightness(1)"}], {duration:1500, easing:"cubic-bezier(.25,.8,.3,1)"}).finished;
    const r = nc.getBoundingClientRect();
    for (let k = 0; k < 12; k++) { const sp = document.createElement("i"); sp.className = "b0sp"; const ang = Math.random()*Math.PI*2, R = r.width*(.55 + Math.random()*.35);
      Object.assign(sp.style, {left:(r.left + r.width/2)+"px", top:(r.top + r.height/2)+"px"}); document.body.appendChild(sp);
      sp.animate([{transform:"translate(-50%,-50%) scale(0)", opacity:1},{transform:`translate(calc(-50% + ${Math.cos(ang)*R}px),calc(-50% + ${Math.sin(ang)*R*1.3}px)) scale(1)`, opacity:1, offset:.5},{transform:`translate(calc(-50% + ${Math.cos(ang)*R*1.15}px),calc(-50% + ${Math.sin(ang)*R*1.45}px)) scale(0)`, opacity:0}], {duration:2000 + Math.random()*700, delay:Math.random()*500, easing:"cubic-bezier(.2,.7,.3,1)", fill:"forwards"}).finished.then(() => sp.remove()); }
    nc.querySelector(".rgshine").animate([{backgroundPosition:"120% 0"},{backgroundPosition:"-120% 0"}], {duration:1600, easing:"ease-in-out"});
    await wait2(2600); ns.classList.remove("b0glow");
  }
  inserting = false; temiBadge();
}



// la sfumatura ai lati dei decenni compare solo dal lato in cui c'è altro da scorrere
(function(){ const sp = document.getElementById("spine"); if (!sp) return;
  const upd = () => { sp.classList.toggle("at-start", sp.scrollLeft <= 2); sp.classList.toggle("at-end", sp.scrollLeft + sp.clientWidth >= sp.scrollWidth - 2); };
  sp.addEventListener("scroll", upd, {passive:true}); addEventListener("resize", upd); setTimeout(upd, 300); setTimeout(upd, 1500); })();
// ---------- pannello delle rarità e dei collegamenti ----------
const RKN = {myth:"Mitiche", leg:"Leggendarie", rare:"Rare", com:"Comuni"};
const rpanel = document.createElement("div"); rpanel.className = "rpanel"; rpanel.hidden = true; rpanel.setAttribute("role", "dialog"); rpanel.setAttribute("aria-modal", "true"); document.body.appendChild(rpanel);
const RKI = {
  myth:`<svg viewBox="0 0 12 12" style="width:20px;height:20px;fill:#e8b84a;filter:drop-shadow(0 0 3px rgba(255,200,80,.8))"><path d="M6 0l1.5 4.5L12 6l-4.5 1.5L6 12l-1.5-4.5L0 6l4.5-1.5z"/></svg>`,
  leg:`<svg viewBox="0 0 20 40" style="width:12px;height:24px">${LKICO.oscar.replace(/^<svg[^>]*>|<\/svg>$/g, "").replace(/lkoG/g, "rpO")}</svg>`,
  rare:`<i style="width:13px;height:13px;transform:rotate(45deg);background:linear-gradient(135deg,#f4f6f8,#8e98a2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)"></i>`,
  com:`<i style="width:14px;height:14px;border-radius:50%;background:#a3a8ad"></i>`,
  links:`<svg style="width:30px;height:30px" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="pclA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f09a6c"/><stop offset="1" stop-color="#9a4320"/></linearGradient><linearGradient id="pclB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe591"/><stop offset="1" stop-color="#c08a22"/></linearGradient><clipPath id="pclC"><rect x="15" y="8" width="10" height="12"/></clipPath></defs><g transform="rotate(-38 20 20)" fill="none"><g stroke="#4a2410" stroke-width="6"><rect x="2" y="14.5" width="21" height="11" rx="5.5"/></g><g stroke="url(#pclA)" stroke-width="3.6"><rect x="2" y="14.5" width="21" height="11" rx="5.5"/></g><g stroke="#5e3f0a" stroke-width="6"><rect x="17" y="14.5" width="21" height="11" rx="5.5"/></g><g stroke="url(#pclB)" stroke-width="3.6"><rect x="17" y="14.5" width="21" height="11" rx="5.5"/></g><g clip-path="url(#pclC)"><g stroke="#4a2410" stroke-width="6"><rect x="2" y="14.5" width="21" height="11" rx="5.5"/></g><g stroke="url(#pclA)" stroke-width="3.6"><rect x="2" y="14.5" width="21" height="11" rx="5.5"/></g></g><path d="M8 13.2h7.5M23.5 13.2h7.5" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".7"/></g></svg>`
};
const rkIcon = k => `<span class="rphi">${RKI[k]}</span>`;
function openRarity(k){
  let body, head;
  if (k === "links") {
    const order = ["insp", "twin", "rival", "saga", "tema", "oscar"], done = LINKS.filter(lkDone).length;
    head = `<h3>${rkIcon(k)}Collegamenti</h3><p class="rpc"><b>${done}</b> / ${LINKS.length} scoperti</p><div class="rpf" role="tablist">${["all", ...order].map(t => { const n = t === "all" ? LINKS.length : LINKS.filter(l => l.type === t).length; if (!n) return "";
      return `<button type="button" class="rpfb${t === "all" ? " on" : ""}" data-f="${t}" role="tab">${t === "all" ? "" : `<i class="rpfi">${LKICO[t]}</i>`}${t === "all" ? "Tutti" : LKL[t]}</button>`; }).join("")}</div>`;
    body = order.map(t => { const ls = LINKS.filter(l => l.type === t); if (!ls.length) return "";
      return `<section class="rpsec" data-t="${t}"><h4><i class="lkti">${LKICO[t]}</i>${LKL[t]} <small>${ls.filter(lkDone).length}/${ls.length}</small></h4>${ls.map(l => { const ok = lkDone(l), ids = lkFilms(l);
        return `<button type="button" class="rplk${ok ? " on" : ""}${ids.length > 3 ? " many" : ""}" data-lk="${l.id}"${ok ? "" : ' aria-disabled="true"'}><span class="rplm">${ids.map(x => { const f = byId(x); return miniHTML(f, isFound(f)); }).join(`<i class="rpls">${LKICO[t]}</i>`)}</span><span class="rplt">${ok ? esc(l.t) : "Incolla tutte le carte per scoprire la storia"}</span></button>`; }).join("")}</section>`; }).join("");
  } else {
    const all = FILMS.filter(f => f.n && f.r === k).sort((a, b) => a.n - b.n), got = all.filter(placed).length;
    head = `<h3>${rkIcon(k)}${RKN[k]}</h3><p class="rpc"><b>${got}</b> / ${all.length} nell'album</p>`;
    body = `<div class="rpgrid">${all.map(f => { const pl = placed(f), fd = isFound(f);
      return `<button type="button" class="rpc-card${pl ? "" : fd ? " hand" : " miss"}" data-id="${esc(f.id)}"${pl ? "" : ' aria-disabled="true"'}>${fd ? `<span class="card${rc(f)}">${pic(f)}</span>` : `<span class="rpq"><b>?</b></span>`}<span class="rpn">${pad(f.n)}</span><span class="rpt">${fd ? esc(f.t) : "Da trovare"}${pl ? "" : fd ? " · da incollare" : ""}</span></button>`; }).join("")}</div>`;
  }
  rpanel.className = "rpanel rp-" + k;
  rpanel.innerHTML = `<div class="rpbox"><div class="rphead"><button type="button" class="rpback" aria-label="Torna indietro"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4L6.5 10l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>${head}</div><div class="rpbody">${body}</div></div>`;
  rpanel.hidden = false; requestAnimationFrame(() => rpanel.classList.add("on"));
  if (!RM()) { anim(rpanel.querySelector(".rpbox"), [{transform:"translateY(40px) scale(.97)", opacity:0},{transform:"none", opacity:1}], 480, "cubic-bezier(.2,.9,.3,1)");
    [...rpanel.querySelectorAll(".rpc-card, .rplk")].slice(0, 24).forEach((el, i) => anim(el, [{transform:"translateY(14px)", opacity:0},{transform:"none", opacity:1}], 380, "ease-out", 120 + i*25)); }
}
function closeRarity(){ rpanel.classList.remove("on"); setTimeout(() => { rpanel.hidden = true; rpanel.innerHTML = ""; }, 280); }
document.querySelector(".rcount").addEventListener("click", e => { const b = e.target.closest(".rbtn"); if (b) openRarity(b.dataset.rk); });
rpanel.addEventListener("click", e => {
  if (!e.target.closest(".rpbox") || e.target.closest(".rpback")) return closeRarity();
  const fb = e.target.closest(".rpfb"); if (fb) { const t = fb.dataset.f;
    rpanel.querySelectorAll(".rpfb").forEach(b => b.classList.toggle("on", b === fb));
    rpanel.querySelectorAll(".rpsec").forEach(sc => sc.hidden = t !== "all" && sc.dataset.t !== t);
    rpanel.querySelector(".rpbody").scrollTop = 0; fb.scrollIntoView({inline:"center", block:"nearest", behavior: RM() ? "auto" : "smooth"});
    if (!RM()) [...rpanel.querySelectorAll(".rpsec:not([hidden]) .rplk")].slice(0, 12).forEach((el, i) => anim(el, [{transform:"translateY(10px)", opacity:0},{transform:"none", opacity:1}], 300, "ease-out", i*30));
    return; }
  const lk = e.target.closest(".rplk.on"); if (lk) return openStory(lk.dataset.lk);
  const c = e.target.closest(".rpc-card:not(.miss):not(.hand)"); if (c) { const f = byId(c.dataset.id); closeRarity();
    setTimeout(() => { if (AMODE !== "film") setAMode("film"); const sb = document.querySelector(`#album button.card[data-id="${CSS.escape(f.id)}"]`); if (!sb) return; sb.scrollIntoView({block:"center", behavior: RM() ? "auto" : "smooth"}); setTimeout(() => openCard(sb), RM() ? 50 : 650); }, 300); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && !rpanel.hidden) closeRarity(); });

// ---------- spille: si vincono completando un raccoglitore ----------
const PINSVG0 = {
 bond:`<svg viewBox="0 0 64 64"><defs><linearGradient id="p7Rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c2"/><stop offset=".45" stop-color="#d9a945"/><stop offset="1" stop-color="#8c5e18"/></linearGradient><linearGradient id="p7Sb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#d9dde2"/><stop offset="1" stop-color="#9aa1a9"/></linearGradient><radialGradient id="p7Eb" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#1b1b1b"/><stop offset="1" stop-color="#030303"/></radialGradient><radialGradient id="p7Cb" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f3ec"/><stop offset="1" stop-color="#b9b2a4"/></radialGradient><clipPath id="p7Kb"><circle cx="32" cy="32" r="26.6"/></clipPath></defs><circle cx="32" cy="32" r="30.5" fill="url(#p7Rb)" stroke="#6e4a14" stroke-width=".8"/><circle cx="32" cy="32" r="26.6" fill="url(#p7Eb)"/><g clip-path="url(#p7Kb)"><path d="M38.07 32.29 L38.25 32.68 L38.41 33.09 L38.55 33.52 L38.67 33.98 L38.76 34.45 L38.83 34.95 L38.87 35.46 L38.88 35.99 L38.86 36.54 L38.81 37.10 L38.72 37.68 L38.60 38.27 L38.43 38.87 L38.23 39.47 L37.98 40.09 L37.69 40.71 L37.35 41.33 L36.96 41.94 L36.53 42.56 L36.05 43.17 L35.51 43.76 L34.93 44.35 L34.29 44.92 L33.60 45.47 L32.85 45.99 L32.05 46.49 L31.20 46.96 L30.29 47.39 L29.33 47.78 L28.31 48.12 L27.24 48.42 L26.13 48.66 L24.96 48.85 L23.74 48.97 L22.48 49.03 L21.18 49.01 L19.83 48.92 L18.45 48.74 L17.04 48.48 L15.60 48.13 L14.13 47.68 L12.64 47.13 L11.14 46.48 L9.62 45.72 L8.11 44.84 L6.59 43.85 L5.09 42.74 L3.60 41.50 L2.14 40.14 L0.71 38.65 L-0.67 37.03 L-2.01 35.27 L-3.29 33.38 L-4.49 31.36 L-5.62 29.20 L-6.65 26.91 L-7.58 24.48 L-8.40 21.92 L-9.10 19.23 L-9.66 16.41 L-10.03 20.39 L-9.24 23.17 L-8.32 25.80 L-7.28 28.30 L-6.13 30.65 L-4.90 32.85 L-3.58 34.90 L-2.19 36.82 L-0.74 38.58 L0.76 40.21 L2.31 41.69 L3.88 43.04 L5.47 44.25 L7.08 45.32 L8.69 46.27 L10.30 47.10 L11.90 47.81 L13.49 48.40 L15.05 48.88 L16.59 49.26 L18.10 49.53 L19.56 49.71 L20.99 49.81 L22.38 49.81 L23.71 49.74 L25.00 49.60 L26.23 49.39 L27.41 49.12 L28.54 48.79 L29.60 48.40 L30.61 47.97 L31.55 47.50 L32.44 47.00 L33.27 46.46 L34.03 45.89 L34.74 45.30 L35.39 44.69 L35.99 44.06 L36.52 43.43 L37.01 42.78 L37.44 42.13 L37.81 41.48 L38.14 40.83 L38.42 40.19 L38.66 39.55 L38.85 38.93 L39.00 38.31 L39.10 37.71 L39.18 37.13 L39.21 36.56 L39.22 36.01 L39.19 35.48 L39.13 34.97 L39.05 34.48 L38.95 34.01 L38.82 33.57 L38.68 33.15 L38.51 32.76 L38.33 32.38 L38.14 32.03 L37.93 31.71Z" fill="url(#p7Sb)"/><path d="M34.78 37.40 L34.53 37.75 L34.26 38.09 L33.95 38.43 L33.62 38.76 L33.26 39.08 L32.86 39.39 L32.44 39.68 L31.99 39.96 L31.50 40.21 L30.99 40.45 L30.44 40.66 L29.87 40.85 L29.27 41.00 L28.64 41.13 L27.98 41.22 L27.30 41.28 L26.60 41.29 L25.87 41.27 L25.12 41.20 L24.35 41.09 L23.57 40.92 L22.77 40.71 L21.96 40.44 L21.13 40.12 L20.31 39.73 L19.48 39.29 L18.65 38.78 L17.82 38.21 L17.00 37.57 L16.19 36.87 L15.40 36.09 L14.63 35.24 L13.89 34.33 L13.17 33.33 L12.50 32.27 L11.86 31.13 L11.27 29.92 L10.73 28.64 L10.25 27.28 L9.83 25.86 L9.49 24.36 L9.22 22.80 L9.03 21.17 L8.93 19.48 L8.93 17.73 L9.03 15.92 L9.25 14.06 L9.57 12.16 L10.02 10.21 L10.60 8.23 L11.31 6.22 L12.16 4.18 L13.16 2.13 L14.31 0.08 L15.62 -1.98 L17.09 -4.02 L18.72 -6.04 L20.53 -8.03 L22.51 -9.98 L24.67 -11.87 L21.03 -10.20 L19.03 -8.13 L17.21 -6.01 L15.57 -3.87 L14.11 -1.70 L12.82 0.47 L11.70 2.64 L10.74 4.80 L9.93 6.94 L9.27 9.05 L8.76 11.13 L8.38 13.16 L8.13 15.15 L8.00 17.08 L7.98 18.95 L8.07 20.76 L8.26 22.50 L8.54 24.17 L8.91 25.76 L9.35 27.28 L9.86 28.72 L10.44 30.09 L11.08 31.37 L11.76 32.57 L12.49 33.70 L13.26 34.74 L14.06 35.70 L14.88 36.59 L15.73 37.39 L16.59 38.12 L17.47 38.78 L18.35 39.36 L19.23 39.88 L20.11 40.32 L20.99 40.71 L21.86 41.02 L22.71 41.28 L23.55 41.48 L24.37 41.63 L25.17 41.73 L25.94 41.77 L26.70 41.78 L27.42 41.74 L28.12 41.66 L28.79 41.54 L29.42 41.39 L30.03 41.22 L30.61 41.01 L31.15 40.78 L31.66 40.53 L32.14 40.25 L32.58 39.97 L33.00 39.66 L33.38 39.35 L33.73 39.02 L34.05 38.69 L34.34 38.36 L34.60 38.02 L34.83 37.67 L35.04 37.33 L35.22 36.99Z" fill="url(#p7Sb)"/><path d="M28.71 37.11 L28.29 37.07 L27.85 37.00 L27.41 36.91 L26.95 36.79 L26.49 36.63 L26.03 36.44 L25.57 36.22 L25.10 35.97 L24.64 35.68 L24.18 35.35 L23.72 34.98 L23.27 34.58 L22.84 34.14 L22.41 33.65 L22.01 33.13 L21.62 32.57 L21.25 31.97 L20.91 31.33 L20.59 30.64 L20.31 29.92 L20.06 29.16 L19.84 28.36 L19.67 27.52 L19.54 26.65 L19.46 25.74 L19.43 24.80 L19.45 23.83 L19.53 22.82 L19.68 21.80 L19.88 20.74 L20.16 19.67 L20.51 18.58 L20.93 17.48 L21.43 16.36 L22.01 15.24 L22.68 14.12 L23.43 13.01 L24.27 11.90 L25.21 10.80 L26.23 9.73 L27.36 8.68 L28.58 7.67 L29.89 6.69 L31.31 5.76 L32.83 4.89 L34.44 4.07 L36.16 3.32 L37.97 2.66 L39.88 2.07 L41.89 1.58 L43.98 1.19 L46.17 0.91 L48.44 0.75 L50.80 0.72 L53.23 0.82 L55.74 1.07 L58.30 1.48 L60.93 2.05 L63.61 2.79 L66.33 3.72 L63.07 1.40 L60.27 0.70 L57.52 0.18 L54.85 -0.16 L52.24 -0.35 L49.71 -0.38 L47.27 -0.26 L44.92 -0.01 L42.67 0.36 L40.51 0.85 L38.45 1.44 L36.50 2.13 L34.66 2.90 L32.92 3.75 L31.29 4.67 L29.77 5.66 L28.36 6.69 L27.05 7.77 L25.86 8.88 L24.76 10.03 L23.77 11.19 L22.88 12.37 L22.08 13.56 L21.38 14.76 L20.78 15.95 L20.26 17.14 L19.82 18.31 L19.47 19.47 L19.19 20.61 L18.99 21.72 L18.86 22.81 L18.80 23.86 L18.79 24.88 L18.85 25.87 L18.96 26.82 L19.11 27.73 L19.32 28.60 L19.56 29.42 L19.84 30.21 L20.16 30.95 L20.51 31.64 L20.88 32.29 L21.28 32.90 L21.70 33.47 L22.13 33.99 L22.58 34.47 L23.03 34.90 L23.50 35.30 L23.97 35.65 L24.45 35.97 L24.92 36.25 L25.39 36.49 L25.86 36.69 L26.33 36.87 L26.78 37.01 L27.23 37.12 L27.67 37.21 L28.09 37.26 L28.50 37.29 L28.90 37.30 L29.29 37.29Z" fill="url(#p7Sb)"/><path d="M25.93 31.71 L25.75 31.32 L25.59 30.91 L25.45 30.48 L25.33 30.02 L25.24 29.55 L25.17 29.05 L25.13 28.54 L25.12 28.01 L25.14 27.46 L25.19 26.90 L25.28 26.32 L25.40 25.73 L25.57 25.13 L25.77 24.53 L26.02 23.91 L26.31 23.29 L26.65 22.67 L27.04 22.06 L27.47 21.44 L27.95 20.83 L28.49 20.24 L29.07 19.65 L29.71 19.08 L30.40 18.53 L31.15 18.01 L31.95 17.51 L32.80 17.04 L33.71 16.61 L34.67 16.22 L35.69 15.88 L36.76 15.58 L37.87 15.34 L39.04 15.15 L40.26 15.03 L41.52 14.97 L42.82 14.99 L44.17 15.08 L45.55 15.26 L46.96 15.52 L48.40 15.87 L49.87 16.32 L51.36 16.87 L52.86 17.52 L54.38 18.28 L55.89 19.16 L57.41 20.15 L58.91 21.26 L60.40 22.50 L61.86 23.86 L63.29 25.35 L64.67 26.97 L66.01 28.73 L67.29 30.62 L68.49 32.64 L69.62 34.80 L70.65 37.09 L71.58 39.52 L72.40 42.08 L73.10 44.77 L73.66 47.59 L74.03 43.61 L73.24 40.83 L72.32 38.20 L71.28 35.70 L70.13 33.35 L68.90 31.15 L67.58 29.10 L66.19 27.18 L64.74 25.42 L63.24 23.79 L61.69 22.31 L60.12 20.96 L58.53 19.75 L56.92 18.68 L55.31 17.73 L53.70 16.90 L52.10 16.19 L50.51 15.60 L48.95 15.12 L47.41 14.74 L45.90 14.47 L44.44 14.29 L43.01 14.19 L41.62 14.19 L40.29 14.26 L39.00 14.40 L37.77 14.61 L36.59 14.88 L35.46 15.21 L34.40 15.60 L33.39 16.03 L32.45 16.50 L31.56 17.00 L30.73 17.54 L29.97 18.11 L29.26 18.70 L28.61 19.31 L28.01 19.94 L27.48 20.57 L26.99 21.22 L26.56 21.87 L26.19 22.52 L25.86 23.17 L25.58 23.81 L25.34 24.45 L25.15 25.07 L25.00 25.69 L24.90 26.29 L24.82 26.87 L24.79 27.44 L24.78 27.99 L24.81 28.52 L24.87 29.03 L24.95 29.52 L25.05 29.99 L25.18 30.43 L25.32 30.85 L25.49 31.24 L25.67 31.62 L25.86 31.97 L26.07 32.29Z" fill="url(#p7Sb)"/><path d="M29.22 26.60 L29.47 26.25 L29.74 25.91 L30.05 25.57 L30.38 25.24 L30.74 24.92 L31.14 24.61 L31.56 24.32 L32.01 24.04 L32.50 23.79 L33.01 23.55 L33.56 23.34 L34.13 23.15 L34.73 23.00 L35.36 22.87 L36.02 22.78 L36.70 22.72 L37.40 22.71 L38.13 22.73 L38.88 22.80 L39.65 22.91 L40.43 23.08 L41.23 23.29 L42.04 23.56 L42.87 23.88 L43.69 24.27 L44.52 24.71 L45.35 25.22 L46.18 25.79 L47.00 26.43 L47.81 27.13 L48.60 27.91 L49.37 28.76 L50.11 29.67 L50.83 30.67 L51.50 31.73 L52.14 32.87 L52.73 34.08 L53.27 35.36 L53.75 36.72 L54.17 38.14 L54.51 39.64 L54.78 41.20 L54.97 42.83 L55.07 44.52 L55.07 46.27 L54.97 48.08 L54.75 49.94 L54.43 51.84 L53.98 53.79 L53.40 55.77 L52.69 57.78 L51.84 59.82 L50.84 61.87 L49.69 63.92 L48.38 65.98 L46.91 68.02 L45.28 70.04 L43.47 72.03 L41.49 73.98 L39.33 75.87 L42.97 74.20 L44.97 72.13 L46.79 70.01 L48.43 67.87 L49.89 65.70 L51.18 63.53 L52.30 61.36 L53.26 59.20 L54.07 57.06 L54.73 54.95 L55.24 52.87 L55.62 50.84 L55.87 48.85 L56.00 46.92 L56.02 45.05 L55.93 43.24 L55.74 41.50 L55.46 39.83 L55.09 38.24 L54.65 36.72 L54.14 35.28 L53.56 33.91 L52.92 32.63 L52.24 31.43 L51.51 30.30 L50.74 29.26 L49.94 28.30 L49.12 27.41 L48.27 26.61 L47.41 25.88 L46.53 25.22 L45.65 24.64 L44.77 24.12 L43.89 23.68 L43.01 23.29 L42.14 22.98 L41.29 22.72 L40.45 22.52 L39.63 22.37 L38.83 22.27 L38.06 22.23 L37.30 22.22 L36.58 22.26 L35.88 22.34 L35.21 22.46 L34.58 22.61 L33.97 22.78 L33.39 22.99 L32.85 23.22 L32.34 23.47 L31.86 23.75 L31.42 24.03 L31.00 24.34 L30.62 24.65 L30.27 24.98 L29.95 25.31 L29.66 25.64 L29.40 25.98 L29.17 26.33 L28.96 26.67 L28.78 27.01Z" fill="url(#p7Sb)"/><path d="M35.29 26.89 L35.71 26.93 L36.15 27.00 L36.59 27.09 L37.05 27.21 L37.51 27.37 L37.97 27.56 L38.43 27.78 L38.90 28.03 L39.36 28.32 L39.82 28.65 L40.28 29.02 L40.73 29.42 L41.16 29.86 L41.59 30.35 L41.99 30.87 L42.38 31.43 L42.75 32.03 L43.09 32.67 L43.41 33.36 L43.69 34.08 L43.94 34.84 L44.16 35.64 L44.33 36.48 L44.46 37.35 L44.54 38.26 L44.57 39.20 L44.55 40.17 L44.47 41.18 L44.32 42.20 L44.12 43.26 L43.84 44.33 L43.49 45.42 L43.07 46.52 L42.57 47.64 L41.99 48.76 L41.32 49.88 L40.57 50.99 L39.73 52.10 L38.79 53.20 L37.77 54.27 L36.64 55.32 L35.42 56.33 L34.11 57.31 L32.69 58.24 L31.17 59.11 L29.56 59.93 L27.84 60.68 L26.03 61.34 L24.12 61.93 L22.11 62.42 L20.02 62.81 L17.83 63.09 L15.56 63.25 L13.20 63.28 L10.77 63.18 L8.26 62.93 L5.70 62.52 L3.07 61.95 L0.39 61.21 L-2.33 60.28 L0.93 62.60 L3.73 63.30 L6.48 63.82 L9.15 64.16 L11.76 64.35 L14.29 64.38 L16.73 64.26 L19.08 64.01 L21.33 63.64 L23.49 63.15 L25.55 62.56 L27.50 61.87 L29.34 61.10 L31.08 60.25 L32.71 59.33 L34.23 58.34 L35.64 57.31 L36.95 56.23 L38.14 55.12 L39.24 53.97 L40.23 52.81 L41.12 51.63 L41.92 50.44 L42.62 49.24 L43.22 48.05 L43.74 46.86 L44.18 45.69 L44.53 44.53 L44.81 43.39 L45.01 42.28 L45.14 41.19 L45.20 40.14 L45.21 39.12 L45.15 38.13 L45.04 37.18 L44.89 36.27 L44.68 35.40 L44.44 34.58 L44.16 33.79 L43.84 33.05 L43.49 32.36 L43.12 31.71 L42.72 31.10 L42.30 30.53 L41.87 30.01 L41.42 29.53 L40.97 29.10 L40.50 28.70 L40.03 28.35 L39.55 28.03 L39.08 27.75 L38.61 27.51 L38.14 27.31 L37.67 27.13 L37.22 26.99 L36.77 26.88 L36.33 26.79 L35.91 26.74 L35.50 26.71 L35.10 26.70 L34.71 26.71Z" fill="url(#p7Sb)"/></g><circle cx="32" cy="32" r="7.4" fill="#050505"/><circle cx="32" cy="32" r="7.4" fill="none" stroke="url(#p7Sb)" stroke-width=".9"/><circle cx="32" cy="32" r="5" fill="url(#p7Cb)"/><circle cx="32" cy="32" r="5" fill="none" stroke="#000" stroke-width=".5" opacity=".5"/><circle cx="32" cy="32" r="26.6" fill="none" stroke="#000" stroke-width="1" opacity=".6"/><path d="M12.5 19 Q20 10.5 31 9.5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".4"/></svg>`,
 gojira:`<svg viewBox="0 0 64 64"><defs><linearGradient id="pzRg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c2"/><stop offset=".45" stop-color="#d9a945"/><stop offset="1" stop-color="#8c5e18"/></linearGradient><linearGradient id="pzBg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#bff3ff"/><stop offset=".8" stop-color="#3fb8ff"/><stop offset="1" stop-color="#2a8fd6"/></linearGradient><linearGradient id="pzWg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14304a"/><stop offset="1" stop-color="#071422"/></linearGradient></defs><g fill="#6e4a14" stroke="#6e4a14" stroke-width="3.2" stroke-linejoin="round"><path d="M28.4 51 Q29.8 30 27.4 6 Q27.2 3 32 3 Q36.8 3 36.6 6 Q34.2 30 35.6 51Z"/><path d="M3.5 50 H60.5 Q62 50 62 51.5 V56.5 Q62 61 57.5 61 H6.5 Q2 61 2 56.5 V51.5 Q2 50 3.5 50Z"/><path d="M5 52 V21 L6.88 19 L8.38 21.6 L10.25 19.6 L12.5 22.2 V52Z"/><path d="M12.2 52 V25 H17.6 V52Z"/><path d="M17.4 52 V34 H18.40 V31 H21.40 V34 H22.4 V52Z"/><path d="M22.2 52 V39 L23.25 37 L24.09 39.6 L25.14 37.6 L26.4 40.2 V52Z"/><path d="M26.2 52 V42 H29.599999999999998 V52Z"/><path d="M51.5 52 V20 H53.00 V17 H57.50 V20 H59.0 V52Z"/><path d="M46.3 52 V25 L47.65 23 L48.73 25.6 L50.08 23.6 L51.699999999999996 26.2 V52Z"/><path d="M41.6 52 V29 H46.6 V52Z"/><path d="M37.6 52 V36 H41.800000000000004 V52Z"/><path d="M34.4 52 V43 L35.25 41 L35.93 43.6 L36.78 41.6 L37.8 44.2 V52Z"/></g><g fill="url(#pzRg)" stroke="url(#pzRg)" stroke-width="2.2" stroke-linejoin="round"><path d="M28.4 51 Q29.8 30 27.4 6 Q27.2 3 32 3 Q36.8 3 36.6 6 Q34.2 30 35.6 51Z"/><path d="M3.5 50 H60.5 Q62 50 62 51.5 V56.5 Q62 61 57.5 61 H6.5 Q2 61 2 56.5 V51.5 Q2 50 3.5 50Z"/><path d="M5 52 V21 L6.88 19 L8.38 21.6 L10.25 19.6 L12.5 22.2 V52Z"/><path d="M12.2 52 V25 H17.6 V52Z"/><path d="M17.4 52 V34 H18.40 V31 H21.40 V34 H22.4 V52Z"/><path d="M22.2 52 V39 L23.25 37 L24.09 39.6 L25.14 37.6 L26.4 40.2 V52Z"/><path d="M26.2 52 V42 H29.599999999999998 V52Z"/><path d="M51.5 52 V20 H53.00 V17 H57.50 V20 H59.0 V52Z"/><path d="M46.3 52 V25 L47.65 23 L48.73 25.6 L50.08 23.6 L51.699999999999996 26.2 V52Z"/><path d="M41.6 52 V29 H46.6 V52Z"/><path d="M37.6 52 V36 H41.800000000000004 V52Z"/><path d="M34.4 52 V43 L35.25 41 L35.93 43.6 L36.78 41.6 L37.8 44.2 V52Z"/></g><path d="M28.4 51 Q29.8 30 27.4 6 Q27.2 3 32 3 Q36.8 3 36.6 6 Q34.2 30 35.6 51Z" fill="url(#pzBg)"/><path d="M32 50 Q32.3 30 31.7 6" stroke="#fff" stroke-width=".9" fill="none" opacity=".9"/><g fill="#e8fbff"><circle cx="26.6" cy="26" r=".55"/><circle cx="37.6" cy="20" r=".5"/><circle cx="25.8" cy="14" r=".45"/><circle cx="38.6" cy="31" r=".55"/></g><path d="M5 52 V21 L6.88 19 L8.38 21.6 L10.25 19.6 L12.5 22.2 V52Z" fill="#18222d"/><path d="M12.2 52 V25 H17.6 V52Z" fill="#111821"/><path d="M17.4 52 V34 H18.40 V31 H21.40 V34 H22.4 V52Z" fill="#18222d"/><path d="M22.2 52 V39 L23.25 37 L24.09 39.6 L25.14 37.6 L26.4 40.2 V52Z" fill="#111821"/><path d="M26.2 52 V42 H29.599999999999998 V52Z" fill="#18222d"/><path d="M51.5 52 V20 H53.00 V17 H57.50 V20 H59.0 V52Z" fill="#111821"/><path d="M46.3 52 V25 L47.65 23 L48.73 25.6 L50.08 23.6 L51.699999999999996 26.2 V52Z" fill="#18222d"/><path d="M41.6 52 V29 H46.6 V52Z" fill="#111821"/><path d="M37.6 52 V36 H41.800000000000004 V52Z" fill="#18222d"/><path d="M34.4 52 V43 L35.25 41 L35.93 43.6 L36.78 41.6 L37.8 44.2 V52Z" fill="#111821"/><rect x="5.90" y="23.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="23.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="9.30" y="23.20" width=".9" height="1.1" fill="#2b3846"/><rect x="5.90" y="25.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="25.60" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="25.60" width=".9" height="1.1" fill="#2b3846"/><rect x="5.90" y="28.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="28.00" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="28.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="5.90" y="30.40" width=".9" height="1.1" fill="#2b3846"/><rect x="7.60" y="30.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="9.30" y="30.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="5.90" y="32.80" width=".9" height="1.1" fill="#2b3846"/><rect x="7.60" y="32.80" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="32.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="5.90" y="35.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="35.20" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="35.20" width=".9" height="1.1" fill="#2b3846"/><rect x="5.90" y="37.60" width=".9" height="1.1" fill="#2b3846"/><rect x="7.60" y="37.60" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="37.60" width=".9" height="1.1" fill="#2b3846"/><rect x="5.90" y="40.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="40.00" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="40.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="5.90" y="42.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="7.60" y="42.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="9.30" y="42.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="5.90" y="44.80" width=".9" height="1.1" fill="#2b3846"/><rect x="7.60" y="44.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="9.30" y="44.80" width=".9" height="1.1" fill="#2b3846"/><rect x="5.90" y="47.20" width=".9" height="1.1" fill="#2b3846"/><rect x="7.60" y="47.20" width=".9" height="1.1" fill="#2b3846"/><rect x="9.30" y="47.20" width=".9" height="1.1" fill="#2b3846"/><path d="M14.90 25 V21" stroke="#d9a945" stroke-width=".6"/><circle cx="14.90" cy="20.8" r=".5" fill="#ff5a4a"/><rect x="13.10" y="29.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="14.80" y="29.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="13.10" y="31.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="14.80" y="31.60" width=".9" height="1.1" fill="#2b3846"/><rect x="13.10" y="34.00" width=".9" height="1.1" fill="#2b3846"/><rect x="14.80" y="34.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="13.10" y="36.40" width=".9" height="1.1" fill="#2b3846"/><rect x="14.80" y="36.40" width=".9" height="1.1" fill="#2b3846"/><rect x="13.10" y="38.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="14.80" y="38.80" width=".9" height="1.1" fill="#2b3846"/><rect x="13.10" y="41.20" width=".9" height="1.1" fill="#2b3846"/><rect x="14.80" y="41.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="13.10" y="43.60" width=".9" height="1.1" fill="#2b3846"/><rect x="14.80" y="43.60" width=".9" height="1.1" fill="#2b3846"/><rect x="13.10" y="46.00" width=".9" height="1.1" fill="#2b3846"/><rect x="14.80" y="46.00" width=".9" height="1.1" fill="#2b3846"/><rect x="13.10" y="48.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="14.80" y="48.40" width=".9" height="1.1" fill="#2b3846"/><rect x="18.30" y="35.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="20.00" y="35.20" width=".9" height="1.1" fill="#2b3846"/><rect x="18.30" y="37.60" width=".9" height="1.1" fill="#2b3846"/><rect x="20.00" y="37.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="18.30" y="40.00" width=".9" height="1.1" fill="#2b3846"/><rect x="20.00" y="40.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="18.30" y="42.40" width=".9" height="1.1" fill="#2b3846"/><rect x="20.00" y="42.40" width=".9" height="1.1" fill="#2b3846"/><rect x="18.30" y="44.80" width=".9" height="1.1" fill="#2b3846"/><rect x="20.00" y="44.80" width=".9" height="1.1" fill="#2b3846"/><rect x="18.30" y="47.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="20.00" y="47.20" width=".9" height="1.1" fill="#2b3846"/><rect x="23.10" y="41.20" width=".9" height="1.1" fill="#2b3846"/><rect x="23.10" y="43.60" width=".9" height="1.1" fill="#2b3846"/><rect x="23.10" y="46.00" width=".9" height="1.1" fill="#2b3846"/><rect x="23.10" y="48.40" width=".9" height="1.1" fill="#2b3846"/><rect x="27.10" y="46.20" width=".9" height="1.1" fill="#2b3846"/><rect x="27.10" y="48.60" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="21.20" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="21.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="21.20" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="23.60" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="23.60" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="23.60" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="26.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="26.00" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="26.00" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="28.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="28.40" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="28.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="52.40" y="30.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="30.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="30.80" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="33.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="33.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="33.20" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="35.60" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="35.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="35.60" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="38.00" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="38.00" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="38.00" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="40.40" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="40.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="40.40" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="42.80" width=".9" height="1.1" fill="#2b3846"/><rect x="54.10" y="42.80" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="42.80" width=".9" height="1.1" fill="#2b3846"/><rect x="52.40" y="45.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="45.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="55.80" y="45.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="52.40" y="47.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="54.10" y="47.60" width=".9" height="1.1" fill="#2b3846"/><rect x="55.80" y="47.60" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="27.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="48.90" y="27.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="47.20" y="29.60" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="29.60" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="32.00" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="32.00" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="34.40" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="34.40" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="36.80" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="36.80" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="39.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="48.90" y="39.20" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="41.60" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="41.60" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="44.00" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="44.00" width=".9" height="1.1" fill="#2b3846"/><rect x="47.20" y="46.40" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="46.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="47.20" y="48.80" width=".9" height="1.1" fill="#2b3846"/><rect x="48.90" y="48.80" width=".9" height="1.1" fill="#ffcf73"/><path d="M44.10 29 V25" stroke="#d9a945" stroke-width=".6"/><circle cx="44.10" cy="24.8" r=".5" fill="#ff5a4a"/><rect x="42.50" y="33.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="44.20" y="33.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="42.50" y="35.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="44.20" y="35.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="42.50" y="38.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="44.20" y="38.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="42.50" y="40.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="44.20" y="40.40" width=".9" height="1.1" fill="#ffcf73"/><rect x="42.50" y="42.80" width=".9" height="1.1" fill="#2b3846"/><rect x="44.20" y="42.80" width=".9" height="1.1" fill="#ffcf73"/><rect x="42.50" y="45.20" width=".9" height="1.1" fill="#2b3846"/><rect x="44.20" y="45.20" width=".9" height="1.1" fill="#2b3846"/><rect x="42.50" y="47.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="44.20" y="47.60" width=".9" height="1.1" fill="#ffcf73"/><rect x="38.50" y="40.20" width=".9" height="1.1" fill="#ffcf73"/><rect x="38.50" y="42.60" width=".9" height="1.1" fill="#2b3846"/><rect x="38.50" y="45.00" width=".9" height="1.1" fill="#ffcf73"/><rect x="38.50" y="47.40" width=".9" height="1.1" fill="#2b3846"/><rect x="35.30" y="45.20" width=".9" height="1.1" fill="#2b3846"/><rect x="35.30" y="47.60" width=".9" height="1.1" fill="#2b3846"/><path d="M3.5 50 H60.5 Q62 50 62 51.5 V56.5 Q62 61 57.5 61 H6.5 Q2 61 2 56.5 V51.5 Q2 50 3.5 50Z" fill="url(#pzWg)"/><g stroke="#bff3ff" stroke-linecap="round"><path d="M29.2 52.6 H34.8" stroke-width=".9" opacity=".95"/><path d="M30 54.6 H34" stroke-width=".8" opacity=".85"/><path d="M28.4 56.6 H31.2 M32.8 56.6 H35.6" stroke-width=".7" opacity=".65"/><path d="M30.4 58.6 H33.6" stroke-width=".6" opacity=".5"/></g><path d="M10 53.4 H13 M50 53.4 H54 M16 57 H18 M46 57 H48.4" stroke="#ffcf73" stroke-width=".45" opacity=".55" stroke-linecap="round"/><path d="M6 51.6 H58" stroke="#3f7fae" stroke-width=".5" opacity=".7"/><path d="M7.6 22 L10.8 20.6" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".35"/></svg>`,
 mcu:`<svg viewBox="0 0 64 64"><defs><linearGradient id="pmR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0c2"/><stop offset=".45" stop-color="#d9a945"/><stop offset="1" stop-color="#8c5e18"/></linearGradient><linearGradient id="pmE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2343f"/><stop offset="1" stop-color="#8e0f19"/></linearGradient><linearGradient id="pmT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e9e2d2"/></linearGradient></defs><path d="M32.00 1.00 58.85 16.50 58.85 47.50 32.00 63.00 5.15 47.50 5.15 16.50z" fill="url(#pmR)" stroke="#6e4a14" stroke-width=".8" stroke-linejoin="round"/><path d="M32.00 5.50 54.95 18.75 54.95 45.25 32.00 58.50 9.05 45.25 9.05 18.75z" fill="url(#pmE)"/><path d="M32.00 5.50 54.95 18.75 54.95 45.25 32.00 58.50 9.05 45.25 9.05 18.75z" fill="none" stroke="#5a0a10" stroke-width="1" opacity=".6"/><path d="M15.6 45V19.5L20 31.5L24.4 19.5V45M37.6 21.5H30V42.8H37.6M40.9 19.5V42.8H48.4V19.5" fill="none" stroke="#5a0a10" stroke-width="6.4" stroke-linejoin="miter" opacity=".5" transform="translate(.7 1)"/><path d="M15.6 45V19.5L20 31.5L24.4 19.5V45M37.6 21.5H30V42.8H37.6M40.9 19.5V42.8H48.4V19.5" fill="none" stroke="#d9a945" stroke-width="5.6" stroke-linejoin="miter"/><path d="M15.6 45V19.5L20 31.5L24.4 19.5V45M37.6 21.5H30V42.8H37.6M40.9 19.5V42.8H48.4V19.5" fill="none" stroke="url(#pmT)" stroke-width="3.8" stroke-linejoin="miter"/><path d="M11.5 22.5 L24 15.3" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".4"/></svg>`,
 disney:`<svg viewBox="0 0 64 64"><defs><linearGradient id="pcR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#d9ab2e"/><stop offset="1" stop-color="#8a5c12"/></linearGradient><linearGradient id="pcW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe0f5"/></linearGradient><linearGradient id="pcB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6fb3ff"/><stop offset="1" stop-color="#1f45a8"/></linearGradient></defs><path d="M9 30h10v26H9z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M9 30h10v26H9z" fill="url(#pcW)"/><path d="M45 30h10v26H45z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M45 30h10v26H45z" fill="url(#pcW)"/><path d="M7.5 31L14 15l6.5 16z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M7.5 31L14 15l6.5 16z" fill="url(#pcB)"/><path d="M43.5 31L50 15l6.5 16z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M43.5 31L50 15l6.5 16z" fill="url(#pcB)"/><path d="M16 38h32v18H16z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M16 38h32v18H16z" fill="url(#pcW)"/><path d="M24 24h16v32H24z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M24 24h16v32H24z" fill="url(#pcW)"/><path d="M22 25.5L32 5l10 20.5z" fill="#c79a2c" stroke="url(#pcR)" stroke-width="3.2" stroke-linejoin="round"/><path d="M22 25.5L32 5l10 20.5z" fill="url(#pcB)"/><path d="M16 38h32" stroke="#c79a2c" stroke-width="1.4"/><path d="M28.5 56v-7a3.5 3.5 0 0 1 7 0v7z" fill="#2c3f8f"/><path d="M30.6 33a1.4 1.4 0 0 1 2.8 0v4h-2.8z" fill="#2c3f8f"/><path d="M12.6 38a1.4 1.4 0 0 1 2.8 0v4h-2.8zM48.6 38a1.4 1.4 0 0 1 2.8 0v4h-2.8z" fill="#2c3f8f"/><path d="M32 5V1" stroke="#8a5c12" stroke-width="1"/><path d="M32 1.2l5 1.4-5 1.4z" fill="#e8b23a"/><path d="M14 15v-3.5M50 15v-3.5" stroke="#8a5c12" stroke-width="1"/><path d="M14 11.6l4 1.1-4 1.1zM50 11.6l4 1.1-4 1.1z" fill="#e8b23a"/><path d="M5 56h54v3.2H5z" fill="url(#pcR)"/><path d="M26.5 9.5L24.5 22" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/><path d="M11.5 21l-1.6 7" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".5"/><circle cx="56" cy="8" r="1.3" fill="#fff6c8"/><circle cx="5" cy="12" r="1" fill="#fff6c8"/></svg>`,
 db:`<svg viewBox="0 0 64 64"><defs><radialGradient id="pbO" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff59a"/><stop offset=".45" stop-color="#ffc21f"/><stop offset="1" stop-color="#f06d0c"/></radialGradient><linearGradient id="pbS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a1c"/><stop offset="1" stop-color="#c8200f"/></linearGradient></defs><circle cx="32" cy="32" r="29" fill="#b85a08"/><circle cx="32" cy="32" r="27" fill="url(#pbO)"/><path d="M32 18l4.1 8.4 9.3 1.4-6.7 6.5 1.6 9.2L32 39.2l-8.3 4.3 1.6-9.2-6.7-6.5 9.3-1.4z" fill="url(#pbS)"/><ellipse cx="22" cy="17" rx="8" ry="4.5" fill="#fff" opacity=".6" transform="rotate(-30 22 17)"/><circle cx="44" cy="47" r="2.5" fill="#fff" opacity=".35"/></svg>`,
 dw:`<svg viewBox="0 0 64 64"><defs><linearGradient id="pwG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#d9ab2e"/><stop offset="1" stop-color="#8a5c12"/></linearGradient><linearGradient id="pwM" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe6"/><stop offset="1" stop-color="#f1c442"/></linearGradient></defs><path d="M32.53 4.04 34.00 4.00 35.47 4.04 36.93 4.15 38.38 4.34 39.82 4.61 41.25 4.95 42.65 5.37 44.03 5.86 45.39 6.42 46.71 7.05 48.00 7.75 49.25 8.52 50.46 9.35 51.62 10.24 52.74 11.19 53.80 12.20 54.81 13.26 55.76 14.38 56.65 15.54 57.48 16.75 58.25 18.00 58.95 19.29 59.58 20.61 60.14 21.97 60.63 23.35 61.05 24.75 61.39 26.18 61.66 27.62 61.85 29.07 61.96 30.53 62.00 32.00 61.96 33.47 61.85 34.93 61.66 36.38 61.39 37.82 61.05 39.25 60.63 40.65 60.14 42.03 59.58 43.39 58.95 44.71 58.25 46.00 57.48 47.25 56.65 48.46 55.76 49.62 54.81 50.74 53.80 51.80 52.74 52.81 51.62 53.76 50.46 54.65 49.25 55.48 48.00 56.25 46.71 56.95 45.39 57.58 44.03 58.14 42.65 58.63 41.25 59.05 39.82 59.39 38.38 59.66 36.93 59.85 35.47 59.96 34.00 60.00 32.53 59.96 31.07 59.85 29.62 59.66 28.18 59.39 26.75 59.05 25.35 58.63 23.97 58.14 22.61 57.58 21.29 56.95 20.00 56.25 18.75 55.48 17.54 54.65 16.38 53.76 15.26 52.81 14.20 51.80 13.19 50.74 12.24 49.62 11.35 48.46 10.52 47.25 9.75 46.00 9.05 44.71 10.33 44.87 11.44 45.35 12.56 45.77 13.71 46.12 14.88 46.42 16.06 46.66 17.25 46.84 18.45 46.95 19.65 47.00 20.86 46.98 22.06 46.91 23.26 46.77 24.44 46.57 25.62 46.30 26.78 45.98 27.92 45.59 29.04 45.15 30.13 44.65 31.20 44.09 32.24 43.48 33.24 42.81 34.20 42.09 35.13 41.32 36.02 40.51 36.86 39.65 37.65 38.74 38.40 37.80 39.10 36.82 39.74 35.80 40.33 34.75 40.87 33.67 41.35 32.56 41.77 31.44 42.12 30.29 42.42 29.12 42.66 27.94 42.84 26.75 42.95 25.55 43.00 24.35 42.98 23.14 42.91 21.94 42.77 20.74 42.57 19.56 42.30 18.38 41.98 17.22 41.59 16.08 41.15 14.96 40.65 13.87 40.09 12.80 39.48 11.76 38.81 10.76 38.09 9.80 37.32 8.87 36.51 7.98 35.65 7.14 34.74 6.35 33.80 5.60 32.82 4.90 31.80 4.26z" fill="url(#pwG)"/><path d="M39.28 7.16 40.57 7.47 41.85 7.84 43.10 8.29 44.33 8.80 45.53 9.37 46.70 10.00 47.83 10.70 48.93 11.45 49.98 12.26 51.00 13.12 51.96 14.04 52.88 15.00 53.74 16.02 54.55 17.07 55.30 18.17 56.00 19.30 56.63 20.47 57.20 21.67 57.71 22.90 58.16 24.15 58.53 25.43 58.84 26.72 59.09 28.03 59.26 29.34 59.37 30.67 59.40 32.00 59.37 33.33 59.26 34.66 59.09 35.97 58.84 37.28 58.53 38.57 58.16 39.85 57.71 41.10 57.20 42.33 56.63 43.53 56.00 44.70 55.30 45.83 54.55 46.93 53.74 47.98 52.88 49.00 51.96 49.96 51.00 50.88 49.98 51.74 48.93 52.55 47.83 53.30 46.70 54.00 45.53 54.63 44.33 55.20 43.10 55.71 41.85 56.16 40.57 56.53 39.28 56.84 37.97 57.09 36.66 57.26 35.33 57.37 34.00 57.40 32.67 57.37 31.34 57.26 30.03 57.09 28.72 56.84 27.43 56.53 26.15 56.16 24.90 55.71 23.67 55.20 22.47 54.63 21.30 54.00 20.17 53.30 19.07 52.55 18.02 51.74 17.00 50.88 16.04 49.96 15.12 49.00 16.45 49.15 17.77 49.30 19.10 49.38 20.43 49.40 21.76 49.34 23.08 49.21 24.39 49.02 25.70 48.75 26.99 48.42 28.25 48.02 29.50 47.56 30.72 47.03 31.91 46.43 33.07 45.78 34.19 45.07 35.27 44.30 36.31 43.47 37.31 42.59 38.26 41.66 39.16 40.68 40.01 39.65 40.80 38.58 41.53 37.47 42.21 36.33 42.82 35.15 43.37 33.94 43.86 32.70 44.29 31.44 44.64 30.16 44.93 28.86 45.15 27.55 45.30 26.23 45.38 24.90 45.40 23.57 45.34 22.24 45.21 20.92 45.02 19.61 44.75 18.30 44.42 17.01 44.02 15.75 43.56 14.50 43.03 13.28 42.43 12.09 41.78 10.93 41.07 9.81 40.30 8.73 39.47 7.69z" fill="url(#pwM)"/><path d="M53 20a22 22 0 0 1 2 18" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/><circle cx="50" cy="44" r="2.2" fill="#e2b33a" opacity=".55"/><circle cx="56" cy="30" r="1.3" fill="#e2b33a" opacity=".5"/><path d="M14 10l1.5 3.5 3.5 1.5-3.5 1.5L14 20l-1.5-3.5L9 15l3.5-1.5z" fill="url(#pwG)"/></svg>`,
 pixar:`<svg viewBox="0 0 64 64"><defs><linearGradient id="ppB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6efdc"/><stop offset="1" stop-color="#c9bc98"/></linearGradient><linearGradient id="ppS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3c6b62"/><stop offset="1" stop-color="#14302b"/></linearGradient></defs><path d="M14 4h36a4 4 0 0 1 4 4v44H10V8a4 4 0 0 1 4-4z" fill="#8a7b56"/><path d="M15 5.5h34a3 3 0 0 1 3 3V51H12V8.5a3 3 0 0 1 3-3z" fill="url(#ppB)"/><rect x="17" y="10" width="30" height="23" rx="3" fill="#7d7258"/><rect x="18.5" y="11.5" width="27" height="20" rx="2.4" fill="url(#ppS)"/><path d="M22 17h9M22 21h14M22 25h6" stroke="#9cf2c8" stroke-width="1.6" stroke-linecap="round"/><rect x="29" y="25" width="2.4" height="3" fill="#9cf2c8"/><rect x="33" y="40" width="13" height="2.4" rx="1.2" fill="#5c5440"/><path d="M8 52h48l-2 6H10z" fill="#a89870"/><path d="M19 13l6 0" stroke="#fff" stroke-width="1" opacity=".35"/></svg>`,
 ghibli:`<svg viewBox="0 0 64 64"><defs><linearGradient id="paR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#d9ab2e"/><stop offset="1" stop-color="#8a5c12"/></linearGradient><linearGradient id="paL" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6e27a"/><stop offset="1" stop-color="#3f8f3a"/></linearGradient><linearGradient id="paF" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd23a"/><stop offset=".55" stop-color="#ff7a1c"/><stop offset="1" stop-color="#e2261a"/></linearGradient><linearGradient id="paI" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6b0"/><stop offset="1" stop-color="#ffc533"/></linearGradient><radialGradient id="paN" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#4a4848"/><stop offset=".6" stop-color="#302f2f"/><stop offset="1" stop-color="#232222"/></radialGradient></defs><path d="M12 26V19" stroke="url(#paR)" stroke-width="3.4" stroke-linecap="round"/><path d="M12 26V19.5" stroke="#3f7a2c" stroke-width="1.6" stroke-linecap="round"/><path d="M12 26C5 32 4 44 10 52C17 46 19 34 12 26z" fill="#c79a2c" stroke="url(#paR)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M12 26C5 32 4 44 10 52C17 46 19 34 12 26z" fill="url(#paL)"/><path d="M12 28C11 35 10.5 42 10 50M11.6 34l-3 3M11.2 40l3.2-3M10.8 44.5l-2.6 2.6" stroke="#2f6e2c" stroke-width=".9" fill="none" stroke-linecap="round"/><path d="M9 32c-1.6 3-2 6.5-1.6 9.5" stroke="#fff" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".55"/><path d="M53 24C56 30 62 34 61 43C60 50 55 54 51.5 54C47 54 43 50 43 44.5C43 40 45.5 37.5 47 34.5C47.5 37 48.5 38.5 50 39C50 34 51 29 53 24z" fill="#c79a2c" stroke="url(#paR)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M53 24C56 30 62 34 61 43C60 50 55 54 51.5 54C47 54 43 50 43 44.5C43 40 45.5 37.5 47 34.5C47.5 37 48.5 38.5 50 39C50 34 51 29 53 24z" fill="url(#paF)"/><path d="M51.8 37C53.5 40.5 56 42.6 55.6 47C55.3 50 53.5 51.6 51.6 51.6C49.4 51.6 47.8 49.8 47.8 47.4C47.8 45 49.2 43.4 50 41.6C50.3 42.8 50.8 43.4 51.6 43.6C51.4 41.4 51.4 39.2 51.8 37z" fill="url(#paI)"/><path d="M17 39a15 15 0 1 0 30 0a15 15 0 1 0-30 0z" fill="#c79a2c" stroke="url(#paR)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M17 39a15 15 0 1 0 30 0a15 15 0 1 0-30 0z" fill="url(#paN)"/><ellipse cx="26.5" cy="38" rx="3.6" ry="4.2" fill="#fff"/><ellipse cx="37.5" cy="38" rx="3.6" ry="4.2" fill="#fff"/><circle cx="27.2" cy="38.8" r="1.9" fill="#151414"/><circle cx="36.8" cy="38.8" r="1.9" fill="#151414"/><circle cx="27.9" cy="37.9" r=".6" fill="#fff"/><circle cx="37.5" cy="37.9" r=".6" fill="#fff"/><path d="M22 29c2.4-2.4 5.4-3.6 8.4-3.8" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".35"/><circle cx="32" cy="12" r="1.2" fill="#fff6c8"/><circle cx="24" cy="16" r=".8" fill="#fff6c8"/><circle cx="41" cy="15" r=".9" fill="#fff6c8"/></svg>`
};
// ogni copia di una spilla ha i suoi id (sfumature, ritagli): due copie sulla pagina non si disturbano
let PINK = 0; const PINSVG = new Proxy(PINSVG0, {get:(t, k) => typeof t[k] === "string" ? (n => t[k].replace(/id="([^"]+)"/g, `id="$1_${n}"`).replace(/url\(#([^)]+)\)/g, `url(#$1_${n})`))(++PINK) : t[k]});
const PINS = {}; try { Object.assign(PINS, JSON.parse(localStorage.getItem("albumfilm.pins") || "{}")); } catch(e) {}
const savePins = () => { try { localStorage.setItem("albumfilm.pins", JSON.stringify(PINS)); } catch(e) {} };
const pinMask = id => `url('data:image/svg+xml,${encodeURIComponent(PINSVG[id].replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" '))}')`;
// stato: oscurata finché non si completa; poi brilla; se il raccoglitore cresce e resta incompleto, si opacizza
const pinState = a => !PINS[a.id] ? "lock" : temaGot(a) === a.items.length ? "ok" : "dirty";
const pinHTML = a => PINSVG[a.id] ? `<span class="tpin ${pinState(a)}" style="--pm:${pinMask(a.id)}" title="${PINS[a.id] ? "Spilla " + esc(a.t) : "Completa il raccoglitore per vincere la spilla"}">${PINSVG[a.id]}<i class="gl"></i></span>` : "";
async function checkPin(a){
  if (!PINSVG[a.id] || temaGot(a) !== a.items.length) { if (PINS[a.id] === 1) { PINS[a.id] = 2; savePins(); } return; }
  const first = !PINS[a.id], again = PINS[a.id] === 2;
  PINS[a.id] = 1; savePins();
  if (first || again) await pinShow(a, again);
}
async function pinShow(a, again){
  const hp = document.querySelector(".v2tpin .tpin") || $("tBody").querySelector(".tpin");
  const o = document.createElement("div"); o.className = "pinfx";
  o.innerHTML = `<div class="pinbig" style="--pm:${pinMask(a.id)}"><div class="rays"></div>${PINSVG[a.id]}<div class="glint"></div>${[[8,12],[84,6],[92,70],[4,78],[50,-8],[70,96]].map(([x,y],k) => `<i class="spk" style="left:${x}%;top:${y}%;animation-delay:${k*.21}s"></i>`).join("")}</div><p class="ptxt">${again ? "La spilla torna a brillare" : "Spilla ottenuta!"}<small>${esc(a.t)} · raccoglitore completo</small></p>`;
  document.body.appendChild(o);
  const big = o.querySelector(".pinbig");
  if (hp) hp.style.visibility = "hidden";
  if (!RM()) { anim(o, [{opacity:0},{opacity:1}], 400, "ease-out"); await anim(big, [{transform:"scale(.2) rotate(-200deg)", opacity:0},{transform:"scale(1.15) rotate(12deg)", opacity:1, offset:.7},{transform:"scale(1) rotate(0)", opacity:1}], 1100, "cubic-bezier(.2,.9,.3,1)"); }
  await new Promise(r => { const t = setTimeout(r, 2600); o.addEventListener("click", () => { clearTimeout(t); r(); }, {once:true}); });
  // la spilla vola nella testata del raccoglitore
  if (hp && !RM()) {
    const b = big.getBoundingClientRect(), h = hp.getBoundingClientRect(), dx = h.left + h.width/2 - (b.left + b.width/2), dy = h.top + h.height/2 - (b.top + b.height/2), sc = h.width / b.width;
    o.querySelector(".rays").remove(); o.querySelectorAll(".spk").forEach(x => x.remove()); o.querySelector(".ptxt").remove();
    anim(o, [{background:getComputedStyle(o).background},{background:"transparent"}], 700, "ease-in");
    await anim(big, [{transform:"none"},{transform:`translate(${dx}px,${dy}px) scale(${sc})`}], 750, "cubic-bezier(.5,0,.25,1)");
  }
  o.remove();
  if (hp) { hp.style.visibility = ""; hp.className = "tpin ok"; hp.title = "Spilla " + a.t; if (!RM()) anim(hp, [{transform:"scale(1.35)"},{transform:"scale(1)"}], 420, "cubic-bezier(.2,1.4,.4,1)"); }
}
const DIRICO = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.6" width="14" height="5.4" rx="1" fill="currentColor"/><path d="M6.2 2.6V13M17.8 2.6V13M3.6 10.4h16.8M4.2 13.4h15.6M6.6 13.4l10.8 8M17.4 13.4l-10.8 8M5 21.4h3.4M15.6 21.4H19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';
const dirPending = a => !!(a && a.aut && RG.found.has(a.id) && !RG.b0.has(a.id));
function renderTemi(){
  const covH = a => { const g = temaGot(a), N = a.items.length;
    return `<button class="tcov" type="button" data-t="${a.id}" aria-pressed="${TEMA === a.id}" aria-label="${esc(a.t)}, ${g} su ${N}"><span class="timg ${a.cls}" style="${a.img ? `background-image:url('temi/${a.img}.jpg')` : ""}">${a.aut ? `<span class="atit"><small>${esc(a.t.split(" ").slice(0, -1).join(" "))}</small>${esc(a.t.split(" ").pop())}</span>` : a.mov ? `<span class="mtit">${esc(a.t)}</span>` : ""}${temaNew(a).length ? `<em class="tnew">${temaNew(a).length}</em>` : ""}${dirPending(a) ? `<em class="tdir" title="Carta del regista da inserire"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.6" width="14" height="5.4" rx="1" fill="currentColor"/><path d="M6.2 2.6V13M17.8 2.6V13M3.6 10.4h16.8M4.2 13.4h15.6M6.6 13.4l10.8 8M17.4 13.4l-10.8 8M5 21.4h3.4M15.6 21.4H19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></em>` : ""}</span><b><span>${esc(a.t)}</span></b><span class="tbar${g === N ? " full" : ""}"><i style="width:${(g/N*100).toFixed(1)}%"></i></span><span class="tnum">${g} / ${N}${g === N ? " · completo" : ""}</span><span class="tmatch"></span></button>`; };
  $("tCovers").innerHTML = ROWS.studi.map(covH).join(""); $("mCovers").innerHTML = ROWS.mov.map(covH).join(""); $("aCovers").innerHTML = ROWS.aut.map(covH).join(""); filterTemi();
  requestAnimationFrame(() => $("tList").querySelectorAll(".tcov b").forEach(b => { const sp = b.firstElementChild, d = sp.scrollWidth - b.clientWidth; b.classList.toggle("mq", d > 2); if (d > 2) { sp.style.setProperty("--d", (-d - 6) + "px"); sp.style.animationDuration = (3 + d/25).toFixed(1) + "s"; } }));
  const a = ALLB.find(x => x.id === TEMA);
  $("tList").hidden = !!a; $("tSet").hidden = !a;
  if (!a) { $("tBody").innerHTML = ""; return; }
  const g = temaGot(a), N = a.items.length;
  if (PINS[a.id] === 1 && g !== N) { PINS[a.id] = 2; savePins(); }
  $("tBody").innerHTML = `<div class="thd ${a.cls}${a.img ? " ph" : ""}${PINSVG[a.id] ? " haspin" : ""}" style="${a.img ? `--ph:url('temi/${a.img}.jpg')` : ""}">${pinHTML(a)}<div><h3>${esc(a.t)}</h3><p>${esc(a.s)}</p></div><div class="tside">${!a.mov && temaNew(a).length && TRAYMODE !== a.id ? `<button class="tadd" type="button" aria-label="${temaNew(a).length} carte nuove da sistemare">${temaNew(a).length}</button>` : ""}<div class="tstat"><span class="tnumb"><b>${g}</b><small>/ ${N}</small></span><span class="cprog${g === N ? " full" : ""}"><i style="width:${(g/N*100).toFixed(1)}%"></i></span></div></div></div>
  <div class="grid tgrid">${a.aut ? (RG.b0.has(a.id) ? `<div class="slot tn aslot" data-tn="000"><button class="rgbtn rgwrap" type="button" data-dir="${a.id}" aria-label="${esc(a.t)}">${rgCard(dirById(a.id))}</button>${rgCap(dirById(a.id))}</div>` : RG.found.has(a.id) ? `<div class="slot tn aslot ready" data-tn="000"><div class="empty tmiss" data-n="0"><div class="pic"><b>0</b><em>Carta trovata!<br>Tocca per inserirla</em></div></div><div class="cap"><span>Regista</span><span>★</span></div></div>` : `<div class="slot tn aslot" data-tn="000"><div class="empty tmiss" data-n="0"><div class="pic"><b>0</b><em>Carta del regista<br>${esc(a.t)}</em></div></div><div class="cap"><span>Regista</span><span>★</span></div></div>`) : ""}${a.items.map(it => (it.sec ? (([sn, sy, sd]) => `<h4 class="tsec">${esc(sn)}${sy ? `<small>${esc(sy)}</small>` : ""}</h4>${sd ? `<p class="tsecp">${esc(sd)}</p>` : ""}`)(it.sec.split("^")) : "") + (it.shc ? shSlot(it) : inTema(a, it) ? temaFilled(it)
    : `<div class="slot tn" id="ts${it.n}" data-tn="${pad(it.n)}"><div class="empty tmiss" data-n="${it.n}"><div class="pic"><b>${it.n}</b><em>${esc(it.t)}</em></div></div><div class="cap"><span></span><span>${it.y}</span></div></div>`)).join("")}</div>`;
}
// nei raccoglitori sotto la carta: simbolo della rarità a sinistra, anno a destra (niente titolo)
// casella dei corti: vuota, pronta (carta trovata) o con la carta SH
const shSlot = it => { const s = it.shc;
  if (SHS.placed.has(s.id)) return `<div class="slot tn shslot" id="ts${it.n}" data-tn="${pad(it.n)}"><button class="shbtn" type="button" data-sh="${s.id}" aria-label="${esc(s.t)}">${shCard(s)}</button><div class="cap capn"><span>${s.pf} ${s.k}</span><span class="cyr">${s.y}</span></div></div>`;
  const rd = SHS.found.has(s.id);
  return `<div class="slot tn shslot${rd ? " ready" : ""}" id="ts${it.n}" data-tn="${pad(it.n)}"><div class="empty tmiss shmiss" data-sh="${s.id}"><div class="pic"><b>${s.pf} ${s.k}</b><em>${rd ? "Carta trovata!<br>Tocca per inserirla" : esc(s.t)}</em></div></div><div class="cap"><span></span><span>${s.y}</span></div></div>`; };
async function shInsert(s, slot, fast, fly){
  const a = ALLB.find(x => x.sh && x.items.some(it => it.shc === s)); if (!a || SHS.placed.has(s.id) || !SHS.found.has(s.id)) return;
  SHS.placed.add(s.id); saveSH();
  const it = a.items.find(x => x.shc === s); slot.outerHTML = shSlot(it);
  const ns = $("ts" + it.n), nc = ns && ns.querySelector(".shc");
  if (fly) { fly.remove(); if (ns && !RM()) { ns.classList.add("shstick"); setTimeout(() => ns.classList.remove("shstick"), 2000); } }
  else if (nc && !RM()) { ns.classList.add("shstick"); setTimeout(() => ns.classList.remove("shstick"), 2000);
    await nc.animate([{transform:"translateY(-40px) scale(1.16) rotate(-3deg)", opacity:0, filter:"brightness(1.4)"},{transform:"translateY(4px) scale(.98)", opacity:1, filter:"brightness(1.5)", offset:.6},{transform:"none", opacity:1, filter:"brightness(1)"}], {duration:fast ? 700 : 1200, easing:"cubic-bezier(.25,.8,.3,1)"}).finished; }
  const g = temaGot(a), N = a.items.length, hd = $("tBody").querySelector(".thd");
  if (hd) { hd.querySelector(".tstat .tnumb b").textContent = g; hd.querySelector(".tstat .cprog i").style.width = (g/N*100).toFixed(1) + "%"; hd.querySelector(".tstat .cprog").classList.toggle("full", g === N);
    const ad = hd.querySelector(".tadd"), k = temaNew(a).length; if (ad) { if (k) ad.textContent = k; else ad.remove(); } }
  temiBadge();
  const cov = $("tList").querySelector(`.tcov[data-t="${a.id}"]`); if (cov) { cov.querySelector(".tbar i").style.width = (g/N*100).toFixed(1) + "%"; cov.querySelector(".tbar").classList.toggle("full", g === N); cov.querySelector(".tnum").textContent = `${g} / ${N}${g === N ? " · completo" : ""}`; const nb = cov.querySelector(".tnew"), k = temaNew(a).length; if (nb) { if (k) nb.textContent = k; else nb.remove(); } }
  await checkPin(a);
}
// corto dalla mano alla casella: vola come le altre carte e si attacca
async function shTrayInsert(s, ti, slot){
  inserting = true;
  try {
    if (!RM() && !SKIPALL) {
      const r0 = ti.querySelector(".tcard").getBoundingClientRect(), r1 = slot.firstElementChild.getBoundingClientRect();
      const fly = document.createElement("div"); fly.className = "fly";
      Object.assign(fly.style, {left:(r1.left + scrollX)+"px", top:(r1.top + scrollY)+"px", width:r1.width+"px"});
      fly.innerHTML = shCard(s); document.body.appendChild(fly); ti.style.visibility = "hidden";
      const dx = (r0.left + r0.width/2) - (r1.left + r1.width/2), dy = (r0.top + r0.height/2) - (r1.top + r1.height/2), s0 = r0.width/r1.width;
      await fly.animate([{transform:`translate(${dx}px,${dy}px) scale(${s0})`, filter:"brightness(.8)"},{transform:`translate(${dx*.35}px,${dy*.35 - 70}px) scale(1.18) rotate(-4deg)`, filter:"brightness(1.15)", offset:.55},{transform:"translate(0,0) scale(.97) rotate(1deg)", filter:"brightness(1.3)", offset:.85},{transform:"none", filter:"brightness(1)"}], {duration:FASTALL ? 560 : 900, easing:"cubic-bezier(.3,.7,.25,1)"}).finished;
      await shInsert(s, slot, true, fly);
    } else await shInsert(s, slot, true);
    await anim(ti, [{width:ti.offsetWidth + "px", marginRight:"0px", opacity:1},{width:"0px", marginRight:"-16px", opacity:0}], FASTALL ? 160 : 380, "cubic-bezier(.4,0,.2,1)");
    ti.remove(); temaMsg();
    if (!titems.children.length) { await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 500, "cubic-bezier(.4,0,.6,1)"); tray.hidden = true; tray.classList.remove("tmode"); document.body.classList.remove("placing"); TRAYMODE = null; renderTemi(); }
  } finally { inserting = false; }
}
// tutte le carte trovate, una dopo l'altra
async function shInsertAll(){
  if (inserting) return; inserting = true;
  try { const a = ALLB.find(x => x.sh && x.id === TEMA) || ALLB.find(x => x.sh);
    for (const it of temaNew(a)) { const sl = $("ts" + it.n); if (!sl) continue; sl.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"}); if (!RM()) await wait2(380); await shInsert(it.shc, sl, true); }
  } finally { inserting = false; }
}
function shInfo(s){
  rgInfoEl.innerHTML = `<div class="rgibox"><div class="rgiflip shiflip" role="button" tabindex="0" aria-label="Gira la carta"><div class="shifr">${shCard(s)}</div><div class="shibk">${shBack(s)}</div></div><p class="rgihint">Tocca la carta per girarla</p></div>`;
  rgInfoEl.hidden = false; requestAnimationFrame(() => rgInfoEl.classList.add("on"));
  anim(rgInfoEl.querySelector(".rgibox"), [{transform:"translateY(30px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)");
}
const temaFilled = it => resCard(it.f).replace('<div class="slot', `<div id="ts${it.n}" data-tn="${pad(it.n)}" class="tn slot`).replace(/<div class="cap"><b>[\s\S]*?<\/b><span>([\s\S]*?)<\/span><\/div>/, (m, inner) => `<div class="cap capn"><span title="${RN[it.f.r]}">${rk(it.f)}</span><span class="cyr">${it.f.y}</span></div>`);
const temaMsg = () => { const a = ALLB.find(x => x.id === TRAYMODE), n = titems.children.length; tlabel.textContent = a && n ? `${n === 1 ? "1 figurina" : n + " figurine"} per ${a.t}: tocca la casella giusta` : ""; };
// le carte nuove dell'album finiscono in mano: è chi colleziona a sistemarle nel set
function temaHand(){
  const a = ALLB.find(x => x.id === TEMA); if (!a || inserting) return;
  const items = temaNew(a); if (!items.length) return;
  TRAYMODE = a.id; tray.classList.add("tmode");
  titems.innerHTML = items.map(it => it.shc ? `<div class="ti" data-id="${esc(it.shc.id)}" data-tn="${it.n}"><div class="tcard sht">${shCard(it.shc)}<b>${it.shc.pf} ${it.shc.k}</b></div></div>` : `<div class="ti" data-id="${esc(it.f.id)}" data-tn="${it.n}"><div class="tcard"><div class="card${rc(it.f)}">${pic(it.f)}</div><b>${pad(it.n)}</b></div></div>`).join("");
  temaMsg(); tray.style.display = ""; tray.hidden = false; document.body.classList.add("placing");
  anim(tray, [{transform:"translateY(105%)"},{transform:"translateY(0)"}], 650, "cubic-bezier(.2,.85,.25,1)");
  [...titems.children].forEach((el,k) => anim(el, [{transform:"translateY(50px) scale(.8)", opacity:0},{transform:"translateY(0) scale(1)", opacity:1}], 700, "cubic-bezier(.2,1.2,.3,1)", 200 + k*110));
  renderTemi();
}
function temaHandTap(e){
  const t = e.target.closest(".ti"); if (!t || inserting) return;
  const sl = $("ts" + t.dataset.tn); if (!sl) return;
  sl.scrollIntoView({behavior: RM() ? "auto" : "smooth", block:"center"});
  anim(t.querySelector(".tcard"), [{transform:"translateY(0)"},{transform:"translateY(-8px)"},{transform:"translateY(0)"}], 380, "cubic-bezier(.3,.7,.2,1)");
  sl.classList.remove("target"); void sl.offsetWidth; sl.classList.add("target");
  clearTimeout(sl._t); sl._t = setTimeout(() => sl.classList.remove("target"), 2600);
}
async function temaInsert(n, slot){
  const a = ALLB.find(x => x.id === TRAYMODE); if (!a || inserting) return;
  const it = a.items[n - 1], key = it && (it.shc ? it.shc.id : it.f && it.f.id), ti = key && titems.querySelector(`.ti[data-id="${CSS.escape(key)}"]`);
  if (!ti) {
    anim(slot.firstElementChild, [{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(6px)"},{transform:"translateX(-3px)"},{transform:"translateX(0)"}], 420, "ease-out");
    tlabel.textContent = "Non è la casella giusta"; clearTimeout(temaInsert.t); temaInsert.t = setTimeout(temaMsg, 2200); return;
  }
  if (it.shc) return shTrayInsert(it.shc, ti, slot);
  inserting = true; const f = it.f;
  if (FXC[f.id] && FXC[f.id].insert && !RM() && !FASTALL) await FXC[f.id].insert(f, ti, slot); else await genericInsert(f, ti, slot);
  TP.add(a.id + ":" + f.id); saveTP();
  await lxuDone(slot);
  // la carta resta dov'è (niente scatto): si aggiornano solo le classi e la didascalia, che compare piano
  { const tmp = document.createElement("div"); tmp.innerHTML = temaFilled(it); const nw = tmp.firstElementChild, nc = nw && nw.querySelector(".cap"), card = slot.querySelector(".card"), ncard = nw && nw.querySelector(".card");
    if (nw && nc && card && ncard) { const st = slot.classList.contains("stick");
      [...nw.attributes].forEach(at => slot.setAttribute(at.name, at.value)); if (st) slot.classList.add("stick");
      card.className = ncard.className; ["data-id", "aria-label"].forEach(k => { const v = ncard.getAttribute(k); if (v != null) card.setAttribute(k, v); });
      slot.querySelectorAll(".cap").forEach(c => c.remove()); nw.querySelectorAll(".cap").forEach(c => { slot.appendChild(c); if (!RM() && !FASTALL) anim(c, [{opacity:0, transform:"translateY(4px)"},{opacity:1, transform:"none"}], 420, "cubic-bezier(.2,.7,.3,1)", 160); });
    } else slot.outerHTML = temaFilled(it); }
  await anim(ti, [{width:"70px", marginRight:"0px", opacity:1},{width:"0px", marginRight:"-16px", opacity:0}], FASTALL ? 160 : 380, "cubic-bezier(.4,0,.2,1)");
  ti.remove(); temaMsg();
  if (!titems.children.length) { await anim(tray, [{transform:"translateY(0)"},{transform:"translateY(105%)"}], 500, "cubic-bezier(.4,0,.6,1)"); tray.hidden = true; tray.classList.remove("tmode"); document.body.classList.remove("placing"); TRAYMODE = null; }
  inserting = false;
  // aggiorna copertine e testata senza ricostruire la griglia
  const g = temaGot(a), N = a.items.length, hd = $("tBody").querySelector(".thd");
  if (hd) { hd.querySelector(".tstat .tnumb b").textContent = g; hd.querySelector(".tstat .cprog i").style.width = (g/N*100).toFixed(1) + "%"; hd.querySelector(".tstat .cprog").classList.toggle("full", g === N); }
  temiBadge();
  await checkPin(a);
  await checkDirUnlock(a);
  const cov = $("tList").querySelector(`.tcov[data-t="${a.id}"]`); if (cov) { cov.querySelector(".tbar i").style.width = (g/N*100).toFixed(1) + "%"; cov.querySelector(".tbar").classList.toggle("full", g === N); cov.querySelector(".tnum").textContent = `${g} / ${N}${g === N ? " · completo" : ""}`; const nb = cov.querySelector(".tnew"), k = temaNew(a).length; if (nb) { if (k) nb.textContent = k; else nb.remove(); } }
}
function temiBadge(){ const n = ALLB.reduce((s, a) => s + temaNew(a).length + (dirPending(a) ? 1 : 0), 0), b = $("tBadge"); b.hidden = !n; b.textContent = n ? n : ""; b.setAttribute("aria-label", n + " carte nuove da sistemare"); }
temiBadge();
// apertura di un album: il raccoglitore si ingrandisce, la copertina si apre e porta alla pagina del set; all'indietro si richiude
let bbusy = false;
// la copertina ha il suo retro scuro: a metà giro si scambiano fronte e retro, così non serve affidarsi al backface
const bndHTML = a => `<div class="bcover"><div class="bfront ${a.cls}" style="${a.img ? `background-image:url('temi/${a.img}.jpg')` : ""}"></div><div class="bback"></div></div>`;
const rectKF = r => ({left:r.l+"px", top:r.t+"px", width:r.w+"px", height:r.h+"px"});
const FULLR = () => ({l:0, t:0, w:innerWidth, h:innerHeight});
const swing = (cv, from, to, dur) => { const open = to < from;
  cv.querySelector(".bfront").animate(open ? [{opacity:1},{opacity:1, offset:.5},{opacity:0, offset:.5001},{opacity:0}] : [{opacity:0},{opacity:0, offset:.5},{opacity:1, offset:.5001},{opacity:1}], {duration:dur, fill:"forwards"});
  cv.querySelector(".bback").animate(open ? [{opacity:0},{opacity:0, offset:.5},{opacity:1, offset:.5001},{opacity:1}] : [{opacity:1},{opacity:1, offset:.5},{opacity:0, offset:.5001},{opacity:0}], {duration:dur, fill:"forwards"});
  return cv.animate([{transform:`perspective(2200px) rotateY(${from}deg)`},{transform:`perspective(2200px) rotateY(${to}deg)`}], {duration:dur, easing:"cubic-bezier(.45,.05,.25,1)", fill:"forwards"}).finished; };
async function openTema(id, img){
  if (bbusy || inserting) return;
  const a = ALLB.find(x => x.id === id); if (!a) return;
  if (RM()) { TEMA = id; renderTemi(); scrollTo({top:0}); if (a.mov) { temaNew(a).forEach(it => MS.add(a.id + ":" + it.f.id)); saveMS(); temiBadge(); } else if (temaNew(a).length) temaHand(); return; }
  bbusy = true;
  const r0 = img.getBoundingClientRect(), R0 = {l:r0.left, t:r0.top, w:r0.width, h:r0.height};
  const b = document.createElement("div"); b.className = "bnd"; b.innerHTML = bndHTML(a); Object.assign(b.style, rectKF(R0)); document.body.appendChild(b);
  img.style.visibility = "hidden";
  await b.animate([{...rectKF(R0), borderRadius:"4px 12px 12px 4px"}, {...rectKF(FULLR()), borderRadius:"0px"}], {duration:620, easing:"cubic-bezier(.4,0,.2,1)", fill:"forwards"}).finished;
  // sotto la copertina c'è già la pagina del set
  TEMA = id; renderTemi(); scrollTo({top:0}); img.style.visibility = "";
  if (a.mov) { temaNew(a).forEach(it => MS.add(a.id + ":" + it.f.id)); saveMS(); temiBadge(); }
  await swing(b.firstElementChild, 0, -180, 900);
  b.remove(); bbusy = false;
  if (!a.mov && temaNew(a).length) temaHand();
}
async function closeTema(){
  if (bbusy || inserting) return;
  const a = ALLB.find(x => x.id === TEMA); if (!a) return;
  if (TRAYMODE) { TRAYMODE = null; tray.classList.remove("tmode"); tray.hidden = true; tray.style.display = "none"; document.body.classList.remove("placing"); }
  // chiudendo, si torna al raccoglitore appena chiuso, centrato nello schermo
  const backTo = id => { try { window.V2FIT && window.V2FIT(); } catch(e) {} if (typeof window.V2SCR === "number") { scrollTo({top:window.V2SCR, behavior:"instant"}); return; } const c = $("tList").querySelector(`.tcov[data-t="${id}"]`); if (c) c.scrollIntoView({block:"center", inline:"center", behavior:"instant"}); else scrollTo({top:0}); };
  if (RM()) { TEMA = null; renderTemi(); backTo(a.id); return; }
  bbusy = true;
  const b = document.createElement("div"); b.className = "bnd"; b.innerHTML = bndHTML(a); Object.assign(b.style, rectKF(FULLR()), {borderRadius:"0px"}); document.body.appendChild(b);
  await swing(b.firstElementChild, -180, 0, 850);
  TEMA = null; renderTemi(); backTo(a.id);
  const img = $("tList").querySelector(`.tcov[data-t="${a.id}"] .timg`), r = img.getBoundingClientRect(); img.style.visibility = "hidden";
  await b.animate([{...rectKF(FULLR()), borderRadius:"0px"}, {...rectKF({l:r.left, t:r.top, w:r.width, h:r.height}), borderRadius:"4px 12px 12px 4px"}], {duration:600, easing:"cubic-bezier(.4,0,.2,1)", fill:"forwards"}).finished;
  img.style.visibility = ""; b.remove(); bbusy = false;
}
$("nTemi").addEventListener("click", () => { if (VIEW === "temi" && TEMA) return closeTema(); go("temi"); });
$("vTemi").addEventListener("click", e => {
  if (e.target.closest(".tadd")) return temaHand();
  const shx = e.target.closest(".shmiss"); if (shx && TRAYMODE) return temaInsert(+shx.parentElement.dataset.tn, shx.parentElement);
  const shm = e.target.closest(".shslot.ready .shmiss"); if (shm) { if (inserting) return; inserting = true; return shInsert(shById(shm.dataset.sh), shm.parentElement).finally(() => inserting = false); }
  if (e.target.closest(".shmiss")) { const p = e.target.closest(".shmiss"); return anim(p, [{transform:"translateX(0)"},{transform:"translateX(-6px)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}], 380, "ease-out"); }
  const shb = e.target.closest(".shbtn"); if (shb) return shInfo(shById(shb.dataset.sh));
  const a0 = e.target.closest(".aslot.ready"); if (a0) return dirToBinder(ALLB.find(x => x.id === TEMA), a0);
  const rb = e.target.closest(".rgbtn"); if (rb) return rgInfo(dirById(rb.dataset.dir));
  const em = e.target.closest(".tmiss"); if (em && TRAYMODE) return temaInsert(+em.dataset.n, em.parentElement);
  const c = e.target.closest(".tcov");
  if (c && TRAYMODE && c.dataset.t !== TRAYMODE) return;
  if (c) return openTema(c.dataset.t, c.querySelector(".timg"));
  if (e.target.closest(".tsback")) return closeTema();
  const b = e.target.closest("button.card"); if (b) openCard(b);
});
$("nHome").addEventListener("click", () => go("home"));
$("nFilter").addEventListener("click", () => go("filter"));
$("nSearch").addEventListener("click", () => go("search"));
$("nDrawer").addEventListener("click", openDrawer);
$("vFilter").addEventListener("click", e => {
  const c = e.target.closest(".chip");
  if (c) { if (c.dataset.g === "single") { FS.single = !FS.single; c.setAttribute("aria-pressed", FS.single); } else { FS[c.dataset.g] = c.dataset.v; $("vFilter").querySelectorAll(`.chip[data-g="${c.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === c)); } return renderFilter(); }
  const b = e.target.closest("button.card"); if (b) openCard(b);
});
$("vSearch").addEventListener("click", e => { const b = e.target.closest("button.card"); if (b) openCard(b); });
$("q").addEventListener("input", renderSearch);
// ricerca nei raccoglitori: per nome o per titolo di un film contenuto
function filterTemi(){
  const q = ($("tq").value || "").trim().toLocaleLowerCase("it"); let any = false;
  ALLB.forEach(a => { const c = $("tList").querySelector(`.tcov[data-t="${a.id}"]`); if (!c) return;
    const byName = !q || a.t.toLocaleLowerCase("it").includes(q), hit = q && !byName ? a.items.find(it => it.t.toLocaleLowerCase("it").includes(q) || (it.f && it.f.t.toLocaleLowerCase("it").includes(q))) : null;
    const show = byName || !!hit; c.hidden = !show; any = any || show; c.querySelector(".tmatch").textContent = hit ? "contiene: " + hit.t : ""; });
  // ogni riga si apre e si chiude toccando il titolo; durante una ricerca si aprono da sole quelle con risultati
  document.querySelectorAll(".tgrp").forEach(g => { const row = g.dataset.row, list = ROWS[row], vis = [...g.querySelectorAll(".tcov")].some(c => !c.hidden);
    const open = q ? vis : ROWOPEN.has(row), btn = g.querySelector(".trow"), nn = list.reduce((n, a) => n + temaNew(a).length, 0);
    g.hidden = !!q && !vis; btn.setAttribute("aria-expanded", open); g.querySelector(".trowbody").hidden = !open;
    btn.querySelector(".rcnt").textContent = list.length; { let rd = btn.querySelector(".rdir"); const dn = list.filter(dirPending).length; if (!rd) { rd = document.createElement("em"); rd.className = "rdir"; rd.innerHTML = DIRICO; rd.title = "Carta del regista da inserire"; btn.querySelector(".rnew").before(rd); } rd.hidden = !dn || open; } const nb = btn.querySelector(".rnew"); nb.hidden = !nn || open; nb.textContent = nn;
    const gg = list.reduce((n, a) => n + temaGot(a), 0), NN = list.reduce((n, a) => n + a.items.length, 0), pc = NN ? gg/NN*100 : 0;
    btn.querySelector(".rnum").innerHTML = `<b>${gg}</b> / ${NN}`; btn.querySelector(".rbar i").style.width = pc.toFixed(1) + "%"; });
  const tg = ALLB.reduce((n, a) => n + temaGot(a), 0), tN = ALLB.reduce((n, a) => n + a.items.length, 0), tp = tN ? tg/tN*100 : 0;
  $("tTot").querySelector(".ttn").innerHTML = `<b>${tg}</b> / ${tN}`; $("tTot").querySelector(".ttbar i").style.width = tp.toFixed(1) + "%"; $("tTot").hidden = !!q;
  $("tNone").hidden = any;
}
$("tList").addEventListener("click", e => { const b = e.target.closest(".trow"); if (!b) return; const row = b.parentElement.dataset.row;
  if (ROWOPEN.has(row)) ROWOPEN.delete(row); else { ROWOPEN.clear(); ROWOPEN.add(row); } try { localStorage.setItem("albumfilm.rows", JSON.stringify([...ROWOPEN])); } catch(e) {}
  const body = b.nextElementSibling, opening = body.hidden; filterTemi();
  if (opening && !RM()) anim(body, [{opacity:0, transform:"translateY(-8px)"},{opacity:1, transform:"none"}], 320, "ease-out"); });
$("tq").addEventListener("input", filterTemi);
const refreshView = () => { if (VIEW === "filter") renderFilter(); if (VIEW === "search") renderSearch(); if (VIEW === "temi") renderTemi(); };
function renderAll(){ renderAlbum(); renderSpine(); renderShelf(); stats(false); showTray(false); refreshView(); if (AMODE === "reg") renderReg(); }
renderAll();
/* ===V2=== */
/* ---------- nuova grafica (v2) ---------- */
const V2C = {light:{1900:"#8a7d68",1910:"#7d6a55",1920:"#9a7b4f",1930:"#6f6152",1940:"#5c6f68",1950:"#a0604e",1960:"#c08a3e",1970:"#7a5a8c",1980:"#3f7a9a",1990:"#4f8a5f",2000:"#5e6e7c",2010:"#9a4f6a",2020:"#3c6e8f"},
  dark:{1900:"#c9b48a",1910:"#b89a73",1920:"#d4a35a",1930:"#a8957e",1940:"#7fb0a3",1950:"#e0816a",1960:"#f0b44f",1970:"#b38ad0",1980:"#5fb3dc",1990:"#6fcb86",2000:"#9fb0bf",2010:"#e07fa3",2020:"#5aa6d6"}};
const v2theme = () => document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const v2col = d => V2C[v2theme()][d];
function v2setTheme(t){ document.documentElement.dataset.theme = t; try { localStorage.setItem("albumfilm.tema", t); } catch(e) {} v2decorate(); v2banner(); }
function v2toast(t){ let e = $("v2toast"); if (!e) { e = document.createElement("div"); e.id = "v2toast"; e.className = "v2toast"; document.body.appendChild(e); }
  e.textContent = t; e.classList.add("on"); clearTimeout(v2toast.t); v2toast.t = setTimeout(() => e.classList.remove("on"), 2600); }

// la home: tessere dei decenni, pagina di un decennio, pagina dei registi
let HM = "tiles", HDEC = null;
const v2bar = (c, n) => `<div class="row"><div class="bar"><i style="width:${n ? (c/n*100).toFixed(1) : 0}%"></i></div><div class="ct"><b>${c}</b> / ${n}</div></div>`;
function v2banner(){
  const hd = $("v2hd");
  if (HM === "dec" && HDEC) { const c = byDec[HDEC].filter(placed).length;
    hd.innerHTML = `<div class="v2card" style="--c:${v2col(HDEC)}"><h1>${NAMES[HDEC]}<span>${HDEC}–${HDEC + 9}</span></h1>${v2bar(c, CAP[HDEC])}</div>`; }
  else if (HM === "reg") { const c = DIRS.filter(d => RG.placed.has(d.id)).length;
    hd.innerHTML = `<div class="v2card" style="--c:#c9a24a"><h1>Registi<span>carte autore</span></h1>${v2bar(c, DIRS.length)}</div>`; }
  else hd.innerHTML = "";
}
function showHome(m, d){
  HM = m; HDEC = d || null;
  document.body.classList.toggle("hm-tiles", m === "tiles"); document.body.classList.toggle("hm-dec", m === "dec"); document.body.classList.toggle("hm-reg", m === "reg");
  $("v2top").hidden = m !== "tiles"; $("v2sub").hidden = m === "tiles"; $("v2hd").hidden = m === "tiles";
  document.querySelectorAll("#album section.page").forEach(s => s.classList.toggle("cur", m === "dec" && s.id === "d" + d));
  if (m === "reg") setAMode("reg"); else if (AMODE !== "film") setAMode("film");
  v2banner(); scrollTo({top:0, behavior:"auto"});
  if (!RM()) anim($("vHome"), [{opacity:0, transform:"translateY(8px)"},{opacity:1, transform:"none"}], 300, "ease-out");
}
// le tessere: nome del decennio e colore della costola
function v2decorate(){
  $("spine").querySelectorAll(".dec").forEach(b => { const d = +b.dataset.d; b.style.setProperty("--c", v2col(d));
    if (!b.querySelector(".nm")) b.querySelector(".lab").insertAdjacentHTML("afterend", `<span class="nm">${NAMES[d]}</span>`); });
}
{ const _rs = renderSpine; renderSpine = function(){ _rs(); v2decorate(); v2decOrder(); if (HM !== "tiles") v2banner(); }; }
$("spine").addEventListener("click", e => { const b = e.target.closest(".dec"); if (!b) return; e.stopImmediatePropagation(); showHome("dec", +b.dataset.d); }, true);
$("bRegisti").addEventListener("click", () => showHome("reg"));
$("nHome").addEventListener("click", () => { if (VIEW === "home") showHome("tiles"); });
{ const _go = go; go = function(v){ _go(v); if (v === "home") showHome("tiles"); document.body.dataset.view = v; }; }

// il menù con le tre lineette
const v2menu = $("v2menu"), v2pane = $("v2pane");
function v2counts(){ try { $("mDrw").textContent = drawerFilms().length; $("mLinks").textContent = LINKS.filter(lkDone).length + " / " + LINKS.length; } catch(e) {} }
function openMenu(){ if (S || inserting) return; v2counts(); v2pane.hidden = true; v2menu.querySelectorAll(".v2drw,.v2mb.wide,.v2mg").forEach(e => e.hidden = false);
  v2menu.hidden = false; document.body.classList.add("v2mopen"); requestAnimationFrame(() => v2menu.classList.add("on")); $("nMenu").setAttribute("aria-current", "page");
  anim(v2menu.querySelector(".v2sheet"), [{transform:"translateY(100%)"},{transform:"none"}], 420, "cubic-bezier(.2,.85,.25,1)"); }
async function closeMenu(){ if (v2menu.hidden) return; v2menu.classList.remove("on"); $("nMenu").removeAttribute("aria-current");
  await anim(v2menu.querySelector(".v2sheet"), [{transform:"none"},{transform:"translateY(100%)"}], 300, "cubic-bezier(.4,0,.6,1)"); v2menu.hidden = true; document.body.classList.remove("v2mopen"); }
function v2paneShow(html){ v2menu.querySelectorAll(".v2drw,.v2mb.wide,.v2mg").forEach(e => e.hidden = true); v2pane.innerHTML = html; v2pane.hidden = false;
  if (!RM()) anim(v2pane, [{opacity:0, transform:"translateX(16px)"},{opacity:1, transform:"none"}], 260, "ease-out"); }
const V2BACK = `<button class="v2back" type="button" data-mm="back"><svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 4 6.5 11l7 7"/></svg>Menù</button>`;
let V2DESC = false; try { V2DESC = localStorage.getItem("albumfilm.decdesc") === "1"; } catch(e) {}
// ordine dei decenni nella home: dal più vecchio (di base) o dal più recente
function v2decOrder(){ const sp = $("spine"); if (!sp) return; const ds = [...sp.querySelectorAll(":scope > .dec")]; ds.sort((a, b) => (V2DESC ? -1 : 1) * ((+a.dataset.d || 0) - (+b.dataset.d || 0))); ds.forEach(d => sp.appendChild(d)); }
function v2opt(){ const t = v2theme();
  v2paneShow(`${V2BACK}<h2>Opzioni</h2><p class="v2lbl">Tema</p>
    <div class="v2themes"><button type="button" data-th="light" class="${t === "light" ? "on" : ""}"><i></i>White</button><button type="button" data-th="dark" class="${t === "dark" ? "on" : ""}"><i class="b"></i>Black</button></div>
    <p class="v2lbl" style="margin-top:20px">Decenni nella home</p><button type="button" class="v2sw" data-sw="dec" role="switch" aria-checked="${V2DESC ? "true" : "false"}"><span>Dal più recente al più vecchio</span><i></i></button>`); }
v2menu.addEventListener("click", e => {
  if (e.target.classList.contains("v2veil")) return closeMenu();
  const th = e.target.closest("[data-th]"); if (th) { v2setTheme(th.dataset.th); return v2opt(); }
  const sw = e.target.closest("[data-sw=dec]"); if (sw) { V2DESC = !V2DESC; try { localStorage.setItem("albumfilm.decdesc", V2DESC ? "1" : ""); } catch(er) {} sw.setAttribute("aria-checked", V2DESC ? "true" : "false"); v2decOrder(); return; }
  const b = e.target.closest("[data-mm]"); if (!b) return;
  const m = b.dataset.mm;
  if (m === "back") { v2pane.hidden = true; v2menu.querySelectorAll(".v2drw,.v2mb.wide,.v2mg").forEach(e => e.hidden = false); return; }
  if (m === "opt") return v2opt();
  if (m === "news") return v2paneShow(`${V2BACK}<h2>Comunicazioni</h2><p class="v2ps">Qui arriveranno gli aggiornamenti dell'album e le novità. Per ora non c'è niente di nuovo.</p>`);
  closeMenu().then(() => { if (m === "drawer") openDrawer(); else if (m === "links") openRarity("links"); else go(m); });
});
$("nMenu").addEventListener("click", () => v2menu.hidden ? openMenu() : closeMenu());
$("nTemi").addEventListener("click", () => closeMenu(), true);
$("nHome").addEventListener("click", () => closeMenu(), true);
{ const _st = stats; stats = function(b){ _st(b); v2counts(); if (HM !== "tiles") v2banner(); }; }

// edicola: scelta del numero di bustine e pulsante per aprirle
{ const _ok = openKiosk; openKiosk = function(mode){ _ok(mode);
  kiosk.querySelectorAll(".kbtns button").forEach(b => { const sm = b.querySelector("small"); if (sm) b.innerHTML = "+" + sm.textContent; });
  const bt = kiosk.querySelector(".kbtns"); if (bt && !kiosk.querySelector(".kgo")) { const first = bt.querySelector("button");
    bt.insertAdjacentHTML("afterend", `<button type="button" class="kgo" hidden></button>`); if (first) v2ksel(first); } }; }
function v2ksel(b){ kiosk.querySelectorAll(".kbtns button").forEach(x => x.classList.toggle("sel", x === b)); const g = kiosk.querySelector(".kgo"); if (!g) return;
  const n = +(b.dataset.n || b.dataset.sn || b.dataset.shn); g.hidden = false; g.textContent = n === 1 ? "Apri 1 bustina" : `Apri ${n} bustine`; g._b = b;
  const minis = [...kiosk.querySelectorAll(".kp")]; minis.forEach((m, i) => m.classList.toggle("sel", i < n)); }
kiosk.addEventListener("click", e => {
  const g = e.target.closest(".kgo"); if (g) { e.stopImmediatePropagation(); if (g._b) { v2ksel.go = true; g._b.click(); v2ksel.go = false; } return; }
  const b = e.target.closest(".kbtns button"); if (b && !v2ksel.go) { e.stopImmediatePropagation(); v2ksel(b); }
}, true);

// icona dell'edicola
document.querySelectorAll(".kico").forEach(() => {});
v2decorate(); v2decOrder(); showHome("tiles"); document.body.dataset.view = "home";

// ---------- apertura delle bustine ----------
// lo strappo si fa trascinando il dito lungo la linea in alto (un tocco funziona ancora)
const V2UNSEEN = new Set(); let V2SESSION = [];
{ let dn = null;
  area.addEventListener("pointerdown", e => { if (!S || S.state !== "intro" || !e.target.closest(".opk")) return; dn = {x:e.clientX, y:e.clientY}; });
  addEventListener("pointermove", e => { if (!dn || !S || S.state !== "intro") return; const o = $("opk"); if (o) o.style.setProperty("--tp", Math.min(1, Math.abs(e.clientX - dn.x)/120));
    if (Math.abs(e.clientX - dn.x) > 90 && !S.busy) { dn = null; area._drag = true; tearAll(); setTimeout(() => area._drag = false, 400); } });
  addEventListener("pointerup", () => { dn = null; const o = $("opk"); if (o) o.style.removeProperty("--tp"); });
  area.addEventListener("click", e => { if (area._drag) { e.stopImmediatePropagation(); } }, true);
}
const pkTitle = document.createElement("div"); pkTitle.className = "v2pt"; pk.appendChild(pkTitle);
const pkCnt = document.createElement("div"); pkCnt.className = "v2cnt"; pkCnt.hidden = true; pk.appendChild(pkCnt);
$("pkSkip").innerHTML = `Salta <svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 1v12l8-6zM10 1v12l8-6z" fill="currentColor"/></svg>`;
const pkSeen = document.createElement("div"); pkSeen.className = "v2seen"; pkSeen.hidden = true;
pkSeen.innerHTML = `<button type="button" data-v="1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>Visto</button><button type="button" data-v="0"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.6 7-10 7c-2 0-3.8-.7-5.2-1.6"/><path d="M3 3l18 18"/></svg>Non visto</button>`;
pk.appendChild(pkSeen);
const v2cur = () => S && !S.demo && !S.replay && S.cards && S.cards[S.step] && S.state !== "intro" ? S.cards[S.step].f : null;
function v2pkSync(){
  const f = v2cur();
  if (!f || f.base) { pkTitle.style.opacity = 0; pkSeen.hidden = true; pkCnt.hidden = true; hint.classList.remove("v2row"); hint.style.left = hint.style.width = ""; return; }
  const g = S.g; pkTitle.innerHTML = `${esc(f.t)}<small>${f.y}</small>`; pkTitle.style.top = Math.max(60, g.cy - g.H/2 - 26) + "px"; pkTitle.style.opacity = 1;
  pkSeen.hidden = false; pkSeen.style.top = (g.cy + g.H/2 + 66) + "px";
  hint.classList.add("v2row"); hint.style.top = (g.cy + g.H/2 + 4) + "px"; hint.style.left = (g.cx - g.W/2) + "px"; hint.style.width = g.W + "px";
  pkCnt.style.top = (g.cy + g.H/2 + 18) + "px"; pkCnt.style.right = (innerWidth - g.cx - g.W/2) + "px"; pkCnt.textContent = S.cards.length > 1 ? `${S.step + 1}/${S.cards.length}` : ""; pkCnt.hidden = !pkCnt.textContent;
  pkSeen.querySelectorAll("button").forEach(b => b.classList.toggle("on", (b.dataset.v === "0") === V2UNSEEN.has(f.id)));
  pkTitle.dataset.n = "";
}
new MutationObserver(v2pkSync).observe(hint, {childList:true, subtree:true, characterData:true});
new MutationObserver(() => { if (pk.hidden) { pkTitle.style.opacity = 0; pkSeen.hidden = true; } }).observe(pk, {attributes:true, attributeFilter:["hidden","class"]});
pkSeen.addEventListener("click", e => { e.stopPropagation(); const b = e.target.closest("button"); const f = v2cur(); if (!b || !f) return;
  if (b.dataset.v === "0") V2UNSEEN.add(f.id); else V2UNSEEN.delete(f.id); v2pkSync(); });
["pointerdown","pointerup"].forEach(t => pkSeen.addEventListener(t, e => e.stopPropagation()));
const V2DUP = new Set();
{ const _op = openPacks; openPacks = function(list){ V2UNSEEN.clear(); V2DUP.clear(); list.forEach(o => (PACKS[o.i] || []).forEach(f => { if (seen.has(f.id) || placed(f)) V2DUP.add(f.id); })); _op(list); if (S) { V2SESSION = S.cards.map(c => c.f); } }; }

// nell'album principale la mano non serve più: le carte vanno da sole al loro posto
let V2HOLD = false;
{ showTray = function(){ if (TRAYMODE) return; tray.hidden = true; document.body.classList.remove("placing"); if (!V2HOLD && !S && !inserting && trayFilms().length) setTimeout(() => { if (!S && trayFilms().length) v2autoPlace(); }, 0); }; }
// fine apertura: le carte viste vanno da sole nell'album, le non viste nel cassetto, e si mostra il riepilogo
function v2autoPlace(){ const t = trayFilms(); if (!t.length) return [];
  t.forEach(f => placedS.add(f.id)); save(); titems.innerHTML = ""; tray.hidden = true; document.body.classList.remove("placing");
  renderAlbum(); renderSpine(); stats(true); showHome(HM, HDEC); return t; }
{ const _fr = finishReveal; finishReveal = async function(){
  const plain = S && !S.demo && !S.replay, list = plain ? V2SESSION.filter(f => !f.base) : [];
  if (plain) list.forEach(f => { if (V2UNSEEN.has(f.id)) drawer.add(f.id); });
  if (plain) save();
  // copre subito la pagina: chiudendo le bustine non si intravede la home prima di «Carte trovate»
  let cv = null; if (plain && list.length) { cv = $("v2found"); if (!cv) { cv = document.createElement("div"); cv.id = "v2found"; cv.className = "v2found"; document.body.appendChild(cv); }
    cv.innerHTML = ""; cv.hidden = false; cv.style.transition = "none"; cv.classList.add("on"); void cv.offsetWidth; cv.style.transition = ""; }
  V2HOLD = true; try { await _fr(); } finally { V2HOLD = false; }
  if (!plain || !list.length) { if (cv) { cv.classList.remove("on"); cv.hidden = true; } return; }
  const placedNow = v2autoPlace();
  v2found(list, placedNow);
}; }
function v2found(list, placedNow){
  let o = $("v2found"); if (!o) { o = document.createElement("div"); o.id = "v2found"; o.className = "v2found"; document.body.appendChild(o); }
  const nu = list.filter(f => V2DUP.has(f.id)).length, nd = list.filter(f => V2UNSEEN.has(f.id) && !V2DUP.has(f.id)).length, na = list.length - nd - nu, nb = Math.round(list.length/3) || 1;
  o.innerHTML = `<div class="v2fin"><h1>Carte trovate</h1><p class="v2fs">${nb === 1 ? "1 bustina" : nb + " bustine"} · ${list.length === 1 ? "1 carta" : list.length + " carte"}</p>
    <div class="v2fst"><span><b>${na}</b> nell'album</span><span><b>${nd}</b> nel cassetto</span>${nu ? `<span><b>${nu}</b> doppion${nu === 1 ? "e" : "i"}</span>` : ""}${V2DUPPTS ? `<span class="v2ptc"><b>+${V2DUPPTS}</b> punt${V2DUPPTS === 1 ? "o" : "i"}</span>` : ""}</div>
    <div class="v2fg">${list.map(f => `<div class="v2fc r-${f.r}${V2DUP.has(f.id) ? " dup" : V2UNSEEN.has(f.id) ? " drw" : ""}">${miniHTML(f, true)}${V2DUP.has(f.id) ? "" : '<em class="v2dup">New</em>'}<span>${esc(f.t)}</span></div>`).join("")}</div></div>
    <button type="button" class="v2go" aria-label="Metti le carte nell'album">${$("nTemi").querySelector("svg") ? $("nTemi").querySelector("svg").outerHTML : ""}</button>`;
  o.hidden = false; requestAnimationFrame(() => o.classList.add("on"));
  // la carta preferita trovata: segnata nella griglia e annunciata con un avviso tutto suo
  { const fh = window.V2FAVHIT && window.V2FAVHIT(list); if (fh) { const i = list.indexOf(fh), cc = o.querySelectorAll(".v2fc")[i]; if (cc) cc.classList.add("v2fav");
    window.V2FAVPEND = fh; } }
  if (!RM()) o.querySelectorAll(".v2fc").forEach((c, i) => anim(c, [{opacity:0, transform:"translateY(14px) scale(.9)"},{opacity:1, transform:"none"}], 380, "cubic-bezier(.2,1.2,.3,1)", 80 + i*40));
  o.querySelector(".v2go").onclick = async e => { const bt = e.currentTarget; if (bt.disabled) return; bt.disabled = true; FAST = false;
    const br = bt.getBoundingClientRect(), bx = br.left + br.width/2, by = br.top + br.height/2;
    if (!RM()) {
      anim(o.querySelector(".v2fin>h1"), [{opacity:1},{opacity:0}], 300, "ease-out"); o.querySelectorAll(".v2fs,.v2fst,.v2fc>span").forEach(x => anim(x, [{opacity:1},{opacity:0}], 250, "ease-out"));
      // le carte scivolano tutte insieme in un mazzetto sopra il tasto, poi il mazzetto entra nel tasto
      const cs = [...o.querySelectorAll(".v2fc .lkmini")].filter(c => { const r = c.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
      const fly = cs.map(c => { const r = c.getBoundingClientRect(), g = c.cloneNode(true); g.classList.add("v2fly"); Object.assign(g.style, {left:r.left + "px", top:r.top + "px", width:r.width + "px", height:r.height + "px"}); o.appendChild(g); return {g, r}; });
      anim(o.querySelector(".v2fin"), [{opacity:1},{opacity:0}], 220, "ease-out");
      const N = fly.length, sy = by - 120;
      const jobs = fly.map(({g, r}, i) => { const cx = r.left + r.width/2, cy = r.top + r.height/2, dx = bx - cx, dy = sy - cy - Math.min(i, 8)*1.5;
        return anim(g, [{transform:"none"},{transform:`translate(${dx}px,${dy}px) scale(.8)`}], 600, "cubic-bezier(.45,0,.2,1)", i*(300/Math.max(1, N)))
          .then(() => anim(g, [{transform:`translate(${dx}px,${dy}px) scale(.8)`, opacity:1},{transform:`translate(${dx}px,${by - cy}px) scale(.15)`, opacity:0}], 360, "cubic-bezier(.55,0,.75,.3)", 150 + (N - 1 - i)*(180/Math.max(1, N))))
          .then(() => g.remove()); });
      await Promise.all(jobs); anim(bt, [{transform:"translateX(-50%) scale(1)"},{transform:"translateX(-50%) scale(1.15)"},{transform:"translateX(-50%) scale(1)"}], 220, "ease-out"); await new Promise(r => setTimeout(r, 220)); await anim(bt, [{transform:"translateX(-50%) scale(1)"},{transform:"translateX(-50%) scale(1.25)", offset:.4},{transform:"translateX(-50%) scale(0)", opacity:0}], 420, "cubic-bezier(.4,0,.6,1)"); }
    o.classList.remove("on"); setTimeout(() => { o.hidden = true; o.innerHTML = ""; }, 300); v2settle(placedNow, nd); if (window.V2FAVPEND) setTimeout(v2favNote, 900); };
}
// le carte volano verso i loro decenni: le tessere si illuminano con quante ne sono arrivate
function v2settle(pl, nd){
  if (VIEW !== "home") go("home"); else if (HM !== "tiles") showHome("tiles");
  const per = {}; pl.forEach(f => { const d = Math.floor(f.y/10)*10; per[d] = (per[d] || 0) + 1; });
  setTimeout(() => { Object.entries(per).forEach(([d, n], i) => { const b = $("spine").querySelector(`.dec[data-d="${d}"]`); if (!b) return;
    const c = b.querySelector(".cnt"); if (!c) return; setTimeout(() => { c.classList.remove("v2glow"); void c.offsetWidth; c.classList.add("v2glow"); }, i*90);
    setTimeout(() => c.classList.remove("v2glow"), 3200 + i*90); }); }, 260);
}
// dal cassetto: quando un film è visto la carta va da sola nell'album
{ const _bh = backToHand; backToHand = async function(id){ V2HOLD = true; try { await _bh(id); } finally { V2HOLD = false; } if (!TRAYMODE) { const p = v2autoPlace(); if (p.length) v2toast("Carta incollata nell'album"); } }; }

// ---------- carta in primo piano: solo icone ----------
{ const I = (p, l) => `<span class="v2ic">${p}</span><span class="v2il">${l}</span>`;
  const EYE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
  const EYEOFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7c2 0 3.8.7 5.2 1.6M22 12s-3.6 7-10 7c-2 0-3.8-.7-5.2-1.6"/><path d="M3 3l18 18"/></svg>`;
  const REINS = `<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="14" width="18" height="11" rx="1" stroke-dasharray="2.5 2.5"/><rect x="9" y="3" width="10" height="13" rx="1" fill="var(--surface)"/><path d="M14 18.5v4M12 20.5l2 2 2-2"/></svg>`;
  const PLAY = `<svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>`;
  $("breplay").innerHTML = I(REINS, "Rivedi inserimento"); $("bplay").innerHTML = I(PLAY, "Animazione"); $("bplay").classList.add("v2big");
  $("bunseen").innerHTML = I(EYE, "Visto"); $("badd").innerHTML = I(EYEOFF, "Non visto");
  $("bunseen").title = "Segna come non visto: la carta torna nel cassetto"; $("badd").title = "Segna come visto: la carta va nell'album";
  const ctrl = $("breplay").parentElement; [$("breplay"), $("bplay"), $("bunseen"), $("badd")].forEach(b => ctrl.appendChild(b));
  const _oc = openCard; openCard = function(btn){ _oc(btn); try { const f = byId(btn.dataset.id || src?.dataset.id); if (f && placed(f) && !FXC[f.id]) $("bplay").hidden = true; } catch(e) {} };
}

// ---------- collezione: i filtri in un foglio ----------
{ const vf = $("vFilter"), vh = vf.querySelector(".vh");
  vh.insertAdjacentHTML("afterend", `<div class="v2hd2"><div class="v2card" style="--c:var(--accent)"><h1>Collezione</h1><div class="row"><div class="ct" id="v2fc"></div></div><div class="v2chips" id="v2chips"></div></div><button type="button" class="v2fbt" id="v2fbt" aria-label="Filtri"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span class="v2n" id="v2fn" hidden></span></button></div>
    <div class="v2fsh" id="v2fsh" hidden><div class="v2veil"></div><div class="v2sheet"><div class="v2grab"></div><h2>Filtri</h2><div class="v2frows"></div><div class="v2okrow"><button type="button" class="v2reset">Azzera</button><button type="button" class="v2ok">OK</button></div></div></div>`);
  const rows = vf.querySelector(".v2frows"); vf.querySelectorAll(".frow").forEach(r => rows.appendChild(r));
  document.body.appendChild($("v2fsh"));
  const fsh = $("v2fsh"), DEF = {by:"none", sort:"year", type:"all", rar:"all"};
  const lbl = (g, v) => { const c = $("v2fsh").querySelector(`.chip[data-g="${g}"][data-v="${v}"]`); return c ? c.textContent : v; };
  const sync = () => { const act = Object.keys(DEF).filter(k => FS[k] && FS[k] !== DEF[k]);
    $("v2fn").hidden = !act.length; $("v2fn").textContent = act.length; $("v2chips").innerHTML = act.map(k => `<span>${lbl(k, FS[k])}</span>`).join("");
    const n = $("fRes").querySelectorAll(".card").length; $("v2fc").innerHTML = act.length ? `<b>${n}</b> carte con questi filtri` : ($("fCount").textContent || "");
    fsh.querySelector(".v2ok").textContent = act.length ? `OK · ${n} carte` : "OK"; };
  const _rf = renderFilter; renderFilter = function(){ _rf(); sync(); };
  const open = () => { fsh.hidden = false; requestAnimationFrame(() => fsh.classList.add("on")); anim(fsh.querySelector(".v2sheet"), [{transform:"translateY(100%)"},{transform:"none"}], 420, "cubic-bezier(.2,.85,.25,1)"); };
  const close = async () => { fsh.classList.remove("on"); await anim(fsh.querySelector(".v2sheet"), [{transform:"none"},{transform:"translateY(100%)"}], 300, "cubic-bezier(.4,0,.6,1)"); fsh.hidden = true; };
  $("v2fbt").addEventListener("click", open);
  fsh.addEventListener("click", e => { const c = e.target.closest(".chip");
    if (c) { if (c.dataset.g === "single") { FS.single = !FS.single; c.setAttribute("aria-pressed", FS.single); } else { FS[c.dataset.g] = c.dataset.v; fsh.querySelectorAll(`.chip[data-g="${c.dataset.g}"]`).forEach(x => x.setAttribute("aria-pressed", x === c)); } renderFilter(); return; }
    if (e.target.classList.contains("v2veil") || e.target.closest(".v2ok")) { e.stopPropagation(); close(); }
    if (e.target.closest(".v2reset")) { e.stopPropagation(); Object.assign(FS, DEF); fsh.querySelectorAll(".chip[data-g]").forEach(c => { if (c.dataset.g !== "single") c.setAttribute("aria-pressed", c.dataset.v === DEF[c.dataset.g]); }); renderFilter(); } });
}

// ---------- cassetto: una pagina con la testata ----------
{ const shd = $("drwSheet").querySelector(".shd"), ss = $("drwSheet").querySelector(".ssub");
  shd.insertAdjacentHTML("beforebegin", `<div class="v2sub">${$("v2sub").innerHTML}</div><div class="v2card" style="--c:var(--muted)"><h1>Cassetto</h1><div class="row"><div class="ct" id="v2dc"></div></div><p class="v2cp">Quando vedi un film, apri la sua carta e tocca l'occhio: va da sola nell'album.</p></div>`);
  if (ss) ss.hidden = true;
  const _rd = renderDrawer; renderDrawer = function(){ _rd(); const n = drawerFilms().length; $("v2dc").innerHTML = n ? `<b>${n}</b> ${n === 1 ? "film ancora da vedere" : "film ancora da vedere"}` : "Nessun film da vedere"; };
  ["nTemi","nHome","nMenu"].forEach(id => $(id).addEventListener("click", () => { if (!drw.hidden) closeDrawer(); }, true));
}

// ---------- raccoglitori ----------
const V2MOV = {espr:"posters/caligari.jpg", neo:"posters/roma.jpg", nv:"posters/400colpi.jpg"};
const V2REG = new Set(["cameron","chaplin","fellini","hitchcock","kon","kubrick","kurosawa","leone","miyazaki","nolan","scorsese","spielberg","takahata","wilder"]);
const V2RCOL = {studi:"#3f5f9a", mov:"#8a5a32", aut:"#8c2f3c"};
{ const _rt = renderTemi; renderTemi = function(){ _rt();
  document.querySelectorAll("#tList .tgrp").forEach(g => g.style.setProperty("--c", V2RCOL[g.dataset.row]));
  document.querySelectorAll("#tList .tcov").forEach(c => { const a = ALLB.find(x => x.id === c.dataset.t); if (!a) return; const im = c.querySelector(".timg");
    const src = a.mov ? V2MOV[a.id] : a.aut && V2REG.has(a.id) ? `registi/${a.id}.jpg` : null;
    if (src) { im.style.backgroundImage = `url('${src}')`; im.classList.add("v2im"); } c.classList.toggle("v2txt", !a.img && !src); });
  const th = document.querySelector("#tBody .thd"); if (th) { const a = ALLB.find(x => x.id === TEMA);
    const cov = a && (a.img ? `temi/${a.img}.jpg` : a.mov ? V2MOV[a.id] : a.aut && V2REG.has(a.id) ? `registi/${a.id}.jpg` : null);
    th.style.setProperty("--c", a ? V2RCOL[a.aut ? "aut" : a.mov ? "mov" : "studi"] : "var(--acc)");
    if (cov && !th.querySelector(".v2cov")) th.insertAdjacentHTML("afterbegin", `<img class="v2cov" src="${cov}" alt="">`); }
}; }
{ const t = $("tTot").querySelector("b"); if (t) t.textContent = "Raccoglitori"; }
// salta: in fondo alla mano
{ const b = $("bAll"); b.innerHTML = `Salta <svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 1v12l8-6zM10 1v12l8-6z" fill="currentColor"/></svg>`; tray.querySelector(".twrap").appendChild(b); }
// le carte della mano si trascinano col dito fino alla loro casella
{ let D = null;
  const slotAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest(".slot.tn"); };
  const start = (t, x, y) => { if (!TRAYMODE || inserting || placingAll) return; const ti = t.closest && t.closest(".ti"); if (!ti) return; D = {ti, x, y, on:false}; };
  // sul telefono si usano i tocchi (i pointer su iPhone si interrompono), col mouse i pointer
  titems.addEventListener("touchstart", e => { if (e.touches.length !== 1) { D = null; return; } const t = e.touches[0]; start(e.target, t.clientX, t.clientY); }, {passive:true});
  titems.addEventListener("touchmove", e => { if (!D) return; const t = e.touches[0]; move({clientX:t.clientX, clientY:t.clientY, preventDefault:() => e.preventDefault()}); }, {passive:false});
  titems.addEventListener("touchend", e => { const t = e.changedTouches[0]; end({clientX:t.clientX, clientY:t.clientY}); });
  titems.addEventListener("touchcancel", e => { const t = e.changedTouches[0]; end({clientX:t ? t.clientX : -1, clientY:t ? t.clientY : -1}); });
  titems.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; start(e.target, e.clientX, e.clientY); });
  addEventListener("pointermove", e => { if (e.pointerType === "mouse") move(e); }, {passive:false});
  function move(e){ if (!D) return;
    const dx = e.clientX - D.x, dy = e.clientY - D.y;
    if (!D.on) { if (dy > -8 || Math.abs(dx) > 2*Math.abs(dy)) { if (Math.abs(dx) > 24 && Math.abs(dx) > 2*Math.abs(dy)) D = null; return; }
      const tc = D.ti.querySelector(".tcard"), r = tc.getBoundingClientRect();
      D.on = true; D.r = r; D.g = tc.cloneNode(true); D.g.className = "tcard v2drag"; Object.assign(D.g.style, {left:r.left + "px", top:r.top + "px", width:r.width + "px"});
      document.body.appendChild(D.g); tc.style.visibility = "hidden"; document.body.classList.add("v2dragging");
      const sl = $("ts" + D.ti.dataset.tn); if (sl) { sl.classList.add("target"); D.sl = sl; } }
    e.preventDefault();
    D.g.style.transform = `translate(${dx}px,${dy}px) scale(1.35) rotate(-3deg)`;
    const s = slotAt(e.clientX, e.clientY); document.querySelectorAll(".slot.v2over").forEach(x => x !== s && x.classList.remove("v2over")); if (s) s.classList.add("v2over");
  }
  const end = async e => { if (!D) return; const d = D; D = null; if (!d.on) return;
    document.body.classList.remove("v2dragging"); document.querySelectorAll(".slot.v2over").forEach(x => x.classList.remove("v2over")); if (d.sl) d.sl.classList.remove("target");
    const s = slotAt(e.clientX, e.clientY), tc = d.ti.querySelector(".tcard"), gr = d.g.getBoundingClientRect();
    if (s && s.id === "ts" + d.ti.dataset.tn) {
      // la carta parte da dove l'hai lasciata
      tc.style.visibility = ""; tc.style.transform = `translate(${gr.left - d.r.left + (gr.width - d.r.width)/2}px,${gr.top - d.r.top + (gr.height - d.r.height)/2}px)`;
      d.g.remove(); await temaInsert(+d.ti.dataset.tn, s); tc.style.transform = "";
    } else {
      await anim(d.g, [{transform:d.g.style.transform},{transform:"translate(0,0) scale(1)"}], 320, "cubic-bezier(.3,.7,.3,1)");
      d.g.remove(); tc.style.visibility = "";
      if (s) { anim(s.firstElementChild, [{transform:"translateX(0)"},{transform:"translateX(-7px)"},{transform:"translateX(6px)"},{transform:"translateX(0)"}], 380, "ease-out"); v2toast("Non è la casella giusta"); }
    }
    const stop = ev => { ev.stopPropagation(); ev.preventDefault(); }; titems.addEventListener("click", stop, {capture:true, once:true}); setTimeout(() => titems.removeEventListener("click", stop, {capture:true}), 300);
  };
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(e); }); addEventListener("pointercancel", e => { if (e.pointerType === "mouse") end(e); });
}

// opzioni: anche esporta, importa e azzera
{ const _o = v2opt; v2opt = function(){ _o(); v2pane.insertAdjacentHTML("beforeend", `<p class="v2lbl" style="margin-top:20px">I tuoi progressi</p><div class="v2tools"><button type="button" data-tool="bExport">Esporta</button><button type="button" data-tool="bImport">Importa</button><button type="button" data-tool="bUndo">Rimetti l'ultima bustina</button><button type="button" data-tool="bReset">Azzera la collezione</button></div>`); };
  v2pane.addEventListener("click", e => { const t = e.target.closest("[data-tool]"); if (t) { closeMenu(); $(t.dataset.tool).click(); } }); }


// ---------- profilo: foto, nome, anni, carta preferita, medaglie, raccoglitori personali ----------
const PFK = "albumfilm.profilo";
const PF = (() => { try { return Object.assign({name:"", photo:"", fav:"", myb:[]}, JSON.parse(localStorage.getItem(PFK) || "{}")); } catch(e) { return {name:"", photo:"", fav:"", myb:[]}; } })();
const pfSave = () => { try { localStorage.setItem(PFK, JSON.stringify(PF)); } catch(e) { v2toast("Spazio pieno: la foto è troppo grande"); } };
const PFCOL = ["#5d7fa8","#7a2f3a","#a8823a","#3f8f5a","#7b5ea8","#8c877d"];
const pfOwned = id => { const f = byId(id); return !!f && (placed(f) || seen.has(f.id)); };
let PV = "main";
const vP = document.createElement("section"); vP.className = "view"; vP.id = "vProfilo"; vP.hidden = true; vP.setAttribute("aria-label", "Profilo");
vP.innerHTML = `<div class="v2sub">${$("v2sub").innerHTML}</div><div id="pfBody"></div>`;
$("vSearch").after(vP); VIEWS.profilo = "vProfilo";
const pfFile = document.createElement("input"); pfFile.id = "pfFile"; pfFile.type = "file"; pfFile.accept = "image/*"; pfFile.hidden = true; document.body.appendChild(pfFile);
const pfAvatar = () => { const b = $("bProfilo"); if (!b) return; b.style.backgroundImage = PF.photo ? `url(${PF.photo})` : ""; b.style.backgroundSize = "cover"; b.style.backgroundPosition = "center"; b.classList.toggle("pfhas", !!PF.photo); };
pfAvatar();
const pfYears = () => { const cnt = {}; FILMS.forEach(f => { if (f.n && placed(f)) cnt[f.dec] = (cnt[f.dec] || 0) + 1; }); let best = null; Object.entries(cnt).forEach(([d, n]) => { if (!best || n > best[1]) best = [+d, n]; }); return best; };
const pfCardHTML = (f, cls = "") => `<div class="card${rc(f)} ${cls}" data-id="${esc(f.id)}">${pic(f)}</div>`;
const pfEmptyHTML = f => `<div class="pfslot"><b>${pad(f.n)}</b><span>${esc(f.t)}</span><em>${f.y}</em></div>`;
function pfMain(){
  const yr = pfYears(), got = FILMS.filter(f => f.n && placed(f)).length, done = ALLB.filter(a => a.items.length && temaGot(a) === a.items.length).length;
  const fav = PF.fav && byId(PF.fav), favOwn = fav && pfOwned(fav.id);
  const won = pfMeds().filter(a => PINS[a.id] === 1), show = (PF.medals || []).map(id => won.find(a => a.id === id)).filter(Boolean);
  const pen = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>`;
  return `<div class="pfhd"><button type="button" class="pfav${PF.photo ? "" : " empty"}" id="pfPhoto" aria-label="Cambia la foto del profilo">${PF.photo ? `<img src="${PF.photo}" alt="">` : `<svg viewBox="0 0 64 64"><circle cx="32" cy="24" r="12"/><path d="M8 60c2-14 12-20 24-20s22 6 24 20z"/></svg>`}<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></i></button>
    <input id="pfName" class="pfname" maxlength="24" placeholder="Il tuo nome" value="${esc(PF.name)}" aria-label="Il tuo nome" enterkeyhint="done">
    <div class="pfst">${got} ${got === 1 ? "carta" : "carte"} · ${done} ${done === 1 ? "raccoglitore completato" : "raccoglitori completati"}</div>
    ${yr ? `<div class="pfyr" style="--c:${v2col(yr[0])}"><i></i>Sei un tipo da <b>${NAMES[yr[0]]}</b><span class="pfyn" aria-label="${yr[1]} carte di questo decennio" title="${yr[1]} carte di questo decennio"><svg viewBox="0 0 10 13" aria-hidden="true"><rect x=".8" y=".8" width="8.4" height="11.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>${yr[1]}</span></div>` : ""}</div>
  <h2 class="pfh">La mia carta</h2>
  ${fav ? `<div class="pffav${favOwn ? "" : " miss"}"><button type="button" class="pfed" data-pf="fav" aria-label="Cambia la carta preferita">${pen}</button><div class="pffc">${favOwn ? miniHTML(fav, true) : pfEmptyHTML(fav)}</div><div class="pft"><div class="k">Il mio film</div><div class="n">${esc(fav.t)}</div><div class="m">${esc(fav.d || "")}${fav.d ? " · " : ""}${fav.y}</div>${favOwn ? "" : `<div class="m2">Non l'hai ancora trovata: quando esce da una bustina avrà un posto d'onore.</div>`}</div></div>`
    : `<button type="button" class="pffe" data-pf="fav"><b>Il film che ti rappresenta</b>Tocca qui e scegli un solo film, anche uno che non hai ancora.</button>`}
  <h2 class="pfh">Medaglie <small>${won.length} / ${pfMeds().length}</small></h2>
  ${show.length ? `<div class="pfmbox"><button type="button" class="pfed" data-pf="med" aria-label="Scegli le medaglie da mostrare">${pen}</button><div class="pfmed">${show.map(a => `<div class="pfm"><div class="c">${PINSVG[a.id]}</div><b>${esc(pfMN(a))}</b></div>`).join("")}</div></div>`
    : `<button type="button" class="pffe" data-pf="med"><b>Le tue medaglie</b>${won.length ? "Tocca qui e scegli le tre medaglie da mostrare." : "Completa un raccoglitore di studi e saghe per vincere la prima. Tocca qui per vederle tutte."}</button>`}
  <h2 class="pfh">I miei raccoglitori <small>${PF.myb.length || ""}</small></h2>
  <div class="pfgrid">${PF.myb.map(b => { const c = b.cards.map(byId).filter(Boolean)[0]; return `<button type="button" class="pftile" data-b="${esc(b.id)}" style="--c:${b.c}"><span class="im" style="${c ? `background-image:url('${esc(c.img)}')` : ""}"></span><span class="nm">${esc(b.t)}</span><span class="cn">${b.cards.length} ${b.cards.length === 1 ? "carta" : "carte"}</span></button>`; }).join("")}<button type="button" class="pftile new" data-pf="new"><span>+</span>Nuovo</button></div>`;
}
const pfMeds = () => ALLB.filter(a => PINSVG[a.id]).sort((x, y) => pfMN(x).localeCompare(pfMN(y), "it"));
const pfMN = a => a.t.replace(" Animation", "").replace(" Cinematic Universe", "");
// medaglie da mostrare: se ne scelgono tre tra quelle vinte, in ordine alfabetico; quelle mancanti si vedono a richiesta
function pfMedals(){
  const sel = [...(PF.medals || [])]; let miss = false;
  const o = document.createElement("div"); o.className = "pfpick"; document.body.appendChild(o);
  const draw = () => { const all = pfMeds(), won = all.filter(a => PINS[a.id] === 1), list = miss ? all : won;
    o.querySelector(".pfpg").innerHTML = list.length ? list.map(a => { const ok = PINS[a.id] === 1, k = sel.indexOf(a.id) + 1, g = temaGot(a), N = a.items.length;
      return `<button type="button" class="pfmc${ok ? "" : " lock"}${k ? " on" : ""}" data-m="${esc(a.id)}"${ok ? "" : " disabled"}><span class="c">${PINSVG[a.id]}</span>${k ? `<i>${k}</i>` : ""}<b>${esc(pfMN(a))}</b><em>${ok ? "vinta" : `${g} / ${N}`}</em></button>`; }).join("")
      : `<p class="pfnone">Non hai ancora vinto medaglie: completa un raccoglitore di studi e saghe.</p>`;
    o.querySelector(".pfcount").textContent = `${sel.length} / 3 scelte`; o.querySelector("[data-a=miss]").textContent = miss ? "Nascondi quelle mancanti" : "Mostra anche quelle mancanti"; };
  o.innerHTML = `<div class="pfph"><button type="button" class="pfx" data-a="no">Annulla</button><b>Medaglie</b><span></span></div><p class="pfsub">Scegli fino a tre medaglie da mostrare nel profilo.</p><div class="pfpg pfmg"></div><button type="button" class="pfmiss" data-a="miss"></button><div class="pfbar"><b class="pfcount"></b><button type="button" class="pfgo" data-a="ok">Fatto</button></div>`;
  draw(); if (!RM()) anim(o, [{opacity:0, transform:"translateY(30px)"},{opacity:1, transform:"none"}], 360, "cubic-bezier(.2,.85,.25,1)");
  o.addEventListener("click", async e => { const m = e.target.closest(".pfmc:not(.lock)"); if (m) { const i = sel.indexOf(m.dataset.m); if (i >= 0) sel.splice(i, 1); else if (sel.length < 3) sel.push(m.dataset.m); else v2toast("Puoi mostrarne al massimo tre"); return draw(); }
    const a = e.target.closest("[data-a]"); if (!a) return; if (a.dataset.a === "miss") { miss = !miss; return draw(); }
    if (a.dataset.a === "ok") { PF.medals = sel; pfSave(); }
    if (!RM()) await anim(o, [{opacity:1},{opacity:0, transform:"translateY(30px)"}], 260, "ease-in"); o.remove(); pfRender(); });
}
function pfBinder(b){
  const cards = b.cards.map(byId).filter(Boolean);
  return `<button type="button" class="pfback" data-pf="back" aria-label="Torna al profilo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>
  <div class="pfthd" style="--c:${b.c}"><h3>${esc(b.t)}</h3>${b.s ? `<p>${esc(b.s)}</p>` : ""}<button type="button" class="pfed" data-pf="edit" aria-label="Modifica il raccoglitore"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button><div class="cnt"><b>${cards.length}</b> ${cards.length === 1 ? "carta" : "carte"}</div></div>
  <div class="pfslots" id="pfSlots">${cards.map((f, i) => `<div class="pfsl" data-id="${esc(f.id)}"><div class="slot">${`<button class="card${rc(f)}" type="button" data-id="${esc(f.id)}" aria-label="${esc(f.t)}: apri la figurina">${pic(f)}</button>`}</div><div class="no"><span>${i + 1}</span><span>${f.y}</span></div></div>`).join("")}<button type="button" class="pfadd" data-pf="pick">+<br>Aggiungi<br>carte</button></div>
  ${cards.length > 1 ? `<p class="pfhint">Tieni premuta una carta e trascinala per cambiarne l'ordine</p>` : ""}`;
}
function pfRender(){ const b = PV.startsWith("b:") && PF.myb.find(x => x.id === PV.slice(2)); if (PV.startsWith("b:") && !b) PV = "main"; $("pfBody").innerHTML = b ? pfBinder(b) : pfMain(); }
let pfBusy = false, pfScr = 0;
const pfOpen = async (v = "main") => { const body = $("pfBody"), wasB = PV.startsWith("b:"), toB = v.startsWith("b:"), inP = VIEW === "profilo";
  if (pfBusy) return; if (!inP || RM() || wasB === toB) { PV = v; pfRender(); if (!inP) go("profilo"); scrollTo({top:0}); return; }
  pfBusy = true;
  try {
    if (toB) { // apertura: la tessera si solleva e diventa la testata, poi arrivano le carte
      const tile = body.querySelector(`.pftile[data-b="${v.slice(2)}"]`), r = tile && tile.getBoundingClientRect(); pfScr = scrollY;
      if (tile) await anim(tile, [{transform:"none"},{transform:"scale(1.05)"}], 130, "ease-out");
      body.querySelectorAll(":scope > *").forEach(el => { if (el !== tile && !el.contains(tile)) anim(el, [{opacity:1},{opacity:0}], 160, "ease-in"); });
      await new Promise(rs => setTimeout(rs, 160));
      PV = v; pfRender(); scrollTo({top:0});
      const hd = body.querySelector(".pfthd"), h = hd.getBoundingClientRect();
      if (r) anim(hd, [{transformOrigin:"0 0", transform:`translate(${r.left - h.left}px,${r.top - h.top}px) scale(${r.width / h.width},${r.height / h.height})`, opacity:.6},{transformOrigin:"0 0", transform:"none", opacity:1}], 460, "cubic-bezier(.2,.85,.25,1)");
      anim(body.querySelector(".pfback"), [{opacity:0, transform:"translateX(-12px)"},{opacity:1, transform:"none"}], 300, "ease-out", 220);
      body.querySelectorAll(".pfsl, .pfadd, .pfhint").forEach((el, i) => anim(el, [{opacity:0, transform:"translateY(18px) scale(.94)"},{opacity:1, transform:"none"}], 380, "cubic-bezier(.2,.9,.3,1)", 200 + i * 45));
      await new Promise(rs => setTimeout(rs, 460));
    } else { // chiusura: le carte scendono, la testata si chiude e la tessera torna al suo posto
      const id = PV.slice(2), els = [...body.querySelectorAll(".pfsl, .pfadd, .pfhint")].reverse();
      els.forEach((el, i) => anim(el, [{opacity:1, transform:"none"},{opacity:0, transform:"translateY(16px) scale(.95)"}], 200, "ease-in", Math.min(i, 8) * 22));
      anim(body.querySelector(".pfback"), [{opacity:1},{opacity:0}], 160, "ease-in");
      await anim(body.querySelector(".pfthd"), [{transform:"none", opacity:1},{transform:"scale(.92)", opacity:0}], 260, "cubic-bezier(.5,0,.75,0)", 80);
      PV = v; pfRender(); scrollTo({top:pfScr, behavior:"instant"});
      body.querySelectorAll(":scope > *").forEach(el => anim(el, [{opacity:0},{opacity:1}], 240, "ease-out"));
      const tile = body.querySelector(`.pftile[data-b="${id}"]`); if (tile) anim(tile, [{transform:"scale(.86)", opacity:0},{transform:"scale(1.04)", opacity:1, offset:.7},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,.9,.3,1)", 60);
    }
  } finally { pfBusy = false; } };
$("bProfilo").addEventListener("click", e => { e.stopImmediatePropagation(); pfOpen("main"); }, true);
// foto: si sposta col dito e si ingrandisce (due dita o cursore) dentro il cerchio, poi si salva a 360 px
pfFile.addEventListener("change", async () => { const file = pfFile.files && pfFile.files[0]; pfFile.value = ""; if (!file) return;
  let img; try { const url = URL.createObjectURL(file); img = new Image(); img.src = url; await img.decode(); } catch(e) { v2toast("Non riesco ad aprire questa immagine"); return; }
  const o = document.createElement("div"); o.className = "pfcrop";
  o.innerHTML = `<div class="pfph"><button type="button" class="pfx" data-a="no">Annulla</button><b>Sistema la foto</b><span></span></div><div class="pfcw"><div class="pfcc"><img alt="" draggable="false"></div></div><p class="pfsub">Trascina per spostarla, allarga con due dita per ingrandirla.</p><input type="range" class="pfzoom" min="1" max="4" step="0.01" value="1" aria-label="Ingrandimento"><button type="button" class="pfgo" data-a="ok">Usa questa foto</button>`;
  document.body.appendChild(o); const ci = o.querySelector(".pfcc img"), cc = o.querySelector(".pfcc"), zr = o.querySelector(".pfzoom"); ci.src = img.src;
  const D = () => cc.clientWidth, base = () => D() / Math.min(img.naturalWidth, img.naturalHeight);
  let z = 1, x = 0, y = 0;
  const clamp = () => { const k = base() * z, w = img.naturalWidth * k, h = img.naturalHeight * k, mx = (w - D()) / 2, my = (h - D()) / 2; x = Math.max(-mx, Math.min(mx, x)); y = Math.max(-my, Math.min(my, y)); };
  const paint = () => { clamp(); const k = base() * z; ci.style.width = img.naturalWidth * k + "px"; ci.style.height = img.naturalHeight * k + "px"; ci.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`; };
  requestAnimationFrame(paint); if (!RM()) anim(o, [{opacity:0, transform:"translateY(30px)"},{opacity:1, transform:"none"}], 360, "cubic-bezier(.2,.85,.25,1)");
  zr.addEventListener("input", () => { z = +zr.value; paint(); });
  const pts = new Map(); let st = null;
  cc.addEventListener("pointerdown", e => { cc.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.clientX, e.clientY]); st = {x, y, z, p:[...pts.values()]}; });
  cc.addEventListener("pointermove", e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, [e.clientX, e.clientY]); const p = [...pts.values()];
    if (p.length === 1 && st.p.length === 1) { x = st.x + p[0][0] - st.p[0][0]; y = st.y + p[0][1] - st.p[0][1]; }
    else if (p.length >= 2 && st.p.length >= 2) { const d0 = Math.hypot(st.p[0][0] - st.p[1][0], st.p[0][1] - st.p[1][1]), d1 = Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); z = Math.max(1, Math.min(4, st.z * d1 / (d0 || 1))); zr.value = z; }
    paint(); });
  const up = e => { pts.delete(e.pointerId); st = {x, y, z, p:[...pts.values()]}; }; cc.addEventListener("pointerup", up); cc.addEventListener("pointercancel", up);
  cc.addEventListener("wheel", e => { e.preventDefault(); z = Math.max(1, Math.min(4, z * (e.deltaY < 0 ? 1.08 : .92))); zr.value = z; paint(); }, {passive:false});
  o.addEventListener("click", async e => { const a = e.target.closest("[data-a]"); if (!a) return;
    if (a.dataset.a === "ok") { const S = 360, cv = document.createElement("canvas"); cv.width = cv.height = S; const k = base() * z, s0 = D() / k, cx = img.naturalWidth / 2 - x / k, cy = img.naturalHeight / 2 - y / k;
      cv.getContext("2d").drawImage(img, cx - s0 / 2, cy - s0 / 2, s0, s0, 0, 0, S, S); PF.photo = cv.toDataURL("image/jpeg", .86); pfSave(); pfAvatar(); pfRender(); }
    if (!RM()) await anim(o, [{opacity:1},{opacity:0, transform:"translateY(30px)"}], 260, "ease-in"); URL.revokeObjectURL(img.src); o.remove(); }); });
// fogli dal basso
function pfSheet(html, onReady){ const o = document.createElement("div"); o.className = "pfveil"; o.innerHTML = `<div class="pfsheet"><div class="grab"></div>${html}</div>`; document.body.appendChild(o);
  const sh = o.firstElementChild, close = async () => { if (!RM()) { anim(o, [{opacity:1},{opacity:0}], 260, "ease-in"); await anim(sh, [{transform:"none"},{transform:"translateY(100%)"}], 280, "cubic-bezier(.5,0,.75,0)"); } o.remove(); };
  o.addEventListener("click", e => { if (e.target === o) close(); });
  if (!RM()) { anim(o, [{opacity:0},{opacity:1}], 240, "ease-out"); anim(sh, [{transform:"translateY(100%)"},{transform:"none"}], 420, "cubic-bezier(.2,.85,.25,1)"); }
  onReady && onReady(sh, close); return close; }
function pfEdit(b){
  const isNew = !b; b = b || {id:"m" + Date.now().toString(36), t:"", s:"", c:PFCOL[0], cards:[]}; let col = b.c;
  pfSheet(`<h3>${isNew ? "Nuovo raccoglitore" : "Modifica raccoglitore"}</h3><label for="pfT">Titolo</label><input id="pfT" class="pfin" maxlength="40" placeholder="Per esempio: Film per la pioggia" value="${esc(b.t)}">
    <label for="pfS">Didascalia</label><textarea id="pfS" class="pfin ta" maxlength="240" placeholder="Racconta il senso di questo raccoglitore">${esc(b.s)}</textarea>
    <label>Colore</label><div class="pfcols">${PFCOL.map(c => `<button type="button" style="--c:${c}" data-c="${c}"${c === col ? ' class="on"' : ""} aria-label="Colore"></button>`).join("")}</div>
    <button type="button" class="pfgo" id="pfOk">${isNew ? "Scegli le carte" : "Salva"}</button>${isNew ? "" : `<button type="button" class="pfgo del" id="pfDel">Elimina raccoglitore</button>`}`, (sh, close) => {
    sh.querySelector(".pfcols").addEventListener("click", e => { const k = e.target.closest("[data-c]"); if (!k) return; col = k.dataset.c; sh.querySelectorAll(".pfcols button").forEach(x => x.classList.toggle("on", x === k)); });
    sh.querySelector("#pfOk").onclick = async () => { const t = sh.querySelector("#pfT").value.trim(); if (!t) { sh.querySelector("#pfT").focus(); v2toast("Scrivi un titolo"); return; }
      b.t = t; b.s = sh.querySelector("#pfS").value.trim(); b.c = col; if (isNew) PF.myb.push(b); pfSave(); await close(); if (isNew) pfPick(b); else { PV = "b:" + b.id; pfRender(); } };
    const d = sh.querySelector("#pfDel"); if (d) d.onclick = async () => { if (d.dataset.sure) { PF.myb = PF.myb.filter(x => x.id !== b.id); pfSave(); await close(); PV = "main"; pfRender(); } else { d.dataset.sure = 1; d.textContent = "Tocca di nuovo per eliminarlo"; } };
  });
}
// scelta delle carte: solo quelle già trovate, numerate nell'ordine in cui le tocchi
function pfPick(b){
  const sel = [...b.cards]; let qv = "";
  const o = document.createElement("div"); o.className = "pfpick"; document.body.appendChild(o);
  const all = found().sort((x, y) => x.y - y.y || x.n - y.n);
  const draw = () => { const qq = norm(qv), list = qq ? all.filter(f => norm([f.t, f.o, f.d, f.y].join(" ")).includes(qq)) : all;
    o.querySelector(".pfpg").innerHTML = list.length ? list.map(f => { const k = sel.indexOf(f.id) + 1; return `<button type="button" class="pfpc${k ? " on" : ""}" data-id="${esc(f.id)}">${miniHTML(f, true)}${k ? `<i>${k}</i>` : ""}<em>${esc(f.t)}</em></button>`; }).join("") : `<p class="pfnone">Nessuna carta trovata</p>`; o.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = "eager"; });
    o.querySelector(".pfcount").textContent = sel.length === 1 ? "1 carta scelta" : sel.length + " carte scelte"; };
  o.innerHTML = `<div class="pfph"><button type="button" class="pfx" data-a="no">Annulla</button><b>${esc(b.t)}</b><span></span></div><div class="pfsearch"><input class="pfin" placeholder="Cerca tra le tue carte" aria-label="Cerca tra le tue carte"></div><div class="pfpg"></div><div class="pfbar"><b class="pfcount"></b><button type="button" class="pfgo" data-a="ok">Fatto</button></div>`;
  draw();
  if (!RM()) anim(o, [{opacity:0, transform:"translateY(30px)"},{opacity:1, transform:"none"}], 360, "cubic-bezier(.2,.85,.25,1)");
  o.querySelector(".pfsearch input").addEventListener("input", e => { qv = e.target.value; draw(); });
  // toccare una carta aggiorna solo i numerini: la griglia non si ridisegna (niente lampeggio)
  const mark = () => { o.querySelectorAll(".pfpc").forEach(b => { const k = sel.indexOf(b.dataset.id) + 1; b.classList.toggle("on", !!k); let i = b.querySelector(":scope > i"); if (k) { if (!i) { i = document.createElement("i"); b.querySelector("em").before(i); if (!RM()) anim(i, [{transform:"scale(0)"},{transform:"scale(1.2)", offset:.7},{transform:"scale(1)"}], 260, "ease-out"); } i.textContent = k; } else if (i) i.remove(); });
    o.querySelector(".pfcount").textContent = sel.length === 1 ? "1 carta scelta" : sel.length + " carte scelte"; };
  o.addEventListener("click", async e => { const c = e.target.closest(".pfpc"); if (c) { const id = c.dataset.id, i = sel.indexOf(id); if (i >= 0) sel.splice(i, 1); else sel.push(id); mark(); return; }
    const a = e.target.closest("[data-a]"); if (!a) return;
    if (a.dataset.a === "ok") { b.cards = sel; pfSave(); }
    if (!RM()) await anim(o, [{opacity:1},{opacity:0, transform:"translateY(30px)"}], 260, "ease-in"); o.remove();
    if (a.dataset.a === "no" && !b.cards.length && !PF.myb.find(x => x.id === b.id && x.cards.length)) { /* resta vuoto ma esiste */ }
    pfOpen("b:" + b.id); });
}
// carta preferita: un solo film, anche non ancora trovato
function pfFav(){
  let qv = ""; const o = document.createElement("div"); o.className = "pfpick"; document.body.appendChild(o);
  const all = FILMS.filter(f => f.n).sort((x, y) => x.y - y.y || x.n - y.n);
  const draw = () => { const qq = norm(qv), list = (qq ? all.filter(f => norm([f.t, f.o, f.d, f.y].join(" ")).includes(qq)) : all).slice(0, 240);
    o.querySelector(".pfpg").innerHTML = list.map(f => `<button type="button" class="pfpc${f.id === PF.fav ? " on" : ""}" data-id="${esc(f.id)}">${pfOwned(f.id) ? `${miniHTML(f, true)}` : `<span class="pfslot sm"><b>${pad(f.n)}</b><span>${esc(f.t)}</span></span>`}${f.id === PF.fav ? "<i>★</i>" : ""}<em>${esc(f.t)}</em></button>`).join(""); o.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = "eager"; }); };
  o.innerHTML = `<div class="pfph"><button type="button" class="pfx" data-a="no">Annulla</button><b>La mia carta</b><span></span></div><div class="pfsearch"><input class="pfin" placeholder="Cerca un film" aria-label="Cerca un film"></div><div class="pfpg"></div>`;
  draw(); if (!RM()) anim(o, [{opacity:0, transform:"translateY(30px)"},{opacity:1, transform:"none"}], 360, "cubic-bezier(.2,.85,.25,1)");
  o.querySelector(".pfsearch input").addEventListener("input", e => { qv = e.target.value; draw(); });
  o.addEventListener("click", async e => { const c = e.target.closest(".pfpc"), a = e.target.closest("[data-a]"); if (!c && !a) return;
    if (c) { PF.fav = c.dataset.id; PF.favSeen = pfOwned(PF.fav); pfSave(); }
    if (!RM()) await anim(o, [{opacity:1},{opacity:0, transform:"translateY(30px)"}], 260, "ease-in"); o.remove(); pfRender(); });
}
vP.addEventListener("click", e => {
  if (e.target.closest("#pfPhoto")) return pfFile.click();
  const t = e.target.closest("[data-pf]"), tl = e.target.closest(".pftile[data-b]");
  if (tl) return pfOpen("b:" + tl.dataset.b);
  if (!t) return; const k = t.dataset.pf, b = PV.startsWith("b:") && PF.myb.find(x => x.id === PV.slice(2));
  if (k === "fav") pfFav(); else if (k === "med") pfMedals(); else if (k === "new") pfEdit(null); else if (k === "back") pfOpen("main"); else if (k === "edit" && b) pfEdit(b); else if (k === "pick" && b) pfPick(b);
});
vP.addEventListener("change", e => { if (e.target.id === "pfName") { PF.name = e.target.value.trim(); pfSave(); } });
vP.addEventListener("keydown", e => { if (e.target.id === "pfName" && e.key === "Enter") e.target.blur(); });
// riordino: tieni premuta una carta, trascinala, le altre si spostano
{ let H = null;
  const at = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest(".pfsl"); };
  const begin = (sl, x, y) => { const r = sl.getBoundingClientRect(), g = sl.cloneNode(true); g.className = "pfsl pfghost"; Object.assign(g.style, {left:r.left + "px", top:r.top + "px", width:r.width + "px"}); document.body.appendChild(g); sl.classList.add("pfgap"); H.on = true; H.g = g; H.dx = x - r.left; H.dy = y - r.top; if (navigator.vibrate) navigator.vibrate(10); };
  const move = (x, y) => { if (!H || !H.on) return; H.g.style.left = (x - H.dx) + "px"; H.g.style.top = (y - H.dy) + "px";
    const over = at(x, y); if (over && over !== H.sl) { const box = $("pfSlots"), els = [...box.querySelectorAll(".pfsl")], a = els.indexOf(H.sl), b = els.indexOf(over);
      const first = new Map(els.map(el => [el, el.getBoundingClientRect()]));
      if (a < b) over.after(H.sl); else over.before(H.sl);
      els.forEach(el => { if (el === H.sl) return; const f = first.get(el), l = el.getBoundingClientRect(); if (f.left !== l.left || f.top !== l.top) anim(el, [{transform:`translate(${f.left - l.left}px,${f.top - l.top}px)`},{transform:"none"}], 220, "cubic-bezier(.2,.8,.3,1)"); }); }
    if (y < 140) scrollBy(0, -8); else if (y > innerHeight - 140) scrollBy(0, 8); };
  const end = async () => { if (!H) return; const h = H; H = null; clearTimeout(h.t); if (!h.on) return;
    const r = h.sl.getBoundingClientRect(); await anim(h.g, [{left:h.g.style.left, top:h.g.style.top},{left:r.left + "px", top:r.top + "px"}], 200, "cubic-bezier(.2,.8,.3,1)");
    h.g.remove(); h.sl.classList.remove("pfgap"); const b = PF.myb.find(x => x.id === PV.slice(2));
    if (b) { b.cards = [...$("pfSlots").querySelectorAll(".pfsl")].map(el => el.dataset.id); pfSave(); $("pfSlots").querySelectorAll(".pfsl .no span:first-child").forEach((s, i) => s.textContent = i + 1); }
    h.sl.addEventListener("click", ev => { ev.stopPropagation(); ev.preventDefault(); }, {capture:true, once:true}); };
  const down = (t, x, y) => { const sl = t.closest && t.closest(".pfsl"); if (!sl || !$("pfSlots")) return; H = {sl, x, y, on:false}; H.t = setTimeout(() => { if (H && !H.on) begin(sl, H.x, H.y); }, 380); };
  vP.addEventListener("touchstart", e => { if (e.touches.length === 1) down(e.target, e.touches[0].clientX, e.touches[0].clientY); }, {passive:true});
  vP.addEventListener("touchmove", e => { if (!H) return; const t = e.touches[0]; if (!H.on) { if (Math.hypot(t.clientX - H.x, t.clientY - H.y) > 10) { clearTimeout(H.t); H = null; } return; } e.preventDefault(); move(t.clientX, t.clientY); }, {passive:false});
  vP.addEventListener("touchend", end); vP.addEventListener("touchcancel", end);
  vP.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") down(e.target, e.clientX, e.clientY); });
  addEventListener("pointermove", e => { if (e.pointerType === "mouse" && H) { if (!H.on) { if (Math.hypot(e.clientX - H.x, e.clientY - H.y) > 10) { clearTimeout(H.t); H = null; } return; } move(e.clientX, e.clientY); } });
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(); });
  vP.addEventListener("contextmenu", e => { if (e.target.closest(".pfsl")) e.preventDefault(); }); }
// la carta preferita trovata in una bustina: un avviso tutto suo
window.V2FAVHIT = list => { if (!PF.fav || PF.favSeen) return null; const f = list.find(x => x.id === PF.fav); if (!f) return null; PF.favSeen = true; pfSave(); return f; };

// parte alta sempre ferma: in home logo, registi, profilo ed edicola; nelle altre pagine il logo
{ const mk = (host, els, cls) => { const f = document.createElement("div"); f.className = "v2fix " + (cls || ""); host.prepend(f); els.filter(Boolean).forEach(e => f.appendChild(e));
    const sp = document.createElement("div"); sp.className = "v2fixsp"; f.after(sp); document.body.appendChild(f);
    // la lista parte esattamente sotto la parte alta: l'altezza del distanziatore si misura, non si stima
    const fit = () => { const on = host.getClientRects().length > 0 && !host.closest("[hidden]"); f.hidden = !on; if (!on) return;
      sp.style.height = "0px"; const top = sp.getBoundingClientRect().top + scrollY, want = f.offsetHeight + (parseFloat(getComputedStyle(f).marginBottom) || 0);
      sp.style.height = Math.max(0, want - top) + "px"; };
    (window.V2FITS = window.V2FITS || []).push(fit);
    const ro = new ResizeObserver(fit); ro.observe(f); ro.observe(host); new MutationObserver(fit).observe(host, {attributes:true, attributeFilter:["hidden"]}); fit(); return f; };
  mk($("vHome"), [$("v2top"), $("v2sub"), $("v2hd"), $("shelf")], "hm");
  mk($("vTemi"), [$("vTemi").querySelector(":scope>.v2sub"), $("tTot")], "tm");
  document.querySelectorAll(".view").forEach(v => { if (v.id === "vTemi") return; const l = v.querySelector(":scope>.v2sub"); if (l) mk(v, [l]); });
  if (ROWOPEN.size > 1) { const k = [...ROWOPEN][0]; ROWOPEN.clear(); ROWOPEN.add(k); filterTemi(); } }

// dalla barra si esce anche dai collegamenti
["nTemi","nHome","nMenu"].forEach(id => $(id).addEventListener("click", () => { if (!rpanel.hidden) closeRarity(); }, true));

// cassetto: logo e scheda fermi in alto, scorrono solo le carte
{ const sh = drw.querySelector(".sheet"), lg = sh && sh.querySelector(":scope>.v2sub"), cd = sh && sh.querySelector(":scope>.v2card");
  if (sh && lg) { const f = document.createElement("div"); f.className = "v2dfix"; sh.prepend(f); f.appendChild(lg); if (cd) f.appendChild(cd); } }

// la linea tratteggiata sparisce appena la bustina si apre
{ const _t = tearAll; tearAll = function(...a){ const o = $("opk"); if (o) o.classList.add("v2torn"); return _t.apply(this, a); }; }

// l'app si usa solo in verticale: se il telefono è girato chiede di raddrizzarlo
{ const r = document.createElement("div"); r.className = "v2rot"; r.innerHTML = `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="15" y="6" width="18" height="34" rx="3"/><path d="M22 35h4"/><path d="M38 16a14 14 0 0 1 2 8"/><path d="M41 21l-1 3-3-1"/></svg><p>Gira il telefono in verticale</p>`; document.body.appendChild(r);
  try { screen.orientation && screen.orientation.lock && screen.orientation.lock("portrait").catch(() => {}); } catch(e) {} }

// chiudendo un raccoglitore si torna esattamente dove eri quando l'hai aperto
$("tList").addEventListener("click", e => { if (e.target.closest(".tcov")) window.V2SCR = scrollY; }, true);

// aprendo il raccoglitore di un autore con la bustina già sbloccata, la propone subito
{ const _ot = openTema; openTema = async function(id, img){ await _ot(id, img); const a = ALLB.find(x => x.id === id);
  if (a && a.aut && TEMA === id) { const d = dirById(a.id); if (d && dirUnlocked(d) && !RG.opened.has(d.id) && !RG.found.has(d.id)) { await new Promise(r => setTimeout(r, 400)); await checkDirUnlock(a); } } }; }

// se la pagina sta tutta nello schermo resta ferma: niente scorrimento a vuoto
{ const de = document.documentElement, nav = document.querySelector(".nav");
  const fit = () => { const v = [...document.querySelectorAll("#vHome, .view")].find(x => !x.hidden && x.getClientRects().length); if (!v) return;
    let b = 0; for (const c of v.children) { if (c.hidden || !c.getClientRects().length) continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); }
    const rgt = document.querySelector(".rgtray"), tr = Math.max(document.body.classList.contains("placing") && !tray.hidden ? tray.offsetHeight : 0, rgt && !rgt.hidden && document.body.classList.contains("regmode") ? rgt.offsetHeight + 200 : 0), need = b + scrollY + Math.max(nav ? nav.offsetHeight : 0, tr + (nav ? nav.offsetHeight : 0)) + 12, lock = need <= innerHeight + 1;
    if (lock !== de.classList.contains("v2nos")) { de.classList.toggle("v2nos", lock); if (lock) scrollTo(0, 0); } };
  let q = 0; const later = () => { cancelAnimationFrame(q); q = requestAnimationFrame(fit); };
  new ResizeObserver(later).observe(document.querySelector(".wrap")); addEventListener("resize", later);
  document.addEventListener("click", () => setTimeout(later, 60), true); later(); }

// cassetto: ordine per carte trovate, anno o titolo; le immagini si caricano subito (prima alcune restavano vuote)
{ const K = "albumfilm.drwsort"; let m = "found"; try { m = localStorage.getItem(K) || "found"; } catch(e) {}
  window.V2DSORT = list => { if (m === "year") return list.sort((a, b) => a.y - b.y || a.n - b.n); if (m === "az") return list.sort((a, b) => a.t.localeCompare(b.t, "it", {sensitivity:"base"}));
    const ord = [...drawer]; return list.sort((a, b) => ord.indexOf(a.id) - ord.indexOf(b.id)); };
  const box = drw.querySelector(".v2card"); if (box) { const d = document.createElement("div"); d.className = "v2dsort"; d.setAttribute("role", "group"); d.setAttribute("aria-label", "Ordina il cassetto");
    d.innerHTML = [["found", "Trovate"], ["year", "Anno"], ["az", "A–Z"]].map(([k, l]) => `<button type="button" data-s="${k}"${k === m ? ' class="on"' : ""}>${l}</button>`).join(""); box.appendChild(d);
    d.addEventListener("click", e => { const b = e.target.closest("button[data-s]"); if (!b) return; m = b.dataset.s; try { localStorage.setItem(K, m); } catch(e) {} d.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); renderDrawer(); }); }
  const _rd2 = renderDrawer; renderDrawer = function(){ _rd2(); dgrid.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = "eager"; }); }; }

// carta in primo piano: col dito a destra o sinistra si sfogliano le carte vicine (solo quelle presenti)
{ const sibs = () => { if (!src) return []; const root = src.closest("#vHome, .view, #drw, .rpanel, #v2found") || document;
    return [...root.querySelectorAll("button.card[data-id], .di .card[data-id]")].filter(b => b.getClientRects().length && byId(b.dataset.id) && b.closest(".slot, .di")); };
  const show = btn => { const f = byId(btn.dataset.id); if (!f) return false;
    src.style.visibility = ""; src = btn;
    ffront.innerHTML = `<div class="card${rc(f)}" aria-hidden="true">${pic(f, true)}</div>`;
    fback.innerHTML = backHTML(f); fback.querySelector(".in")?.insertAdjacentHTML("beforeend", linksHTML(f));
    flip.classList.remove("turned");
    $("badd").hidden = !(drawer.has(f.id) && !placed(f));
    $("bplay").hidden = $("breplay").hidden = $("bunseen").hidden = !placed(f); if (placed(f) && !FXC[f.id]) $("bplay").hidden = true;
    btn.scrollIntoView({block:"center", inline:"center", behavior:"instant"}); src.style.visibility = "hidden"; return true; };
  let T = null, moved = false;
  const W = () => Math.min(innerWidth, 520);
  const start = (x, y) => { if (vbusy || !src || stage.hidden) return; T = {x, y, on:false}; moved = false; };
  const move = (x, y, ev) => { if (!T) return; const dx = x - T.x, dy = y - T.y;
    if (!T.on) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) { if (Math.abs(dy) > 14) T = null; return; } T.on = true; moved = true; big.style.transition = "none"; }
    ev && ev.preventDefault && ev.preventDefault();
    big.style.transform = `translateX(${dx}px) rotate(${dx / W() * 6}deg)`; T.dx = dx; };
  const end = async () => { if (!T) return; const t = T; T = null; if (!t.on) return;
    const list = sibs(), i = list.indexOf(src), dir = t.dx < 0 ? 1 : -1, nx = list[i + dir];
    const ease = "transform .32s cubic-bezier(.3,.7,.3,1)";
    if (Math.abs(t.dx) < 70 || !nx || RM()) { big.style.transition = ease; big.style.transform = "none"; if (nx && RM() && Math.abs(t.dx) >= 70) show(nx); return; }
    vbusy = true;
    big.style.transition = "transform .22s cubic-bezier(.5,0,.8,.5), opacity .22s"; big.style.transform = `translateX(${-dir * W()}px) rotate(${-dir * 8}deg)`; big.style.opacity = "0";
    await new Promise(r => setTimeout(r, 220));
    show(nx);
    big.style.transition = "none"; big.style.transform = `translateX(${dir * W() * .6}px) rotate(${dir * 5}deg)`; big.getBoundingClientRect();
    big.style.transition = "transform .38s cubic-bezier(.2,.85,.3,1), opacity .3s"; big.style.transform = "none"; big.style.opacity = "1";
    await new Promise(r => setTimeout(r, 380)); big.style.transition = EASE; vbusy = false; };
  stage.addEventListener("touchstart", e => { if (e.touches.length === 1 && !e.target.closest(".ctrl")) start(e.touches[0].clientX, e.touches[0].clientY); }, {passive:true});
  stage.addEventListener("touchmove", e => { if (T) move(e.touches[0].clientX, e.touches[0].clientY, e); }, {passive:false});
  stage.addEventListener("touchend", end); stage.addEventListener("touchcancel", end);
  stage.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && !e.target.closest(".ctrl")) start(e.clientX, e.clientY); });
  addEventListener("pointermove", e => { if (e.pointerType === "mouse" && T) move(e.clientX, e.clientY, e); });
  addEventListener("pointerup", e => { if (e.pointerType === "mouse") end(); });
  // dopo uno sfoglio il tocco non gira né chiude la carta
  stage.addEventListener("click", e => { if (moved) { moved = false; e.stopPropagation(); e.preventDefault(); } }, true);
  // con le frecce della tastiera
  addEventListener("keydown", e => { if (stage.hidden || vbusy || !src || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return; const list = sibs(), nx = list[list.indexOf(src) + (e.key === "ArrowRight" ? 1 : -1)]; if (nx) show(nx); }); }

window.V2FIT = () => (window.V2FITS || []).forEach(f => f());

// tastiera del telefono: i fogli dal basso salgono sopra la tastiera, così il campo in cui scrivi resta sempre visibile
{ const vv = window.visualViewport; if (vv) { const de = document.documentElement;
  const fit = () => { const kb = Math.max(0, innerHeight - vv.height - vv.offsetTop); de.style.setProperty("--kb", kb + "px"); de.style.setProperty("--vvh", vv.height + "px"); };
  vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); fit();
  document.addEventListener("focusin", e => { const t = e.target; if (!t.matches || !t.matches("input:not([type=range]):not([type=file]), textarea")) return; setTimeout(() => t.scrollIntoView({block:"center", behavior:"smooth"}), 320); }); } }

// la carta preferita trovata: avviso a comparsa nella home, in fila con gli altri
async function v2favNote(){
  const f = window.V2FAVPEND; if (!f) return; window.V2FAVPEND = null;
  while (lkBusy() || !lkNote.hidden || lkQueue.length || NOTEFF) await new Promise(r => setTimeout(r, 400));
  NOTEFF = true;
  try { await new Promise(res => { const o = document.createElement("div"); o.className = "lknote v2fn"; o.innerHTML = `<div class="lnbox"><span class="lnnew">Carta preferita</span><div class="v2fnc">${miniHTML(f, true)}</div><h4>${esc(f.t)}</h4><p class="v2fnp">L'hai appena trovata in una bustina: ora ha il suo posto nel profilo.</p><div class="lnb"><button type="button" class="lnread" data-a="pf">Vai al profilo</button><button type="button" class="lnlater" data-a="ok">Chiudi</button></div></div>`;
    document.body.appendChild(o); const bx = o.firstElementChild; requestAnimationFrame(() => o.classList.add("on"));
    if (!RM()) anim(bx, [{transform:"scale(.2)", opacity:0},{transform:"scale(1.04)", opacity:1, offset:.7},{transform:"scale(1)", opacity:1}], 520, "cubic-bezier(.2,.9,.3,1)");
    o.addEventListener("click", async e => { const a = e.target.closest("[data-a]"); if (!a && e.target !== o) return; o.classList.remove("on");
      if (!RM()) await anim(bx, [{transform:"scale(1)", opacity:1},{transform:"scale(.2)", opacity:0}], 320, "cubic-bezier(.5,0,.75,0)"); o.remove(); res(); if (a && a.dataset.a === "pf") pfOpen("main"); }); }); }
  finally { NOTEFF = false; } lkTry(); }
// pagina dei collegamenti nel nuovo stile: logo in alto, scheda con conteggio e barra, filtri sotto
{ const _or = openRarity; openRarity = function(k, ...a){ const r = _or.call(this, k, ...a); if (k === "links") v2lkHead(); return r; }; }
function v2lkHead(){ const box = rpanel.querySelector(".rpbox"), hd = box && box.querySelector(".rphead"); if (!hd || hd.classList.contains("v2lk")) return;
  hd.classList.add("v2lk"); box.insertAdjacentHTML("afterbegin", `<div class="v2sub v2lklogo">${$("v2sub").innerHTML}</div>`);
  const c = hd.querySelector(".rpc"), got = +((c && c.querySelector("b")) ? c.querySelector("b").textContent : 0), tot = LINKS.length;
  if (c) { c.innerHTML = `<b>${got}</b> / ${tot} scoperti`; c.insertAdjacentHTML("afterend", `<div class="v2lkbar"><i style="width:${Math.round(got / tot * 100)}%"></i></div>`); }
  const f = hd.querySelector(".rpf"); if (f) hd.after(f); }

// incollo senza scatto: la carta volante atterra esattamente sulla carta finale (stessa misura, stessa ombra)
{ const _gi = genericInsert; genericInsert = async function(f, ti, slot){
    if (!slot) return _gi.call(this, f, ti, slot);
    const old = slot.innerHTML; slot.innerHTML = filledSlot(f);
    const c = slot.firstElementChild, r = c.getBoundingClientRect(), sh = getComputedStyle(c).boxShadow; slot.innerHTML = old;
    const mo = new MutationObserver(() => { const fl = [...document.querySelectorAll("body > .fly")].pop(); if (!fl) return; mo.disconnect();
      Object.assign(fl.style, {left:(r.left + scrollX)+"px", top:(r.top + scrollY)+"px", width:r.width+"px"}); const fc = fl.querySelector(".card"); if (fc) fc.style.boxShadow = sh; });
    mo.observe(document.body, {childList:true});
    try { await _gi.call(this, f, ti, slot); } finally { mo.disconnect(); } }; }

// pagina dei registi: tasto info accanto al logo (spiega la pagina) e conteggio delle carte autore da incollare
$("v2sub").insertAdjacentHTML("beforeend", `<button type="button" class="v2info" id="v2info" aria-label="Come funziona"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.2" r="1.4" fill="currentColor"/><path d="M12 10.8v7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`);
$("v2info").addEventListener("click", async () => {
  const o = document.createElement("div"); o.className = "lknote v2inf";
  o.innerHTML = `<div class="lnbox"><span class="lnnew">Come funziona</span><h4>La Walk of Fame dei registi</h4><p class="v2fnp">Sistema almeno ${DIRNEED} film nel raccoglitore di un regista: la sua bustina speciale si apre lì. La carta autore che trovi va incollata qui, sulla sua stella.</p><div class="lnb"><button type="button" class="lnread" data-a="ok">Ho capito</button></div></div>`;
  document.body.appendChild(o); const bx = o.firstElementChild; requestAnimationFrame(() => o.classList.add("on"));
  if (!RM()) anim(bx, [{transform:"scale(.2)", opacity:0},{transform:"scale(1.04)", opacity:1, offset:.7},{transform:"scale(1)", opacity:1}], 460, "cubic-bezier(.2,.9,.3,1)");
  o.addEventListener("click", async e => { if (!e.target.closest("[data-a]") && e.target !== o) return; o.classList.remove("on");
    if (!RM()) await anim(bx, [{transform:"scale(1)", opacity:1},{transform:"scale(.2)", opacity:0}], 300, "cubic-bezier(.5,0,.75,0)"); o.remove(); }); });
function v2rgCount(){ let n = 0; try { n = rgHand().length; } catch(e) {}
  const b = $("bRegisti"); let e = b.querySelector(".v2rgn"); if (!e) { b.insertAdjacentHTML("beforeend", `<em class="v2rgn" hidden></em>`); e = b.querySelector(".v2rgn"); }
  e.hidden = !n; e.textContent = n || "";
  const c = document.querySelector("#v2hd .v2card"); if (c && HM === "reg") { let h = c.querySelector(".v2rgn"); if (!h) { c.insertAdjacentHTML("beforeend", `<em class="v2rgn" hidden></em>`); h = c.querySelector(".v2rgn"); } h.hidden = !n; h.textContent = n || ""; } }
{ const _vb = v2banner; v2banner = function(){ _vb(); v2rgCount(); }; }
new MutationObserver(v2rgCount).observe($("rgBadge"), {attributes:true, childList:true, characterData:true, subtree:true});
v2rgCount();

// barra di scorrimento disegnata dall'app: sta tra la testata fissa e la mano (o la barra in basso), mai sopra
{ const sb = document.createElement("div"); sb.className = "v2sbar"; sb.innerHTML = "<i></i>"; document.body.appendChild(sb);
  const th = sb.firstElementChild; let hideT = 0;
  const vis = el => el && !el.hidden && getComputedStyle(el).display !== "none" && getComputedStyle(el).visibility !== "hidden" && el.getClientRects().length;
  const draw = show => {
    const de = document.documentElement, H = innerHeight, S = de.scrollHeight, max = S - H;
    if (max < 4) { sb.classList.remove("on"); return; }
    const fx = document.querySelector(".v2fix"), top = vis(fx) ? Math.max(0, fx.getBoundingClientRect().bottom) + 6 : 10;
    let bot = H; for (const el of [document.querySelector(".nav"), $("tray"), document.querySelector(".rgtray")]) if (vis(el)) bot = Math.min(bot, el.getBoundingClientRect().top);
    bot -= 6; const tr = bot - top; if (tr < 40) { sb.classList.remove("on"); return; }
    const h = Math.max(32, tr * H / S), y = top + (tr - h) * Math.min(1, Math.max(0, scrollY / max));
    th.style.height = h + "px"; th.style.transform = `translateY(${y}px)`;
    if (show) { sb.classList.add("on"); clearTimeout(hideT); hideT = setTimeout(() => sb.classList.remove("on"), 900); } };
  addEventListener("scroll", () => draw(true), {passive:true}); addEventListener("resize", () => draw(false)); }

// la spilla del raccoglitore aperto sta in alto, a destra della scritta Album dei film
{ const sub = document.querySelector(".v2fix.tm .v2sub");
  if (sub) { sub.insertAdjacentHTML("beforeend", `<span class="v2tpin" hidden></span>`); const slot = sub.querySelector(".v2tpin");
    const hide = h => { if (slot.hidden !== h) slot.hidden = h; };
    const sync = () => { const p = $("tBody").querySelector(".thd .tpin"); if (p) { slot.replaceChildren(p); $("tBody").querySelector(".thd").classList.add("v2pinout"); }
      else if (!$("tBody").firstChild) slot.replaceChildren(); hide(!slot.firstChild || $("tSet").hidden); };
    new MutationObserver(sync).observe($("tBody"), {childList:true});
    new MutationObserver(sync).observe($("tSet"), {attributes:true, attributeFilter:["hidden"]}); sync(); } }

// incollando una carta autore la pagina resta dove sei (prima saltava in cima)
{ const _rr = renderReg; renderReg = function(...a){ const y = scrollY; const r = _rr.apply(this, a); if (Math.abs(scrollY - y) > 2) scrollTo(0, y); requestAnimationFrame(() => { if (Math.abs(scrollY - y) > 2) scrollTo(0, y); }); return r; }; }


/* ---------- edicola a chiosco: un box per decennio, bustine da 3 carte di quel decennio ---------- */
const BXW = {com:10, rare:4, leg:1.5, myth:.6};
const bxPool = d => (byDec[d] || []).filter(f => f.n && !f.base);
const bxGot = d => bxPool(d).filter(f => seen.has(f.id) || placed(f)).length;
const bxSh = (h, k) => "#" + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16)*k))).toString(16).padStart(2, "0")).join("");
let BXK = 0;
// la scatola: davanti, coperchio e fianco con gli stessi spigoli; forellini da pellicola ai lati, cornice tra le due file, barra scura in fondo
function bxSVG(d){
  const c = V2C.dark[d], c1 = bxSh(c, .85), c2 = bxSh(c, .5), c3 = bxSh(c, .35), cy = bxSh(c, 1.25), k = "bx" + (++BXK);
  const W = 84, H = 114, D = 10, top = D, bot = D + H, bar = 10, n = 14, y0 = top + 8, y1 = bot - bar - 8, st = (y1 - y0)/(n - 1);
  let dots = ""; [6.3, W - 6.3].forEach(x => { for (let i = 0; i < n; i++) dots += `<circle cx="${x}" cy="${(y0 + i*st).toFixed(2)}" r="1.9"/>`; });
  return `<svg class="bxs" viewBox="0 0 ${W + D} ${bot}" aria-hidden="true"><defs><linearGradient id="${k}f" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${k}h" cx=".25" cy="0" r="1" gradientTransform="scale(1.2 .6)"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${k}t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${bxSh(c, .6)}"/></linearGradient></defs>
<polygon points="0,${top} ${W},${top} ${W + D},0 ${D},0" fill="url(#${k}t)"/><polygon points="${W},${top} ${W + D},0 ${W + D},${H} ${W},${bot}" fill="${c3}"/><polygon points="${W},${bot - bar} ${W + D},${H - bar} ${W + D},${H} ${W},${bot}" fill="#000" fill-opacity=".22"/>
<rect x="0" y="${top}" width="${W}" height="${H}" fill="url(#${k}f)"/><rect x="0" y="${top}" width="${W}" height="${H}" fill="url(#${k}h)"/><rect x="0" y="${bot - bar}" width="${W}" height="${bar}" fill="#000" fill-opacity=".22"/>
<g fill="#fff8ec" fill-opacity=".55">${dots}</g><rect x="13" y="${y0 - 3.5}" width="${W - 26}" height="${y1 - y0 + 7}" rx="1.5" fill="none" stroke="#fff8ec" stroke-opacity=".35" stroke-width=".9"/>
<text x="${W/2}" y="${top + 46}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="600" font-size="18" fill="#fff8ec">Album</text><text x="${W/2}" y="${top + 57}" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-weight="600" font-size="10" fill="#fff8ec" fill-opacity=".9">dei film</text><text x="${W/2}" y="${top + 76}" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-weight="600" font-size="11" letter-spacing="2.2" fill="${cy}">${d}</text></svg>`;
}
const bxCap = d => { const g = bxGot(d), t = bxPool(d).length; return g >= t ? `<span class="bxc full">Completo ★</span>` : `<span class="bxc"><b>${g}</b>/${t} carte</span>`; };
function bxKiosk(back, fin){
  const rows = []; for (let i = 0; i < DECS.length; i += 3) rows.push(DECS.slice(i, i + 3));
  kiosk.innerHTML = `<div class="kbox kch"><div class="kchawn"><i></i><b></b></div>${back}<button class="kclose" type="button" aria-label="Chiudi l'edicola"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <div class="kchsc"><div class="kchh">${KIOSK}<b>Edicola</b></div><p class="kchs">Scegli il box di un decennio</p>
    ${rows.map(r => `<div class="kchrow">${r.map(d => `<button class="bx" type="button" data-box="${d}" aria-label="Box ${NAMES[d]}: ${bxGot(d)} carte su ${bxPool(d).length}">${bxSVG(d)}${bxCap(d)}</button>`).join("")}</div>`).join("")}</div></div>`;
  fin();
  if (!RM()) kiosk.querySelectorAll(".kch .bx").forEach((b, i) => anim(b, [{transform:"translateY(14px)", opacity:0},{transform:"none", opacity:1}], 380, "cubic-bezier(.2,1.2,.3,1)", 120 + i*30));
}
function bxPick(d){
  const kb = kiosk.querySelector(".kch"); if (!kb) return; kb.querySelector(".kchpick")?.remove();
  const t = bxPool(d).length, g = bxGot(d);
  kb.insertAdjacentHTML("beforeend", `<div class="kchpick" data-d="${d}"><div class="kchv"></div><div class="kchsh"><div class="kchbig">${bxSVG(d)}</div><h3>${NAMES[d]}</h3><p>${g >= t ? "Decennio completo: escono solo doppioni" : `${g} di ${t} carte trovate`} · 3 carte per bustina</p>
    <div class="kchb"><button type="button" data-bn="1">1 bustina<small>3 carte</small></button><button type="button" class="pri" data-bn="2">2 bustine<small>6 carte</small></button></div></div></div>`);
  const pc = kb.querySelector(".kchpick");
  kb.querySelectorAll(".bx").forEach(b => b.classList.toggle("sel", b.dataset.box == d));
  if (!RM()) { anim(pc.querySelector(".kchv"), [{opacity:0},{opacity:1}], 250); anim(pc.querySelector(".kchsh"), [{transform:"translateY(100%)"},{transform:"none"}], 420, "cubic-bezier(.2,.9,.3,1)"); }
}
async function bxUnpick(){ const pc = kiosk.querySelector(".kchpick"); if (!pc) return; kiosk.querySelectorAll(".kch .bx.sel").forEach(b => b.classList.remove("sel"));
  if (!RM()) { anim(pc.querySelector(".kchv"), [{opacity:1},{opacity:0}], 220); await anim(pc.querySelector(".kchsh"), [{transform:"none"},{transform:"translateY(100%)"}], 260, "ease-in"); } pc.remove(); }
// pesca senza ripetizioni dentro la stessa apertura: le rare escono meno spesso delle comuni
function bxDraw(d, k){
  const pool = bxPool(d).slice(), out = [];
  while (out.length < k && pool.length) { const w = pool.map(f => BXW[f.r] || 10); let r = Math.random()*w.reduce((a, b) => a + b, 0), i = 0; while (i < w.length - 1 && r >= w[i]) { r -= w[i]; i++; } out.push(pool.splice(i, 1)[0]); }
  return out;
}
kiosk.addEventListener("click", async e => {
  const bx = e.target.closest(".kch .bx[data-box]"); if (bx) { bxPick(+bx.dataset.box); return; }
  if (e.target.closest(".kchv")) { bxUnpick(); return; }
  const bn = e.target.closest(".kchpick [data-bn]"); if (!bn || kiosk._busy) return;
  kiosk._busy = true;
  const d = +bn.closest(".kchpick").dataset.d, n = +bn.dataset.bn, cards = bxDraw(d, n*3);
  const big = kiosk.querySelector(".kchbig"), from = big.getBoundingClientRect();
  if (!RM()) await anim(big, [{transform:"none"},{transform:"translateY(-14px) scale(1.06)", offset:.5},{transform:"translateY(-4px) scale(.96)"}], 420, "cubic-bezier(.3,.7,.3,1)");
  const list = []; for (let k = 0; k < n; k++) { const p = cards.slice(k*3, k*3 + 3); if (p.length < 3) break; PACKS.push(p); list.push({i:PACKS.length - 1, btn:$("bKiosk"), from}); }
  try { localStorage.setItem("albumfilm.boxn", boxN() + list.length); } catch(e) {}
  kiosk._busy = false; closeKiosk();
  list.bxd = d; openPacks(list);
});
// le bustine dei box hanno il colore e l'anno del loro decennio
{ const _o = openPacks; openPacks = function(list){
  if (list && list.bxd) { const c = V2C.dark[list.bxd]; pk.dataset.dec = list.bxd; [[.78, "--bc1"], [.42, "--bc2"], [.6, "--bc3"], [.32, "--bc4"], [1.25, "--bcy"]].forEach(([k, v]) => pk.style.setProperty(v, bxSh(c, k))); pk.style.setProperty("--bdy", `"${list.bxd}"`); }
  else { delete pk.dataset.dec; }
  _o(list); }; }


/* ---------- punti e traguardi ---------- */
const PTIC = {"lvl250": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21.0\" y=\"10.0\" width=\"29.9\" height=\"23.8\" rx=\"2.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"36.0\" y=\"57.1\" text-anchor=\"middle\" font-family=\"'Instrument Sans', sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#f3eee4\">250</text></svg>", "lvl500": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21.0\" y=\"10.0\" width=\"29.9\" height=\"23.8\" rx=\"2.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"36.0\" y=\"57.1\" text-anchor=\"middle\" font-family=\"'Instrument Sans', sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#f3eee4\">500</text></svg>", "lvl750": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21.0\" y=\"10.0\" width=\"29.9\" height=\"23.8\" rx=\"2.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"36.0\" y=\"57.1\" text-anchor=\"middle\" font-family=\"'Instrument Sans', sans-serif\" font-weight=\"700\" font-size=\"13\" fill=\"#f3eee4\">750</text></svg>", "lvl1.000": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"21.0\" y=\"10.0\" width=\"29.9\" height=\"23.8\" rx=\"2.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"36.0\" y=\"57.1\" text-anchor=\"middle\" font-family=\"'Instrument Sans', sans-serif\" font-weight=\"700\" font-size=\"11.5\" fill=\"#f3eee4\">1.000</text></svg>", "h100": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"3\" y=\"15\" width=\"32\" height=\"48\" rx=\"4.8\" fill=\"var(--ptbg)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"10\" y=\"9\" width=\"38\" height=\"57\" rx=\"5.7\" fill=\"var(--ptbg)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"19\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"var(--ptbg)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"26.0\" y=\"10.0\" width=\"29.9\" height=\"23.8\" rx=\"2.6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"41.0\" y=\"57.1\" text-anchor=\"middle\" font-family=\"'Instrument Sans', sans-serif\" font-weight=\"700\" font-size=\"12\" fill=\"#f3eee4\">+100</text></svg>", "leg": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"url(#ptrb)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "myth": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"14\" y=\"3\" width=\"44\" height=\"66\" rx=\"6.6\" fill=\"url(#ptgd)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg>", "chain": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"4\" y=\"25\" width=\"40\" height=\"22\" rx=\"11\" transform=\"rotate(-35 24 36)\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"4\" stroke-linecap=\"round\"/><rect x=\"28\" y=\"25\" width=\"40\" height=\"22\" rx=\"11\" transform=\"rotate(-35 48 36)\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"4\"/></svg>", "link": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><rect x=\"2\" y=\"2\" width=\"30\" height=\"44\" rx=\"4.5\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"40\" y=\"26\" width=\"30\" height=\"44\" rx=\"4.5\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M17 50 C17 64 30 62 40 48\" stroke=\"#f3eee4\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\".5 5.5\" fill=\"none\"/></svg>", "chair": "<svg class=\"ptic\" viewBox=\"0 0 72 72\"><g transform=\"translate(3 3) scale(.92)\"><path d=\"M16 6l-2 36M56 6l2 36\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M15 12c14 5 28 5 42 0v16c-14 5-28 5-42 0z\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M8 42h56\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M14 68L54 42M58 68L18 42\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g><g transform=\"translate(58 12)\"><circle r=\"10\" fill=\"var(--ptbg)\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-4.5 0l3 3 6-6\" fill=\"none\" stroke=\"#f3eee4\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g></svg>", "DEFS": "<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\"><defs><linearGradient id=\"ptrb\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f6c6e0\"/><stop offset=\"0.35\" stop-color=\"#c4e4f7\"/><stop offset=\"0.65\" stop-color=\"#d5f0cb\"/><stop offset=\"1\" stop-color=\"#f8e7b8\"/></linearGradient><linearGradient id=\"ptgd\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#f3dfa6\"/><stop offset=\"0.5\" stop-color=\"#dcb86a\"/><stop offset=\"1\" stop-color=\"#f6e8c2\"/></linearGradient></defs></svg>"};
document.body.insertAdjacentHTML("beforeend", PTIC.DEFS);
const PTK = "albumfilm.pt";
let PT = null; try { PT = JSON.parse(localStorage.getItem(PTK) || "null"); } catch(e) {}
const ptSave = () => { try { localStorage.setItem(PTK, JSON.stringify(PT)); } catch(e) {} };
const ptFmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const PTDUP = {com:1, rare:3, leg:8, myth:20};
const PTLV = [[250, 500], [500, 1000], [750, 2000], [1000, 3000]];
const ptBinPts = n => n <= 10 ? 300 : n <= 25 ? 500 : n <= 40 ? 700 : 1000;
const PTGOLD = "#e2bd66";
const ptFound = () => FILMS.filter(f => f.n && isFound(f));
const ptDecFilms = d => (byDec[d] || []).filter(f => f.n);
const ptCard = (f, fr) => `<span class="ptrc" style="--fr:${fr}">${pic(f)}</span>`;
const ptDecTile = (d, check) => { const c = V2C.light[d], all = ptDecFilms(d).length;
  return `<svg class="ptic" viewBox="0 0 72 72"><rect x="2" y="4" width="64" height="64" rx="10" fill="#f3eee4"/><path d="M12 4h-0a10 10 0 0 0-10 10v44a10 10 0 0 0 10 10z" fill="${c}"/><rect x="2" y="4" width="6" height="64" fill="${c}" clip-path="inset(0 round 10px)"/><text x="15" y="28" font-family="Spectral, Georgia, serif" font-size="18" fill="#2a2420">${d}</text><text x="15" y="40" font-family="Instrument Sans, sans-serif" font-size="7" fill="#8a857c">${esc(NAMES[d].length > 16 ? NAMES[d].slice(0, 15) + "…" : NAMES[d])}</text><rect x="15" y="49" width="42" height="4" rx="2" fill="${c}"/><text x="15" y="62" font-family="Instrument Sans, sans-serif" font-weight="700" font-size="7.5" fill="#2a2420">${all}/${all}</text>${check ? '<g transform="translate(62 10)"><circle r="9" fill="#e2bd66" stroke="#2a2420" stroke-width="2"/><path d="M-4 0l3 3 5.5-5.5" fill="none" stroke="#2a2420" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>' : ""}</svg>`; };
const ptBc = a => V2RCOL[a.aut ? "aut" : a.mov ? "mov" : "studi"] || PTGOLD;
const ptBinTile = (a, check) => { const col = ptBc(a);
  return `<span class="ptbt" style="--c:${col}"><span class="im" style="${a.img ? `background-image:url('temi/${a.img}.jpg')` : ""}"></span><span class="bar"></span><b>Completo</b>${check ? '<i class="ok"></i>' : ""}</span>`; };
// tutti i traguardi, raggiunti e non, con l'avanzamento
function ptDefs(){
  const D = [], nf = ptFound().length;
  PTLV.forEach(([n, p]) => D.push({k:"lv:" + n, g:"Collezione", lab:"Traguardo raggiunto", name:`${ptFmt(n)} carte trovate`, sub:`Hai raggiunto il livello ${ptFmt(n)}`, pts:p, ok:nf >= n, prog:[Math.min(nf, n), n], ic:PTIC["lvl" + ptFmt(n)], ac:PTGOLD}));
  for (let n = 100; n <= Math.max(100, Math.floor(nf/100)*100 + 100); n += 100) D.push({k:"c:" + n, g:"Collezione", lab:"Traguardo raggiunto", name:"100 carte in più", sub:`Hai trovato la tua ${n}ª carta`, list:`${n} carte trovate`, pts:300, ok:nf >= n, prog:[Math.min(nf, n), n], ic:PTIC.h100, ac:PTGOLD});
  const leg = FILMS.find(f => f.n && f.r === "leg" && isFound(f)), myth = FILMS.find(f => f.n && f.r === "myth" && isFound(f));
  D.push({k:"leg", g:"Rarità", lab:"Prima leggendaria", name:leg ? leg.t : "Prima carta leggendaria", list:"Prima carta leggendaria", sub:"La tua prima carta leggendaria", pts:200, ok:!!leg, ic:PTIC.leg, ac:"#c4e4f7", acs:"linear-gradient(#f6c6e0,#c4e4f7,#d5f0cb,#f8e7b8)", al:"#d9c8f0"});
  D.push({k:"myth", g:"Rarità", lab:"Prima mitica", name:myth ? myth.t : "Prima carta mitica", list:"Prima carta mitica", sub:"La tua prima carta mitica", pts:500, ok:!!myth, ic:PTIC.myth, ac:"#e8c878"});
  DECS.forEach(d => { const fs = ptDecFilms(d), g = fs.filter(isFound).length; if (!fs.length) return;
    D.push({k:"dec:" + d, g:"Decenni", lab:"Decennio completo", name:NAMES[d], sub:fs.length === 1 ? "Hai trovato l'unica carta del decennio" : `Hai trovato tutte le ${fs.length} carte del decennio`, pts:500, ok:g === fs.length, prog:[g, fs.length], ic:ptDecTile(d), ac:V2C.dark[d], full:{key:"d" + d, n:fs.length}, re:{lab:"Di nuovo completo", sub:"Hai trovato anche i film arrivati dopo", pts:100, ic:ptDecTile(d, true)}}); });
  ALLB.filter(a => a.items && a.items.length && !a.sh).forEach(a => { const g = temaGot(a), N = a.items.length;
    D.push({k:"bin:" + a.id, g:"Raccoglitori", lab:"Raccoglitore completo", name:a.t, sub:"Tutte le carte del raccoglitore sono tue", pts:ptBinPts(N), ok:g === N, prog:[g, N], ic:ptBinTile(a), ac:ptBc(a), full:{key:"b" + a.id, n:N}, re:{lab:"Di nuovo completo", sub:"Hai trovato anche le carte arrivate dopo", pts:100, ic:ptBinTile(a, true)}}); });
  try { DIRS.forEach(d => { D.push({k:"dir:" + d.id, g:"Registi", lab:"Carta del regista", name:d.t, sub:"Hai sbloccato la sua carta nella Walk of Fame", pts:1000, ok:RG.found.has(d.id), ic:`<span class="ptrc ptdir" style="--fr:linear-gradient(135deg,#c9a24a,#f0d38a,#a87512)"><img src="registi/${d.id}.jpg" alt=""></span>`, ac:"#e39a90", acs:"#c9a24a", al:PTGOLD, cls:"wof"});
    const ff = rgFF(d); if (ff) D.push({k:"ff:" + d.id, g:"Registi", lab:"Il primo film", name:ff.t, list:`Primo film di ${d.t}`, sub:`L'esordio di ${d.t} è nella tua collezione`, pts:200, ok:rgFFgot(d), ic:ptCard(ff, "#f3eee4"), ac:"#e39a90", acs:"#c9a24a", al:PTGOLD, cls:"wof"}); }); } catch(e) {}
  const ld = LINKS.filter(lkDone).length;
  LINKS.forEach(l => D.push({k:"lk:" + l.id, g:"Collegamenti", lab:"Collegamento completo", name:l.t, sub:"Tutte le carte del collegamento sono nell'album", pts:100, ok:lkDone(l), ic:PTIC.link, ac:"#7fd0c4"}));
  D.push({k:"lkall", g:"Collegamenti", lab:"Traguardo raggiunto", name:"Tutti i collegamenti", sub:"Hai completato ogni collegamento tra film", pts:1000, ok:LINKS.length > 0 && ld === LINKS.length, prog:[ld, LINKS.length], ic:PTIC.chain, ac:"#7fd0c4"});
  ALLB.filter(a => PINSVG0[a.id]).forEach(a => D.push({k:"pin:" + a.id, g:"Spille", lab:"Nuova spilla", name:a.t, sub:"La trovi nel suo raccoglitore", pts:500, ok:!!PINS[a.id], ic:`<span class="ptpin">${PINSVG[a.id]}</span>`, ac:PTGOLD}));
  DECS.forEach(d => { const fs = ptDecFilms(d); if (!fs.length) return; const v = fs.filter(placed).length;
    D.push({k:"cin:" + d, g:"Spille", lab:"Spilla Cinefilo", name:`${NAMES[d]} tutti visti`, sub:"Hai visto ogni film del decennio", pts:0, ok:v === fs.length, prog:[v, fs.length], ic:PTIC.chair, ac:V2C.dark[d]}); });
  return D;
}
const PTQ = [];
function ptInit(){ PT = {p:0, done:{}, full:{}, log:[]}; ptDefs().forEach(d => { if (d.ok) { PT.done[d.k] = Date.now(); if (d.full) PT.full[d.full.key] = d.full.n; } }); ptSave(); }
if (!PT) ptInit();
function ptAdd(n, why){ if (!n) return; PT.p += n; PT.log.unshift({t:Date.now(), n, why}); PT.log = PT.log.slice(0, 60); ptSave(); ptChips(); }
function ptCheck(){
  const D = ptDefs(); let ch = false;
  D.forEach(d => { if (!d.ok) return;
    if (!PT.done[d.k]) { PT.done[d.k] = Date.now(); if (d.full) PT.full[d.full.key] = d.full.n; ch = true; if (d.pts) ptAdd(d.pts, d.name); if (!d.k.startsWith("ff:")) PTQ.push(d); return; }
    if (d.full && (PT.full[d.full.key] || 0) < d.full.n) { PT.full[d.full.key] = d.full.n; ch = true; ptAdd(d.re.pts, d.name); PTQ.push({...d, ...d.re, k:d.k + ":re"}); } });
  if (ch) ptSave(); ptTry();
}
let PTT = 0; { const _st = stats; stats = function(...a){ const r = _st.apply(this, a); clearTimeout(PTT); PTT = setTimeout(() => { try { ptCheck(); } catch(e) { console.error(e); } }, 700); return r; }; }
const ptBanner = d => `<div class="ptn ${d.cls || ""}" style="--ac:${d.ac};${d.acs ? `--acs:${d.acs};` : ""}${d.al ? `--al:${d.al};` : ""}"><span class="ptico">${d.ic}</span><div class="pttx"><small>${esc(d.lab)}</small><strong>${esc(d.name)}</strong><span>${esc(d.sub)}</span></div>${d.pts ? `<em class="ptp">+${ptFmt(d.pts)}</em>` : `<em class="ptp sm">spilla</em>`}</div>`;
let PTBUSY = false;
async function ptTry(){
  if (PTBUSY || !PTQ.length) return; PTBUSY = true;
  try { while (PTQ.length) {
    while (lkBusy() || !lkNote.hidden || lkQueue.length || NOTEFF || S || VIEW !== "home") await new Promise(r => setTimeout(r, 500));
    NOTEFF = true;
    try { const d = PTQ.shift(); await new Promise(res => { const o = document.createElement("div"); o.className = "ptwrap"; o.innerHTML = ptBanner(d); document.body.appendChild(o);
      const b = o.firstElementChild; let done = false; const close = async () => { if (done) return; done = true; clearTimeout(tm); if (!RM()) await anim(b, [{transform:"none", opacity:1},{transform:"translateY(-24px)", opacity:0}], 260, "ease-in"); o.remove(); res(); };
      const tm = setTimeout(close, 6000); ["pointerdown", "touchstart", "click"].forEach(ev => o.addEventListener(ev, close, {passive:true}));
      if (!RM()) anim(b, [{transform:"translateY(-30px) scale(.96)", opacity:0},{transform:"none", opacity:1}], 420, "cubic-bezier(.2,1.2,.3,1)"); }); }
    finally { NOTEFF = false; } await new Promise(r => setTimeout(r, 250)); } }
  finally { PTBUSY = false; } lkTry();
}
// i doppioni diventano punti
let V2DUPPTS = 0;
{ const _o = openPacks; openPacks = function(list){ _o(list); V2DUPPTS = 0; try { const fs = S ? S.cards.map(c => c.f) : []; V2DUPPTS = fs.filter(f => V2DUP.has(f.id)).reduce((s, f) => s + (PTDUP[f.r] || 1), 0); if (V2DUPPTS) ptAdd(V2DUPPTS, "Doppioni"); } catch(e) {} }; }
// il riquadro dei punti nel profilo
const PTTK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4z" fill="currentColor"/><path d="M15 6.5v11" stroke="rgba(0,0,0,.35)" stroke-width="1.4" stroke-dasharray="1.6 1.8"/></svg>';
function ptBox(){ const D = ptDefs().filter(d => d.pts), ok = D.filter(d => PT.done[d.k]).length;
  const nx = D.filter(d => !PT.done[d.k] && d.prog && d.g === "Collezione").sort((a, b) => a.prog[1] - b.prog[1])[0];
  return `<button type="button" class="ptbox" data-pt="goals"><span class="ptbt1"><span class="ptbi">${PTTK}</span><span class="ptbn"><b>${ptFmt(PT.p)}</b><small>PUNTI</small></span><span class="ptbg">Traguardi<em>${ok}/${D.length}</em> ›</span></span>${nx ? `<span class="ptbx"><span>Prossimo: <b>${esc(nx.list || nx.name)}</b></span><span>${ptFmt(nx.prog[0])}/${ptFmt(nx.prog[1])} · +${ptFmt(nx.pts)}</span></span><span class="ptbar"><i style="width:${(nx.prog[0]/nx.prog[1]*100).toFixed(1)}%"></i></span>` : ""}</button>`; }
{ const _pm = pfMain; pfMain = function(){ return _pm().replace('<h2 class="pfh">La mia carta</h2>', ptBox() + '<h2 class="pfh">La mia carta</h2>'); }; }
// la pagina dei traguardi
function ptGoals(){
  let flt = "all"; const o = document.createElement("div"); o.className = "ptpage"; document.body.appendChild(o);
  const draw = () => { const D = ptDefs().filter(d => d.k.indexOf("c:") !== 0 || !PT.done[d.k] ? true : true), groups = [...new Set(D.map(d => d.g))];
    const all = D.filter(d => d.pts || d.g === "Spille"), done = all.filter(d => PT.done[d.k]), sh = all.filter(d => flt === "all" || (flt === "ok") === !!PT.done[d.k]);
    const earned = done.reduce((s, d) => s + (d.pts || 0), 0);
    o.innerHTML = `<div class="pthd"><button type="button" class="ptback" aria-label="Indietro"><svg viewBox="0 0 20 20"><path d="M12.5 4L6.5 10l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg></button><span class="ptchip">${PTTK}${ptFmt(PT.p)}</span></div>
      <h2 class="ptt">Traguardi</h2><p class="pts2">${done.length} su ${all.length} raggiunti · ${ptFmt(earned)} punti guadagnati</p>
      <div class="ptflt">${[["all", "Tutti"], ["todo", "Da fare"], ["ok", "Raggiunti"]].map(([k, l]) => `<button type="button" data-f="${k}"${k === flt ? ' class="on"' : ""}>${l}</button>`).join("")}</div>
      ${groups.map(g => { const r = sh.filter(d => d.g === g); return r.length ? `<h4 class="pth4">${g}</h4>` + r.map(d => { const ok = !!PT.done[d.k];
        return `<div class="ptrow${ok ? " ok" : ""}" style="--ac:${d.ac}"><span class="ptri">${d.ic}</span><span class="ptrx"><b>${esc(d.list || d.name)}</b><small>${ok ? "Raggiunto il " + new Date(PT.done[d.k]).toLocaleDateString("it-IT", {day:"numeric", month:"long"}) : d.prog ? `${ptFmt(d.prog[0])} su ${ptFmt(d.prog[1])}` : "Da fare"}</small>${!ok && d.prog ? `<span class="ptrb"><i style="width:${(d.prog[0]/d.prog[1]*100).toFixed(1)}%"></i></span>` : ""}</span><span class="ptrp">${d.pts ? "+" + ptFmt(d.pts) : "spilla"}</span></div>`; }).join("") : ""; }).join("")}`;
    requestAnimationFrame(() => o.classList.add("on")); };
  draw();
  o.addEventListener("click", e => { if (e.target.closest(".ptback")) { o.classList.remove("on"); setTimeout(() => o.remove(), 300); return; } const f = e.target.closest("[data-f]"); if (f) { flt = f.dataset.f; const y = o.scrollTop; draw(); o.scrollTop = y; } });
}
document.addEventListener("click", e => { if (e.target.closest("[data-pt=goals]")) ptGoals(); });
// edicola: contatore dei punti, schede box e negozio
const PTPR = {com:150, rare:400, leg:1000, myth:2500};
function ptChips(){ document.querySelectorAll(".ptchip b").forEach(b => b.textContent = ptFmt(PT.p)); }
{ const _bk = bxKiosk; bxKiosk = function(back, fin){ _bk(back, fin); const kb = kiosk.querySelector(".kch"); if (!kb) return;
  kb.insertAdjacentHTML("beforeend", `<span class="ptchip ptk">${PTTK}<b>${ptFmt(PT.p)}</b></span>`);
  kb.querySelector(".kchs").insertAdjacentHTML("afterend", `<div class="pttabs"><button type="button" class="on" data-kt="box">Box dei decenni</button><button type="button" data-kt="shop">Negozio</button></div>`);
  if (back) kb.classList.add("hasback"); }; }
function ptShop(){ const sc = kiosk.querySelector(".kchsc"); if (!sc) return; sc.querySelectorAll(".kchrow,.ptshop").forEach(x => x.remove());
  const ds = DECS.filter(d => ptDecFilms(d).some(isFound) && ptDecFilms(d).some(f => !isFound(f)));
  sc.insertAdjacentHTML("beforeend", `<div class="ptshop"><h5>Carte a scelta</h5><p>Scegli una carta che ti manca, nei decenni dove ne hai già trovate. Le bustine in questa prova sono gratis.</p>${ds.map(d => `<button type="button" class="ptsd" data-buy="${d}"><span class="bxm">${bxSVG(d)}</span><b>${NAMES[d]}</b><small>${ptDecFilms(d).filter(f => !isFound(f)).length} mancanti</small><span>›</span></button>`).join("")}</div>`); }
function ptBuy(d){
  const o = document.createElement("div"); o.className = "ptpage"; document.body.appendChild(o); let cur = d;
  const draw = () => { const ds = DECS.filter(x => ptDecFilms(x).some(isFound) && ptDecFilms(x).some(f => !isFound(f))), miss = ptDecFilms(cur).filter(f => !isFound(f));
    o.innerHTML = `<div class="pthd"><button type="button" class="ptback" aria-label="Indietro"><svg viewBox="0 0 20 20"><path d="M12.5 4L6.5 10l6 6" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg></button><span class="ptchip">${PTTK}<b>${ptFmt(PT.p)}</b></span></div>
      <h2 class="ptt">Carte a scelta</h2><p class="pts2">${NAMES[cur]} · ${miss.length} carte che ti mancano</p>
      <div class="ptflt ptdecs">${ds.map(x => `<button type="button" data-dd="${x}"${x === cur ? ' class="on"' : ""}>${x}</button>`).join("")}</div>
      <div class="ptgrid">${miss.map(f => `<button type="button" class="ptmc" data-id="${esc(f.id)}">${miniHTML(f, true)}<b>${esc(f.t)}</b><em>${PTTK}${ptFmt(PTPR[f.r] || 150)}</em></button>`).join("")}</div>`;
    requestAnimationFrame(() => o.classList.add("on")); o.querySelector(".ptdecs .on")?.scrollIntoView({inline:"center", block:"nearest"}); };
  draw();
  o.addEventListener("click", async e => {
    if (e.target.closest(".ptback")) { o.classList.remove("on"); setTimeout(() => o.remove(), 300); return; }
    const dd = e.target.closest("[data-dd]"); if (dd) { cur = +dd.dataset.dd; draw(); o.scrollTop = 0; return; }
    if (e.target.closest(".ptsv")) { o.querySelector(".ptsv")?.remove(); o.querySelector(".ptsh")?.remove(); o.querySelectorAll(".ptmc.sel").forEach(x => x.classList.remove("sel")); return; }
    const mc = e.target.closest(".ptmc"); if (mc) { const f = byId(mc.dataset.id), pr = PTPR[f.r] || 150, can = PT.p >= pr;
      o.querySelectorAll(".ptmc").forEach(x => x.classList.toggle("sel", x === mc)); o.querySelector(".ptsv")?.remove(); o.querySelector(".ptsh")?.remove();
      o.insertAdjacentHTML("beforeend", `<div class="ptsv"></div><div class="ptsh"><div class="ptcw"><span class="card${rc(f)}">${pic(f, true)}</span></div><h3>${esc(f.t)}</h3><p>${f.y} · ${RN[f.r] || ""} · N. ${pad(f.n)}</p><button type="button" class="ptgo" data-go="${esc(f.id)}"${can ? "" : " disabled"}>${can ? `Compra per ${ptFmt(pr)} punti` : `Ti servono ${ptFmt(pr - PT.p)} punti in più`}</button><p class="ptrest">${can ? `Ti restano ${ptFmt(PT.p - pr)} punti` : `Hai ${ptFmt(PT.p)} punti`}</p></div>`);
      if (!RM()) anim(o.querySelector(".ptsh"), [{transform:"translateY(100%)"},{transform:"none"}], 380, "cubic-bezier(.2,.9,.3,1)"); return; }
    const go = e.target.closest("[data-go]"); if (go && !go.disabled) { const f = byId(go.dataset.go), pr = PTPR[f.r] || 150; if (PT.p < pr) return;
      ptAdd(-pr, "Carta comprata: " + f.t); const from = o.querySelector(".ptcw").getBoundingClientRect();
      o.remove(); closeKiosk(); PACKS.push([f]); const list = [{i:PACKS.length - 1, btn:$("bKiosk"), from}]; list.bxd = f.dec; openPacks(list); }
  });
}
kiosk.addEventListener("click", e => {
  const t = e.target.closest("[data-kt]"); if (t) { kiosk.querySelectorAll(".pttabs button").forEach(b => b.classList.toggle("on", b === t)); if (t.dataset.kt === "shop") ptShop(); else { const kb = kiosk.querySelector(".kch"); const back = kb.querySelector(".kback"); openKiosk("norm"); } return; }
  const b = e.target.closest("[data-buy]"); if (b) ptBuy(+b.dataset.buy);
});

// primo film del regista: un solo avviso, con i punti del traguardo dentro
{ const _ff = rgFFNote; rgFFNote = function(d, f){
  const k = "ff:" + d.id, fresh = !PT.done[k]; if (fresh) { PT.done[k] = Date.now(); ptSave(); ptAdd(200, f.t); }
  const pr = _ff(d, f), o = [...document.querySelectorAll(".rgnote")].pop();
  if (o) { const p = o.querySelector(".rgnk"); if (p) p.insertAdjacentHTML("afterend", ""); const bx = o.querySelector(".rgnbox"); if (bx) bx.insertAdjacentHTML("beforeend", `<div class="rgpts">${PTTK}<b>+200</b> punti · traguardo</div>`); }
  return pr; }; }
// edicola: sale da sotto la barra in basso e ci ridiscende, la barra resta sempre visibile
{ const _bk2 = bxKiosk; bxKiosk = function(back, fin){ _bk2(back, fin); const kb = kiosk.querySelector(".kch"); if (!kb) return;
  kb.getAnimations().forEach(a => a.cancel()); if (!RM()) anim(kb, [{transform:"translateY(100%)"},{transform:"none"}], 460, "cubic-bezier(.2,.9,.3,1)"); }; }
{ const _ck = closeKiosk; closeKiosk = function(){ const kb = kiosk.querySelector(".kch");
  if (kb && !RM() && !kiosk._down) { kiosk._down = true; kiosk.classList.remove("on"); kb.getAnimations().forEach(a => a.cancel());
    anim(kb, [{transform:"none"},{transform:"translateY(100%)"}], 320, "cubic-bezier(.5,0,.75,0)").then(() => { kb.style.transform = "translateY(100%)"; kiosk._down = false; _ck(); }); return; }
  _ck(); }; }
document.querySelector(".nav")?.addEventListener("click", () => { document.querySelectorAll(".ptpage").forEach(p => p.remove()); if (!kiosk.hidden) closeKiosk(); }, true);

/* ===/V2=== */
}

/* niente zoom con due dita né doppio tocco */
["gesturestart","gesturechange","gestureend"].forEach(t => document.addEventListener(t, e => e.preventDefault(), {passive:false}));
document.addEventListener("touchmove", e => { if (e.touches.length > 1) e.preventDefault(); }, {passive:false});
