/* Kraftbuch – Übungskatalog: Calisthenics und Kurzhantel, mit Varianten.
   K(id, Name, Kategorie C=Calisthenics/K=Kurzhantel, Bewegung, Hauptmuskeln, Hilfsmuskeln, Optionen)
   Optionen: bwf = Anteil Körpergewicht, hands = Faktor fürs eingetragene Gewicht, side = pro Seite,
             r = [Wdh. von, bis], kg = Spaltenname, noKg = ohne Gewicht, hold = Haltezeit in s statt Wdh. */
"use strict";
var KATALOG = [];
function K(id,name,cat,gruppe,prim,sek,o){ o=o||{}; KATALOG.push({id:id,name:name,cat:cat,gruppe:gruppe,prim:prim,sek:sek||[],
  bwf:o.bwf||0,hands:o.hands!=null?o.hands:(cat==='K'?2:1),side:!!o.side,rmin:(o.r||[8,12])[0],rmax:(o.r||[8,12])[1],kgLabel:o.kg||(cat==='C'?'+kg':undefined),noKg:!!o.noKg,hold:!!o.hold}); }
var C='C', D='K';
var BR='Brust',RU='Rücken',SC='Schultern',BI='Bizeps',TR='Trizeps',QU='Quadrizeps',BB='Beinbeuger',GE='Gesäß',WA='Waden',UA='Unterarme',BA='Bauch',TZ='Trapez',UR='Unterer Rücken',AD='Adduktoren';

/* ---------- Calisthenics: Drücken ---------- */
K('pu','Liegestütze','C','Liegestütze',[BR],[TR,SC,BA],{bwf:.65,kg:'Weste',r:[10,20]});
K('pu_incl','Liegestütze erhöht (Hände auf Bank)','C','Liegestütze',[BR],[TR,SC],{bwf:.55,kg:'Weste',r:[12,25]});
K('pu_decl','Liegestütze, Füße erhöht','C','Liegestütze',[BR,SC],[TR,BA],{bwf:.7,kg:'Weste',r:[10,20]});
K('pu_wide','Breite Liegestütze','C','Liegestütze',[BR],[SC,TR],{bwf:.65,kg:'Weste',r:[10,20]});
K('pu_diamond','Diamond-Liegestütze','C','Liegestütze',[TR],[BR,SC],{bwf:.65,kg:'Weste',r:[8,20]});
K('pu_archer','Archer-Liegestütze','C','Liegestütze',[BR],[TR,SC,BA],{bwf:.7,side:true,noKg:true,r:[5,10]});
K('pu_onearm','Einarmige Liegestütze','C','Liegestütze',[BR,TR],[SC,BA],{bwf:.7,side:true,noKg:true,r:[3,8]});
K('pu_pp','Pseudo-Planche-Liegestütze','C','Liegestütze',[SC,BR],[TR,BA,UA],{bwf:.7,kg:'Weste',r:[6,12]});
K('pu_ring','Ring-Liegestütze','C','Liegestütze',[BR],[TR,SC,BA],{bwf:.7,kg:'Weste',r:[8,15]});
K('pu_hindu','Hindu-Liegestütze','C','Liegestütze',[SC,BR],[TR,UR],{bwf:.6,noKg:true,r:[10,20]});
K('pu_clap','Klatsch-Liegestütze','C','Liegestütze',[BR],[TR,SC],{bwf:.65,noKg:true,r:[5,10]});
K('pike','Pike-Liegestütze','C','Überkopfdrücken',[SC],[TR,TZ],{bwf:.7,kg:'Weste',r:[8,15]});
K('pike_el','Pike-Liegestütze, Füße erhöht','C','Überkopfdrücken',[SC],[TR,TZ],{bwf:.8,kg:'Weste',r:[6,12]});
K('hspu_wall','Handstand-Liegestütze an der Wand','C','Überkopfdrücken',[SC,TR],[TZ,BA],{bwf:.95,noKg:true,r:[3,10]});
K('hspu_free','Freie Handstand-Liegestütze','C','Überkopfdrücken',[SC,TR],[TZ,BA,UA],{bwf:.95,noKg:true,r:[1,5]});
K('hs_hold','Handstand halten','C','Überkopfdrücken',[SC],[TZ,BA,UA],{noKg:true,hold:true,r:[20,60]});
K('dip','Dips am Barren','C','Dips',[BR,TR],[SC],{bwf:.95,r:[6,12]});
K('dip_w','Weighted Dips','C','Dips',[BR,TR],[SC],{bwf:.95,r:[5,8]});
K('dip_ring','Ring-Dips','C','Dips',[BR,TR],[SC,BA],{bwf:.95,r:[5,10]});
K('dip_bench','Bank-Dips','C','Dips',[TR],[BR,SC],{bwf:.6,r:[10,20]});
K('dip_sb','Straight-Bar-Dips','C','Dips',[TR,BR],[SC],{bwf:.95,r:[5,12]});
K('dip_korean','Korean Dips','C','Dips',[SC,TR],[BR],{bwf:.95,noKg:true,r:[5,10]});
K('planche_lean','Planche Lean','C','Statik',[SC],[BR,BA,UA],{noKg:true,hold:true,r:[15,40]});
K('planche_tuck','Tuck Planche','C','Statik',[SC],[BR,BA,TR,UA],{noKg:true,hold:true,r:[5,20]});

