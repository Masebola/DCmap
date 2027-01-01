import { work, V, R, L, GN, A, ONE } from './build.js';

const G = 'Creator-Owned & Horror';
const s = 'boom';

export const BOOM_WORKS = [
  work({ id:'boom-klaus', section:s, group:G, title:'Klaus', years:'2015–2019', priority:'recommended',
    writers:['Grant Morrison'], artists:['Dan Mora'], summary:'Grant Morrison’s action-packed origin of Santa Claus, plus four oversized holiday one-shots.',
    note:'Read the seven-issue series first, then the one-shots in the order they came out.',
    volumes:[V('Klaus #1–7','2015',R('Klaus',2015,1,7)),V('Holiday one-shots','2016–2019',ONE('Klaus and the Witch of Winter',2016),ONE('Klaus and the Crisis in Xmasville',2017),ONE('Klaus and the Crying Snowman',2018),ONE('Klaus: The Life and Times of Joe Christmas',2019))] }),
  work({ id:'boom-we-only-find-them', section:s, group:G, title:'We Only Find Them When They’re Dead', years:'2020–2022', priority:'recommended', check:'list',
    writers:['Al Ewing'], artists:['Simone Di Meo'], summary:'A complete three-arc cosmic sci-fi epic about a crew that harvests the bodies of dead space gods.', volumes:[...[1,6,11].map(a => V(`Issues #${a}–${a + 4}`,'2020',R('We Only Find Them When They’re Dead',2020,a,a + 4)))] }),
  work({ id:'boom-laila-starr', section:s, group:G, title:'The Many Deaths of Laila Starr', years:'2021', priority:'recommended',
    writers:['Ram V'], summary:'A complete five-issue story about the goddess of death who is forced to live as a mortal.', volumes:[V('Complete mini','2021',R('The Many Deaths of Laila Starr',2021,1,5))] }),
  work({ id:'boom-coda', section:s, group:G, title:'Coda', years:'2018–2024', priority:'recommended', check:'list',
    writers:['Simon Spurrier'], artists:['Matías Bergara'], summary:'Post-apocalyptic fantasy. The original series and the later False Dawns mini make 17 issues.',
    volumes:[V('Coda #1–12','2018',R('Coda',2018,1,12)),V('False Dawns #1–5','2023',R('Coda: False Dawns',2023,1,5))] }),
  work({ id:'boom-folklords', section:s, group:G, title:'Folklords', years:'2019–2020', priority:'optional', check:'list',
    writers:['Matt Kindt'], artists:['Matt Smith'], summary:'A complete standalone fantasy miniseries.', volumes:[V('Complete mini','2019',R('Folklords',2019,1,5))] }),
  work({ id:'boom-fall-of-cthulhu', section:s, group:G, title:'Fall of Cthulhu', years:'2007–2010', priority:'optional', check:'list',
    writers:['Michael Alan Nelson'], summary:'Lovecraftian horror in 27 issues: the main series plus three sequel minis. Cthulhu Tales (12 issues) is a good companion.',
    volumes:[V('The Fugue #0–5','2007',R('Fall of Cthulhu',2007,0,5)),V('The Gathering #6–10','2008',R('Fall of Cthulhu',2007,6,10)),V('The Gray Man #11–14','2009',R('Fall of Cthulhu',2007,11,14)),V('Godwar','2010',R('Fall of Cthulhu: Godwar',2010,1,4)),V('Apocalypse','2010',R('Fall of Cthulhu: Apocalypse',2010,1,4)),V('Nemesis','2010',R('Fall of Cthulhu: Nemesis',2010,1,4)),V('Cthulhu Tales (companion)','2008',R('Cthulhu Tales',2008,1,12))] })
];
