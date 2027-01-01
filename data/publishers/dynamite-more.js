import { work, V, R, L, GN, A, ONE, mini, chunk } from './build.js';

const P = 'The Pulp Revival: 2000s';
const E = 'The Expansion: 2010s';
const M = 'The Modern Era: 2020–Now';
const s = 'dynamite';

export const DYNAMITE_MORE = [
  work({ id:'dyn-die-namite', section:s, group:M, title:'Die!Namite (and Lives! and Never Dies)', years:'2020–2022', priority:'optional', check:'list', writers:['Declan Shalvey','Fred Van Lente'],
    summary:'Reading order: Die!Namite #1–4, Our Bloody Valentine, Die!Namite #5, then Lives!, then Never Dies.',
    volumes:[V('Die!Namite #1–4','2020',R('Die!Namite',2020,1,4)),V('Our Bloody Valentine','2021',ONE('Die!Namite: Our Bloody Valentine',2021)),V('Die!Namite #5','2020',R('Die!Namite',2020,5,5)),V('Lives!','2021',R('Die!Namite Lives!',2021,1,5)),V('Never Dies','2022',R('Die!Namite Never Dies',2022,1,5))] }),
  work({ id:'dyn-jennifer-blood', section:s, group:E, title:'Jennifer Blood', years:'2011–2024', priority:'optional', check:'list', writers:['Garth Ennis','Al Ewing','Michael Carroll','Steven Grant','Fred Van Lente'],
    summary:'A suburban mom who is also a vigilante. Read the first series, then First Blood, Born Again, and the 2021 relaunch.',
    volumes:[V('Volume 1 #1–36','2011',...chunk('Jennifer Blood',2011,1,36,12).flatMap(v => v.issues)),V('First Blood','2012',R('Jennifer Blood: First Blood',2012,1,6)),V('Born Again','2014',R('Jennifer Blood: Born Again',2014,1,5)),V('2021 relaunch','2021',R('Jennifer Blood',2021,1,10)),V('The Ninjettes','2021',R('Jennifer Blood: The Ninjettes',2021,1,5))] }),
  mini(s,'dyn-red-rising',E,'Red Rising: Sons of Ares','2017–2023',['Pierce Brown','Rik Hoskin'],'A prequel to the Red Rising novels, in three six-issue volumes.','Red Rising: Sons of Ares',2017,1,18,{ priority:'optional' }),
  work({ id:'dyn-doc-savage', section:s, group:E, title:'Doc Savage (2013)', years:'2013–2017', priority:'optional', check:'list', writers:['Chris Roberson'], summary:'The 2013 series, then its follow-ups The Spider’s Web and Ring of Fire.',
    volumes:[V('Doc Savage','2013',R('Doc Savage',2013,1,8),A('Doc Savage',2013,[1])),V('The Spider’s Web','2015',R('Doc Savage: The Spider’s Web',2015,1,5)),V('Ring of Fire','2017',R('Doc Savage: Ring of Fire',2017,1,4))] }),
  work({ id:'dyn-zorro', section:s, group:P, title:'Zorro (Matt Wagner)', years:'2008–2012', priority:'recommended', check:'list', writers:['Matt Wagner'], artists:['Francesco Francavilla'], summary:'A fresh take on Zorro’s origin, with a follow-up series.',
    volumes:[V('Zorro','2008',R('Zorro',2008,1,20)),V('Zorro Rides Again','2011',R('Zorro Rides Again',2011,1,12))] }),
  work({ id:'dyn-lord-of-the-jungle', section:s, group:E, title:'Lord of the Jungle (Tarzan)', years:'2012–2023', priority:'optional', check:'list', writers:['Arvid Nelson','Dan Jurgens'], summary:'Nelson’s 2012 run and Jurgens’ tight six-issue reboot.',
    volumes:[V('2012 series','2012',R('Lord of the Jungle',2012,1,15)),V('2022 reboot','2022',R('Lord of the Jungle',2022,1,6))] }),
  work({ id:'dyn-game-of-thrones', section:s, group:E, title:'A Game of Thrones and A Clash of Kings', years:'2011–2021', priority:'optional', check:'list', writers:['Daniel Abraham','Landry Q. Walker'], summary:'Comic adaptations that follow the novels closely.',
    volumes:[V('A Game of Thrones','2011',R('A Game of Thrones',2011,1,24)),V('A Clash of Kings Part I','2017',R('A Clash of Kings',2017,1,16)),V('A Clash of Kings Part II','2019',R('A Clash of Kings',2019,1,16))] }),
  work({ id:'dyn-flash-gordon', section:s, group:E, title:'Flash Gordon (Jeff Parker)', years:'2014–2015', priority:'optional', check:'list', writers:['Jeff Parker'], summary:'Kings Watch, then Flash Gordon. The modern Mad Cave ongoing is not tracked here.',
    volumes:[V('Kings Watch','2013',R('Kings Watch',2013,1,5)),V('Flash Gordon','2014',R('Flash Gordon',2014,1,8))] }),
  work({ id:'dyn-vampirella-priest', section:s, group:M, title:'Vampirella (Christopher Priest era)', years:'2019–2021', priority:'recommended', check:'list', writers:['Christopher Priest'], summary:'The best modern jump-on for Vampirella, written by Christopher Priest with art by Ergün Gündüz.',
    volumes:[V('Volume 5 #0–25','2019',R('Vampirella',2019,0,25)),V('Sacred Six','2021',R('Vampirella: The Sacred Six',2021,1,12))] }),
  work({ id:'dyn-red-sonja-more', section:s, group:M, title:'Red Sonja: more essential runs', years:'2016–2025', priority:'optional', check:'list', summary:'Mark Russell’s run and Killing Red Sonja, plus Immortal Red Sonja and Unbreakable. Gail Simone’s run and the 2005 series are already on this shelf.',
    volumes:[V('Mark Russell run #1–28','2019',R('Red Sonja',2019,1,28)),V('Killing Red Sonja','2020',R('Killing Red Sonja',2020,1,5)),V('Immortal Red Sonja','2022',R('Immortal Red Sonja',2022,1,10)),V('Unbreakable','2023',R('Red Sonja: Unbreakable',2023,1,5))] }),
  work({ id:'dyn-thundercats', section:s, group:M, title:'ThunderCats (2024 reboot line)', years:'2024–now', priority:'optional', check:'list', ongoing:true, writers:['Declan Shalvey','Ed Brisson'],
    summary:'The first era of the reboot, read in the order your list gives. The 2026 SilverHawks event has no firm counts in your list, so it is not tracked.',
    volumes:[V('ThunderCats #1–5','2024',R('ThunderCats',2024,1,5)),V('Cheetara','2024',R('ThunderCats: Cheetara',2024,1,5)),V('ThunderCats #6–10','2024',R('ThunderCats',2024,6,10)),V('Apex','2025',ONE('ThunderCats: Apex',2025)),V('ThunderCats #11–15','2025',R('ThunderCats',2024,11,15)),V('Lost','2025',R('ThunderCats: Lost',2025,1,10)),V('ThunderCats #16–25','2025',R('ThunderCats',2024,16,25))] })
];
