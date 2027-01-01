import { work, V, R, L, GN, A, ONE } from './build.js';

const W = 'WildStorm, ABC & Vertigo-adjacent';
const Q = 'Licensed crossovers';
const s = 'wildstorm';

export const WILDSTORM_WORKS = [
  work({ id:'ws-sleeper', section:s, group:W, title:'Sleeper', years:'2003–2005', priority:'core',
    writers:['Ed Brubaker'], artists:['Sean Phillips'], summary:'Peak Brubaker and Phillips: an undercover agent inside a supervillain syndicate.',
    note:'Season One and Season Two each restart at #1, so they show their season in the title.',
    volumes:[V('Point Blank','2002',R('Point Blank',2002,1,5)),V('Season One','2003',R('Sleeper: Season One',2003,1,12)),V('Coup d’État: Sleeper and Afterword','2004',ONE('Coup d’État: Sleeper',2004),ONE('Coup d’État: Afterword',2004)),V('Season Two','2004',R('Sleeper: Season Two',2004,1,12))], check:'list' }),
  work({ id:'ws-planetary', section:s, group:W, title:'Planetary', years:'1999–2009', priority:'core',
    writers:['Warren Ellis'], artists:['John Cassaday'], summary:'The crown jewel of WildStorm: archaeologists of the impossible dig up the secret history of the world.',
    volumes:[V('Issues #1–14','1999',R('Planetary',1999,1,14)),V('Issues #15–27','2001',R('Planetary',1999,15,27)),V('Crossover one-shots','2000–2003',ONE('Planetary/Authority: Ruling the World',2000),ONE('Planetary/JLA: Terra Occulta',2002),ONE('Planetary/Batman: Night on Earth',2003))] }),
  work({ id:'ws-ocean', section:s, group:W, title:'Ocean', years:'2004–2005', priority:'optional', check:'list',
    writers:['Warren Ellis'], artists:['Chris Sprouse'], summary:'A fast, punchy sci-fi thriller under Europa’s ice. Pairs well with Orbiter.', volumes:[V('Complete mini','2004',R('Ocean',2004,1,6))] }),
  work({ id:'ws-wildcats', section:s, group:W, title:'WildC.A.T.s', years:'1992–2023', priority:'optional', check:'list',
    writers:['Jim Lee','Alan Moore','Joe Casey','Matthew Rosenberg'],
    summary:'A long superhero run that starts at Image. The best jump: Alan Moore’s #21–34, then Volume 2 #8–28, then Version 3.0.',
    note:'Volume 1 and Volume 2 both restart at #1, so their issues show the volume year.',
    volumes:[V('Volume 1 #1–20','1992',R('WildC.A.T.s',1992,1,20)),V('Volume 1 #21–34 (Alan Moore)','1995',R('WildC.A.T.s',1992,21,34)),V('Volume 1 #35–50','1997',R('WildC.A.T.s',1992,35,50)),V('Volume 2 #1–28 (Joe Casey)','1999',R('WildC.A.T.s',1999,1,28)),V('Version 3.0 #1–24','2002',R('Wildcats Version 3.0',2002,1,24)),V('2022 series #1–12','2022',R('Wildcats',2022,1,12))] }),
  work({ id:'ws-loeg', section:s, group:W, title:'The League of Extraordinary Gentlemen', years:'1999–2019', priority:'recommended', format:'Mixed',
    writers:['Alan Moore'], artists:['Kevin O’Neill'], summary:'A Victorian-literature mashup that gets denser as it goes. Volumes I and II are essential.',
    volumes:[V('Volume I','1999',R('The League of Extraordinary Gentlemen',1999,1,6)),V('Volume II','2002',R('The League of Extraordinary Gentlemen Volume II',2002,1,6)),V('Black Dossier','2007',GN('The League of Extraordinary Gentlemen: Black Dossier',2007)),V('Century','2009–2012',GN('The League of Extraordinary Gentlemen: Century 1910',2009),GN('The League of Extraordinary Gentlemen: Century 1969',2011),GN('The League of Extraordinary Gentlemen: Century 2009',2012)),V('Nemo Trilogy','2013–2015',GN('Nemo: Heart of Ice',2013),GN('Nemo: The Roses of Berlin',2014),GN('Nemo: River of Ghosts',2015)),V('The Tempest','2018',R('The League of Extraordinary Gentlemen: The Tempest',2018,1,6))] }),
  work({ id:'ws-tom-strong', section:s, group:W, title:'Tom Strong', years:'1999–2006', priority:'recommended', check:'list',
    writers:['Alan Moore'], artists:['Chris Sprouse'], summary:'A pulp science hero in a warm, inventive series from the ABC line.', volumes:[...[1,13,25].map(a => V(`Issues #${a}–${a + 11}`,'1999',R('Tom Strong',1999,a,a + 11)))] }),
  work({ id:'ws-friday-13th', section:s, group:W, title:'Friday the 13th (WildStorm)', years:'2006–2007', priority:'optional', check:'list',
    writers:['Justin Gray','Jimmy Palmiotti'], summary:'The main six-issue mini. Several follow-up minis exist.', volumes:[V('Main mini','2006',R('Friday the 13th',2006,1,6))] }),
  work({ id:'ws-superman-thundercats', section:s, group:Q, title:'Superman/ThunderCats', years:'2004', priority:'optional', format:'One-shot',
    writers:['Judd Winick'], summary:'A fun quick crossover. Pairs well with He-Man / ThunderCats.', volumes:[V('One-shot','2004',ONE('Superman/ThunderCats',2004))] }),
  work({ id:'ws-motu', section:s, group:Q, title:'Masters of the Universe (DC and Dark Horse picks)', years:'2012–2023', priority:'optional', check:'list',
    summary:'The best modern He-Man runs. DC Universe vs. MOTU and Injustice vs. MOTU are already on your DC Collaborations shelf.',
    volumes:[V('He-Man and the Masters of the Universe (DC) Vol. 1','2012',R('He-Man and the Masters of the Universe',2012,1,6)),V('He-Man and the Masters of the Universe (DC) Vol. 2','2013',R('He-Man and the Masters of the Universe',2013,1,19)),V('He-Man / ThunderCats','2017',R('He-Man / ThunderCats',2017,1,6)),V('He-Man and the Masters of the Multiverse','2019',R('He-Man and the Masters of the Multiverse',2019,1,6)),V('Dark Horse: Forge of Destiny','2021',R('Masters of the Universe: Forge of Destiny',2021,1,4)),V('Dark Horse: Masterverse','2022',R('Masters of the Universe: Masterverse',2022,1,4)),V('Dark Horse: Revelation','2022',R('Masters of the Universe: Revelation',2022,1,4)),V('Dark Horse: Revolution','2023',R('Masters of the Universe: Revolution',2023,1,4))] })
];
