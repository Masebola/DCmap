import { work, V, R, L, GN, A, ONE } from './build.js';

const MAIN = 'Master Reading Order';
const SIDE = 'Other Power Rangers Stories';
const X = 'Crossovers (read any time)';
const s = 'power-rangers';

// Series names. Each title keeps its own name so it is clear which book an issue belongs to.
const GG = 'Go Go Power Rangers';
const MM = 'Mighty Morphin Power Rangers';
const gg = (a, b = a) => R(GG, 2017, a, b);
const mm = (a, b = a) => R(MM, 2016, a, b);
const mmLegacy = (a, b = a) => R(MM, 2022, a, b);

const MAIN_STEPS = [
  V('Step 1: Go Go Power Rangers #1–8 (stop here)', '2017', gg(1, 8)),
  V('Step 2: MMPR #0–4 (Vol. 1)', '2016', mm(0, 4)),
  V('Step 3: MMPR #5–8 (Vol. 2, The Black Dragon)', '2016', mm(5, 8)),
  V('Step 4: MMPR #9–12 (Vol. 3, World of the Coinless)', '2016', mm(9, 12)),
  V('Step 5: MMPR #13–16 (Vol. 4)', '2016', mm(13, 16)),
  V('Step 6: MMPR #17–20 (Vol. 5)', '2016', mm(17, 20)),
  V('Step 7: MMPR 2016 and 2017 Annuals (Lost Chronicles Vol. 1)', '2016–2017', A(MM, 2016, [1]), A(MM, 2017, [1])),
  V('Step 8: MMPR #21–24 (Vol. 6)', '2016', mm(21, 24)),
  V('Step 9: Shattered Grid, interleaved', '2018',
    mm(25, 26), A(MM, 2018, [1]), ONE('Mighty Morphin Power Rangers: Free Comic Book Day 2018 Special', 2018),
    gg(9), mm(27), gg(10), mm(28), gg(11), mm(29), gg(12), mm(30),
    R('Mighty Morphin Power Rangers: Shattered Grid', 2019, 1, 1), ONE('Mighty Morphin Power Rangers: 25th Anniversary Special', 2018)),
  V('Step 10: Go Go Power Rangers #13–16 + Back to School', '2018', gg(13, 16), ONE('Go Go Power Rangers: Back to School', 2018)),
  V('Step 11: Go Go Power Rangers #17–20 + Forever Rangers (stop here)', '2018', gg(17, 20), ONE('Go Go Power Rangers: Forever Rangers', 2019)),
  V('Step 12: MMPR #31–34 (Beyond the Grid, Part 1)', '2019', mm(31, 34)),
  V('Step 13: MMPR #35–39 (Beyond the Grid, Part 2)', '2019', mm(35, 39)),
  V('Step 14: Necessary Evil Part One (interleaved)', '2019',
    mm(40), gg(21), mm(41), gg(22), mm(42), gg(23), mm(43), gg(24), mm(44), gg(25), mm(45), gg(26), mm(46), gg(27), mm(47), gg(28)),
  V('Step 15: Necessary Evil Part Two (interleaved)', '2019',
    gg(29), mm(48), gg(30), mm(49), gg(31), gg(32), mm(50)),
  V('Step 16: MMPR #51–55 (end of the original series)', '2019', mm(51, 55))
];

const UM = 'Mighty Morphin';
const UP = 'Power Rangers';
const um = (a, b = a) => R(UM, 2020, a, b);
const up = (a, b = a) => R(UP, 2020, a, b);

const PART2 = [
  V('Step 17: Ranger Slayer and Drakkon New Dawn', '2019–2020', ONE('Power Rangers: Ranger Slayer', 2019), R('Power Rangers: Drakkon New Dawn', 2020, 1, 3)),
  V('Step 18a: Unlimited Power, first arcs', '2020', um(1, 12), up(1, 12)),
  V('Step 18b: The Eltarian War (both books)', '2021', um(13), up(13), um(14), up(14), um(15), up(15), um(16), up(16)),
  V('Step 18c: Unlimited Power, finish both series', '2021', um(17, 22), up(17, 22)),
  V('Step 18d: Power Rangers Unlimited one-shots (optional)', '2020–2021',
    ONE('Power Rangers Unlimited: Heir to Darkness', 2020), ONE('Power Rangers Unlimited: Edge of Darkness', 2020), ONE('Power Rangers Unlimited: Countdown to Ruin', 2021), ONE('Power Rangers Unlimited: The Death Ranger', 2021)),
  V('Step 19a: MMPR #100', '2022', mmLegacy(100)),
  V('Step 19b: Recharged #101–110', '2022–2023', mmLegacy(101, 110), ONE('Power Rangers Unlimited: The Coinless', 2022), ONE('Power Rangers Unlimited: HyperForce', 2023)),
  V('Step 20: Darkest Hour #111–122', '2023–2024', mmLegacy(111, 122), ONE('Power Rangers Unlimited: The Morphin Masters', 2024))
];