/* ---------- Calisthenics: Ziehen ---------- */
K('pull','Klimmzüge (Obergriff)','C','Klimmzüge',[RU],[BI,UA,TZ],{bwf:1,r:[6,12]});
K('pull_w','Weighted Pull-ups','C','Klimmzüge',[RU],[BI,UA,TZ],{bwf:1,r:[5,8]});
K('chin','Chin-ups (Untergriff)','C','Klimmzüge',[RU,BI],[UA],{bwf:1,r:[6,12]});
K('chin_w','Weighted Chin-ups','C','Klimmzüge',[RU,BI],[UA],{bwf:1,r:[5,8]});
K('pull_neutral','Klimmzüge Neutralgriff','C','Klimmzüge',[RU],[BI,UA],{bwf:1,r:[6,12]});
K('pull_wide','Breite Klimmzüge','C','Klimmzüge',[RU],[SC,BI],{bwf:1,r:[5,10]});
K('pull_lsit','L-Sit-Klimmzüge','C','Klimmzüge',[RU,BA],[BI,UA],{bwf:1,noKg:true,r:[4,10]});
K('pull_archer','Archer-Klimmzüge','C','Klimmzüge',[RU],[BI,UA],{bwf:1,side:true,noKg:true,r:[3,8]});
K('pull_tw','Typewriter-Klimmzüge','C','Klimmzüge',[RU],[BI,UA,SC],{bwf:1,noKg:true,r:[3,8]});
K('pull_neg','Negative Klimmzüge','C','Klimmzüge',[RU],[BI,UA],{bwf:1,r:[3,6]});
K('pull_comm','Commando-Klimmzüge','C','Klimmzüge',[RU,BI],[BA,UA],{bwf:1,noKg:true,r:[4,10]});
K('pull_scap','Schulterblatt-Klimmzüge','C','Klimmzüge',[TZ],[RU],{bwf:1,noKg:true,r:[8,15]});
K('muscleup','Muscle-up','C','Klimmzüge',[RU,TR],[BR,SC,BI,BA],{bwf:1,noKg:true,r:[1,6]});
K('row_aus','Australian Pull-ups','C','Rudern',[RU],[BI,SC,TZ],{bwf:.6,r:[8,15]});
K('row_ring','Ring-Rudern','C','Rudern',[RU],[BI,SC,TZ],{bwf:.6,kg:'Weste',r:[8,15]});
K('row_ring_fe','Ring-Rudern, Füße erhöht','C','Rudern',[RU],[BI,SC,TZ],{bwf:.75,kg:'Weste',r:[6,12]});
K('row_archer','Archer-Rudern an Ringen','C','Rudern',[RU],[BI,SC],{bwf:.7,side:true,noKg:true,r:[5,10]});
K('fl_tuck','Tuck Front Lever','C','Statik',[RU],[BA,SC,UA],{noKg:true,hold:true,r:[8,20]});
K('fl_row','Front-Lever-Rudern (Tuck)','C','Rudern',[RU],[BA,BI,SC],{bwf:1,noKg:true,r:[4,10]});
K('bl_tuck','Tuck Back Lever','C','Statik',[SC,BR],[BI,BA],{noKg:true,hold:true,r:[8,20]});
K('dead_hang','Passives Hängen','C','Statik',[UA],[RU],{noKg:true,hold:true,r:[30,90]});
K('flag','Human Flag (Vorstufe)','C','Statik',[BA,SC],[RU,UA],{noKg:true,hold:true,r:[3,10]});

