import { issue } from '../shared/helpers.js';

// Helpers for the Vertigo / Image / Dynamite shelves.
// Every issue is stored with its own series title and volume year, so ids never clash
// when a title restarts at #1 or changes name part-way through.

export const PUBLISHERS = { vertigo:'Vertigo', image:'Image', dynamite:'Dynamite' };

export const R = (series, volumeYear, from, to, kind = 'issue') =>
  Array.from({ length:to - from + 1 }, (_, index) => issue(series, volumeYear, from + index, null, { kind }));

export const L = (series, volumeYear, numbers, kind = 'issue') =>
  numbers.map(number => issue(series, volumeYear, number, null, { kind }));

export const GN = (series, volumeYear) => [issue(series, volumeYear, 'GN', null, { kind:'graphic-novel' })];

export const V = (title, years, ...parts) => ({ title, years:years || '', issues:parts.flat() });

// Split one numbered run into evenly sized volumes. `label(a, b)` names each volume.
export function chunk(series, volumeYear, from, to, size, label = (a, b) => `Issues #${a}–${b}`, years = '') {
  const out = [];
  for (let start = from; start <= to; start += size) {
    const end = Math.min(to, start + size - 1);
    out.push(V(label(start, end), years, R(series, volumeYear, start, end)));
  }
  return out;
}

export function work(spec) {
  const seen = new Set();
  const volumes = spec.volumes.map((volume, index) => {
    const issues = volume.issues.filter(item => !seen.has(item.id) && seen.add(item.id));
    return { id:`${spec.id}-v${index + 1}`, title:volume.title, years:volume.years, issues };
  }).filter(volume => volume.issues.length);
  const check = spec.check
    ? 'The final issue numbers for this title come from memory, not a publisher listing, so give them a quick check before you rely on them.'
    : '';
  return {
    priority:'recommended', writers:[], artists:[], source:'user', ongoing:false,
    format:'Comic', partner:PUBLISHERS[spec.section],
    ...spec,
    note:[spec.note, check].filter(Boolean).join(' '),
    volumes,
    issues:volumes.flatMap(volume => volume.issues)
  };
}
