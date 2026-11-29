// ===== データ定義ヘルパー（問題データファイルから使う） =====
const UNITS=[], QS=[], QMAP={}, UMAP={};
function _o(o){if(o==null)return{lv:1};if(typeof o==='number')return{lv:o};if(typeof o==='string'||Array.isArray(o)&&typeof o[0]==='string')return{lv:1,f:o};if(Array.isArray(o))return{lv:o[0],f:o[1]};return Object.assign({lv:1},o)}
const C=(q,a,w,e,o)=>Object.assign({t:'c',q,a,w,e},_o(o));
const I=(q,a,e,o)=>Object.assign({t:'i',q,a,e},_o(o));
const M=(q,a,w,e,o)=>Object.assign({t:'m',q,a,w,e},_o(o));
const O=(q,a,e,o)=>Object.assign({t:'o',q,a,e},_o(o));
const N=(q,a,unit,e,o)=>Object.assign({t:'n',q,a,unit,e},_o(o));
const K=(q,a,kw,e,o)=>Object.assign({t:'k',q,a,kw,e},_o(o));
// U(id, 'rika'|'shakai', 分野, 中項目, 単元名, 問題配列)
function U(id,s,cat,grp,title,qs){
  const u={id,s,cat,grp,title,no:+id.replace(/\D/g,''),q:[]};
  UNITS.push(u);UMAP[id]=u;
  qs.forEach((q,i)=>{q.id=id+'-'+(i+1);q.u=id;QS.push(q);QMAP[q.id]=q;u.q.push(q.id)});
}
const FIG={};
// セットで覚える情報を問題に付ける
function S(o){for(const k in o){if(QMAP[k])QMAP[k].s=o[k];else console.warn('S: no question',k)}}
// 問題の上書き修正（IDはそのまま）
function FIX(o){for(const k in o){const q=QMAP[k];if(!q){console.warn('FIX: no question',k);continue}Object.assign(q,o[k])}}