/* ---------- Calisthenics: Beine ---------- */
K('squat','Kniebeugen','C','Kniebeugen',[QU],[GE,AD],{bwf:.8,kg:'Weste',r:[15,30]});
K('squat_jump','Sprungkniebeugen','C','Kniebeugen',[QU,GE],[WA],{bwf:.8,noKg:true,r:[8,15]});
K('pistol','Pistol Squats','C','Kniebeugen',[QU,GE],[BA,AD],{bwf:.85,side:true,r:[3,10]});
K('pistol_box','Pistol Squats auf Box','C','Kniebeugen',[QU,GE],[AD],{bwf:.85,side:true,r:[5,12]});
K('shrimp','Shrimp Squats','C','Kniebeugen',[QU,GE],[BB],{bwf:.85,side:true,r:[4,10]});
K('sissy','Sissy Squats','C','Kniebeugen',[QU],[BA],{bwf:.8,noKg:true,r:[8,15]});
K('cossack','Cossack Squats','C','Kniebeugen',[QU,AD],[GE],{bwf:.8,side:true,r:[6,12]});
K('bss_bw','Bulgarian Split Squats (Körpergewicht)','C','Ausfallschritte',[QU,GE],[AD],{bwf:.8,side:true,kg:'Weste',r:[10,15]});
K('lunge_bw','Ausfallschritte','C','Ausfallschritte',[QU,GE],[AD,BB],{bwf:.8,side:true,kg:'Weste',r:[10,15]});
K('stepup_bw','Step-ups','C','Ausfallschritte',[QU,GE],[WA],{bwf:.85,side:true,kg:'Weste',r:[10,15]});
K('wallsit','Wandsitzen','C','Statik',[QU],[GE],{noKg:true,hold:true,r:[30,90]});
K('nordic','Nordic Curls','C','Beinbeuger',[BB],[GE,WA],{noKg:true,r:[3,8]});
K('legcurl_floor','Leg Curls am Boden (Gleitpads)','C','Beinbeuger',[BB],[GE],{noKg:true,r:[8,15]});
K('glute_bridge','Glute Bridge','C','Hüftstreckung',[GE],[BB,UR],{bwf:.5,kg:'Gewicht',r:[12,20]});
K('sl_bridge','Einbeinige Glute Bridge','C','Hüftstreckung',[GE],[BB],{bwf:.5,side:true,r:[10,15]});
K('sl_hipthrust','Einbeiniger Hip Thrust (Bank)','C','Hüftstreckung',[GE],[BB,QU],{bwf:.55,side:true,r:[10,15]});
K('calf_bw','Wadenheben','C','Waden',[WA],[],{bwf:1,r:[15,25]});
K('calf_sl','Einbeiniges Wadenheben','C','Waden',[WA],[],{bwf:1,side:true,r:[12,20]});

/* ---------- Calisthenics: Rumpf ---------- */
K('hlr','Hanging Leg Raises','C','Rumpf',[BA],[UA],{noKg:true,r:[8,15]});
K('hkr','Hanging Knee Raises','C','Rumpf',[BA],[UA],{noKg:true,r:[10,20]});
K('ttb','Toes to Bar','C','Rumpf',[BA],[RU,UA],{noKg:true,r:[5,12]});
K('lsit','L-Sit','C','Rumpf',[BA],[TR,QU,SC],{noKg:true,hold:true,r:[10,30]});
K('dragon','Dragon Flag','C','Rumpf',[BA],[UR,RU],{noKg:true,r:[3,8]});
K('hollow','Hollow Body Hold','C','Rumpf',[BA],[],{noKg:true,hold:true,r:[20,60]});
K('plank','Unterarmstütz (Plank)','C','Rumpf',[BA],[SC,GE],{noKg:true,hold:true,r:[30,90]});
K('side_plank','Seitstütz','C','Rumpf',[BA],[SC,GE],{noKg:true,hold:true,side:true,r:[20,60]});
K('abwheel','Ab Wheel Rollout','C','Rumpf',[BA],[RU,SC],{noKg:true,r:[6,15]});
K('superman','Superman','C','Rumpf',[UR],[GE],{noKg:true,r:[12,20]});

