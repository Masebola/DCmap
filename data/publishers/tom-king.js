import { work, V, R, L, GN, ONE } from './build.js';

const D = 'DC stories';
const B = 'Batman side stories';
const s = 'tom-king';

export const TOM_KING_WORKS = [
  work({ id:'tk-omega-men', section:s, group:D, title:'The Omega Men', years:'2015–2016', priority:'core', writers:['Tom King'], artists:['Barnaby Bagenda'],
    summary:'A sci-fi war thriller that works completely on its own.', volumes:[V('Complete series','2015',R('The Omega Men',2015,1,12))] }),
  work({ id:'tk-up-in-the-sky', section:s, group:D, title:'Superman: Up in the Sky', years:'2019–2020', priority:'core', writers:['Tom King'], artists:['Andy Kubert'],
    summary:'A heartfelt Superman epic about the search for one missing girl.', volumes:[V('Complete mini','2019',R('Superman: Up in the Sky',2019,1,6))] }),
  work({ id:'tk-woman-of-tomorrow', section:s, group:D, title:'Supergirl: Woman of Tomorrow', years:'2021–2022', priority:'core', writers:['Tom King'], artists:['Bilquis Evely'],
    summary:'A space western with Kara Zor-El. One of DC’s best modern limited series.', volumes:[V('Complete mini','2021',R('Supergirl: Woman of Tomorrow',2021,1,8))] }),
  work({ id:'tk-gotham-year-one', section:s, group:B, title:'Gotham City: Year One', years:'2022', priority:'recommended', writers:['Tom King'], artists:['Phil Hester'],
    summary:'A hardboiled noir set two generations before Batman.', volumes:[V('Complete mini','2022',R('Gotham City: Year One',2022,1,6))], check:'list' }),
  work({ id:'tk-black-canary', section:s, group:D, title:'Black Canary: Best of the Best', years:'2023', priority:'recommended', writers:['Tom King'], artists:['Ryan Sook'],
    summary:'A martial-arts showdown against Lady Shiva.', volumes:[V('Complete mini','2023',R('Black Canary: Best of the Best',2023,1,6))], check:'list' }),
  work({ id:'tk-jenny-sparks', section:s, group:D, title:'Jenny Sparks', years:'2024', priority:'optional', writers:['Tom King'], artists:['Jeff Spokes'],
    summary:'WildStorm’s Spirit of the 20th Century in 2024. Best after a little WildStorm background.', volumes:[V('Complete mini','2024',R('Jenny Sparks',2024,1,7))], check:'list' }),
  work({ id:'tk-batman-catwoman', section:s, group:B, title:'Batman/Catwoman', years:'2020–2022', priority:'recommended', writers:['Tom King'], artists:['Clay Mann'],
    summary:'The Black Label follow-up to King’s Batman run.', volumes:[V('Complete series','2020',R('Batman/Catwoman',2020,1,12))], check:'list' }),
  work({ id:'tk-killing-time', section:s, group:B, title:'Batman: Killing Time and One Bad Day: The Riddler', years:'2022–2023', priority:'optional', writers:['Tom King'],
    summary:'Bite-sized Batman reads.', volumes:[V('Killing Time','2022',R('Batman: Killing Time',2022,1,6)),V('One Bad Day: The Riddler','2023',ONE('Batman: One Bad Day – The Riddler',2023))], check:'list' }),
  work({ id:'tk-heroes-in-crisis', section:s, group:D, title:'Heroes in Crisis', years:'2018–2019', priority:'optional', writers:['Tom King'],
    summary:'A polarising event. Only for completing King’s full DC list.', volumes:[V('Complete series','2018',R('Heroes in Crisis',2018,1,9))], check:'list' }),
  work({ id:'tk-animal-pound', section:s, group:D, title:'Animal Pound', years:'2022', priority:'optional', writers:['Tom King'],
    summary:'A creator-owned animal-prison story.', volumes:[V('Complete mini','2022',R('Animal Pound',2022,1,5))], check:'list' })
];
