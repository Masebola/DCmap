import { entry, range, route, routeBlock } from '../../../shared/helpers.js';

// Runs that were missing between the existing Rebirth ranges, plus a few Rebirth-era books
// that were not on the roadmap. Summaries stay general on purpose: only creators and arcs
// that are certain are named.

const PH = 'rb-phase-6';

export const entries = [
  entry({id:'rb-gap-batman-33-44',routeId:'bat-family',phaseId:PH,title:'Batman #33–44',year:'2017–2018',writers:['Tom King'],summary:'Tom King’s Batman between the Wedding build-up and the run that follows: Rules of Engagement (#33–37) and Bride or Burglar? (#38–44), the Batman and Catwoman story at its most playful.',issues:range('Batman',2016,33,44,2018),priority:'important'}),
  entry({id:'rb-gap-detective-963-981',routeId:'bat-family',phaseId:PH,title:'Detective Comics #963–981',year:'2017–2018',writers:['James Tynion IV'],summary:'The Batwoman-led team book continues, including Fall of the Batmen (#969–974 plus Annual #1) before Tynion’s run ends.',issues:[...range('Detective Comics',1937,963,974,2018),...range('Detective Comics',1937,975,981,2018)],priority:'recommended'}),
  entry({id:'rb-gap-nightwing-30-45',routeId:'bat-family',phaseId:PH,title:'Nightwing #30–45',year:'2017–2018',summary:'Dick Grayson’s solo series continues between its earlier Rebirth arcs and the Post-Metal issues.',issues:range('Nightwing',2016,30,45,2018),priority:'recommended'}),
  entry({id:'rb-gap-superman-29-45',routeId:'superman-family',phaseId:PH,title:'Superman #29–45',year:'2017–2018',writers:['Peter J. Tomasi','Patrick Gleason'],summary:'The Rebirth Superman series finishes its run, with Clark, Lois and Jon settled in the Hamilton farm. The last issues run a little past the end of Metal.',issues:range('Superman',2016,29,45,2018),priority:'recommended'}),
  entry({id:'rb-gap-action-988-999',routeId:'superman-family',phaseId:PH,title:'Action Comics #988–999',year:'2017–2018',writers:['Dan Jurgens'],summary:'Action Comics continues the Rebirth Superman story up to the anniversary issue #1000, which is covered in the next era.',issues:range('Action Comics',1938,988,999,2018),priority:'recommended'}),
  entry({id:'rb-gap-titans-19-22',routeId:'titans-young-heroes',phaseId:PH,title:'Titans #19–22',year:'2017–2018',writers:['Dan Abnett'],summary:'The Titans series continues in the gap between its two existing ranges.',issues:range('Titans',2016,19,22,2018),priority:'recommended'}),
  entry({id:'rb-gap-aquaman-31-40',routeId:'aquaman-atlantis',phaseId:PH,title:'Aquaman #31–40',year:'2017–2018',writers:['Dan Abnett'],summary:'Arthur’s Rebirth series continues between the existing ranges.',issues:range('Aquaman',2016,31,40,2018),priority:'recommended'}),
  entry({id:'rb-mister-miracle',routeId:'extra-heroes',phaseId:PH,title:'Mister Miracle #1–12',year:'2017–2018',writers:['Tom King'],artists:['Mitch Gerads'],summary:'A 12-issue maxi-series about Scott Free and Big Barda, set in Jack Kirby’s Fourth World. It is a self-contained story that sits outside regular continuity and is widely counted among the best books of this period.',issues:range('Mister Miracle',2017,1,12,2018),priority:'recommended'}),
  entry({id:'rb-young-animal-doom-patrol',routeId:'extra-heroes',phaseId:'rb-phase-2',title:'Doom Patrol (Young Animal) #1–12',year:'2016–2017',writers:['Gerard Way'],summary:'The first book of the Young Animal imprint, a strange and funny reboot of the Doom Patrol. Read it as a standalone.',issues:range('Doom Patrol',2016,1,12,2017),priority:'optional'}),
  entry({id:'rb-young-animal-shade',routeId:'extra-heroes',phaseId:'rb-phase-2',title:'Shade, the Changing Girl #1–12',year:'2016–2017',writers:['Cecil Castellucci'],summary:'A young Young Animal series about an alien poet who borrows a teenage girl’s body. Standalone reading.',issues:range('Shade, the Changing Girl',2016,1,12,2017),priority:'optional'}),
  entry({id:'rb-young-animal-mother-panic',routeId:'extra-heroes',phaseId:'rb-phase-2',title:'Mother Panic #1–12',year:'2016–2017',writers:['Jody Houser'],summary:'A Gotham vigilante story from the Young Animal imprint, separate from the Batman books.',issues:range('Mother Panic',2016,1,12,2017),priority:'optional'}),
  entry({id:'rb-young-animal-cave-carson',routeId:'extra-heroes',phaseId:'rb-phase-2',title:'Cave Carson Has a Cybernetic Eye #1–12',year:'2016–2017',writers:['Gerard Way','Jon Rivera'],summary:'An offbeat adventure series from the Young Animal imprint. Standalone reading.',issues:range('Cave Carson Has a Cybernetic Eye',2016,1,12,2017),priority:'optional'})
];

// New blocks added to the end of each lane (they keep the lane's existing blocks untouched).
export const laneBlocks = {
  'bat-family':[routeBlock({id:'rb-gap-bat',title:'Filling the Metal-era gaps',year:'2017–2018',mode:'parallel',help:'These runs sit between the arcs above. Read them alongside the arcs you already follow.',steps:['rb-gap-batman-33-44','rb-gap-detective-963-981','rb-gap-nightwing-30-45']})],
  'superman-family':[routeBlock({id:'rb-gap-superman',title:'Finishing the Rebirth Superman books',year:'2017–2018',mode:'parallel',steps:['rb-gap-superman-29-45','rb-gap-action-988-999']})],
  'titans-young-heroes':[routeBlock({id:'rb-gap-titans',title:'Titans filler issues',year:'2017–2018',mode:'sequential',steps:['rb-gap-titans-19-22']})],
  'aquaman-atlantis':[routeBlock({id:'rb-gap-aquaman',title:'Aquaman filler issues',year:'2017–2018',mode:'sequential',steps:['rb-gap-aquaman-31-40']})],
  'extra-heroes':[
    routeBlock({id:'rb-extra-young-animal',title:'Young Animal',year:'2016–2017',mode:'parallel',help:'Four weird, optional series that run alongside the main line. Read any or none.',steps:['rb-young-animal-doom-patrol','rb-young-animal-shade','rb-young-animal-mother-panic','rb-young-animal-cave-carson']}),
    routeBlock({id:'rb-extra-mister-miracle',title:'Mister Miracle',year:'2017–2018',mode:'sequential',steps:['rb-mister-miracle']})
  ]
};

export function withGapBlocks(routeData) {
  const blocks = laneBlocks[routeData.id];
  return blocks ? route({ ...routeData, blocks:[...routeData.blocks, ...blocks] }) : routeData;
}