/* ---------- Kurzhantel: Brust ---------- */
K('k_bench','KH-Flachbankdrücken','K','Bankdrücken',[BR],[TR,SC],{r:[6,12]});
K('k_incline','KH-Schrägbankdrücken','K','Bankdrücken',[BR,SC],[TR],{r:[6,12]});
K('k_decline','KH-Negativbankdrücken','K','Bankdrücken',[BR],[TR],{r:[8,12]});
K('k_floor','KH-Bodendrücken','K','Bankdrücken',[BR,TR],[SC],{r:[8,12]});
K('k_squeeze','KH-Squeeze-Press','K','Bankdrücken',[BR],[TR],{r:[10,15]});
K('k_fly','KH-Fliegende flach','K','Fliegende',[BR],[SC],{r:[10,15]});
K('k_fly_incl','KH-Fliegende schräg','K','Fliegende',[BR],[SC],{r:[10,15]});
K('k_pullover','KH-Überzüge (Pullover)','K','Fliegende',[BR,RU],[TR],{hands:1,r:[10,15]});

/* ---------- Kurzhantel: Schultern ---------- */
K('k_ohp_sit','KH-Schulterdrücken sitzend','K','Schulterdrücken',[SC],[TR,TZ],{r:[8,12]});
K('k_ohp_st','KH-Schulterdrücken stehend','K','Schulterdrücken',[SC],[TR,TZ,BA],{r:[8,12]});
K('k_arnold','Arnold Press','K','Schulterdrücken',[SC],[TR],{r:[8,12]});
K('k_ohp_1','Einarmiges KH-Schulterdrücken','K','Schulterdrücken',[SC],[TR,BA],{hands:1,side:true,r:[8,12]});
K('k_lateral','KH-Seitheben','K','Seitheben',[SC],[TZ],{r:[12,20]});
K('k_lat_sit','KH-Seitheben sitzend','K','Seitheben',[SC],[TZ],{r:[12,20]});
K('k_lat_lean','Lean-away-Seitheben','K','Seitheben',[SC],[],{hands:1,side:true,r:[12,20]});
K('k_lat_y','Y-Heben auf Schrägbank','K','Seitheben',[SC],[TZ],{r:[12,20]});
K('k_front','KH-Frontheben','K','Seitheben',[SC],[BR],{r:[10,15]});
K('k_rear','Vorgebeugtes Seitheben','K','Hintere Schulter',[SC],[TZ,RU],{r:[12,20]});
K('k_rear_incl','Reverse Flys auf Schrägbank','K','Hintere Schulter',[SC],[TZ,RU],{r:[12,20]});
K('k_shrug','KH-Shrugs','K','Trapez',[TZ],[UA],{r:[10,15]});
K('k_upright','KH-Aufrechtes Rudern','K','Trapez',[SC,TZ],[BI],{r:[10,15]});

/* ---------- Kurzhantel: Rücken ---------- */
K('k_row1','Einarmiges KH-Rudern','K','Rudern',[RU],[BI,SC,TZ],{hands:1,side:true,r:[8,12]});
K('k_row2','Vorgebeugtes KH-Rudern beidarmig','K','Rudern',[RU],[BI,SC,UR],{r:[8,12]});
K('k_row_chest','Brustgestütztes KH-Rudern (Schrägbank)','K','Rudern',[RU],[BI,SC,TZ],{r:[8,12]});
K('k_row_seal','Seal Rows auf Flachbank','K','Rudern',[RU],[BI,SC],{r:[8,12]});
K('k_row_kroc','Kroc Rows','K','Rudern',[RU],[BI,UA,TZ],{hands:1,side:true,r:[12,20]});
K('k_row_meadows','Rudern mit Ellenbogen weit (obere Rücken)','K','Rudern',[RU,TZ],[SC],{r:[10,15]});

