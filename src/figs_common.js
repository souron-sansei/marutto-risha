// ===== 図の共通部品 =====
const PAL=['#1f5fa8','#c2541b','#1a8f4c','#7a3fa0','#8a6d00','#555'];
const SVG=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Hiragino Sans,Noto Sans JP,sans-serif" font-size="13">${b}</svg>`;
const T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" font-size="${o.s||13}" fill="${o.c||'#222'}" ${o.b?'font-weight="700"':''} ${o.halo?'stroke="#fff" stroke-width="4" paint-order="stroke"':''} ${o.r?`transform="rotate(${o.r} ${x} ${y})"`:''} dominant-baseline="middle">${t}</text>`;
const LN=(x1,y1,x2,y2,o={})=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${o.c||'#222'}" stroke-width="${o.w||1.5}" ${o.d?`stroke-dasharray="${o.d}"`:''} ${o.m?'marker-end="url(#ar)"':''}/>`;
const RC=(x,y,w,h,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx||0}" fill="${o.f||'none'}" stroke="${o.c||'#222'}" stroke-width="${o.w||1.5}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`;
const CI=(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.f||'none'}" stroke="${o.c||'#222'}" stroke-width="${o.w==null?1.5:o.w}" ${o.d?`stroke-dasharray="${o.d}"`:''}/>`;
const PA=(d,o={})=>`<path d="${d}" fill="${o.f||'none'}" stroke="${o.c||'#222'}" stroke-width="${o.w==null?1.5:o.w}" ${o.d?`stroke-dasharray="${o.d}"`:''} ${o.m?'marker-end="url(#ar)"':''} stroke-linejoin="round"/>`;
const ARW=(c='#222')=>`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker></defs>`;
// ラベル（記号の丸）
const LB=(x,y,t,o={})=>`<g><circle cx="${x}" cy="${y}" r="${o.r||11}" fill="${o.f||'#fff'}" stroke="${o.c||'#c2541b'}" stroke-width="2"/>${T(x,y+0.5,t,{s:o.s||13,b:1,c:o.c||'#c2541b'})}</g>`;
// 引き出し線つきラベル
const LL=(x1,y1,x2,y2,t,o={})=>LN(x1,y1,x2,y2,{c:'#777',w:1})+(o.plain?T(x2+(x2>=x1?4:-4),y2,t,{a:x2>=x1?'start':'end',s:o.s||13}):LB(x2+(x2>=x1?12:-12),y2,t));

// 折れ線・散布グラフ
FIG.graph=p=>{
  const W=p.w||380,H=p.h||250,L=52,R=p.r||16,Tp=18,B=40;
  const [x0,x1,xs]=p.x,[y0,y1,ys]=p.y;
  const X=v=>L+(v-x0)/(x1-x0)*(W-L-R),Y=v=>H-B-(v-y0)/(y1-y0)*(H-B-Tp);
  let g=ARW();
  for(let v=x0;v<=x1+1e-9;v+=xs){g+=LN(X(v),Y(y0),X(v),Y(y1),{c:'#e3ddd0',w:1});g+=T(X(v),H-B+14,+v.toFixed(4),{s:11})}
  for(let v=y0;v<=y1+1e-9;v+=ys){g+=LN(X(x0),Y(v),X(x1),Y(v),{c:'#e3ddd0',w:1});g+=T(L-6,Y(v),+v.toFixed(4),{a:'end',s:11})}
  g+=LN(X(x0),Y(y0),X(x1),Y(y0))+LN(X(x0),Y(y0),X(x0),Y(y1));
  g+=T((L+W-R)/2,H-8,p.xl||'',{s:12})+T(14,(Tp+H-B)/2,p.yl||'',{s:12,r:-90});
  (p.s||[]).forEach((s,i)=>{const c=s.c||PAL[i];
    if(s.bar){const bw=s.bw||((W-L-R)/((x1-x0)/xs)*0.55);s.p.forEach(([x,y])=>g+=`<rect x="${X(x)-bw/2}" y="${Y(y)}" width="${bw}" height="${Y(y0)-Y(y)}" fill="${c}" opacity=".75"/>`);return}
    g+=`<polyline points="${s.p.map(([x,y])=>X(x)+','+Y(y)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" ${s.d?'stroke-dasharray="6 4"':''}/>`;
    if(s.dot!==false)s.p.forEach(([x,y])=>g+=CI(X(x),Y(y),3,{f:c,c:c,w:0}));
    if(s.n){const q=s.lp||s.p[s.p.length-1];g+=T(X(q[0])+(s.lx||4),Y(q[1])+(s.ly||-10),s.n,{a:s.la||'end',c,b:1,s:12,halo:1})}
  });
  (p.lab||[]).forEach(([x,y,t])=>g+=LB(X(x),Y(y),t));
  (p.txt||[]).forEach(([x,y,t,o])=>g+=T(X(x),Y(y),t,Object.assign({halo:1,s:12},o||{})));
  return SVG(W,H,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 表
FIG.table=p=>{
  let h='<table>';if(p.h)h+='<tr>'+p.h.map(x=>`<th>${x}</th>`).join('')+'</tr>';
  p.r.forEach(r=>h+='<tr>'+r.map((x,i)=>i===0&&p.rh!==false?`<th>${x}</th>`:`<td>${x}</td>`).join('')+'</tr>');
  return h+'</table>'+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 横棒グラフ
FIG.bars=p=>{
  const n=p.items.length,W=380,H=30+n*30,L=p.L||90,mx=p.max||Math.max(...p.items.map(x=>x[1]));
  let g='';p.items.forEach(([l,v],i)=>{const y=14+i*30;g+=T(L-6,y+10,l,{a:'end',s:12})+`<rect x="${L}" y="${y}" width="${(W-L-60)*v/mx}" height="20" fill="${PAL[0]}" opacity=".8" rx="3"/>`+T(L+(W-L-60)*v/mx+4,y+10,v+(p.unit||''),{a:'start',s:12})});
  return SVG(W,H,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 帯グラフ（100%）
const BANDC=['#1f5fa8','#e08a2e','#2e9a5c','#c94b4b','#8e6bbf','#9a9a9a','#d1b23c'];
FIG.band=p=>{
  const W=400,L=p.L||64,R=10,rh=26,H=18+p.rows.length*(rh+10)+28;
  let g='';
  p.rows.forEach(([lab,vals],i)=>{const y=10+i*(rh+10);let x=L;const tot=vals.reduce((a,b)=>a+b,0);g+=T(L-6,y+rh/2,lab,{a:'end',s:12,b:1});
    vals.forEach((v,k)=>{const w=(W-L-R)*v/tot;g+=`<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${BANDC[k%7]}" stroke="#fff"/>`;if(w>22)g+=T(x+w/2,y+rh/2,Math.round(v),{s:11,c:'#fff',b:1});x+=w})});
  const ly=H-16;let lx=L;p.keys.forEach((k,i)=>{g+=`<rect x="${lx}" y="${ly-6}" width="10" height="10" fill="${BANDC[i%7]}"/>`+T(lx+13,ly,k,{a:'start',s:11});lx+=14+k.length*12+10});
  return SVG(W,H,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 円グラフ
FIG.pie=p=>{
  const W=380,H=220,cx=110,cy=110,r=90,tot=p.d.reduce((a,b)=>a+b[1],0);let a0=-Math.PI/2,g='';
  p.d.forEach(([l,v],i)=>{const a1=a0+v/tot*2*Math.PI;const lg=a1-a0>Math.PI?1:0;
    g+=`<path d="M${cx},${cy} L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)} A${r},${r} 0 ${lg} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)} Z" fill="${BANDC[i%7]}" stroke="#fff"/>`;
    const am=(a0+a1)/2;if(v/tot>0.06)g+=T(cx+r*.62*Math.cos(am),cy+r*.62*Math.sin(am),Math.round(v/tot*100)+'%',{s:11,c:'#fff',b:1});
    g+=`<rect x="230" y="${24+i*22}" width="12" height="12" fill="${BANDC[i%7]}"/>`+T(248,30+i*22,l,{a:'start',s:12});a0=a1});
  return SVG(W,H,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 雨温図
const CL={
  sapporo:['札幌',[-3.2,-2.7,1.1,7.3,13,17,21.1,22.3,18.6,12.1,5.2,-0.9],[108,92,78,55,56,60,91,127,142,110,114,115]],
  niigata:['新潟',[2.8,3.2,6.2,11.3,16.5,20.6,24.6,26.6,22.7,16.7,10.6,5.3],[186,122,112,91,97,128,197,140,155,153,196,226]],
  tokyo:['東京',[5.4,6.1,9.4,14.3,18.8,21.9,25.7,26.9,23.3,18,12.5,7.7],[60,56,117,125,138,168,154,168,210,198,93,58]],
  matsumoto:['松本',[-0.4,0.4,4.4,10.6,16,19.8,23.6,24.7,20.5,13.9,7.7,2.1],[35,43,80,75,100,126,138,92,129,102,55,33]],
  takamatsu:['高松',[5.9,6.3,9.4,14.7,19.8,23.3,27.5,28.6,24.7,19,13.2,8.1],[39,46,82,77,104,153,145,86,148,104,60,46]],
  kochi:['高知',[6.7,8,11.4,15.9,20,23.1,27,27.9,25.4,20.3,14.4,9],[59,107,174,225,280,359,357,284,398,207,128,79]],
  naha:['那覇',[17.3,17.5,19.1,21.5,24.2,27.2,29.1,29,27.9,25.5,22.5,19],[101,115,142,162,231,247,142,240,275,179,119,110]],
};
FIG.climate=p=>{
  const c=CL[p.city];const W=210,H=200,L=34,R=34,Tp=22,B=24;
  const X=i=>L+(i+0.5)*(W-L-R)/12,Yt=v=>Tp+(40-v)/50*(H-Tp-B),Yp=v=>H-B-v/500*(H-Tp-B);
  let g='';
  for(let v=-10;v<=40;v+=10){g+=LN(L,Yt(v),W-R,Yt(v),{c:'#eee',w:1})+T(L-4,Yt(v),v,{a:'end',s:9})}
  for(let v=0;v<=500;v+=100)g+=T(W-R+4,Yp(v),v,{a:'start',s:9});
  c[2].forEach((v,i)=>g+=`<rect x="${X(i)-5}" y="${Yp(v)}" width="10" height="${H-B-Yp(v)}" fill="#5b8fd1"/>`);
  g+=`<polyline points="${c[1].map((v,i)=>X(i)+','+Yt(v)).join(' ')}" fill="none" stroke="#d04a2a" stroke-width="2.2"/>`+c[1].map((v,i)=>CI(X(i),Yt(v),2,{f:'#d04a2a',w:0})).join('');
  g+=LN(L,H-B,W-R,H-B)+LN(L,Tp,L,H-B)+LN(W-R,Tp,W-R,H-B);
  [1,6,12].forEach(m=>g+=T(X(m-1),H-B+10,m,{s:9}));
  g+=T(L-2,Tp-12,'℃',{s:9,a:'end'})+T(W-R+2,Tp-12,'mm',{s:9,a:'start'});
  const tot=c[2].reduce((a,b)=>a+b,0),avg=c[1].reduce((a,b)=>a+b,0)/12;
  g+=T(W/2,10,(p.label?p.label+'　':'')+(p.hide?'':c[0])+`　${avg.toFixed(1)}℃ / ${tot}mm`,{s:10,b:1});
  return SVG(W,H,g);
};
FIG.climates=p=>`<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px">${p.c.map((c,i)=>FIG.climate({city:c,label:p.l?p.l[i]:'',hide:p.hide})).join('')}</div><div class="cap">気温＝折れ線（左目盛り）、降水量＝棒（右目盛り）。1991〜2020年の平年値をもとにした概数。</div>`;
// 人口ピラミッド（形）
FIG.pyramid=p=>{
  const types=p.types||['fuji','tsuri','tsubo'],W=120*types.length,H=170;let g='';
  const f={fuji:i=>48*(1-i/20)+2,tsuri:i=>i<12?40-i*0.4:40-4.8-(i-12)*4.2,tsubo:i=>i<5?24+i*3.5:i<13?41-(i-5)*0.6:36-(i-13)*4.5};
  types.forEach((t,k)=>{const cx=60+k*120;for(let i=0;i<20;i++){const w=Math.max(2,f[t](i));const y=150-i*7;g+=`<rect x="${cx-w}" y="${y-6}" width="${w}" height="6" fill="#5b8fd1"/><rect x="${cx}" y="${y-6}" width="${w*1.04}" height="6" fill="#e07a5f"/>`}
    g+=LB(cx,160+0,p.l?p.l[k]:'ABC'[k],{r:9,s:11})});
  return SVG(W,H+8,g)+'<div class="cap">左：男性　右：女性　下ほど年齢が低い</div>';
};
// 日本地図
FIG.jp=p=>{
  const RG={hokkaido:[1],tohoku:[2,3,4,5,6,7],kanto:[8,9,10,11,12,13,14],chubu:[15,16,17,18,19,20,21,22,23],kinki:[24,25,26,27,28,29,30],chugoku:[31,32,33,34,35],shikoku:[36,37,38,39],kyushu:[40,41,42,43,44,45,46,47]};
  const hl=p.hl||{},fill=p.fill||{},lab=p.lab||{};
  let vb=[175,5,490,445],inset=!p.region;
  if(p.region){const ids=typeof p.region==='string'?RG[p.region]:p.region;let b=[1e9,1e9,-1e9,-1e9];
    ids.filter(i=>i!==47).forEach(i=>{const q=JPMAP[i].b;b=[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])]});
    const pad=Math.max(b[2]-b[0],b[3]-b[1])*0.12+4;vb=[b[0]-pad,b[1]-pad,b[2]-b[0]+2*pad,b[3]-b[1]+2*pad];}
  const sw=vb[2]/490;
  let g=`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#eaf3fb"/>`;
  for(let i=1;i<=46;i++){const c=fill[i]||(hl[i]!=null?'#f2b8a0':'#fbf8f1');g+=`<path d="${JPMAP[i].d}" fill="${c}" stroke="#7d7466" stroke-width="${0.6*sw}"/>`}
  const tx=(x,y,t,s)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="${s}" font-weight="800" fill="#b03a12" stroke="#fff" stroke-width="${s/4}" paint-order="stroke">${t}</text>`;
  for(const k in hl){if(+k===47)continue;const c=JPMAP[k].c;if(hl[k])g+=tx(c[0],c[1],hl[k],14*sw*1.4)}
  for(const k in lab){const [x,y,t]=lab[k];g+=tx(x,y,t,13*sw*1.3)}
  if(p.pts)p.pts.forEach(([x,y,t])=>g+=`<circle cx="${x}" cy="${y}" r="${3*sw}" fill="#b03a12"/>`+tx(x+9*sw,y-8*sw,t,12*sw*1.3));
  if(inset){const okc=fill[47]||(hl[47]!=null?'#f2b8a0':'#fbf8f1');
    g+=`<rect x="190" y="18" width="80" height="80" fill="#eaf3fb" stroke="#7d7466" stroke-width=".8"/><g transform="translate(-170,-1365) scale(2.5)"><path d="${JPMAP[47].d}" fill="${okc}" stroke="#7d7466" stroke-width=".3"/></g>`;
    if(hl[47])g+=tx(235,60,hl[47],15);}
  const cid='c'+Math.random().toString(36).slice(2,8);
  return `<svg viewBox="${vb.join(" ")}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><clipPath id="${cid}"><rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}"/></clipPath><g clip-path="url(#${cid})">${g}</g></svg>`+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
