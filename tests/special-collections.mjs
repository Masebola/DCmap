globalThis.localStorage={getItem(){return null;},setItem(){},removeItem(){}};
globalThis.matchMedia=()=>({matches:false,addEventListener(){}});

const [specials, view, outside] = await Promise.all([
  import('../data/special-collections.js'),
  import('../components/special-collections-view.js'),
  import('../components/outside-roadmap-view.js')
]);

const ids = new Set();
for (const item of specials.SPECIAL_COLLECTIONS) {
  if (ids.has(item.id)) throw new Error(`Duplicate special collection id: ${item.id}`);
  ids.add(item.id);
  if (!specials.SPECIAL_SECTIONS.map(entry => entry.id).includes(item.section)) throw new Error(`Invalid section on ${item.id}`);
  if (!item.group || !item.title || !item.years || !item.summary) throw new Error(`Missing metadata on ${item.id}`);
  if (!Array.isArray(item.issues) || !item.issues.length) throw new Error(`No issues on ${item.id}`);
  const issueIds = item.issues.map(issue => issue.id);
  if (new Set(issueIds).size !== issueIds.length) throw new Error(`Duplicate issue inside ${item.id}`);
}

// Publisher shelves: volumes must cover exactly the flat issue list, with unique ids.
const allIssueOwner = new Map();
for (const item of specials.PUBLISHER_WORKS) {
  if (!item.volumes?.length) throw new Error(`No volumes on ${item.id}`);
  const fromVolumes = item.volumes.flatMap(volume => volume.issues.map(issue => issue.id));
  if (fromVolumes.length !== item.issues.length || fromVolumes.some((id, index) => id !== item.issues[index].id)) throw new Error(`Volumes do not match the issue list on ${item.id}`);
  item.issues.forEach(issue => {
    if (allIssueOwner.has(issue.id) && allIssueOwner.get(issue.id) !== item.id) throw new Error(`Issue ${issue.id} shared by ${allIssueOwner.get(issue.id)} and ${item.id}`);
    allIssueOwner.set(issue.id, item.id);
  });
}
for (const section of specials.SPECIAL_SECTIONS.filter(entry => entry.hub === 'publishers').map(entry => entry.id)) {
  const html = view.renderSpecialCollections(section);
  if (!html.includes('Indie & Other Publishers')) throw new Error(`${section} shelf hero missing.`);
}
view.setSpecialFilter('search','Sandman');
const sandman = view.renderSpecialCollections('vertigo');
if (!sandman.includes('The Sandman')) throw new Error('Vertigo search did not find Sandman.');
view.resetSpecialFilters();
view.toggleSpecialInline('vtg-sandman');
const sandmanOpen = view.renderSpecialCollections('vertigo');
if (!sandmanOpen.includes('mark-special-volume') || !sandmanOpen.includes('toggle-special-volume')) throw new Error('Volume controls missing.');
view.toggleSpecialInline('vtg-sandman');
view.setSpecialFilter('source','suggested');
const suggested = view.renderSpecialCollections('vertigo');
if (!suggested.includes('badge-suggested')) throw new Error('Suggested filter lost its badges.');
view.resetSpecialFilters();

const elseworlds = view.renderSpecialCollections('elseworlds');
const collaborations = view.renderSpecialCollections('collaborations');
if (!elseworlds.includes('Elseworlds / Black Label')) throw new Error('Elseworlds shelf did not render.');
if (!elseworlds.includes('Kingdom Come')) throw new Error('Classic Elseworlds title missing.');
if (!collaborations.includes('DC × Marvel')) throw new Error('DC × Marvel group missing.');
if (!collaborations.includes('Batman/TMNT')) throw new Error('Other-publisher collaboration missing.');

view.renderSpecialCollections('elseworlds');
view.setSpecialFilter('search','Kingdom Come');
const searched = view.renderSpecialCollections('elseworlds');
if (!searched.includes('Kingdom Come') || searched.includes('Superman: Red Son')) throw new Error('Special shelf search filtering failed.');
view.resetSpecialFilters();

outside.setOutsideFilter('era','New 52');
let outsideHtml = outside.renderOutsideRoadmap();
if (!outsideHtml.includes('Red Hood and the Outlaws (2011)')) throw new Error('Outside Roadmap era filter removed matching item.');
if (outsideHtml.includes('Red Hood and the Outlaws (2016)')) throw new Error('Outside Roadmap era filter retained non-matching item.');
outside.setOutsideFilter('search','Futures End');
outsideHtml = outside.renderOutsideRoadmap();
if (!outsideHtml.includes('Futures End') || outsideHtml.includes('Batman Eternal')) throw new Error('Outside Roadmap search filter failed.');
outside.resetOutsideFilters();

console.log(`Validated ${specials.SPECIAL_COLLECTIONS.length} special-shelf works and interactive filters.`);