export const POWER_RANGERS_WORKS = [
  work({ id:'pr-master-order', section:s, group:MAIN, title:'Go Go Power Rangers + MMPR: master reading order', years:'2016–2019', priority:'core', format:'Reading order', source:'user',
    writers:['Ryan Parrott','Kyle Higgins','Sina Grace'],
    summary:'From the original five teens through Shattered Grid and Necessary Evil, with the two series interleaved exactly as your guide lists them.',
    note:'Follow the volumes in order. Where two books alternate, each issue shows its own series name so you always know which book to pick up. Go Go Power Rangers is paused twice, at #8 and at Forever Rangers, and comes back in later steps.',
    volumes:MAIN_STEPS }),
  work({ id:'pr-after-55', section:s, group:MAIN, title:'After MMPR #55: Unlimited Power to Darkest Hour', years:'2019–2024', priority:'core', format:'Reading order', source:'user', check:'list',
    summary:'The cosmic expansion, the Eltarian War, the return to legacy numbering at #100, and the big finale.',
    note:'Mighty Morphin and Power Rangers (2020) are two separate series that both go #1–22, so their issues show the series name. After Darkest Hour comes Power Rangers Prime (2024–), which has no issue count in your list yet.',
    volumes:PART2 }),
  work({ id:'pr-soul-of-dragon', section:s, group:SIDE, title:'Power Rangers: Soul of the Dragon', years:'2018', priority:'recommended', format:'Graphic novel', source:'user',
    writers:['Kyle Higgins'], summary:'An older Tommy Oliver searches for his missing son. Widely seen as the best standalone Power Rangers comic.', volumes:[V('Graphic novel','2018',GN('Power Rangers: Soul of the Dragon',2018))] }),
  work({ id:'pr-pink', section:s, group:SIDE, title:'Mighty Morphin Power Rangers: Pink', years:'2020', priority:'optional', check:'list', source:'user',
    summary:'Kimberly Hart steps up again, without her full team or powers.', volumes:[V('Complete mini','2020',R('Mighty Morphin Power Rangers: Pink',2020,1,6))] }),
  work({ id:'pr-psycho-path', section:s, group:SIDE, title:'Power Rangers: The Psycho Path', years:'2020', priority:'optional', source:'user',
    summary:'A dark look at Karone and the fractured Psycho Rangers.', volumes:[V('Graphic novel','2020',GN('Power Rangers: The Psycho Path',2020))] }),
  work({ id:'pr-universe', section:s, group:SIDE, title:'Power Rangers: Universe', years:'2021', priority:'optional', check:'list', source:'user',
    summary:'The origins of the Morphin Masters and the Phantom Ranger. Read any time before Darkest Hour.', volumes:[V('Complete mini','2021',R('Power Rangers: Universe',2021,1,6))] }),
  work({ id:'pr-the-return', section:s, group:SIDE, title:'Mighty Morphin Power Rangers: The Return', years:'2017', priority:'optional', check:'list', source:'user',
    summary:'An alternate future where the original team has to reunite 22 years later.', volumes:[V('Complete mini','2017',R('Mighty Morphin Power Rangers: The Return',2017,1,4))] }),
  work({ id:'pr-other-gns', section:s, group:SIDE, title:'Other Power Rangers graphic novels', years:'2017–2020', priority:'optional', format:'Graphic novels', source:'user',
    summary:'Sins of the Future, and the 2017 movie sequel Aftershock. The movie book is not part of the BOOM! comics continuity.',
    volumes:[V('Graphic novels','',GN('Power Rangers: Sins of the Future',2019),GN('Saban’s Power Rangers: Aftershock',2017))] }),
  work({ id:'pr-x-tmnt', section:s, group:X, title:'Mighty Morphin Power Rangers / TMNT', years:'2019–2020', priority:'recommended', check:'list', source:'user',
    writers:['Ryan Parrott'], artists:['Dan Mora'], summary:'Easily the strongest crossover on the shelf. No homework needed.',
    volumes:[V('Part I','2019',R('Mighty Morphin Power Rangers / Teenage Mutant Ninja Turtles',2019,1,5)),V('Part II','2020',R('Mighty Morphin Power Rangers / Teenage Mutant Ninja Turtles II',2020,1,5))] }),
  work({ id:'pr-x-others', section:s, group:X, title:'Godzilla vs. MMPR and Usagi Yojimbo crossover', years:'2022–2023', priority:'optional', format:'Crossovers', source:'user',
    summary:'Pure giant-monster spectacle, plus a one-shot samurai team-up. (Justice League / Power Rangers is already on your DC Collaborations shelf.) The issue counts were not in your list, so these are tracked as single entries.',
    volumes:[V('Crossovers','',GN('Godzilla vs. Mighty Morphin Power Rangers',2022),GN('Godzilla vs. Mighty Morphin Power Rangers II',2023),ONE('Mighty Morphin Power Rangers / Usagi Yojimbo',2023))] })
];
