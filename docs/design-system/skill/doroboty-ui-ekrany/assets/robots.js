// Rodzina robotów DoRoboty.ai: siatki 12x12. Znaki: b=kolor kategorii, d=wizjer #1C1F24, y=żółte oczy #FFC72C, w=jasny #EDEAE3, .=puste.
// Render: SVG z <rect> 1x1, shape-rendering: crispEdges. Robot neutralny = sylwetka A w #EDEAE3 (stany puste, błędy).
const G = {
 A:[".....y......",".....w......","..bbbbbbbb..",".bbbbbbbbbb.",".bddddddddb.",".bddyddyddb.",".bddddddddb.",".bbbbbbbbbb.","..bbbbbbbb..",".bbbbbbbbbb.",".bb.bbbb.bb.",".bb......bb."],
 B:["............","..bbbbbbbb..",".bbbbbbbbbb.","wbbddddddbbw","wbbdyddydbbw","wbbddddddbbw","wbbdddyydbbw",".bbbbbbbbbb.","..bbbbbbbb..",".bbbbbbbbbb.",".bb......bb.",".bb......bb."],
 C:[".....yyyy...",".....y......",".....w......","..bbbbbbbb..",".bbbbbbbbbb.",".bbbddddbbb.",".bbddyyddbb.",".bbbddddbbb.",".bbbbbbbbbb.","..bbbbbbbb..","...bb..bb...","...bb..bb..."]};
const CAT = {
 build:{n:'Build', c:'#7CC8FF', r:'A'},
 apply:{n:'Apply', c:'#FF8A6B', r:'B'},
 lead: {n:'Lead',  c:'#6EE0B0', r:'C'}};
function rob(r, c, cls = '') {
  const m = {b:c, d:'#1C1F24', y:'#FFC72C', w:'#EDEAE3'}; let o = '';
  G[r].forEach((row, y) => { for (let x = 0; x < row.length; x++) if (m[row[x]]) o += `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${m[row[x]]}"/>`; });
  return `<svg class="${cls}" viewBox="0 0 12 12" aria-hidden="true">${o}</svg>`;
}
