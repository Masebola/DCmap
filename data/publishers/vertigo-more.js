import { work, V, R, L, GN, mini } from './build.js';

const F = 'The Foundation: 1980s–1990s';
const G = 'The Golden Age Expansion: 2000s–2010s';
const T = 'The Twilight Years: 2010s–2020';
const s = 'vertigo';

export const VERTIGO_MORE = [
  mini(s,'vtg-sheriff-of-babylon',G,'The Sheriff of Babylon','2015–2016',['Tom King'],'An Iraq War murder mystery drawn from King’s CIA experience, with art by Mitch Gerads.','The Sheriff of Babylon',2015,1,12,{ priority:'core' }),
  mini(s,'vtg-madame-xanadu',G,'Madame Xanadu','2008–2011',['Matt Wagner'],'A centuries-spanning occult fantasy with art by Amy Reeder.','Madame Xanadu',2008,1,29,{ priority:'recommended' }),
  mini(s,'vtg-punk-rock-jesus',T,'Punk Rock Jesus','2012–2013',['Sean Murphy'],'A razor-sharp media satire in black and white.','Punk Rock Jesus',2012,1,6,{ priority:'recommended' }),
  mini(s,'vtg-american-carnage',T,'American Carnage','2019',['Bryan Hill'],'Undercover crime noir from Vertigo’s late era.','American Carnage',2019,1,9,{ priority:'optional' }),
  mini(s,'vtg-unknown-soldier',G,'Unknown Soldier','2008–2010',['Joshua Dysart'],'An intense modern war drama set in Uganda.','Unknown Soldier',2008,1,25,{ priority:'recommended' }),
  work({ id:'vtg-human-target-milligan', section:s, group:G, title:'Human Target (Peter Milligan)', years:'1999–2005', priority:'optional', check:'list', writers:['Peter Milligan'],
    summary:'A gritty identity-crisis thriller. Tom King’s later version is on your DC Black Label shelf.', volumes:[V('Mini','1999',R('Human Target',1999,1,4)),V('Ongoing','2003',R('Human Target',2003,1,21))] }),
  work({ id:'vtg-orbiter', section:s, group:G, title:'Orbiter', years:'2003', priority:'optional', format:'Graphic novel', check:'list', writers:['Warren Ellis'], artists:['Colleen Doran'],
    summary:'An optimistic hard-sci-fi mystery about a lost space shuttle returning changed. Pairs with WildStorm’s Ocean.', volumes:[V('Graphic novel','2003',GN('Orbiter',2003))] }),
  work({ id:'vtg-the-originals', section:s, group:G, title:'The Originals', years:'2004', priority:'optional', format:'Graphic novel', check:'list', writers:['Dave Gibbons'],
    summary:'A coming-of-age story about Mods and Rockers on hover scooters, written and drawn by Dave Gibbons.', volumes:[V('Graphic novel','2004',GN('The Originals',2004))] }),
  mini(s,'vtg-django-unchained',T,'Django Unchained','2015',['Quentin Tarantino'],'The comic adaptation of Tarantino’s screenplay. The sequel Django/Zorro is on your Dynamite shelf.','Django Unchained',2015,1,7,{ priority:'optional' }),
  mini(s,'vtg-fairest',G,'Fairest','2012–2015',['Bill Willingham'],'A Fables spin-off about the women of Fabletown.','Fairest',2012,1,33,{ priority:'optional' })
];
