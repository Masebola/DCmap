import { work, V, R, L, GN, A } from './build.js';

const C = 'Crime, Action & Licensed';
const F = 'Horror, Fantasy & Sci-Fi';
const H = 'The Mignolaverse (Hellboy)';
const O = 'Classic Licensed Omnibuses';
const s = 'dark-horse';

// Hellboy, B.P.R.D. and Lobster Johnson omnibus order from your list (tracked by book).
const step = (title) => GN(title, 2024);
const HELL = [
  V('Phase 1: Origins and the split','', step('Hellboy Omnibus Vol. 1: Seed of Destruction'), step('Hellboy: The Complete Short Stories Vol. 1'), step('Hellboy: The Complete Short Stories Vol. 2'), step('Hellboy Omnibus Vol. 2: Strange Places')),
  V('Phase 2: Plague of Frogs and Hellboy’s British destiny','', step('B.P.R.D. Omnibus Vol. 1'), step('B.P.R.D. Omnibus Vol. 2'), step('B.P.R.D. Omnibus Vol. 3'), step('B.P.R.D. Omnibus Vol. 4'), step('Hellboy Omnibus Vol. 3: The Wild Hunt'), step('Hellboy: Weird Tales')),
  V('Phase 3: Pulp backstory and world-building','', step('Sir Edward Grey, Witchfinder Omnibus Vol. 1'), step('Lobster Johnson Omnibus Vol. 1'), step('Lobster Johnson Omnibus Vol. 2'), step('Sledgehammer 44'), step('B.P.R.D.: 1946–1948'), step('B.P.R.D.: Vampire'), step('Young Hellboy: The Hidden Land and Assault on Castle Death'), step('Hellboy: The Midnight Circus'), step('Hellboy in Mexico'), step('Frankenstein Underground'), step('Abe Sapien: The Drowning and Other Stories'), step('B.P.R.D.: Being Human')),
  V('Phase 4: Hell on Earth, Hellboy in Hell and the finale','', step('B.P.R.D. Omnibus Vol. 5'), step('B.P.R.D. Omnibus Vol. 6'), step('Hellboy Omnibus Vol. 4: Hellboy in Hell'), step('B.P.R.D. Omnibus Vol. 7'), step('Abe Sapien: Dark and Terrible Vol. 1'), step('B.P.R.D. Omnibus Vol. 8'), step('Abe Sapien: Dark and Terrible Vol. 2'), step('B.P.R.D. Omnibus Vol. 9'), step('B.P.R.D. Omnibus Vol. 10'), step('Koshchei the Deathless Omnibus')),
  V('Extras: case files and recent books','', step('Hellboy and the B.P.R.D.: 1952–1957'), step('Hellboy in Love'), step('Hellboy Universe: The Secret Histories Vol. 1'), step('Hellboy Universe: The Secret Histories Vol. 2'))
];
const OMNI = (names) => names.map(name => step(name));

