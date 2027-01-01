import { work, V, R, L, GN, A, ONE, mini, chunk } from './build.js';

const RN = 'The Renaissance: 2000s–2010s';
const G = 'The Golden Age: 2010s–2020';
const M = 'The Modern Vanguard: 2020–Now';
const MW = 'Millarworld';
const SH = 'Shared Universes';
const s = 'image';

const mw = (id, title, years, summary, vols, extra = {}) =>
  work({ id:`img-mw-${id}`, section:s, group:MW, title, years, priority:'optional', check:'list', writers:['Mark Millar'], summary, volumes:vols, ...extra });

export const IMAGE_MORE = [
  mini(s,'img-black-magick',G,'Black Magick','2015–2018',['Greg Rucka'],'Witchcraft police noir with art by Nicola Scott. On a long hiatus after #16.','Black Magick',2015,1,16,{ priority:'optional' }),
  mini(s,'img-the-deviant',M,'The Deviant','2022',['James Tynion IV'],'Pitch-black holiday horror.','The Deviant',2022,1,9,{ priority:'optional' }),
  work({ id:'img-die', section:s, group:M, title:'DIE', years:'2018–2026', priority:'recommended', check:'list', writers:['Kieron Gillen'], summary:'“Goth Jumanji”: teenagers get pulled back into a tabletop RPG world.',
    volumes:[V('DIE #1–10','2018',R('DIE',2018,1,10)),V('DIE #11–20','2019',R('DIE',2018,11,20)),V('DIE: Loaded','2025',R('DIE: Loaded',2025,1,12))] }),
  mini(s,'img-do-a-powerbomb',M,'Do a Powerbomb!','2020–2021',['Daniel Warren Johnson'],'An over-the-top cosmic pro-wrestling heartbreaker.','Do a Powerbomb!',2020,1,7,{ priority:'recommended' }),
  mini(s,'img-extremity',G,'Extremity','2017–2018',['Daniel Warren Johnson'],'Post-apocalyptic revenge sci-fi.','Extremity',2017,1,12,{ priority:'recommended' }),
  mini(s,'img-murder-falcon',G,'Murder Falcon','2018',['Daniel Warren Johnson'],'Heavy metal meets monster-fighting.','Murder Falcon',2018,1,8,{ priority:'optional' }),
  mini(s,'img-echolands',M,'Echolands','2021',['J.H. Williams III','W. Haden Blackman'],'A landscape-format visual showcase. Book 2 is paused.','Echolands',2021,1,6,{ priority:'optional' }),
  mini(s,'img-the-fade-out',G,'The Fade Out','2014–2015',['Ed Brubaker'],'A 1940s Hollywood noir murder mystery.','The Fade Out',2014,1,12,{ priority:'recommended' }),
  mini(s,'img-fatale',G,'Fatale','2012–2014',['Ed Brubaker'],'Pulp noir meets Lovecraftian horror.','Fatale',2012,1,24,{ priority:'recommended' }),
  mini(s,'img-velvet',G,'Velvet','2013–2016',['Ed Brubaker'],'A Cold War spy thriller: what if Moneypenny was the deadliest agent?','Velvet',2013,1,15,{ priority:'recommended' }),
  work({ id:'img-reckless', section:s, group:M, title:'Reckless', years:'2020–2023', priority:'recommended', format:'Graphic novels', check:'list', writers:['Ed Brubaker'], summary:'Five graphic novels of 1980s L.A. detective pulp, read in order.',
    volumes:[V('The books','',GN('Reckless',2020),GN('Reckless: Friend of the Devil',2021),GN('Reckless: Destroy All Monsters',2021),GN('Reckless: The Ghost in You',2022),GN('Reckless: Follow Me Down',2023))] }),
  mini(s,'img-five-ghosts',G,'Five Ghosts','2013–2016',['Frank J. Barbiere'],'Fast pulp treasure-hunting adventure.','Five Ghosts',2013,1,17,{ priority:'optional' }),
  mini(s,'img-gideon-falls',M,'Gideon Falls','2018–2020',['Jeff Lemire'],'Twin Peaks-style horror mystery in a rural town and a city.','Gideon Falls',2018,1,27,{ priority:'recommended' }),
  mini(s,'img-the-good-asian',M,'The Good Asian','2021',['Pornsak Pichetshote'],'An Eisner-winning 1936 Chinatown detective noir.','The Good Asian',2021,1,10,{ priority:'recommended' }),
  work({ id:'img-head-lopper', section:s, group:G, title:'Head Lopper', years:'2015–2020', priority:'optional', check:'list', writers:['Andrew MacLean'], summary:'Swords-and-sorcery fun with crisp indie energy. A 2026 relaunch exists but has no issue count in your list.',
    volumes:[V('Head Lopper #1–16','2015',R('Head Lopper',2015,1,16))] }),
  work({ id:'img-i-hate-fairyland', section:s, group:G, title:'I Hate Fairyland', years:'2015–2026', priority:'optional', check:'list', ongoing:true, writers:['Skottie Young'],
    summary:'Gore-soaked fairy-tale parody. Volume 2 started in 2022 and hit #50 in April 2026.',
    volumes:[V('Volume 1 #1–20','2015',R('I Hate Fairyland',2015,1,20)),V('Volume 2 #1–50','2022',R('I Hate Fairyland',2022,1,50))] }),
  work({ id:'img-ice-cream-man', section:s, group:G, title:'Ice Cream Man', years:'2018–now', priority:'recommended', check:'list', ongoing:true, writers:['W. Maxwell Prince'],
    summary:'A standalone-per-issue existential horror anthology. Tracked to #45, the last number in your list.', volumes:[...chunk('Ice Cream Man',2018,1,45,15)] }),
  mini(s,'img-little-bird',M,'Little Bird','2019',['Darcy Van Poelgeest'],'A dystopian sci-fi masterpiece with art by Ian Bertram. Prequel: Precious Metal.','Little Bird',2019,1,5,{ priority:'recommended' }),
  mini(s,'img-nocterra',M,'Nocterra','2021–2023',['Scott Snyder'],'Mad Max meets eternal darkness. Paused after #16.','Nocterra',2021,1,16,{ priority:'optional' }),
  mini(s,'img-ody-c',G,'Ody-C','2014–2015',['Matt Fraction'],'A gender-swapped psychedelic sci-fi Odyssey.','Ody-C',2014,1,12,{ priority:'optional' }),
  work({ id:'img-prophet', section:s, group:G, title:'Prophet', years:'2012–2016', priority:'recommended', check:'list', writers:['Brandon Graham'], summary:'A wild far-future reinvention. It keeps the old 1990s numbering, so it starts at #21. No 90s homework needed.',
    volumes:[V('Prophet #21–45','2012',R('Prophet',2012,21,45)),V('Earth War','2016',R('Prophet: Earth War',2016,1,6))] }),
  mini(s,'img-seven-to-eternity',G,'Seven to Eternity','2016–2018',['Rick Remender'],'A gorgeous high-fantasy Western.','Seven to Eternity',2016,1,17,{ priority:'recommended' }),
  mini(s,'img-ascender',G,'Ascender','2019–2021',['Jeff Lemire'],'The fantasy sequel to Descender.','Ascender',2019,1,18,{ priority:'recommended' }),
  mw('kick-ass','Kick-Ass and Hit-Girl','2008–2020','Read in this order: Kick-Ass, Hit-Girl, Kick-Ass 2, Kick-Ass 3, then the later series.',[V('Kick-Ass','2008',R('Kick-Ass',2008,1,8)),V('Hit-Girl','2012',R('Hit-Girl',2012,1,5)),V('Kick-Ass 2','2010',R('Kick-Ass 2',2010,1,7)),V('Kick-Ass 3','2013',R('Kick-Ass 3',2013,1,8))]),
  mw('kingsman','Kingsman','2012–2017','The Secret Service, The Big Exit and The Red Diamond.',[V('The Secret Service','2012',R('Kingsman: The Secret Service',2012,1,6)),V('The Big Exit','2014',ONE('Kingsman: The Big Exit',2014)),V('The Red Diamond','2017',R('Kingsman: The Red Diamond',2017,1,6))]),
  mw('nemesis','Nemesis','2010–2026','The Nemesis books from the Millarworld order in your list.',[V('Nemesis','2010',R('Nemesis',2010,1,4)),V('Reloaded','2023',R('Nemesis: Reloaded',2023,1,5)),V('Rogues’ Gallery','2024',R('Nemesis: Rogues’ Gallery',2024,1,5)),V('Forever','2025',R('Nemesis Forever',2025,1,5))]),
  mw('jupiters','Jupiter’s Legacy universe','2013–2022','Jupiter’s Circle, Jupiter’s Legacy, Requiem and Finale.',[V('Jupiter’s Legacy Vol. 1','2013',R('Jupiter’s Legacy',2013,1,5)),V('Jupiter’s Legacy Vol. 2','2016',R('Jupiter’s Legacy Vol. 2',2016,1,5)),V('Jupiter’s Circle Vol. 1','2015',R('Jupiter’s Circle',2015,1,6)),V('Jupiter’s Circle Vol. 2','2015',R('Jupiter’s Circle Vol. 2',2015,1,6)),V('Requiem','2021',R('Jupiter’s Legacy: Requiem',2021,1,12)),V('Finale','2022',R('Jupiter’s Legacy: Finale',2022,1,5))]),
  mw('prodigy','Prodigy','2017–2022','Prodigy and its two sequels.',[V('Prodigy','2017',R('Prodigy',2017,1,6)),V('The Icarus Society','2019',R('Prodigy: The Icarus Society',2019,1,5)),V('Slaves of Mars','2022',R('Prodigy: Slaves of Mars',2022,1,5))]),
  mw('others','Other Millarworld books','2013–2023','Chrononauts, Empress, Huck, King of Spies, Nightclub, Reborn, Sharkey, Space Bandits, Superior, The Magic Order and the Big Game crossover.',[V('Chrononauts','2015',R('Chrononauts',2015,1,4),R('Chrononauts: Futureshock',2016,1,4)),V('Empress','2016',R('Empress',2016,1,7)),V('Huck','2015',R('Huck',2015,1,6)),V('King of Spies','2015',R('King of Spies',2015,1,4)),V('Nightclub','2017',R('Nightclub',2017,1,6),R('Nightclub Vol. 2',2018,1,6)),V('Reborn','2016',R('Reborn',2016,1,6)),V('Sharkey the Bounty Hunter','2019',R('Sharkey the Bounty Hunter',2019,1,6)),V('Space Bandits','2002',R('Space Bandits',2002,1,5)),V('Superior','2010',R('Superior',2010,1,7)),V('Big Game (read last)','2023',R('Big Game',2023,1,5))]),
  work({ id:'img-spawn-universe', section:s, group:SH, title:'Spawn Universe: the shorter series', years:'2021–2026', priority:'optional', check:'list', writers:['Todd McFarlane'],
    summary:'Self-contained Spawn spin-offs. King Spawn, Gunslinger Spawn and The Scorched run alongside the main series from #319, but your list gave no firm issue counts for them, so they are not tracked here.',
    volumes:[V('Spawn’s Universe','2021',ONE('Spawn’s Universe',2021)),V('Rat City','2024',R('Rat City',2024,1,25)),V('Violator: Origin','2024',R('Violator: Origin',2024,1,6)),V('Medieval Spawn','2025',R('Medieval Spawn',2025,1,4)),V('Spawn: The Dark Ages (Vol. 2)','2025',R('Spawn: The Dark Ages',2025,1,6))] }),
  work({ id:'img-energon', section:s, group:SH, title:'Energon Universe (Transformers and G.I. Joe)', years:'2023–now', priority:'recommended', check:'list', ongoing:true,
    summary:'Void Rivals kicks off the link, then Transformers and the G.I. Joe minis. Tracked as far as your list gives clear issue numbers.',
    volumes:[V('Void Rivals','2023',R('Void Rivals',2023,1,6)),V('Transformers (Daniel Warren Johnson)','2023',R('Transformers',2023,1,24)),V('Road to G.I. Joe','2024',R('Duke',2024,1,5),R('Cobra Commander',2024,1,5),R('Scarlett',2024,1,5),R('Destro',2024,1,5))] }),
  work({ id:'img-ghost-machine', section:s, group:SH, title:'Ghost Machine (Geoff Johns)', years:'2022–now', priority:'optional', check:'list', ongoing:true, writers:['Geoff Johns'],
    summary:'Geiger, Junkyard Joe and the Ghost Machine intro. Later Geiger and Redcoat issues have no firm counts in your list.',
    volumes:[V('Ghost Machine intro','2022',ONE('Ghost Machine',2022)),V('Geiger','2021',R('Geiger',2021,1,6)),V('Junkyard Joe','2023',R('Junkyard Joe',2023,1,6))] }),
  work({ id:'img-massive-verse', section:s, group:SH, title:'Massive-Verse (Radiant Black and friends)', years:'2021–now', priority:'optional', check:'list', writers:['Kyle Higgins'],
    summary:'Radiant Black is the hub. The spin-offs slot in around it.',
    volumes:[V('Radiant Black #1–24','2021',R('Radiant Black',2021,1,24)),V('Radiant Red','2022',R('Radiant Red',2022,1,5)),V('Radiant Pink','2022',R('Radiant Pink',2022,1,5)),V('Inferno Girl Red','2022',R('Inferno Girl Red',2022,1,3)),V('No/One','2022',R('No/One',2022,1,10)),V('Free Agents','2024',R('Free Agents',2024,1,6))] })
];
