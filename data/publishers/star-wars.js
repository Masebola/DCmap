import { work, V, R, L, GN, A, ONE } from './build.js';

const M1 = 'Marvel 2015–2019';
const M2 = 'Marvel 2020–2024';
const M3 = 'After Return of the Jedi';
const HR = 'The High Republic (canon)';
const LG = 'Dark Horse Legends';
const s = 'star-wars';

// Exact interleaved orders. Every issue keeps its own series name.
const SW = (a, b = a) => R('Star Wars', 2015, a, b);
const DV = (a, b = a) => R('Darth Vader', 2015, a, b);
const DA = (a, b = a) => R('Doctor Aphra', 2016, a, b);

const SW2 = (a, b = a) => R('Star Wars', 2020, a, b);
const DV2 = (a, b = a) => R('Darth Vader', 2020, a, b);
const DA2 = (a, b = a) => R('Doctor Aphra', 2020, a, b);
const BH = (a, b = a) => R('Bounty Hunters', 2020, a, b);

const EARLY = [
  V('Star Wars #1–12 and Darth Vader #1–12', '2015',
    SW(1, 3), DV(1), SW(4), DV(2, 4), SW(5, 6), DV(5, 6), SW(7, 12), DV(7, 12)),
  V('Crossover: Vader Down', '2015',
    R('Star Wars: Vader Down', 2015, 1, 1), DV(13), SW(13), DV(14), SW(14), DV(15)),
  V('Star Wars #15–30 and Darth Vader #16–25', '2015–2016',
    SW(15, 30), A('Star Wars', 2015, [1, 2]), A('Darth Vader', 2015, [1]), DV(16, 25)),
  V('Doctor Aphra #1–6', '2016', DA(1, 6)),
  V('Crossover: The Screaming Citadel', '2017',
    R('Star Wars: The Screaming Citadel', 2017, 1, 1), SW(31), DA(7), SW(32), DA(8)),
  V('Finish the era: Star Wars #33–75 and Doctor Aphra #9–40', '2017–2019',
    SW(33, 75), A('Star Wars', 2015, [3, 4]), ONE('Star Wars: Empire Ascendant', 2019),
    DA(9, 40), A('Doctor Aphra', 2016, [1, 2, 3]))
];

const M20 = [
  V('Opening arcs', '2020', SW2(1, 11), DV2(1, 11), DA2(1, 9), BH(1, 11)),
  V('War of the Bounty Hunters', '2021',
    R('Star Wars: War of the Bounty Hunters – Alpha', 2021, 1, 1), R('Star Wars: War of the Bounty Hunters', 2021, 1, 5),
    SW2(12, 18), DV2(12, 17), DA2(10, 15), BH(12, 17)),
  V('Crimson Reign', '2021–2022',
    R('Star Wars: Crimson Reign', 2021, 1, 5), SW2(19, 25), BH(18, 24), DV2(18, 24), DA2(16, 21)),
  V('Hidden Empire', '2022–2023',
    R('Star Wars: Hidden Empire', 2022, 1, 5), ONE('Star Wars: Revelations', 2022),
    SW2(26, 36), BH(25, 34), DV2(25, 36), DA2(22, 31)),
  V('Dark Droids', '2023',
    R('Star Wars: Dark Droids', 2023, 1, 5), R('Star Wars: Dark Droids – D-Squad', 2023, 1, 4),
    SW2(37, 41), DV2(37, 41), BH(35, 42), DA2(32, 40)),
  V('Final stretches: Star Wars #42–50 and Darth Vader #42–50', '2023–2024', SW2(42, 50), DV2(42, 50))
];

