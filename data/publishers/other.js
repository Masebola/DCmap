import { work, V, R, L, GN, A, ONE, chunk } from './build.js';

const VO = 'Valiant, Oni & Vault';
const TI = 'Titan, Mad Cave & Hermes';
const IN = 'Other Indie Comics';
const GNS = 'Graphic Novels & Literary Classics';
const s = 'other';

const one = (id, group, title, years, writers, summary, series, vy, from, to, extra = {}) =>
  work({ id, section:s, group, title, years, priority:'optional', check:'list', writers, summary,
    volumes:[V('Complete run', String(vy), R(series, vy, from, to))], ...extra });

export const OTHER_WORKS = [
  one('oth-harbinger', VO, 'Harbinger (2012)', '2012–2014', ['Joshua Dysart'], 'Valiant’s psiot saga. Read before Harbinger Wars.', 'Harbinger', 2012, 0, 25, { priority:'recommended' }),
  work({ id:'oth-harbinger-wars', section:s, group:VO, title:'Harbinger Wars', years:'2013', priority:'optional', check:'list',
    summary:'The Valiant crossover that ties Harbinger and Bloodshot together. Read Harbinger #1–10 first. The Harbinger tie-in issues (#11–14) are counted in the Harbinger (2012) entry above.',
    volumes:[V('Harbinger Wars','2013',R('Harbinger Wars',2013,1,4)),V('Bloodshot tie-in','2013',R('Bloodshot',2012,10,13))] }),
  one('oth-letter-44', VO, 'Letter 44', '2013–2017', ['Charles Soule'], 'A complete sci-fi political thriller.', 'Letter 44', 2013, 1, 35, { priority:'recommended' }),
  one('oth-queen-and-country', VO, 'Queen & Country', '2001–2007', ['Greg Rucka'], 'An Eisner-winning British espionage classic.', 'Queen & Country', 2001, 1, 32, { priority:'recommended' }),
  one('oth-sixth-gun', VO, 'The Sixth Gun', '2010–2016', ['Cullen Bunn'], 'A weird-western epic, complete at 50 issues.', 'The Sixth Gun', 2010, 1, 50, { priority:'recommended' }),
  work({ id:'oth-stumptown', section:s, group:VO, title:'Stumptown', years:'2009–2016', priority:'optional', check:'list', writers:['Greg Rucka'], summary:'A private-investigator crime series in Portland. Each volume restarts at #1.',
    volumes:[V('Volume 1','2009',R('Stumptown',2009,1,4)),V('Volume 2','2012',R('Stumptown',2012,1,5)),V('Volume 3','2014',R('Stumptown',2014,1,10))] }),
  one('oth-the-plot', VO, 'The Plot', '2019–2021', ['Tim Daniel','Michael Moreci'], 'A standalone haunted-house horror series.', 'The Plot', 2019, 1, 8),
  one('oth-these-savage-shores', VO, 'These Savage Shores', '2018–2019', ['Ram V'], 'Historical vampire horror set in colonial India.', 'These Savage Shores', 2018, 1, 5),
  work({ id:'oth-rick-and-morty', section:s, group:VO, title:'Rick and Morty (Oni)', years:'2015–2026', priority:'optional', check:'list', summary:'The first Oni ongoing series, 60 issues.', volumes:[...chunk('Rick and Morty',2015,1,60,20)] }),
  work({ id:'oth-scott-pilgrim', section:s, group:VO, title:'Scott Pilgrim', years:'2004–2010', priority:'recommended', format:'Graphic novels', writers:['Bryan Lee O’Malley'], summary:'Six volumes, complete.',
    volumes:[V('Complete series','',...['Precious Little Life','Vs. the World','The Infinite Sadness','The Infinite Sadness (Vol. 3)','Gets It Together','Finest Hour'].map((t, i) => GN(`Scott Pilgrim Vol. ${i + 1}`, 2004)))] }),
  work({ id:'oth-doctor-who', section:s, group:TI, title:'Doctor Who (Titan): Tenth, Eleventh and Twelfth Doctor', years:'2014–2018', priority:'optional', check:'list',
    summary:'Each Doctor’s comic ran in three “years”, and each year restarts at #1, so every volume shows its year.',
    volumes:[V('Tenth Doctor Year One','2014',R('Doctor Who: The Tenth Doctor Year One',2014,1,15)),V('Tenth Doctor Year Two','2015',R('Doctor Who: The Tenth Doctor Year Two',2015,1,17)),V('Tenth Doctor Year Three','2016',R('Doctor Who: The Tenth Doctor Year Three',2016,1,14)),V('Eleventh Doctor Year One','2014',R('Doctor Who: The Eleventh Doctor Year One',2014,1,15)),V('Eleventh Doctor Year Two','2015',R('Doctor Who: The Eleventh Doctor Year Two',2015,1,15)),V('Eleventh Doctor Year Three','2016',R('Doctor Who: The Eleventh Doctor Year Three',2016,1,13)),V('Twelfth Doctor Year One','2014',R('Doctor Who: The Twelfth Doctor Year One',2014,1,16)),V('Twelfth Doctor Year Two','2015',R('Doctor Who: The Twelfth Doctor Year Two',2015,1,15)),V('Twelfth Doctor Year Three','2016',R('Doctor Who: The Twelfth Doctor Year Three',2016,1,13))] }),
  one('oth-doctor-who-prisoners', TI, 'Doctor Who: Prisoners of Time', '2013', ['Scott Tipton','David Tipton'], 'The 50th anniversary story with all eleven Doctors (IDW).', 'Doctor Who: Prisoners of Time', 2013, 1, 12),
  one('oth-empire-of-the-wolf', TI, 'Doctor Who: Empire of the Wolf', '2021–2022', ['Jody Houser'], 'The Eighth and Eleventh Doctors with two alternate Rose Tylers.', 'Doctor Who: Empire of the Wolf', 2021, 1, 4),
  one('oth-dick-tracy', TI, 'Dick Tracy (Mad Cave)', '2024–2026', ['Alex Segura','Michael Moreci'], 'A modern take on the classic detective. Tracked to #19, the last number in your list.', 'Dick Tracy', 2024, 1, 19, { ongoing:true }),
  one('oth-friday', IN, 'Friday', '2020–2024', ['Ed Brubaker'], 'Eisner-winning occult teen-detective reunion, art by Marcos Martín.', 'Friday', 2020, 1, 10, { priority:'recommended' }),
  one('oth-private-eye', IN, 'The Private Eye', '2013–2015', ['Brian K. Vaughan'], 'An Eisner-winning privacy noir set in 2076, art by Marcos Martín.', 'The Private Eye', 2013, 1, 10, { priority:'recommended' }),
  work({ id:'oth-hack-slash', section:s, group:IN, title:'Hack/Slash', years:'2004–2026', priority:'optional', check:'list', writers:['Tim Seeley'], summary:'Horror-slasher hunting. Two ongoing volumes; the deluxe books go further.',
    volumes:[V('Volume 1','2004',...chunk('Hack/Slash',2004,1,32,16).flatMap(v => v.issues)),V('Volume 2','2011',R('Hack/Slash',2011,1,25))] }),
  one('oth-supercrooks', IN, 'Supercrooks', '2012', ['Mark Millar'], 'A Millarworld super-heist mini.', 'Supercrooks', 2012, 1, 4),
  one('oth-her-infernal-descent', IN, 'Her Infernal Descent', '2018', ['Lonnie Nadler','Zac Thompson'], 'A modern Dante’s Inferno horror story about grief.', 'Her Infernal Descent', 2018, 1, 5),
  one('oth-salvagers', IN, 'Salvagers: The Wreck Raiders', '2019', ['Bob Salley'], 'A follow-up to Salvagers Vol. 1.', 'Salvagers: The Wreck Raiders', 2019, 1, 4),
  work({ id:'oth-graphic-novels', section:s, group:GNS, title:'Graphic novels and literary classics', years:'1980–2025', priority:'recommended', format:'Graphic novels',
    summary:'Tracked one book at a time: The Incal, The Metabarons, March, Lost Girls, The Underwater Welder, Maus, Animal Farm and The Hobbit.',
    volumes:[V('Humanoids','',GN('The Incal',1980),GN('The Metabarons',1992)),V('Top Shelf and others','',GN('March: Book One',2013),GN('March: Book Two',2015),GN('March: Book Three',2016),GN('Lost Girls',2006),GN('The Underwater Welder',2012)),V('Classics','',GN('Maus I',1986),GN('Maus II',1991),GN('Animal Farm: The Graphic Novel',2019),GN('The Hobbit: The Graphic Novel',1989))] })
];
