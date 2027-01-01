import { work, V, R, L, GN, A, ONE, chunk } from './build.js';

const H = 'Horror & Thrillers';
const M = 'Monsters, Pulp & Adventure';
const T = 'Star Trek';
const N = 'Turtles & Transformers';
const s = 'idw';

const TF = (phase, count) => Array.from({ length:count }, (_, i) => V(`Phase ${phase}, Vol. ${i + 1}`, '', GN(`Transformers: The IDW Collection Phase ${phase} Vol. ${i + 1}`, 2013)));

export const IDW_WORKS = [
  work({ id:'idw-30-days-of-night', section:s, group:H, title:'30 Days of Night', years:'2002–2004', priority:'core',
    writers:['Steve Niles'], artists:['Ben Templesmith'],
    summary:'Vampires arrive in Barrow, Alaska, just as the sun sets for a month. The original trilogy is the core saga.',
    note:'Read the original mini, then Dark Days, then Return to Barrow. Many more spin-offs exist; this shelf tracks the core trilogy.',
    volumes:[V('30 Days of Night','2002',R('30 Days of Night',2002,1,3)),V('Dark Days','2003',R('30 Days of Night: Dark Days',2003,1,6)),V('Return to Barrow','2004',R('30 Days of Night: Return to Barrow',2004,1,6))] }),
  work({ id:'idw-locke-and-key', section:s, group:H, title:'Locke & Key', years:'2008–2013', priority:'core',
    writers:['Joe Hill'], artists:['Gabriel Rodríguez'],
    summary:'Three siblings move into a New England house full of magical keys. A complete modern horror-fantasy masterpiece.',
    note:'Each arc restarts at #1, so every volume shows its own arc title.',
    volumes:[V('Welcome to Lovecraft','2008',R('Locke & Key: Welcome to Lovecraft',2008,1,6)),V('Head Games','2009',R('Locke & Key: Head Games',2009,1,6)),V('Crown of Shadows','2010',R('Locke & Key: Crown of Shadows',2010,1,6)),V('Keys to the Kingdom','2011',R('Locke & Key: Keys to the Kingdom',2011,1,6)),V('Clockworks','2012',R('Locke & Key: Clockworks',2012,1,6)),V('Alpha & Omega','2013',R('Locke & Key: Alpha & Omega',2013,1,7))] }),
  work({ id:'idw-chained-to-the-grave', section:s, group:H, title:'Chained to the Grave', years:'2021', priority:'optional', check:'list',
    writers:['Andy Eschenbach'], summary:'A quick supernatural Western miniseries.', volumes:[V('Complete mini','2021',R('Chained to the Grave',2021,1,5))] }),
  work({ id:'idw-frankenstein-alive', section:s, group:H, title:'Frankenstein Alive, Alive!', years:'2012–2018', priority:'optional', check:'list',
    writers:['Steve Niles'], artists:['Bernie Wrightson'], summary:'A self-contained sequel to Mary Shelley’s novel, with art by Bernie Wrightson.', volumes:[V('Complete mini','2012',R('Frankenstein Alive, Alive!',2012,1,5))] }),
  work({ id:'idw-event-horizon', section:s, group:H, title:'Event Horizon: Dark Descent', years:'2025–2026', priority:'optional', check:'list',
    writers:['Christian Ward'], summary:'A prequel to the 1997 film. A sequel, Inferno, is listed for 2026 but has no issue count yet.', volumes:[V('Dark Descent','2025',R('Event Horizon: Dark Descent',2025,1,5))] }),
  work({ id:'idw-half-past-danger', section:s, group:M, title:'Half Past Danger', years:'2013–2016', priority:'recommended', check:'list',
    writers:['Stephen Mooney'], summary:'Pulp World War II adventure with dinosaurs.', volumes:[V('Half Past Danger','2013',R('Half Past Danger',2013,1,6)),V('Dead to Reichs','2016',R('Half Past Danger II: Dead to Reichs',2016,1,5))] }),
  work({ id:'idw-godzilla', section:s, group:M, title:'Godzilla (IDW essentials)', years:'2012–2015', priority:'core',
    summary:'The best of IDW’s Godzilla comics. The Half-Century War is widely seen as the single best Godzilla comic.',
    note:'Read in publication order. Rulers of Earth is the long monster-brawl run.',
    volumes:[V('The Half-Century War','2012',R('Godzilla: The Half-Century War',2012,1,5)),V('Rulers of Earth #1–25','2013',R('Godzilla: Rulers of Earth',2013,1,25)),V('Godzilla in Hell','2015',R('Godzilla in Hell',2015,1,5))] }),
  work({ id:'idw-kill-lock', section:s, group:M, title:'The Kill Lock', years:'2012', priority:'optional', check:'list',
    writers:['Livio Ramondelli'], summary:'A compact robot sci-fi noir.', volumes:[V('Volume 1','2012',R('The Kill Lock',2012,1,6))] }),
  work({ id:'idw-hunger-and-the-dusk', section:s, group:M, title:'The Hunger and the Dusk', years:'2026', priority:'optional', check:'list',
    writers:['G. Willow Wilson'], summary:'High-fantasy orc and human alliance drama.', volumes:[V('Deluxe Edition','2026',R('The Hunger and the Dusk',2026,1,12))] }),
  work({ id:'idw-star-trek-2022', section:s, group:T, title:'Star Trek (2022) and Defiant', years:'2022–2025', priority:'recommended', check:'list',
    writers:['Collin Kelly','Jackson Lanzing','Christopher Cantwell'],
    summary:'Modern flagship Star Trek. Star Trek and Star Trek: Defiant are separate series that tie together in the crossovers Day of Blood and Lore War.',
    note:'Read the two series side by side when a crossover starts. The 2026 relaunch is not tracked here.',
    volumes:[V('Star Trek #1–16','2022',R('Star Trek',2022,1,16)),V('Star Trek #17–32','2024',R('Star Trek',2022,17,32)),V('Annuals','2022',A('Star Trek',2022,[1,2])),V('Defiant #1–27','2023',R('Star Trek: Defiant',2023,1,27)),V('Defiant Annual','2023',A('Star Trek: Defiant',2023,[1]))] }),
  work({ id:'idw-star-trek-more', section:s, group:T, title:'Star Trek minis and crossovers', years:'2012–2026', priority:'optional', check:'list',
    summary:'Red Shirts and the Doctor Who crossover Assimilation². (The Green Lantern crossovers are already on your DC Collaborations shelf.)',
    volumes:[V('TNG / Doctor Who: Assimilation²','2012',R('Star Trek: The Next Generation / Doctor Who: Assimilation²',2012,1,8)),V('Red Shirts','2025',R('Star Trek: Red Shirts',2025,1,5)),V('Red Shirts: Ghost of the 21st Century','2026',R('Star Trek: Red Shirts – Ghost of the 21st Century',2026,1,5))] }),
  work({ id:'idw-tmnt-lore', section:s, group:N, title:'TMNT: the IDW story after #100', years:'2019–2026', priority:'recommended', check:'list',
    writers:['Tom Waltz','Sophie Campbell','Brahm Revel','Jason Aaron','Gene Luen Yang'],
    summary:'Read Shredder in Hell first, then the main series from #101, with Jennika and the Armageddon Game slotted in. The 2024 relaunch follows.',
    note:'Issues #1–100 are not included here. The 2024 relaunch is tracked to #24, the last number given in your list. Newer issues can be added as they come out.',
    volumes:[V('Shredder in Hell','2019',R('TMNT: Shredder in Hell',2019,1,5)),V('Main series #101–125','2020',R('Teenage Mutant Ninja Turtles',2011,101,125)),V('Jennika','2020',R('TMNT: Jennika',2020,1,3),R('TMNT: Jennika II',2021,1,6)),V('Main series #126–150','2022',R('Teenage Mutant Ninja Turtles',2011,126,150)),V('The Armageddon Game','2022',R('TMNT: The Armageddon Game – Opening Moves',2022,1,2),R('TMNT: The Armageddon Game',2022,1,8),R('TMNT: The Armageddon Game – The Alliance',2022,1,6)),V('Untold Destiny of the Foot Clan','2023',R('TMNT: The Untold Destiny of the Foot Clan',2023,1,5)),V('2024 relaunch #1–12 (Jason Aaron)','2024',R('Teenage Mutant Ninja Turtles',2024,1,12)),V('2024 relaunch #13–24 (Gene Luen Yang)','2025',R('Teenage Mutant Ninja Turtles',2024,13,24)),V('Nightwatcher','2024',R('TMNT: Nightwatcher',2024,1,7))], ongoing:true }),
  work({ id:'idw-last-ronin', section:s, group:N, title:'TMNT: The Last Ronin', years:'2020–2025', priority:'core',
    writers:['Kevin Eastman','Tom Waltz'], summary:'A dark alternate future where only one Turtle is left. Read any time.',
    volumes:[V('The Last Ronin','2020',R('TMNT: The Last Ronin',2020,1,5)),V('The Lost Years','2023',R('TMNT: The Last Ronin – The Lost Years',2023,1,5)),V('Re-Evolution','2024',R('TMNT: The Last Ronin II – Re-Evolution',2024,1,5))], check:'list' }),
  work({ id:'idw-usagi-yojimbo', section:s, group:N, title:'Usagi Yojimbo (IDW colour era)', years:'2019–2021', priority:'recommended', check:'list',
    writers:['Stan Sakai'], summary:'Stan Sakai’s rabbit ronin in full colour. Earlier black-and-white books are not tracked here.', volumes:[...chunk('Usagi Yojimbo',2019,1,31,16)] }),
  work({ id:'idw-transformers', section:s, group:N, title:'Transformers: The IDW Collection', years:'2010s', priority:'recommended', check:'list',
    writers:['Simon Furman','James Roberts','John Barber','Mairghread Scott'],
    summary:'IDW’s whole Transformers line in 23 hardcovers. Phase 2 (including More Than Meets the Eye by James Roberts) is the highlight.',
    note:'Tracked by hardcover, not by single issue.', volumes:[...TF(1,8),...TF(2,12),...TF(3,3)] })
];
