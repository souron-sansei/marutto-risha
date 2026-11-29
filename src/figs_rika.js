// ===== 理科の図 =====
// 種子（左：インゲンマメ A幼芽 B胚じく C幼根 D子葉 ／右：カキ E胚乳 F子葉）
FIG.seed=()=>{
  let g='<g transform="translate(22,0)">';
  g+=`<path d="M40,60 C40,20 110,10 150,30 C185,48 190,95 160,125 C130,150 60,150 45,115 C38,100 40,80 40,60Z" fill="#f7e6b5" stroke="#8a6d2a" stroke-width="2"/>`;
  g+=`<path d="M58,70 C70,55 95,50 120,60 C150,72 160,100 140,120 C115,138 72,130 60,105" fill="none" stroke="#c9a85a" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  g+=PA('M52,62 q-8,-8 -2,-16 q8,4 6,14',{f:'#9ccf7a',c:'#4d7d2a',w:1.2})+PA('M52,62 q8,-10 14,-10 q-2,10 -12,12',{f:'#9ccf7a',c:'#4d7d2a',w:1.2});
  g+=PA('M53,62 L52,88',{c:'#4d7d2a',w:4})+PA('M52,88 Q50,100 46,108',{c:'#8a6d2a',w:4});
  g+=LL(48,50,14,30,'A')+LL(54,76,14,76,'B')+LL(47,105,14,120,'C')+LL(120,95,180,140,'D');
  g+=T(105,170,'インゲンマメ（たてに切った図）',{s:12})+'</g>';
  g+=`<ellipse cx="290" cy="85" rx="62" ry="72" fill="#fff8e8" stroke="#8a6d2a" stroke-width="2"/>`;
  g+=`<path d="M290,30 C300,55 300,90 290,118 C280,90 280,55 290,30Z" fill="#d8eec6" stroke="#4d7d2a" stroke-width="1.2"/>`+LN(290,118,290,140,{c:'#4d7d2a',w:3});
  g+=LL(325,60,375,40,'E')+LL(293,60,375,100,'F');
  g+=T(290,170,'カキ（たてに切った図）',{s:12});
  return SVG(420,180,g);
};
// 茎の断面（ア・イ）、維管束 A内側 B外側
FIG.stem=()=>{
  let g='<g transform="translate(0,14)">';g+=CI(90,90,70,{f:'#eef7e6',c:'#4d7d2a',w:2})+CI(90,90,44,{c:'#888',w:1,d:'4 3'});
  for(let k=0;k<10;k++){const a=k/10*2*Math.PI,x=90+44*Math.cos(a),y=90+44*Math.sin(a);
    g+=`<g transform="rotate(${a*180/Math.PI+90} ${x} ${y})"><ellipse cx="${x}" cy="${y-5}" rx="7" ry="5" fill="#f3a7a0"/><ellipse cx="${x}" cy="${y+5}" rx="7" ry="5" fill="#8fb9e8"/></g>`}
  g+=LL(90+44,90-5+2,215,40,'A')+LL(90+44+6,96,215,110,'B');
  g+=LL(90,90-44,40,8,'C');
  g+=CI(300,90,70,{f:'#eef7e6',c:'#4d7d2a',w:2});
  [[270,60],[320,55],[300,90],[255,105],[340,100],[290,130],[325,135],[275,30],[340,70],[258,75],[300,40],[310,115]].forEach(([x,y])=>g+=`<ellipse cx="${x}" cy="${y-3}" rx="5" ry="3.5" fill="#f3a7a0"/><ellipse cx="${x}" cy="${y+3}" rx="5" ry="3.5" fill="#8fb9e8"/>`);
  g+=T(90,175,'ア',{b:1,s:15})+T(300,175,'イ',{b:1,s:15})+'</g>';
  return SVG(400,200,g)+'<div class="cap">青：維管束の中心側　赤：維管束の外側　点線：Cの部分</div>';
};
// ふ入りの葉（A緑・光あり B白・光あり C緑・おおい D白・おおい）
FIG.fuiri=()=>{
  let g=`<path d="M30,100 C60,20 280,10 360,100 C280,190 60,180 30,100Z" fill="#f4f4ee" stroke="#4d7d2a" stroke-width="2"/>`;
  g+=`<path d="M60,100 C90,45 260,40 325,100 C260,160 90,155 60,100Z" fill="#7cc35b"/>`;
  g+=RC(170,10,70,175,{f:'rgba(150,150,160,.55)',c:'#666',w:1.5});
  g+=T(205,24,'アルミはく',{s:11,halo:1});
  g+=LB(110,100,'A')+LB(45,100,'B')+LB(205,100,'C')+LB(205,160,'D');
  return SVG(400,195,g)+'<div class="cap">白い部分＝ふ（葉緑体がない）　灰色の帯＝アルミはくでおおった部分</div>';
};
// 花のつくり（A柱頭 Bやく Cはいしゅ D子房 E花びら Fがく）
FIG.flower=()=>{
  let g='<g transform="translate(22,0)">';
  g+=PA('M120,190 L120,165',{c:'#4d7d2a',w:5});
  g+=PA('M120,165 Q70,160 55,175',{f:'none',c:'#4d7d2a',w:6})+PA('M120,165 Q170,160 185,175',{c:'#4d7d2a',w:6});
  g+=PA('M110,160 Q50,140 40,70 Q80,95 112,150',{f:'#ffe27a',c:'#b39200',w:1.2})+PA('M130,160 Q190,140 200,70 Q160,95 128,150',{f:'#ffe27a',c:'#b39200',w:1.2});
  g+=`<path d="M108,160 C100,140 104,118 116,110 L116,60 L124,60 L124,110 C136,118 140,140 132,160Z" fill="#cfe9b8" stroke="#4d7d2a" stroke-width="1.5"/>`;
  g+=`<ellipse cx="120" cy="56" rx="9" ry="5" fill="#9ccf7a" stroke="#4d7d2a"/>`;
  g+=CI(114,135,4,{f:'#fff',c:'#4d7d2a',w:1})+CI(126,135,4,{f:'#fff',c:'#4d7d2a',w:1})+CI(120,147,4,{f:'#fff',c:'#4d7d2a',w:1});
  g+=PA('M100,158 L92,90',{c:'#b38a00',w:2})+`<ellipse cx="91" cy="84" rx="5" ry="8" fill="#e8a800"/>`+PA('M140,158 L148,90',{c:'#b38a00',w:2})+`<ellipse cx="149" cy="84" rx="5" ry="8" fill="#e8a800"/>`;
  g+=LL(126,55,230,30,'A')+LL(154,84,230,70,'B')+LL(126,137,230,120,'C')+LL(134,152,230,155,'D')+LL(45,80,14,60,'E')+LL(60,174,14,180,'F')+'</g>';
  return SVG(290,200,g);
};
// こん虫（上から A頭 Bむね Cはら）
FIG.insect=()=>{
  let g='';
  g+=`<ellipse cx="120" cy="45" rx="16" ry="14" fill="#c9b18a" stroke="#5a4320"/>`;
  g+=PA('M112,34 Q100,10 88,6',{c:'#5a4320'})+PA('M128,34 Q140,10 152,6',{c:'#5a4320'});
  g+=`<ellipse cx="120" cy="88" rx="20" ry="26" fill="#b89a6a" stroke="#5a4320"/>`;
  g+=`<ellipse cx="120" cy="165" rx="20" ry="50" fill="#d8c29d" stroke="#5a4320"/>`;
  for(let y=130;y<=205;y+=13)g+=LN(102,y,138,y,{c:'#8a7350',w:1});
  [[75,70],[88,90],[100,108]].forEach(([dy,..._],i)=>{});
  [[104,74,70,60,62,40],[102,90,64,96,52,110],[106,106,76,128,70,150]].forEach(([x1,y1,x2,y2,x3,y3])=>{g+=PA(`M${x1},${y1} L${x2},${y2} L${x3},${y3}`,{c:'#5a4320',w:2.2})+PA(`M${240-x1},${y1} L${240-x2},${y2} L${240-x3},${y3}`,{c:'#5a4320',w:2.2})});
  g+=LL(136,45,200,40,'A')+LL(140,90,200,95,'B')+LL(140,170,200,175,'C');
  return SVG(240,225,g);
};
// メダカ（ア・イ）
FIG.medaka=()=>{
  const fish=(oy,male,lab)=>{let g=`<path d="M40,${oy} C80,${oy-28} 200,${oy-26} 250,${oy-6} L300,${oy-22} L300,${oy+22} L250,${oy+6} C200,${oy+(male?26:36)} 80,${oy+28} 40,${oy}Z" fill="#f3d9a6" stroke="#7a5a2a" stroke-width="1.5"/>`;
    g+=CI(62,oy-4,5,{f:'#333',w:0});
    g+=male?`<path d="M205,${oy-22} L222,${oy-40} L232,${oy-36} L228,${oy-30} L240,${oy-30} L238,${oy-16}Z" fill="#e8c27e" stroke="#7a5a2a"/>`:`<path d="M210,${oy-21} L228,${oy-38} L238,${oy-18}Z" fill="#e8c27e" stroke="#7a5a2a"/>`;
    g+=male?`<path d="M150,${oy+22} L165,${oy+44} L245,${oy+40} L240,${oy+10}Z" fill="#e8c27e" stroke="#7a5a2a"/>`:`<path d="M170,${oy+26} L178,${oy+44} L232,${oy+40} L240,${oy+12}Z" fill="#e8c27e" stroke="#7a5a2a"/>`;
    return g+T(18,oy,lab,{b:1,s:16})};
  return SVG(320,230,fish(60,true,'ア')+fish(165,false,'イ'))+'<div class="cap">上がせびれ、下（腹側の後ろ）がしりびれ</div>';
};
// けんび鏡（A接眼レンズ Bレボルバー C対物レンズ Dステージ E反射鏡 F調節ねじ）
FIG.scope=()=>{
  let g='';
  g+=PA('M60,250 L190,250 L180,230 L70,230Z',{f:'#ddd'});
  g+=PA('M150,230 L150,130 Q150,95 120,80',{c:'#555',w:10});
  g+=RC(78,30,24,55,{f:'#cfd8e3'})+RC(74,22,32,10,{f:'#9fb0c4'});
  g+=PA('M70,92 L110,92 L104,104 L76,104Z',{f:'#9fb0c4'});
  g+=RC(78,104,10,22,{f:'#cfd8e3'})+RC(94,104,10,16,{f:'#cfd8e3'});
  g+=RC(45,140,120,8,{f:'#888'});
  g+=`<ellipse cx="95" cy="200" rx="18" ry="7" fill="#e6eef8" stroke="#222" stroke-width="1.5"/>`+LN(95,207,120,222);
  g+=CI(160,160,11,{f:'#bbb'});
  g+=LL(78,40,20,30,'A')+LL(72,98,20,80,'B')+LL(82,120,20,125,'C')+LL(48,144,20,160,'D')+LL(80,200,20,205,'E')+LL(170,160,215,160,'F');
  return SVG(240,260,g);
};
// 心臓（正面から見た図）A右心房 B右心室 C左心房 D左心室 a大動脈 b肺動脈 c肺静脈 d大静脈
FIG.heart=()=>{
  let g=ARW('#c33');
  g+=RC(60,70,90,60,{f:'#cfe0f5',rx:10})+RC(160,70,90,60,{f:'#f6cfcf',rx:10});
  g+=RC(60,135,90,85,{f:'#cfe0f5',rx:12})+RC(160,135,90,85,{f:'#f6cfcf',rx:12,w:5});
  g+=T(105,100,'A',{b:1,s:18})+T(105,178,'B',{b:1,s:18})+T(205,100,'C',{b:1,s:18})+T(205,178,'D',{b:1,s:18});
  g+=RC(70,20,18,50,{f:'#cfe0f5'})+T(56,30,'d',{b:1,s:15});
  g+=RC(118,20,18,115,{f:'#cfe0f5'})+T(146,24,'b',{b:1,s:15});
  g+=PA('M190,70 L190,10 L235,10',{c:'#a33',w:14})+T(250,10,'a',{b:1,s:15});
  g+=RC(255,82,45,16,{f:'#f6cfcf'})+T(312,90,'c',{b:1,s:15});
  g+=T(155,240,'（自分と向かい合った人の心臓を正面から見た図）',{s:11});
  return SVG(330,250,g);
};
// 血液の循環（a肺動脈 b肺静脈 c大動脈 d大静脈 e小腸へ f門脈 gじん臓へ hじん臓から）
FIG.circ=()=>{
  let g=ARW('#333');
  const box=(x,y,w,h,t,f)=>RC(x,y,w,h,{f,rx:8})+T(x+w/2,y+h/2,t,{b:1});
  g+=box(150,10,100,36,'肺','#e8f1fb')+box(150,90,100,44,'心臓','#fbe3e3')+box(150,175,100,30,'全身','#f3f0e6')+box(205,230,80,30,'小腸','#f3f0e6')+box(95,230,80,30,'肝臓','#f3f0e6')+box(150,290,100,30,'じん臓','#f3f0e6');
  g+=PA('M170,90 L170,46',{m:1})+T(160,68,'a',{b:1,a:'end'});
  g+=PA('M230,46 L230,90',{m:1})+T(240,68,'b',{b:1,a:'start'});
  g+=PA('M250,120 L330,120 L330,305 L250,305',{m:1})+T(340,140,'c',{b:1,a:'start'});
  g+=PA('M330,190 L250,190',{m:1})+PA('M330,245 L285,245',{m:1})+T(310,238,'e',{b:1});
  g+=PA('M150,305 L60,305 L60,112 L150,112',{m:1})+T(50,140,'d',{b:1,a:'end'});
  g+=PA('M150,190 L60,190',{m:1})+PA('M205,245 L175,245',{m:1})+T(190,236,'f',{b:1});
  g+=PA('M95,245 L60,245',{m:1});
  g+=T(300,296,'g',{b:1})+T(100,296,'h',{b:1});
  return SVG(380,330,g)+'<div class="cap">矢印は血液の流れる向き。cから枝分かれした血管でe・gへ、全身・小腸・じん臓からの血液はdにもどる。</div>';
};
// 川の曲がり（上から見た図と断面）
FIG.river=()=>{
  let g=ARW('#1f5fa8');
  g+=PA('M20,40 C150,40 200,60 220,110 C240,160 290,170 360,170',{c:'#8fb9e8',w:46});
  g+=PA('M30,40 C150,40 200,60 220,110 C240,160 290,170 350,170',{c:'#1f5fa8',w:1.5,m:1,d:'6 4'});
  g+=LB(232,72,'A')+LB(190,118,'B');g+=LN(170,128,265,60,{c:'#c2541b',w:1.5,d:'4 3'})+T(160,136,'X',{b:1,c:'#c2541b'})+T(275,55,'Y',{b:1,c:'#c2541b'});
  g+=T(80,200,'XYでの川の断面',{s:12});
  g+=PA('M200,205 L215,205 Q260,215 300,250 L330,205 L345,205',{c:'#7a5a2a',w:2})+PA('M215,205 L330,205',{c:'#8fb9e8',w:1});
  g+=T(205,222,'X',{b:1})+T(345,222,'Y',{b:1});
  return SVG(380,260,g);
};
// 地層の柱状図 sites:[{n,e(標高),L:[[種類,厚さm]...上から]}]
FIG.strata=p=>{
  const sc=p.sc||6,top=Math.max(...p.sites.map(s=>s.e)),W=90+p.sites.length*95;
  const pat={'れき':'url(#pr)','砂':'url(#ps)','どろ':'url(#pm)','火山灰':'url(#pv)','石灰岩':'url(#pl)'};
  let g=`<defs><pattern id="pr" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#f1e3c8"/><circle cx="4" cy="4" r="3" fill="none" stroke="#7a5a2a"/><circle cx="10" cy="10" r="2" fill="none" stroke="#7a5a2a"/></pattern>
  <pattern id="ps" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#f6eed6"/><circle cx="2" cy="2" r=".9" fill="#7a5a2a"/></pattern>
  <pattern id="pm" width="10" height="5" patternUnits="userSpaceOnUse"><rect width="10" height="5" fill="#e3dccd"/><line x1="0" y1="2.5" x2="6" y2="2.5" stroke="#7a6a5a"/></pattern>
  <pattern id="pv" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#d5d5d5"/><path d="M2,3 L5,7 L8,3" fill="none" stroke="#555"/></pattern>
  <pattern id="pl" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="#eef0f2"/><path d="M0,0 H16 M0,4 H16 M4,0 V4 M12,4 V8" stroke="#888" stroke-width=".8"/></pattern></defs>`;
  const Y=e=>20+(top-e)*sc;
  let bot=top;p.sites.forEach(s=>{let d=0;s.L.forEach(l=>d+=l[1]);bot=Math.min(bot,s.e-d)});
  for(let e=Math.ceil(bot/10)*10;e<=top;e+=10){g+=LN(50,Y(e),W-10,Y(e),{c:'#e3ddd0',w:1})+T(44,Y(e),e+'m',{a:'end',s:10})}
  p.sites.forEach((s,i)=>{const x=80+i*95;let e=s.e;g+=T(x+20,10,s.n,{b:1});
    s.L.forEach(([k,t])=>{g+=`<rect x="${x}" y="${Y(e)}" width="40" height="${t*sc}" fill="${pat[k]||'#fff'}" stroke="#555"/>`;e-=t})});
  const H=Y(bot)+40;let lx=50;Object.keys(pat).forEach(k=>{if(!p.sites.some(s=>s.L.some(l=>l[0]===k)))return;g+=`<rect x="${lx}" y="${H-24}" width="16" height="12" fill="${pat[k]}" stroke="#555"/>`+T(lx+20,H-18,k,{a:'start',s:11});lx+=30+k.length*12});
  return SVG(Math.max(W,320),H,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 透明半球（太陽の通り道）
FIG.sunpath=p=>{
  const l=p.l||['ア','イ','ウ'];
  let g=`<ellipse cx="190" cy="160" rx="150" ry="48" fill="#f3f0e6" stroke="#555"/>`+PA('M40,160 A150,140 0 0 1 340,160',{c:'#999',d:'4 3'});
  g+=T(190,104,'北',{s:12})+T(190,220,'南',{s:12})+T(355,160,'東',{s:12})+T(25,160,'西',{s:12})+CI(190,160,3,{f:'#333',w:0})+T(205,166,'O',{s:11});
  const arc=(x1,y1,x2,y2,cy,lab,c)=>PA(`M${x1},${y1} C${x1-10},${cy} ${x2+10},${cy} ${x2},${y2}`,{c,w:2.5})+LB((x1+x2)/2,cy*0.75+((y1+y2)/2)*0.25,lab,{c});
  g+=arc(318,135,62,135,-10,l[0],'#c2541b')+arc(340,160,40,160,40,l[1],'#1a8f4c')+arc(310,186,70,186,100,l[2],'#1f5fa8');
  return SVG(380,230,g);
};
// 月の位置（北極側から見た図。太陽の光は右から）A〜H
FIG.moon=()=>{
  let g=ARW('#d8a200');
  for(let k=0;k<3;k++)g+=LN(395,60+k*80,345,60+k*80,{c:'#d8a200',w:2,m:1});
  g+=T(370,30,'太陽の光',{s:12,c:'#a37a00'});
  g+=CI(190,140,95,{c:'#bbb',w:1,d:'4 4'});
  g+=`<circle cx="190" cy="140" r="26" fill="#2a4f7a"/><path d="M190,114 A26,26 0 0 1 190,166Z" fill="#9cc6ee"/>`+T(190,140,'地球',{s:11,c:'#fff',b:1});
  g+=PA('M232,108 A50,50 0 0 0 150,105',{c:'#555',w:1.2,m:1});
  'ABCDEFGH'.split('').forEach((L,i)=>{const a=-i*Math.PI/4,x=190+95*Math.cos(a),y=140+95*Math.sin(a);
    g+=`<circle cx="${x}" cy="${y}" r="13" fill="#333"/><path d="M${x},${y-13} A13,13 0 0 1 ${x},${y+13}Z" fill="#ffe680"/>`;
    const lx=190+122*Math.cos(a),ly=140+122*Math.sin(a);g+=T(lx,ly,L,{b:1,s:15,c:'#c2541b'})});
  return SVG(400,280,g)+'<div class="cap">地球の北極の上から見た図。地球と月は図の矢印の向き（反時計回り）に回っている。</div>';
};
// 星の動き（4方位）
FIG.stars4=p=>{
  const l=p.l||['ア','イ','ウ','エ'];let g=ARW('#1f3f6a');
  const box=(x,lab,inner)=>RC(x,10,88,100,{f:'#0f2440',c:'#0f2440',rx:6})+inner+T(x+44,124,lab,{b:1,s:15});
  const ln=(d)=>PA(d,{c:'#cfe3ff',w:1.6,m:1});
  // 東：左下→右上
  const E=x=>[0,1,2].map(k=>ln(`M${x+10+k*22},${95} L${x+40+k*22},${35}`)).join('');
  // 南：左→右の弧
  const S=x=>[0,1,2].map(k=>ln(`M${x+8},${70+k*12} Q${x+44},${20+k*12} ${x+80},${70+k*12}`)).join('');
  // 西：左上→右下
  const Wd=x=>[0,1,2].map(k=>ln(`M${x+8+k*22},${35} L${x+38+k*22},${95}`)).join('');
  // 北：反時計回り
  const Nn=x=>CI(x+44,60,3,{f:'#ffe680',w:0})+[18,30].map(r=>PA(`M${x+44+r},60 A${r},${r} 0 0 0 ${x+44},${60-r}`,{c:'#cfe3ff',w:1.6,m:1})).join('');
  const order=p.order||['E','S','W','N'],F={E,S,W:Wd,N:Nn};
  order.forEach((k,i)=>g+=box(6+i*98,l[i],F[k](6+i*98)));
  return SVG(400,135,g)+'<div class="cap">それぞれ観察する方位を向いて見た図（矢印は星の動く向き）</div>';
};
// 北の空（北極星と星の位置）
FIG.north=()=>{
  let g=ARW('#333');g+=RC(0,0,300,240,{f:'#0f2440',c:'#0f2440'});
  g+=CI(150,130,4,{f:'#ffe680',w:0})+T(150,146,'北極星',{s:11,c:'#fff'});
  g+=CI(150,130,80,{c:'#456',d:'3 4',w:1});
  const pt=(deg,lab,c)=>{const a=-deg*Math.PI/180,x=150+80*Math.cos(a),y=130+80*Math.sin(a);return CI(x,y,5,{f:c,w:0})+T(x+(Math.cos(a)>=0?14:-14),y-10,lab,{b:1,c:'#fff'})};
  g+=pt(30,'X','#ffe680')+pt(60,'ア','#9cc6ee')+pt(0,'イ','#9cc6ee')+pt(90,'ウ','#9cc6ee')+pt(330,'エ','#9cc6ee');
  return SVG(300,240,g)+'<div class="cap">点線は北極星を中心とした円（となりの点どうしの間は30°ごと）</div>';
};
// ろうそくの炎（A外炎 B内炎 C炎心）
FIG.flame=()=>{
  let g=RC(85,190,30,60,{f:'#f5f0e6'})+LN(100,190,100,178,{w:2});
  g+=`<path d="M100,40 C130,90 135,150 100,186 C65,150 70,90 100,40Z" fill="#fff1c2" stroke="#e0a800"/>`;
  g+=`<path d="M100,70 C120,110 122,155 100,180 C78,155 80,110 100,70Z" fill="#ffd34d"/>`;
  g+=`<path d="M100,140 C108,155 108,172 100,180 C92,172 92,155 100,140Z" fill="#9fc3ff"/>`;
  g+=LL(125,90,170,70,'A')+LL(112,120,170,125,'B')+LL(102,165,170,175,'C');
  return SVG(200,255,g);
};
// 気体の集め方（ア水上置換 イ上方置換 ウ下方置換） order で並べ替え
FIG.gascol=p=>{
  const l=p.l||['ア','イ','ウ'];let g='';
  const W=x=>RC(x+10,85,110,65,{f:'#d6e9fb'})+RC(x+45,40,40,90,{f:'#d6e9fb',rx:4})+PA(`M${x},60 L${x+30},60 L${x+30},142 L${x+65},142 L${x+65},115`,{c:'#c2541b',w:3});
  const U=x=>RC(x+45,40,40,90,{f:'#fff',rx:4})+LN(x+45,130,x+85,130,{c:'#fff',w:3})+PA(`M${x+10},150 L${x+65},150 L${x+65},55`,{c:'#c2541b',w:3});
  const D=x=>RC(x+45,60,40,90,{f:'#fff',rx:4})+LN(x+45,60,x+85,60,{c:'#fff',w:3})+PA(`M${x+10},40 L${x+65},40 L${x+65},140`,{c:'#c2541b',w:3});
  const F={W,U,D},o=p.order||['W','U','D'];
  o.forEach((k,i)=>g+=F[k](i*130)+T(i*130+65,172,l[i],{b:1,s:15}));
  return SVG(390,180,g)+'<div class="cap">赤い線＝気体が通る管</div>';
};
// ガスバーナー（A空気調節ねじ Bガス調節ねじ C元せん）
FIG.burner=()=>{
  let g=RC(85,20,30,150,{f:'#d9dde3'})+RC(78,95,44,16,{f:'#9fb0c4',rx:3})+RC(78,125,44,16,{f:'#c4a99f',rx:3});
  g+=PA('M60,200 L140,200 L130,170 L70,170Z',{f:'#bbb'})+PA('M140,185 L210,185',{c:'#555',w:6})+RC(195,175,12,20,{f:'#e0c060'});
  g+=LL(122,103,170,90,'A')+LL(122,133,170,135,'B')+LL(201,180,230,160,'C');
  return SVG(260,210,g);
};
// メスシリンダー目もり v:読み
FIG.cyl=p=>{
  const v=p.v,b=Math.floor(v/10)*10-2;let g='';
  const Y=x=>200-(x-b)*12;
  g+=RC(80,20,90,190,{f:'#fff',c:'#555'});
  g+=`<path d="M81,${Y(v)} Q125,${Y(v)+9} 169,${Y(v)} L169,209 L81,209Z" fill="#cfe6fb"/>`;
  for(let x=b;x<=b+14;x++){const big=x%5===0;g+=LN(80,Y(x),80+(big?28:14),Y(x),{w:1.2});if(x%10===0)g+=T(118,Y(x),x,{a:'start',s:12,b:1})}
  g+=LN(20,Y(v)+9,75,Y(v)+9,{c:'#c2541b',d:'3 3',w:1})+T(10,Y(v)+9,'目',{s:11,c:'#c2541b'});
  return SVG(200,215,g)+'<div class="cap">目もりの数字の単位はmL。液面を真横から見た拡大図。</div>';
};
// てこ  L:棒の長さ, f:支点の位置, w:[[位置,'ラベル']]下向きおもり, u:[[位置,'ラベル']]上向きの力（ばねばかり）, tick:目もり間隔
FIG.lever=p=>{
  const L=p.L,s=320/L,X=x=>40+x*s;let g=ARW('#1f5fa8');
  g+=RC(40,96,320,8,{f:'#c9a46a',c:'#7a5a2a',w:1});
  const tk=p.tick||10;for(let x=0;x<=L;x+=tk)g+=LN(X(x),96,X(x),104,{c:'#7a5a2a',w:1});
  if(p.f!=null)g+=PA(`M${X(p.f)},104 L${X(p.f)-14},128 L${X(p.f)+14},128Z`,{f:'#888'});
  (p.w||[]).forEach(([x,lab],i)=>{const h=p.h?p.h[i]:40;g+=LN(X(x),104,X(x),104+h)+RC(X(x)-16,104+h,32,24,{f:'#e7ecf3'})+T(X(x),116+h,lab,{s:12,b:1})});
  (p.u||[]).forEach(([x,lab])=>{g+=LN(X(x),96,X(x),50,{c:'#1f5fa8',w:2})+RC(X(x)-14,22,28,28,{f:'#eef3fb',c:'#1f5fa8'})+T(X(x),36,lab,{s:11,b:1,c:'#1f5fa8'})});
  (p.dim||[]).forEach(([a,b,lab],i)=>{const y=80-i*0;g+=LN(X(a),y,X(b),y,{c:'#c2541b',w:1})+LN(X(a),y-4,X(a),y+4,{c:'#c2541b',w:1})+LN(X(b),y-4,X(b),y+4,{c:'#c2541b',w:1})+T((X(a)+X(b))/2,y-9,lab,{s:11,c:'#c2541b',halo:1})});
  return SVG(400,p.H||190,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 滑車 type:'fixed'|'move'|'move2'
FIG.pulley=p=>{
  let g=ARW('#1f5fa8')+RC(10,8,380,10,{f:'#bbb',c:'#888'});
  const wt=(x,y,t)=>RC(x-20,y,40,30,{f:'#e7ecf3'})+T(x,y+15,t,{b:1,s:12});
  if(p.type==='fixed'){g+=LN(200,18,200,40)+CI(200,55,15,{f:'#eee'})+LN(185,55,185,150)+LN(215,55,215,120,{c:'#1f5fa8',w:2,m:1})+wt(185,150,p.W)+T(240,110,p.F||'?',{b:1,c:'#1f5fa8',a:'start'})}
  if(p.type==='move'){g+=LN(140,18,140,120)+CI(165,125,25,{f:'#eee'})+LN(190,125,190,60)+CI(205,55,15,{f:'#eee'})+LN(205,18,205,40)+LN(220,55,220,120,{c:'#1f5fa8',w:2,m:1})+LN(165,125,165,160)+wt(165,160,p.W)+T(245,110,p.F||'?',{b:1,c:'#1f5fa8',a:'start'})}
  if(p.type==='move2'){
    g+=LN(98,18,98,190)+CI(120,190,22,{f:'#eee'})+LN(142,190,170,132)+LN(120,212,120,225)+wt(120,225,p.W);
    g+=LN(148,18,148,110)+CI(170,110,22,{f:'#eee'})+LN(170,110,170,132)+LN(192,110,192,30,{c:'#1f5fa8',w:2,m:1})+T(205,60,p.F||'?',{b:1,c:'#1f5fa8',a:'start'})}
  return SVG(400,p.type==='move2'?255:200,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'<div class="cap">滑車とひもの重さは考えない。青い矢印＝手で引く力</div>');
};
// 輪軸 r:[小,大]（cm）, a:小さい輪のおもり, b:大きい輪のおもり
FIG.wheel=p=>{
  const [r1,r2]=p.r,k=70/r2;let g=RC(150,5,100,8,{f:'#bbb',c:'#888'})+LN(200,13,200,110);
  g+=CI(200,110,r2*k,{f:'#f3efe4'})+CI(200,110,r1*k,{f:'#e0d6bf'})+CI(200,110,3,{f:'#333',w:0});
  g+=LN(200-r1*k,110,200-r1*k,215)+RC(200-r1*k-22,215,44,28,{f:'#e7ecf3'})+T(200-r1*k,229,p.a,{b:1,s:12});
  g+=LN(200+r2*k,110,200+r2*k,200)+RC(200+r2*k-22,200,44,28,{f:'#e7ecf3'})+T(200+r2*k,214,p.b,{b:1,s:12});
  g+=T(200,110+r1*k/2+2,`半径${r1}cm`,{s:10,halo:1})+T(200+r2*k/2+12,96,`半径${r2}cm`,{s:10,halo:1});
  return SVG(400,250,g);
};
// 浮力（ばねばかり→水中）
FIG.buoy=p=>{
  let g='';
  const sc=(x,lab)=>RC(x-14,10,28,60,{f:'#eef3fb',c:'#1f5fa8'})+T(x,40,lab,{s:11,b:1,c:'#1f5fa8',r:90})+LN(x,70,x,110);
  g+=sc(90,p.a)+RC(70,110,40,40,{f:'#c9a46a'})+T(90,170,'空気中',{s:12});
  g+=RC(200,90,130,110,{f:'#d6e9fb'})+sc(265,p.b)+RC(245,110,40,40,{f:'#c9a46a'})+T(265,215,'水中',{s:12});
  return SVG(360,225,g)+(p.cap?`<div class="cap">${p.cap}</div>`:'');
};
// 回路（プリセット）
FIG.circ1=p=>{
  const one=(k,ox,lab)=>{let g='';
    const bat=(x,y)=>LN(x,y-12,x,y+12,{w:2})+LN(x+8,y-6,x+8,y+6,{w:4})+T(x-6,y-16,'+',{s:11});
    const bulb=(x,y,t)=>CI(x,y,10,{f:'#fff8d0'})+LN(x-7,y-7,x+7,y+7,{w:1})+LN(x-7,y+7,x+7,y-7,{w:1})+(t?T(x,y-18,t,{b:1,c:'#c2541b'}):'');
    const W=(d)=>PA(d,{w:1.6});
    if(k==='1'){g+=W(`M${ox+20},40 L${ox+20},120 L${ox+56},120`)+bat(ox+56,120)+W(`M${ox+64},120 L${ox+100},120 L${ox+100},40 L${ox+70},40`)+W(`M${ox+50},40 L${ox+20},40`)+bulb(ox+60,40,p.b?p.b[0]:'')}
    if(k==='s2'){g+=W(`M${ox+15},40 L${ox+15},120 L${ox+56},120`)+bat(ox+56,120)+W(`M${ox+64},120 L${ox+105},120 L${ox+105},40 L${ox+85},40`)+W(`M${ox+65},40 L${ox+45},40`)+W(`M${ox+25},40 L${ox+15},40`)+bulb(ox+35,40,p.b?p.b[0]:'')+bulb(ox+75,40,p.b?p.b[1]:'')}
    if(k==='p2'){g+=W(`M${ox+15},20 L${ox+15},120 L${ox+56},120`)+bat(ox+56,120)+W(`M${ox+64},120 L${ox+105},120 L${ox+105},20 L${ox+70},20`)+W(`M${ox+50},20 L${ox+15},20`)+W(`M${ox+15},65 L${ox+50},65`)+W(`M${ox+70},65 L${ox+105},65`)+bulb(ox+60,20,p.b?p.b[0]:'')+bulb(ox+60,65,p.b?p.b[1]:'')}
    if(k==='b2s'){g+=W(`M${ox+15},40 L${ox+15},120 L${ox+36},120`)+bat(ox+36,120)+W(`M${ox+44},120 L${ox+66},120`)+bat(ox+66,120)+W(`M${ox+74},120 L${ox+105},120 L${ox+105},40 L${ox+70},40`)+W(`M${ox+50},40 L${ox+15},40`)+bulb(ox+60,40,p.b?p.b[0]:'')}
    if(k==='b2p'){g+=W(`M${ox+15},40 L${ox+15},125 L${ox+56},125`)+bat(ox+56,125)+W(`M${ox+64},125 L${ox+105},125 L${ox+105},40 L${ox+70},40`)+W(`M${ox+50},40 L${ox+15},40`)+W(`M${ox+15},90 L${ox+56},90`)+bat(ox+56,90)+W(`M${ox+64},90 L${ox+105},90`)+bulb(ox+60,40,p.b?p.b[0]:'')}
    if(k==='mix'){g+=W(`M${ox+10},30 L${ox+10},130 L${ox+56},130`)+bat(ox+56,130)+W(`M${ox+64},130 L${ox+115},130 L${ox+115},30 L${ox+92},30`)+W(`M${ox+10},30 L${ox+22},30`)+W(`M${ox+42},30 L${ox+72},30`)+W(`M${ox+55},30 L${ox+55},80 L${ox+72},80`)+W(`M${ox+92},80 L${ox+115},80`)+bulb(ox+32,30,'X')+bulb(ox+82,30,'Y')+bulb(ox+82,80,'Z')}
    return g+(lab?T(ox+60,150,lab,{b:1,s:15}):'')};
  const cs=p.c,W=cs.length*130;let g='';cs.forEach((k,i)=>g+=one(k,i*130,p.l?p.l[i]:''));
  return SVG(Math.max(W,140),160,g)+'<div class="cap">⊗＝豆電球（すべて同じもの）　長い線が＋極のかん電池（すべて同じもの）</div>';
};
// コイル（電磁石）dir:'down'|'up' 手前側の導線の電流の向き
FIG.coil=p=>{
  let g=ARW('#c2541b');g+=RC(70,60,240,50,{f:'#ddd',c:'#999',rx:4});
  for(let i=0;i<9;i++){const x=85+i*25;g+=PA(`M${x},55 L${x+10},115`,{c:'#b5651d',w:3})}
  const d=p.dir==='up';g+=LN(150,d?118:52,160,d?52:118,{c:'#c2541b',w:2.5,m:1});
  g+=PA(`M85,55 L50,55 L50,150 L120,150`,{c:'#b5651d',w:2})+PA(`M305,115 L330,115 L330,150 L200,150`,{c:'#b5651d',w:2});
  g+=LN(136,142,136,158,{w:2})+LN(144,146,144,154,{w:4})+LN(120,150,136,150,{c:'#b5651d',w:2})+LN(144,150,200,150,{c:'#b5651d',w:2});
  g+=T(40,85,'A',{b:1,s:16})+T(345,85,'B',{b:1,s:16});
  return SVG(380,170,g)+'<div class="cap">赤い矢印：コイルの手前側の導線を流れる電流の向き</div>';
};
// 凸レンズ（F：しょう点）物体の位置 ア〜エ
FIG.lens=()=>{
  let g=LN(10,110,390,110,{c:'#999',w:1});
  g+=`<path d="M250,30 Q268,110 250,190 Q232,110 250,30Z" fill="#d6ecff" stroke="#1f5fa8"/>`;
  const f=70;[250-f,250-2*f,250+f,250+2*f].forEach((x,i)=>g+=CI(x,110,3,{f:'#333',w:0})+T(x,124,['F','2F','F','2F'][i],{s:11}));
  [[250-2*f-50,'ア'],[250-2*f,'イ'],[250-f-35,'ウ'],[250-f+30,'エ']].forEach(([x,l])=>g+=LN(x,110,x,78,{c:'#c2541b',w:2})+PA(`M${x-5},84 L${x},76 L${x+5},84`,{c:'#c2541b',w:2})+T(x,64,l,{b:1,c:'#c2541b'}));
  return SVG(400,200,g)+'<div class="cap">F＝しょう点、2F＝しょう点きょりの2倍の位置。ア〜エは物体（ろうそく）を置く位置</div>';
};
// 音の波形 w:[[振幅,波の数]]
FIG.waves=p=>{
  const l=p.l||['ア','イ','ウ','エ'];let g='';
  p.w.forEach(([a,n],i)=>{const ox=(i%2)*195,oy=Math.floor(i/2)*95;g+=RC(ox+10,oy+8,180,80,{f:'#0f2a1a',c:'#0f2a1a',rx:4});
    let d='';for(let x=0;x<=160;x+=2)d+=(x?'L':'M')+(ox+20+x)+','+(oy+48-a*Math.sin(x/160*n*2*Math.PI));g+=PA(d,{c:'#7dff9a',w:1.6})+T(ox+22,oy+18,l[i],{c:'#fff',b:1,a:'start'})});
  return SVG(390,Math.ceil(p.w.length/2)*95+5,g)+'<div class="cap">オシロスコープで見た音の波形（たて・横の目もりはすべて同じ）</div>';
};
// 前線と低気圧（A,B,C）
FIG.front=()=>{
  let g=`<rect width="400" height="240" fill="#f4f8fc"/>`;
  g+=T(170,60,'低',{b:1,s:22,c:'#c33'});
  g+=PA('M180,80 Q150,140 90,200',{c:'#1f5fa8',w:3});
  for(let t=0.12;t<1;t+=0.17){const x=(1-t)*(1-t)*180+2*(1-t)*t*150+t*t*90,y=(1-t)*(1-t)*80+2*(1-t)*t*140+t*t*200;g+=`<path d="M${x-7},${y-3} L${x-1},${y+8} L${x+5},${y-5}Z" fill="#1f5fa8" transform="rotate(20 ${x} ${y})"/>`}
  g+=PA('M180,80 Q250,110 330,120',{c:'#c33',w:3});
  for(let t=0.15;t<1;t+=0.2){const x=(1-t)*(1-t)*180+2*(1-t)*t*250+t*t*330,y=(1-t)*(1-t)*80+2*(1-t)*t*110+t*t*120;g+=`<path d="M${x-7},${y} A7,7 0 0 1 ${x+7},${y}Z" fill="#c33" transform="rotate(${15-t*10} ${x} ${y}) translate(0,0)"/>`}
  g+=LB(220,170,'A')+LB(80,120,'B')+LB(300,80,'C');g+=T(60,215,'X',{b:1,c:'#1f5fa8'})+T(345,135,'Y',{b:1,c:'#c33'});
  return SVG(400,240,g)+'<div class="cap">日本付近の低気圧と2つの前線（上が北）</div>';
};
// 火山の形
FIG.volc=p=>{
  const l=p.l||['ア','イ','ウ'];let g='';
  g+=PA('M10,110 C40,108 60,40 70,38 C80,40 100,108 130,110',{f:'#d9c3a5',c:'#7a5a2a'})+T(70,130,l[0],{b:1,s:15});
  g+=PA('M140,110 Q190,104 205,45 Q220,104 270,110',{f:'#d9c3a5',c:'#7a5a2a'})+T(205,130,l[1],{b:1,s:15});
  g+=PA('M280,110 Q320,85 340,82 Q360,85 400,110',{f:'#d9c3a5',c:'#7a5a2a'})+T(340,130,l[2],{b:1,s:15});
  return SVG(410,140,g);
};
// 熱の伝わり（金属板・中心Xを加熱）
FIG.plate=()=>{
  let g=RC(20,20,220,160,{f:'#e7e2d6'});
  g+=`<path d="M240,20 L360,20 L360,60 L240,60" fill="#e7e2d6" stroke="#222" stroke-width="1.5"/>`;
  g+=LN(240,21,240,59,{c:'#e7e2d6',w:3});
  g+=CI(80,100,6,{f:'#e33',w:0})+T(80,82,'X（熱する）',{s:11,c:'#c33',halo:1});
  g+=LB(150,100,'A')+LB(80,160,'B')+LB(200,40,'C')+LB(330,40,'D');
  return SVG(380,200,g)+'<div class="cap">同じ厚さの金属板。A〜Dにロウをぬり、Xを熱する</div>';
};
// ろ過（ア・イ・ウ）
FIG.filt=p=>{
  const one=(x,good,rod)=>{const tl=good?150:115,bx=good?x+37:x+10;
    let g=PA(`M${x+12},20 L${x+72},20 L${x+48},70 L${x+48},${tl} L${x+38},${tl} L${x+38},70 Z`,{f:'#fff'})+RC(bx,95,80,80,{f:'none'});
    if(rod)g+=LN(x+80,0,x+50,45,{c:'#777',w:3});return g};
  const l=p.l||['ア','イ','ウ'];
  return SVG(400,195,one(0,true,true)+T(60,188,l[0],{b:1,s:15})+one(135,false,true)+T(190,188,l[1],{b:1,s:15})+one(265,true,false)+T(320,188,l[2],{b:1,s:15}))+'<div class="cap">ろうと・ビーカー・ガラス棒の使い方</div>';
};
// 植物のなかま分けの図（A〜D）
FIG.plantTree=()=>{
  let g='';const n=(x,y,t,w=96)=>RC(x-w/2,y-14,w,28,{f:'#fff',rx:6})+T(x,y,t,{s:12,b:1});
  const e=(x1,y1,x2,y2)=>PA(`M${x1},${y1} L${x1},${(y1+y2)/2} L${x2},${(y1+y2)/2} L${x2},${y2}`,{c:'#888',w:1.5});
  g+=e(200,34,110,70)+e(200,34,300,70)+e(110,98,60,134)+e(110,98,160,134)+e(60,162,30,198)+e(60,162,95,198)+e(300,98,250,134)+e(300,98,350,134);
  g+=n(200,20,'植物',80)+n(110,84,'種子でふえる',110)+n(300,84,'種子をつくらない',120)+n(60,148,'A',60)+n(160,148,'B',60)+n(30,212,'C',58)+n(95,212,'D',58)+n(250,148,'シダ植物',80)+n(350,148,'コケ植物',80);
  return SVG(400,230,g);
};
// 食物連鎖のピラミッド
FIG.pyr=()=>{
  let g=PA('M200,15 L260,75 L140,75Z',{f:'#f6cfcf'})+PA('M140,75 L260,75 L320,135 L80,135Z',{f:'#fde7c4'})+PA('M80,135 L320,135 L380,195 L20,195Z',{f:'#d6efc7'});
  g+=T(200,52,'C',{b:1})+T(200,107,'B',{b:1})+T(200,167,'A',{b:1});
  return SVG(400,205,g)+'<div class="cap">A：植物　B：草食動物　C：肉食動物（数量の関係）</div>';
};
// 太陽・地球（季節）  地球の公転位置 A〜D
FIG.seasons=()=>{
  let g=`<ellipse cx="200" cy="110" rx="160" ry="70" fill="none" stroke="#bbb" stroke-dasharray="4 4"/>`+CI(200,110,20,{f:'#ffd34d',c:'#e0a800'})+T(200,110,'太陽',{s:11,b:1});
  const E=(x,y,l)=>`<g transform="rotate(-23.4 ${x} ${y})"><circle cx="${x}" cy="${y}" r="14" fill="#5b8fd1"/><line x1="${x}" y1="${y-22}" x2="${x}" y2="${y+22}" stroke="#222" stroke-width="1.5"/></g>`+T(x+(x<100?-26:x>300?26:30),y,l,{b:1,c:'#c2541b'});
  g+=E(40,110,'A')+E(200,40,'B')+E(360,110,'C')+E(200,180,'D');
  return SVG(400,220,g)+'<div class="cap">地軸の北極側（N）はいつも同じ向きにかたむいている</div>';
};