export const DARK_HORSE_WORKS = [
  work({ id:'dh-hellboy-order', section:s, group:H, title:'Hellboy, B.P.R.D. and Lobster Johnson: full reading order', years:'1994–2026', priority:'core', format:'Omnibus order',
    writers:['Mike Mignola','John Arcudi','Joshua Dysart'],
    summary:'Dark Horse’s Mignolaverse, read book by book so the reveals land in the right order. Hellboy, B.P.R.D., Lobster Johnson, Witchfinder and Abe Sapien are mixed together for you.',
    note:'Tracked by omnibus or collection, not by single issue. The B.P.R.D. volume numbers use the newer Omnibus Vols. 1–10 numbering.', volumes:HELL }),
  work({ id:'dh-sin-city', section:s, group:C, title:'Sin City', years:'1991–2000', priority:'core', format:'Collections',
    writers:['Frank Miller'], summary:'Frank Miller’s black-and-white noir, in the order it was written.',
    volumes:[V('The Hard Goodbye','',GN('Sin City: The Hard Goodbye',1991)),V('A Dame to Kill For','',R('Sin City: A Dame to Kill For',1993,1,6)),V('The Big Fat Kill','',R('Sin City: The Big Fat Kill',1994,1,5)),V('That Yellow Bastard','',R('Sin City: That Yellow Bastard',1996,1,6)),V('Family Values','',GN('Sin City: Family Values',1997)),V('Booze, Broads & Bullets','',GN('Sin City: Booze, Broads & Bullets',1998)),V('Hell and Back','',R('Sin City: Hell and Back',1999,1,9))] }),
  work({ id:'dh-300', section:s, group:C, title:'300 and Xerxes', years:'1998 / 2018', priority:'recommended', check:'list', format:'Miniseries',
    writers:['Frank Miller'], summary:'Miller’s Spartans at Thermopylae, plus the later Xerxes prequel/sequel.', volumes:[V('300','1998',R('300',1998,1,5)),V('Xerxes','2018',R('Xerxes: The Fall of the House of Darius and the Rise of Alexander',2018,1,5))] }),
  work({ id:'dh-harrow-county', section:s, group:F, title:'Harrow County', years:'2015–2018', priority:'core', check:'list',
    writers:['Cullen Bunn'], artists:['Tyler Crook'], summary:'A complete Southern gothic horror story about a girl who learns she is a witch.',
    volumes:[V('Harrow County #1–16','2015',R('Harrow County',2015,1,16)),V('Harrow County #17–32','2017',R('Harrow County',2015,17,32)),V('Tales from Harrow County: Death’s Choir','2019',R('Tales from Harrow County: Death’s Choir',2019,1,4)),V('Tales from Harrow County: Fair Folk','2021',R('Tales from Harrow County: Fair Folk',2021,1,4)),V('Tales from Harrow County: Lost Ones','2022',R('Tales from Harrow County: Lost Ones',2022,1,4))] }),
  work({ id:'dh-invisible-kingdom', section:s, group:F, title:'Invisible Kingdom', years:'2019–2022', priority:'recommended', check:'list',
    writers:['G. Willow Wilson'], summary:'A complete sci-fi trilogy about a religious order and a corporate empire.', volumes:[V('Invisible Kingdom','2019',R('Invisible Kingdom',2019,1,10)),V('In Other Worlds','2022',R('Invisible Kingdom: In Other Worlds',2022,1,5))] }),
  work({ id:'dh-black-beetle', section:s, group:C, title:'The Black Beetle', years:'2013–2017', priority:'optional', check:'list',
    writers:['Francesco Francavilla'], summary:'A pulp masked hero in 1930s Colt City. Written and drawn by Francesco Francavilla.', volumes:[V('No Way Out','2013',R('The Black Beetle: No Way Out',2013,1,4))] }),
  work({ id:'dh-powers', section:s, group:C, title:'Powers', years:'2000–2026', priority:'recommended', check:'list',
    writers:['Brian Michael Bendis'], artists:['Michael Avon Oeming'], summary:'Detectives in a world full of superhumans. The series moved from Image to Icon to Dark Horse.',
    note:'The Best Ever graphic novel and the 2025–2026 Powers 25 come last.',
    volumes:[V('Volume 1 (Image)','2000',R('Powers',2000,1,37),A('Powers',2000,[1])),V('Volume 2 (Icon)','2004',R('Powers',2004,1,30),A('Powers',2004,[1])),V('Volume 3','2009',R('Powers',2009,1,11)),V('Bureau','2013',R('Powers: Bureau',2013,1,12)),V('Volume 4','2014',R('Powers',2014,1,6)),V('The Best Ever','2020',GN('Powers: The Best Ever',2020)),V('Powers 25','2025',R('Powers 25',2025,1,12))] }),
  work({ id:'dh-the-mask', section:s, group:C, title:'The Mask (recommended run)', years:'1991–2019', priority:'optional', check:'list',
    writers:['John Arcudi'], artists:['Doug Mahnke'], summary:'The original, far darker Mask comics. Read Omnibus Vol. 1 first, then the modern I Pledge Allegiance to the Mask!',
    volumes:[V('Omnibus Vol. 1 trilogy','1991',R('The Mask',1991,0,4),R('The Mask Returns',1992,1,4),R('The Mask Strikes Back',1995,1,5)),V('Modern continuation','2019',R('I Pledge Allegiance to the Mask!',2019,1,4))] }),
  work({ id:'dh-the-witcher', section:s, group:F, title:'The Witcher (Dark Horse)', years:'2014–2025', priority:'optional', check:'list',
    writers:['Paul Tobin','Bartosz Sztybor','Si Spurrier'], summary:'Comic stories in Geralt’s world, collected in two omnibuses plus newer minis.',
    volumes:[V('Omnibus Vol. 1','2014',R('The Witcher: House of Glass',2014,1,5),R('The Witcher: Fox Children',2014,1,5),R('The Witcher: Curse of Crows',2016,1,5)),V('Omnibus Vol. 2','2021',R('The Witcher: Of Flesh and Flame',2021,1,4),R('The Witcher: Fading Memories',2021,1,4),R('The Witcher: Witch’s Lament',2021,1,4)),V('Newer minis','2023',R('The Witcher: Wild Animals',2023,1,4),R('The Witcher: The Ballad of Two Wolves',2024,1,4),R('The Witcher: Corvo Bianco',2024,1,5),R('The Witcher: The Bear and the Butterfly',2025,1,4))] }),
  work({ id:'dh-dnd-fallbacks', section:s, group:F, title:'Dungeons & Dragons: The Fallbacks', years:'2025–2026', priority:'optional', check:'list',
    writers:['Greg Pak'], summary:'A four-issue adventure built on a prequel novel, Bound for Ruin by Jaleigh Johnson.', volumes:[V('Complete mini','2025',R('Dungeons & Dragons: The Fallbacks',2025,1,4))] }),
  work({ id:'dh-cyberpunk-jayks-case', section:s, group:C, title:'Cyberpunk 2077: Jayk’s Case', years:'2026–2027', priority:'optional', check:'list',
    writers:['Jordan Thomas'], summary:'Hardboiled detective noir in Night City. The later issues have not all come out yet.', volumes:[V('Mini','2026',R('Cyberpunk 2077: Jayk’s Case',2026,1,4))] }),
  work({ id:'dh-aliens-predator-omnibus', section:s, group:O, title:'Aliens, Predator and Alien vs. Predator omnibuses', years:'1989–2000', priority:'optional', format:'Omnibus order',
    summary:'The classic Dark Horse runs. Marvel now reprints the Aliens and Predator books too, so the same stories can also be found there.',
    note:'Tracked by omnibus volume.',
    volumes:[V('Aliens vs. Predator Omnibus','',...OMNI(['Aliens vs. Predator Omnibus Vol. 1','Aliens vs. Predator Omnibus Vol. 2'])),V('Aliens Omnibus','',...OMNI([1,2,3,4,5,6].map(n => `Aliens Omnibus Vol. ${n}`))),V('Predator Omnibus','',...OMNI([1,2,3,4].map(n => `Predator Omnibus Vol. ${n}`))),V('The Terminator Omnibus','',...OMNI(['The Terminator Omnibus Vol. 1','The Terminator Omnibus Vol. 2']))] })
];