export const STAR_WARS_WORKS = [
  work({ id:'sw-marvel-2015', section:s, group:M1, title:'Star Wars, Darth Vader and Doctor Aphra (2015–2019)', years:'2015–2019', priority:'core', format:'Reading order', check:'list',
    writers:['Jason Aaron','Kieron Gillen','Greg Pak','Si Spurrier'],
    summary:'Marvel’s first canon run, set between A New Hope and The Empire Strikes Back. The three series interlock, so they are listed in one reading order.',
    note:'Every issue shows its series. The two crossovers, Vader Down and The Screaming Citadel, are inside the order.',
    volumes:EARLY }),
  work({ id:'sw-standalone-2015', section:s, group:M1, title:'Marvel 2015–2019 standalone minis', years:'2015–2020', priority:'recommended', check:'list',
    summary:'Self-contained series you can read around the main run. The Charles Soule Darth Vader (Dark Lord of the Sith) is the standout, set right after Episode III.',
    volumes:[V('Darth Vader: Dark Lord of the Sith','2017',R('Darth Vader: Dark Lord of the Sith',2017,1,25),A('Darth Vader: Dark Lord of the Sith',2017,[2])),V('Kanan','2015',R('Kanan',2015,1,12)),V('Lando','2015',R('Lando',2015,1,5)),V('Obi-Wan & Anakin','2016',R('Obi-Wan & Anakin',2016,1,5)),V('Darth Maul','2017',R('Darth Maul',2017,1,5)),V('Princess Leia','2015',R('Princess Leia',2015,1,5)),V('Chewbacca','2015',R('Chewbacca',2015,1,5)),V('Han Solo','2016',R('Han Solo',2016,1,5)),V('Vader: Dark Visions','2019',R('Vader: Dark Visions',2019,1,5)),V('Target Vader','2019',R('Target Vader',2019,1,6)),V('Shattered Empire','2015',R('Shattered Empire',2015,1,4)),V('Poe Dameron','2016',R('Poe Dameron',2016,1,31),A('Poe Dameron',2016,[1])),V('The Rise of Kylo Ren','2019',R('The Rise of Kylo Ren',2019,1,4))] }),
  work({ id:'sw-marvel-2020', section:s, group:M2, title:'Star Wars, Darth Vader, Doctor Aphra and Bounty Hunters (2020–2024)', years:'2020–2024', priority:'core', format:'Reading order', check:'list',
    writers:['Charles Soule','Greg Pak','Alyssa Wong','Ethan Sacks'],
    summary:'Marvel’s relaunch set between The Empire Strikes Back and Return of the Jedi. Four ongoing series and four big events, read in event blocks so they stay in sync.',
    note:'A few issue blocks in your list had small gaps (for example Darth Vader #12–17 and #25–36). I placed them in the nearest event so every issue from #1 to the end is covered once.',
    volumes:M20 }),
  work({ id:'sw-2020-minis', section:s, group:M2, title:'Optional minis from the 2020 window', years:'2020–2024', priority:'optional', check:'list',
    summary:'Han Solo & Chewbacca, Yoda, Sana Starros and Obi-Wan.',
    volumes:[V('Han Solo & Chewbacca','2022',R('Star Wars: Han Solo & Chewbacca',2022,1,10)),V('Yoda','2022',R('Star Wars: Yoda',2022,1,10)),V('Sana Starros','2023',R('Star Wars: Sana Starros',2023,1,5)),V('Obi-Wan','2022',R('Star Wars: Obi-Wan',2022,1,5))] }),
  work({ id:'sw-after-rotj', section:s, group:M3, title:'After Return of the Jedi and the current era', years:'2024–2026', priority:'recommended', check:'list',
    writers:['Alex Segura','Charles Soule'],
    summary:'The New Republic era and the Kylo Ren story, up to the latest issue in your list.',
    note:'Star Wars / Marvel: Hope Assembles (Jan–May 2027) is not out yet, so it is not tracked.',
    volumes:[V('The Battle of Jakku','2024',R('Star Wars: The Battle of Jakku – Insurgency Rising',2024,1,4),R('Star Wars: The Battle of Jakku – Republic Under Siege',2024,1,4),R('Star Wars: The Battle of Jakku – Last Stand',2025,1,4)),V('Star Wars (2025)','2025',R('Star Wars',2025,1,10)),V('Doctor Aphra: Chaos Agent','2025',R('Doctor Aphra: Chaos Agent',2025,1,5)),V('Jedi Knights','2025',R('Jedi Knights',2025,1,10)),V('Legacy of Vader','2025',R('Legacy of Vader',2025,1,12)),V('Jar Jar','2026',ONE('Jar Jar',2026)),V('Shadow of Maul','2026',R('Shadow of Maul',2026,1,5)),V('The Fall of Kylo Ren','2026',R('The Fall of Kylo Ren',2026,1,5))] }),
  work({ id:'sw-high-republic', section:s, group:HR, title:'The High Republic (Marvel)', years:'2021–2024', priority:'recommended', check:'list',
    writers:['Cavan Scott','Charles Soule'], summary:'Set 200+ years before The Phantom Menace. Three phases that work as their own trilogy.',
    volumes:[V('Phase I: Light of the Jedi','2021',R('Star Wars: The High Republic',2021,1,15)),V('Phase II: Quest of the Jedi','2022',R('Star Wars: The High Republic',2022,1,10),R('Star Wars: The High Republic: The Blade',2022,1,4)),V('Phase III: Trials of the Jedi','2023',R('Star Wars: The High Republic: Shadows of Starlight',2023,1,4),R('Star Wars: The High Republic',2023,1,10),R('Star Wars: The High Republic: Fear of the Jedi',2023,1,5),ONE('Star Wars: The High Republic: The Finale: The Beacon',2024))] }),
  work({ id:'sw-legends-ancient', section:s, group:LG, title:'Legends: Dawn of the Jedi and Tales of the Jedi', years:'1993–2012', priority:'recommended', check:'list',
    writers:['John Ostrander','Tom Veitch','Kevin J. Anderson'], summary:'The ancient Jedi and the first Sith.',
    volumes:[V('Dawn of the Jedi: Force Storm','2012',R('Dawn of the Jedi: Force Storm',2012,1,5)),V('Dawn of the Jedi: Prisoner of Bogan','2012',R('Dawn of the Jedi: Prisoner of Bogan',2012,1,5)),V('Dawn of the Jedi: Force War','2013',R('Dawn of the Jedi: Force War',2013,1,5))] }),
  work({ id:'sw-legends-kotor', section:s, group:LG, title:'Legends: Knights of the Old Republic', years:'2006–2010', priority:'core', check:'list',
    writers:['John Jackson Miller'], summary:'One of the finest Star Wars comics ever. No game knowledge needed.', volumes:[...[0,17,34].map(a => V(`Issues #${a}–${Math.min(50, a + 16)}`,'2006',R('Star Wars: Knights of the Old Republic',2006,a,Math.min(50,a+16))))] }),
  work({ id:'sw-legends-republic', section:s, group:LG, title:'Legends: Star Wars Republic and Dark Times', years:'1998–2013', priority:'recommended', check:'list',
    writers:['John Ostrander','Randy Stradley'], summary:'The Clone Wars as told before Disney, followed by Dark Times after Order 66.',
    note:'The series was called Star Wars until #45 and Republic from #46. Both are tracked as one run.',
    volumes:[V('Star Wars / Republic #1–45','1998',R('Star Wars: Republic',1998,1,45)),V('Republic #46–83','2002',R('Star Wars: Republic',1998,46,83)),V('Dark Times #1–32','2006',R('Star Wars: Dark Times',2006,1,32))] }),
  work({ id:'sw-legends-more', section:s, group:LG, title:'Legends: Vader, Rogue Squadron, Legacy and more', years:'1990s–2010', priority:'optional', check:'list',
    summary:'Darth Vader and the Ghost Prison, Agent of the Empire, X-Wing: Rogue Squadron, Dark Empire, Crimson Empire and Legacy.',
    volumes:[V('Darth Vader and the Ghost Prison','2012',R('Star Wars: Darth Vader and the Ghost Prison',2012,1,5)),V('Agent of the Empire','2011',R('Star Wars: Agent of the Empire – Iron Eclipse',2011,1,5),R('Star Wars: Agent of the Empire – Hard Targets',2012,1,5)),V('Dark Empire','1991',R('Star Wars: Dark Empire',1991,1,6)),V('X-Wing: Rogue Squadron #1–35','1995',R('Star Wars: X-Wing Rogue Squadron',1995,1,35)),V('Legacy #0–50','2006',R('Star Wars: Legacy',2006,0,50)),V('Legacy: War','2010',R('Star Wars: Legacy – War',2010,1,6))] })
];