/* ---------- Kurzhantel: Beine ---------- */
K('k_goblet','Goblet Squats','K','Kniebeugen',[QU],[GE,AD,BA],{hands:1,r:[8,15]});
K('k_goblet_heel','Goblet Squats, Fersen erhöht','K','Kniebeugen',[QU],[GE],{hands:1,r:[10,15]});
K('k_squat','KH-Kniebeugen','K','Kniebeugen',[QU],[GE,AD,UR],{r:[8,12]});
K('k_bss','KH-Bulgarian Split Squats','K','Ausfallschritte',[QU,GE],[AD],{side:true,r:[8,12]});
K('k_lunge_f','KH-Ausfallschritte vorwärts','K','Ausfallschritte',[QU,GE],[AD,BB],{side:true,r:[8,12]});
K('k_lunge_r','KH-Ausfallschritte rückwärts','K','Ausfallschritte',[QU,GE],[AD,BB],{side:true,r:[8,12]});
K('k_lunge_w','KH-Gehende Ausfallschritte','K','Ausfallschritte',[QU,GE],[AD,WA],{side:true,r:[10,15]});
K('k_stepup','KH-Step-ups','K','Ausfallschritte',[QU,GE],[WA],{side:true,r:[8,12]});
K('k_rdl','Rumänisches Kreuzheben (KH)','K','Hüftstreckung',[BB,GE],[UR,UA],{r:[8,12]});
K('k_rdl_sl','Einbeiniges Rumänisches Kreuzheben','K','Hüftstreckung',[BB,GE],[UR,BA],{hands:1,side:true,r:[8,12]});
K('k_dl','KH-Kreuzheben','K','Hüftstreckung',[GE,BB,UR],[QU,UA,TZ],{r:[6,10]});
K('k_hipthrust','KH-Hip-Thrust','K','Hüftstreckung',[GE],[BB],{hands:1,r:[10,15]});
K('k_calf','KH-Wadenheben','K','Waden',[WA],[],{bwf:1,r:[12,20]});
K('k_calf_sl','Einbeiniges Wadenheben mit KH','K','Waden',[WA],[],{bwf:1,hands:1,side:true,r:[12,15]});

/* ---------- Kurzhantel: Arme ---------- */
K('k_curl','KH-Curls','K','Bizeps',[BI],[UA],{r:[8,12]});
K('k_curl_alt','KH-Curls alternierend','K','Bizeps',[BI],[UA],{r:[8,12]});
K('k_curl_incl','KH-Schrägbank-Curls','K','Bizeps',[BI],[UA],{r:[10,12]});
K('k_hammer','Hammer Curls','K','Bizeps',[BI,UA],[],{r:[10,15]});
K('k_hammer_incl','Incline Hammer Curls','K','Bizeps',[BI,UA],[],{r:[12,15]});
K('k_curl_conc','Konzentrations-Curls','K','Bizeps',[BI],[],{hands:1,side:true,r:[10,15]});
K('k_curl_spider','Spider Curls (Schrägbank)','K','Bizeps',[BI],[],{r:[10,15]});
K('k_curl_zott','Zottman Curls','K','Bizeps',[BI,UA],[],{r:[10,12]});
K('k_curl_cross','Cross-Body Hammer Curls','K','Bizeps',[BI,UA],[],{r:[10,15]});
K('k_oh_tri','Overhead KH-Trizepsdrücken','K','Trizeps',[TR],[],{hands:1,r:[10,15]});
K('k_oh_tri1','Einarmiges Overhead-Trizepsdrücken','K','Trizeps',[TR],[],{hands:1,side:true,r:[10,15]});
K('k_french','French Press (KH, liegend)','K','Trizeps',[TR],[],{r:[10,12]});
K('k_kick','KH-Trizeps-Kickbacks','K','Trizeps',[TR],[],{r:[12,15]});
K('k_tate','Tate Press','K','Trizeps',[TR],[BR],{r:[10,15]});
K('k_cg_press','Enges KH-Bankdrücken','K','Trizeps',[TR,BR],[SC],{r:[8,12]});
K('k_wrist','KH-Handgelenk-Curls','K','Unterarme',[UA],[],{r:[15,20]});
K('k_wrist_rev','Reverse Handgelenk-Curls','K','Unterarme',[UA],[],{r:[15,20]});
K('k_farmer','Farmer\'s Walk','K','Unterarme',[UA,TZ],[BA,GE],{hold:true,r:[30,60]});

/* ---------- Kurzhantel: Rumpf ---------- */
K('k_suitcase','Suitcase Carry','K','Rumpf',[BA],[UA,TZ],{hands:1,side:true,hold:true,r:[30,60]});
K('k_russian','Russian Twists mit KH','K','Rumpf',[BA],[],{hands:1,r:[16,30]});
K('k_crunch','Crunches mit KH','K','Rumpf',[BA],[],{hands:1,r:[12,20]});
K('k_sidebend','KH-Seitbeugen','K','Rumpf',[BA],[UR],{hands:1,side:true,r:[12,20]});
K('k_woodchop','KH-Holzhacker','K','Rumpf',[BA],[SC],{hands:1,side:true,r:[10,15]});
K('k_renegade','Renegade Rows','K','Rumpf',[RU,BA],[BR,TR],{side:true,r:[6,10]});

var KAT_GRUPPEN = []; KATALOG.forEach(function(e){ if(KAT_GRUPPEN.indexOf(e.gruppe)<0) KAT_GRUPPEN.push(e.gruppe); });
