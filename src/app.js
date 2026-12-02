// ===== 保存 =====
const SKEY='mc_juken_v1';
let ST={subj:'rika',q:{},log:{},opt:{n:15}};
let memOnly=false;
function load(){try{const s=localStorage.getItem(SKEY);if(s)ST=Object.assign(ST,JSON.parse(s))}catch(e){memOnly=true}}
function save(){try{localStorage.setItem(SKEY,JSON.stringify(ST))}catch(e){memOnly=true}}
const DAY=86400000;
function today(){const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/DAY)}
function dstr(n){const d=new Date(n*DAY);return (d.getUTCMonth()+1)+'/'+d.getUTCDate()}
const IV=[0,1,3,7,14,30];
function rec(id,ok){
  const t=today();let r=ST.q[id]||{b:0,d:t,c:0,x:0};
  if(ok){r.b=Math.min(r.b+1,5);r.c++}else{r.b=0;r.x++}
  r.d=t+IV[r.b];r.l=t;ST.q[id]=r;
  const lg=ST.log[t]||(ST.log[t]={n:0,ok:0});lg.n++;if(ok)lg.ok++;
  save();
}
const isMast=id=>(ST.q[id]&&ST.q[id].b>=3);
const isDue=id=>{const r=ST.q[id];return r&&r.d<=today()};
function streak(){let t=today(),s=0;if(!ST.log[t])t--;while(ST.log[t]){s++;t--}return s}

// ===== ユーティリティ =====
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/==(.+?)==/g,'<mark>$1</mark>');
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function kata2hira(s){return s.replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60))}
function norm(s){return kata2hira(String(s).normalize('NFKC').toLowerCase()).replace(/[\s・、。,.．，\-－―‐～〜（）()「」『』【】!！?？:：;；"'’”]/g,'')}
function toast(m){const d=document.createElement('div');d.className='toast';d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}
const subjQ=s=>QS.filter(q=>UMAP[q.u].s===s);
const CATS={rika:['生物','地学','化学','物理'],shakai:['地理','歴史','公民']};
const SNAME={rika:'理科',shakai:'社会'};
const LVN={1:'基本',2:'標準',3:'難関'};
function figHTML(f){
  if(!f)return'';
  try{const [n,p]=Array.isArray(f)?f:[f,{}];const fn=FIG[n];if(!fn)return'';
    const r=fn(p||{});return '<div class="fig">'+r+'</div>';}catch(e){console.error(e);return''}
}

// ===== 画面 =====
let VIEW='home', SES=null, TIMER=null;
function setSubj(s){ST.subj=s;save();document.body.className=s;render()}
function go(v){VIEW=v;SES=null;clearInterval(TIMER);render();window.scrollTo(0,0)}
function render(){
  document.body.className=ST.subj;
  const a=$('#app');
  let h='';
  if(VIEW==='home')h=vHome();
  else if(VIEW==='units')h=vUnits();
  else if(VIEW==='unit')h=vUnit();
  else if(VIEW==='quiz')h=vQuiz();
  else if(VIEW==='result')h=vResult();
  else if(VIEW==='stats')h=vStats();
  else if(VIEW==='set')h=vSet();
  else if(VIEW==='mock')h=vMockCfg();
  else if(VIEW==='flash')h=vFlash();
  else if(VIEW==='pick')h=vPick();
  a.innerHTML=h+(VIEW==='quiz'||VIEW==='flash'?'':nav());
  if(VIEW==='quiz'){const i=a.querySelector('input.ans,textarea.ans');if(i&&!SES.done)setTimeout(()=>i.focus({preventScroll:true}),50)}
}
function nav(){
  const b=(v,i,t)=>`<button class="${VIEW===v||(v==='units'&&VIEW==='unit')?'on':''}" onclick="go('${v}')"><i>${i}</i>${t}</button>`;
  return `<div class="navbot"><div class="in">${b('home','🏠','ホーム')}${b('units','📚','単元')}${b('stats','📈','記録')}${b('set','⚙️','設定')}</div></div>`;
}
function topbar(title,back){
  return `<header class="top">${back?`<button class="iconbtn" onclick="${back}">←</button>`:''}<h1>${title}</h1></header>`;
}
function seg(){return `<div class="seg"><button class="${ST.subj==='rika'?'on':''}" onclick="setSubj('rika')">🔬 理科</button><button class="${ST.subj==='shakai'?'on':''}" onclick="setSubj('shakai')">🗾 社会</button></div>`}
function pct(ids){if(!ids.length)return 0;return Math.round(ids.filter(isMast).length/ids.length*100)}

function vHome(){
  const s=ST.subj, qs=subjQ(s), ids=qs.map(q=>q.id);
  const due=ids.filter(isDue).length;
  const t=today(), lg=ST.log[t]||{n:0,ok:0};
  const next=UNITS.filter(u=>u.s===s).find(u=>pct(u.q)<60&&u.q.some(id=>!ST.q[id]))||UNITS.filter(u=>u.s===s).find(u=>pct(u.q)<100);
  let h=topbar(`まるっと仕上げ <small>中学受験 理科・社会 定着アプリ</small>`)+seg();
  h+=`<div class="card hero"><div class="row"><div><div class="lbl">今日の復習</div><div class="big">${due}<small style="font-size:16px"> 問</small></div></div>
  <div><div class="lbl">今日といた</div><div style="font-size:22px;font-weight:800">${lg.n}問</div></div>
  <div><div class="lbl">連続</div><div style="font-size:22px;font-weight:800">${streak()}日</div></div>
  <div><div class="lbl">${SNAME[s]}の習得</div><div style="font-size:22px;font-weight:800">${pct(ids)}%</div></div></div>
  ${due?`<button class="go" onclick="startReview()">復習をはじめる（${Math.min(due,ST.opt.n*2)}問）</button>`:
   next?`<button class="go" onclick="startUnit('${next.id}','new')">次の単元：${esc(next.title)}</button>`:''}
  </div>`;
  h+=`<div class="grid2">
   <button class="tile" onclick="go('units')"><div class="ic">📚</div><b>単元別トレーニング</b><span>本の順番で、基本→標準→難関</span></button>
   <button class="tile" onclick="pick('fig')"><div class="ic">📊</div><b>図・グラフ・表</b><span>${s==='rika'?'実験図・グラフ・計算':'地図・雨温図・統計'}</span></button>
   <button class="tile" onclick="pick('lv3')"><div class="ic">🏔️</div><b>難関チャレンジ</b><span>思考・記述・計算の応用</span></button>
   <button class="tile" onclick="go('mock')"><div class="ic">📝</div><b>模擬テスト</b><span>時間を計って本番形式</span></button>
   <button class="tile" onclick="pick('flash')"><div class="ic">⚡</div><b>一問一答</b><span>赤シート感覚でスピード確認</span></button>
   <button class="tile" onclick="startWrong()"><div class="ic">📕</div><b>まちがいノート</b><span>${ids.filter(id=>ST.q[id]&&ST.q[id].b===0).length}問 たまっています</span></button>
  </div>`;
  h+=`<h2 class="sec">分野別の習得度</h2><div class="card">`+CATS[s].map(c=>{const ci=qs.filter(q=>UMAP[q.u].cat===c).map(q=>q.id);const p=pct(ci);
    return `<div class="fieldrow"><b>${c}</b><div class="bar"><i style="width:${p}%"></i></div><em>${p}%</em></div>`}).join('')+
   `<div class="muted" style="margin-top:6px">「習得」＝間をあけて3回連続正解した問題（全${ids.length}問）</div></div>`;
  return h;
}
function vUnits(){
  const s=ST.subj;let h=topbar(`単元を選ぶ（${SNAME[s]}）`)+seg();let cur='';
  UNITS.filter(u=>u.s===s).forEach(u=>{
    const g=u.cat+'｜'+u.grp;
    if(g!==cur){h+=(cur?'</div>':'')+`<div class="unitgrp"><h3>${esc(g)}</h3>`;cur=g}
    const p=pct(u.q);const tried=u.q.filter(id=>ST.q[id]).length;
    h+=`<button class="unit" onclick="openUnit('${u.id}')"><div class="no">${u.no}</div><div class="t">${esc(u.title)}<small>${u.q.length}問${u.q.some(id=>QMAP[id].f)?' ・図表あり':''}</small></div>
     <div class="m">${tried?p+'%':'未'}<div class="bar"><i style="width:${p}%"></i></div></div></button>`;
  });
  return h+'</div>';
}
let CURU=null;
function openUnit(id){CURU=id;VIEW='unit';render();window.scrollTo(0,0)}
function vUnit(){
  const u=UMAP[CURU];const qs=u.q.map(id=>QMAP[id]);
  const n=f=>qs.filter(f).length;
  let h=topbar(`${u.no}. ${esc(u.title)}`,"go('units')");
  h+=`<div class="card"><div class="muted">${u.cat}｜${esc(u.grp)}</div>
   <div class="fieldrow" style="grid-template-columns:60px 1fr 44px"><b>習得</b><div class="bar"><i style="width:${pct(u.q)}%"></i></div><em>${pct(u.q)}%</em></div>
   <div><span class="chip">基本 ${n(q=>q.lv==1)}</span><span class="chip lv2">標準 ${n(q=>q.lv==2)}</span><span class="chip lv3">難関 ${n(q=>q.lv==3)}</span><span class="chip figc">図表 ${n(q=>q.f)}</span></div>
   <button class="btn" onclick="startUnit('${u.id}','all')">全問にチャレンジ（${qs.length}問）</button>
   <div class="row3" style="margin-top:8px">
    <button class="btn sub" style="margin:0" onclick="startUnit('${u.id}','lv1')">基本</button>
    <button class="btn sub" style="margin:0" onclick="startUnit('${u.id}','fig')">図表</button>
    <button class="btn sub" style="margin:0" onclick="startUnit('${u.id}','lv3')">難関</button></div>
   <button class="btn sub" onclick="startUnit('${u.id}','wrong')">この単元のまちがい・未習得だけ</button></div>`;
  return h;
}
// ===== 出題セッション =====
function startSession(ids,title,opt={}){
  if(!ids.length){toast('該当する問題がありません');return}
  SES=Object.assign({ids,title,i:0,res:[],again:{},done:false,ans:null,sel:[],seq:[],mode:'learn'},opt);
  SES.cur=prep(SES.ids[0]);VIEW='quiz';render();window.scrollTo(0,0);
  if(SES.limit){SES.t0=Date.now();clearInterval(TIMER);TIMER=setInterval(()=>{const el=$('#tm');if(!el)return;const r=SES.limit-(Date.now()-SES.t0)/1000;if(r<=0){clearInterval(TIMER);finish()}else el.textContent=Math.floor(r/60)+':'+String(Math.floor(r%60)).padStart(2,'0')},500)}
}
function prep(id){const q=QMAP[id];const p={q};if(q.t==='c'){p.opts=q.fixed?[q.a,...q.w].sort():shuffle([q.a,...q.w])}if(q.t==='m')p.opts=shuffle([...q.a,...q.w]);if(q.t==='o')p.opts=shuffle(q.a.map((x,i)=>i));return p}
function startUnit(id,m){
  const u=UMAP[id];let qs=u.q.map(x=>QMAP[x]);
  if(m==='lv1')qs=qs.filter(q=>q.lv==1);
  if(m==='fig')qs=qs.filter(q=>q.f);
  if(m==='lv3')qs=qs.filter(q=>q.lv==3);
  if(m==='wrong')qs=qs.filter(q=>!isMast(q.id));
  if(m==='new'){const un=qs.filter(q=>!ST.q[q.id]);qs=un.length?un:qs.filter(q=>!isMast(q.id))}
  qs.sort((a,b)=>a.lv-b.lv);
  startSession(qs.map(q=>q.id),`${u.no}. ${u.title}`);
}
function startReview(){
  const ids=subjQ(ST.subj).map(q=>q.id).filter(isDue).sort((a,b)=>ST.q[a].b-ST.q[b].b||ST.q[a].d-ST.q[b].d).slice(0,ST.opt.n*2);
  startSession(shuffle(ids),'今日の復習');
}
function startWrong(){
  const ids=subjQ(ST.subj).map(q=>q.id).filter(id=>ST.q[id]&&ST.q[id].b===0);
  if(!ids.length){toast('まちがいノートは空です。すばらしい！');return}
  startSession(shuffle(ids).slice(0,ST.opt.n*2),'まちがいノート');
}
// 図表 / 難関 / 一問一答 の範囲選択
let PICK=null, PICKCAT='all';
function pick(k){PICK=k;PICKCAT='all';VIEW='pick';render()}
function vPick(){
  const T={fig:'図・グラフ・表 特訓',lv3:'難関チャレンジ',flash:'一問一答'}[PICK];
  const s=ST.subj;
  const base=subjQ(s).filter(PICK==='fig'?q=>q.f:PICK==='lv3'?q=>q.lv==3:q=>q.t==='i'||q.t==='n');
  let h=topbar(T,"go('home')")+seg();
  h+=`<div class="card"><div class="muted" style="margin-bottom:8px">分野をえらぶ</div><div class="pill">`+['all',...CATS[s]].map(c=>`<button class="${PICKCAT===c?'on':''}" onclick="PICKCAT='${c}';render()">${c==='all'?'すべて':c}（${base.filter(q=>c==='all'||UMAP[q.u].cat===c).length}）</button>`).join('')+`</div>`;
  const pool=base.filter(q=>PICKCAT==='all'||UMAP[q.u].cat===PICKCAT);
  const nm=pool.filter(q=>!isMast(q.id)).length;
  h+=`<p class="muted">未習得 ${nm}問 / ${pool.length}問。未習得の問題を優先して${ST.opt.n}問出します。</p>
   <button class="btn" onclick="runPick()">スタート</button></div>`;
  if(PICK==='fig')h+=`<div class="card muted">入試では「図を読む」「表から計算する」「グラフの形を選ぶ」力が差になります。図はすべて拡大して見られるように、横向きでもOK。</div>`;
  if(PICK==='lv3')h+=`<div class="card muted">難関校で出る「理由を説明する」「条件を整理して計算する」問題です。記述問題は、模範解答のキーワードが入っているかを自分でチェックして○△×をつけます。</div>`;
  return h;
}
function runPick(){
  const s=ST.subj;
  let pool=subjQ(s).filter(PICK==='fig'?q=>q.f:PICK==='lv3'?q=>q.lv==3:q=>q.t==='i'||q.t==='n').filter(q=>PICKCAT==='all'||UMAP[q.u].cat===PICKCAT);
  const a=shuffle(pool.filter(q=>!isMast(q.id))),b=shuffle(pool.filter(q=>isMast(q.id)));
  const ids=[...a,...b].slice(0,ST.opt.n).map(q=>q.id);
  if(PICK==='flash'){startFlash(ids);return}
  startSession(ids,{fig:'図・グラフ・表',lv3:'難関チャレンジ'}[PICK]);
}
// 模擬テスト
let MOCK={cat:'all',n:20};
function vMockCfg(){
  const s=ST.subj;
  let h=topbar('模擬テスト',"go('home')")+seg();
  h+=`<div class="card"><div class="muted">範囲</div><div class="pill" style="margin:6px 0 12px">`+['all',...CATS[s]].map(c=>`<button class="${MOCK.cat===c?'on':''}" onclick="MOCK.cat='${c}';render()">${c==='all'?'全範囲':c}</button>`).join('')+`</div>
   <div class="muted">問題数・制限時間</div><div class="pill" style="margin:6px 0 12px">`+[[10,10],[20,20],[30,30]].map(([n,m])=>`<button class="${MOCK.n===n?'on':''}" onclick="MOCK.n=${n};render()">${n}問・${m}分</button>`).join('')+`</div>
   <p class="muted">本番と同じく、答え合わせは最後にまとめて行います。基本3：標準4：難関3 の割合で、図表問題を多めに出します。最後に記述問題（10問につき1問）があり、テストのあとで模範解答と見比べて自分で採点します。</p>
   <button class="btn" onclick="runMock()">はじめる</button></div>`;
  return h;
}
function runMock(){
  const all=subjQ(ST.subj).filter(q=>MOCK.cat==='all'||UMAP[q.u].cat===MOCK.cat);
  const ks=shuffle(all.filter(q=>q.t==='k')).sort((a,b)=>isMast(a.id)-isMast(b.id));
  const nk=Math.min(ks.length,Math.max(1,Math.round(MOCK.n*0.1)));
  const pool=all.filter(q=>q.t!=='k');
  const n=MOCK.n-nk, want={1:Math.round(n*.3),2:Math.round(n*.4)};want[3]=n-want[1]-want[2];
  let ids=[];
  for(const lv of [1,2,3]){const p=pool.filter(q=>q.lv==lv);const f=shuffle(p.filter(q=>q.f)),o=shuffle(p.filter(q=>!q.f));
    const k=want[lv];const nf=Math.min(f.length,Math.ceil(k*.5));ids.push(...f.slice(0,nf),...o.slice(0,k-nf))}
  if(ids.length<n){const rest=shuffle(pool.filter(q=>!ids.includes(q)));ids.push(...rest.slice(0,n-ids.length))}
  ids=shuffle(ids).map(q=>q.id);ids.push(...ks.slice(0,nk).map(q=>q.id));
  startSession(ids,'模擬テスト',{mode:'mock',limit:n*60+nk*180});
}

function vQuiz(){
  const S=SES,p=S.cur,q=p.q,u=UMAP[q.u];
  const tot=S.ids.length;
  let h=`<div class="qhead"><button class="iconbtn" onclick="quitQ()">✕</button><div class="bar"><i style="width:${S.i/tot*100}%"></i></div><div class="cnt">${S.limit?'<span class="timer" id="tm">--:--</span> ':''}${Math.min(S.i+1,tot)}/${tot}</div></div>`;
  h+=`<div class="card qcard"><div class="qmeta"><span class="chip ${q.lv==3?'lv3':q.lv==2?'lv2':''}">${LVN[q.lv]}</span>${q.f?'<span class="chip figc">図表</span>':''} ${u.cat}・${esc(u.title)}</div>`;
  h+=`<div class="qtext">${fmt(q.q)}</div>`+figHTML(q.f);
  const D=S.done, mock=S.mode==='mock';
  if(q.t==='c'||q.t==='m'){
    const K='アイウエオカキクケコ';
    h+='<div class="opts">'+p.opts.map((o,i)=>{
      let cl='';const sel=q.t==='c'?S.ans===i:S.sel.includes(i);
      if(D&&!mock){const right=q.t==='c'?o===q.a:q.a.includes(o);if(right)cl='ok';else if(sel)cl='ng'}else if(sel)cl='sel';
      return `<button class="opt ${cl}" ${D?'disabled':''} onclick="choose(${i})"><span class="k">${K[i]}</span><span>${fmt(o)}</span></button>`}).join('')+'</div>';
    if(q.t==='c'&&!D)h+=`<div class="muted" style="margin-top:6px">えらび直せます。決めたら「決定」をおしてね。</div><button class="btn" ${S.ans!=null?'':'disabled'} onclick="submitC()">決定</button>`;
    if(q.t==='m'&&!D)h+=`<button class="btn" ${S.sel.length?'':'disabled'} onclick="submitM()">決定（あてはまるものをすべて）</button>`;
  }else if(q.t==='i'||q.t==='n'){
    h+=`<div class="unitlbl"><input class="ans" id="ans" ${q.t==='n'?'inputmode="decimal"':''} autocomplete="off" autocapitalize="off" spellcheck="false" ${D?'disabled':''} value="${esc(S.txt||'')}" onkeydown="if(event.key==='Enter'&&!event.isComposing)submitI()" placeholder="${q.t==='n'?'数字で答える':'答えを入力'}">${q.unit?`<span>${esc(q.unit)}</span>`:''}</div>`;
    if(!D)h+=`<button class="btn" onclick="submitI()">答え合わせ</button>`;
  }else if(q.t==='o'){
    h+=`<div class="seq">${S.seq.map((k,n)=>`<div class="it"><b>${n+1}</b>${fmt(q.a[k])}</div>`).join('')}</div>`;
    if(!D){h+='<div class="opts">'+p.opts.filter(k=>!S.seq.includes(k)).map(k=>`<button class="opt" onclick="seqAdd(${k})"><span>${fmt(q.a[k])}</span></button>`).join('')+'</div>';
      h+=`<div class="row3"><button class="btn sub" onclick="SES.seq=[];render()">全部もどす</button><button class="btn sub" ${S.seq.length?'':'disabled'} onclick="SES.seq.pop();render()">1つもどす</button><button class="btn" ${S.seq.length===q.a.length?'':'disabled'} onclick="submitO()">決定</button></div>`}
  }else if(q.t==='k'){
    h+=`<textarea class="ans" id="ans" ${D?'disabled':''} placeholder="自分のことばで書いてみよう（書かずに考えるだけでもOK）">${esc(S.txt||'')}</textarea>`;
    if(!D)h+=`<button class="btn" onclick="submitK()">${mock?'決定（採点はテストの最後）':'模範解答を見る'}</button>`;
  }
  if(D){
    if(mock){h+=`<button class="btn" onclick="nextQ()">${S.i+1>=S.ids.length?'答え合わせへ':'次へ'}</button>`}
    else if(q.t==='k'&&S.ok==null){
      const txt=S.txt||'';
      h+=`<div class="fb k"><div class="v">模範解答</div><div class="a">${fmt(q.a)}</div><div class="muted">採点のポイント（入っていたら緑）</div><div class="kw">${q.kw.map(k=>`<span class="${k.split('|').some(x=>norm(txt).includes(norm(x)))?'hit':''}">${esc(k.split('|')[0])}</span>`).join('')}</div>${q.e?`<div class="e">${fmt(q.e)}</div>`:''}${q.s?`<div class="set"><b>🔗 セットで覚える</b>${fmt(q.s)}</div>`:''}
      <div class="row3"><button class="btn" style="background:var(--ok)" onclick="selfK(1)">○ 書けた</button><button class="btn" style="background:var(--warn)" onclick="selfK(0.5)">△ 一部</button><button class="btn" style="background:var(--ng)" onclick="selfK(0)">× まだ</button></div></div>`;
    }else{
      const ans=q.t==='c'?q.a:q.t==='m'?q.a.join('、'):q.t==='o'?q.a.map((x,i)=>(i+1)+'. '+x).join('\n'):q.t==='n'?q.a+(q.unit||''):q.t==='k'?q.a:q.a.split('|')[0];
      h+=`<div class="fb ${S.ok?'ok':'ng'}"><div class="v">${S.ok?'⭕ 正解！':'❌ ざんねん'}</div>${S.ok&&q.t!=='o'?'':`<div class="a" style="white-space:pre-wrap">正解：${fmt(ans)}</div>`}${q.e?`<div class="e">${fmt(q.e)}</div>`:''}
       ${q.s?`<div class="set"><b>🔗 セットで覚える</b>${fmt(q.s)}</div>`:''}${!S.ok&&q.t==='i'?`<button class="fix" onclick="fixOk()">表記がちがうだけなので正解にする</button>`:''}</div>
       <button class="btn" onclick="nextQ()">${S.i+1>=S.ids.length&&!Object.keys(S.again).some(k=>S.again[k]===1)?'結果を見る':'次へ'}</button>`;
    }
  }
  h+='</div>';
  return h;
}
function quitQ(){if(SES&&SES.res.length){finish();return}go('home')}
function choose(i){const S=SES,q=S.cur.q;if(S.done)return;
  if(q.t==='c'){S.ans=(S.ans===i?null:i)}else{const k=S.sel.indexOf(i);k<0?S.sel.push(i):S.sel.splice(k,1)}
  const y=window.scrollY;render();window.scrollTo(0,y)}
function submitC(){const S=SES,q=S.cur.q;if(S.ans==null){toast('答えをえらんでね');return}judge(S.cur.opts[S.ans]===q.a)}
function submitM(){const S=SES,q=S.cur.q;const pick=S.sel.map(i=>S.cur.opts[i]);judge(pick.length===q.a.length&&pick.every(x=>q.a.includes(x)))}
function submitI(){const S=SES,q=S.cur.q;const v=$('#ans').value.trim();if(!v){toast('答えを入力してね');return}S.txt=v;
  if(q.t==='n'){const x=parseFloat(v.normalize('NFKC').replace(/[^\d.\-\/]/g,''));let val=x;if(/\//.test(v)){const [a,b]=v.normalize('NFKC').split('/').map(parseFloat);val=a/b}
    judge(Math.abs(val-q.a)<=(q.tol!=null?q.tol:Math.max(1e-6,Math.abs(q.a)*0.005)))}
  else judge(q.a.split('|').some(a=>norm(a)===norm(v)))}
function seqAdd(k){SES.seq.push(k);const y=window.scrollY;render();window.scrollTo(0,y)}
function submitO(){const S=SES;judge(S.seq.every((k,i)=>k===i))}
function submitK(){const S=SES;S.txt=$('#ans').value;if(S.mode==='mock'){S.res.push({id:S.cur.q.id,ok:null,txt:S.txt});S.done=true;render();return}S.done=true;S.ok=null;render()}
function selfK(v){const S=SES;S.ok=v>=1;if(!S.isRetry){rec(S.cur.q.id,v>=1);S.res.push({id:S.cur.q.id,ok:v>=1,half:v===0.5})}if(v<1&&!S.again[S.cur.q.id])S.again[S.cur.q.id]=1;render()}
function judge(ok){const S=SES;S.done=true;S.ok=ok;
  if(S.mode!=='mock'){const first=!(S.cur.q.id in S.again)||S.again[S.cur.q.id]===1&&false;
    if(!S.isRetry){rec(S.cur.q.id,ok);S.res.push({id:S.cur.q.id,ok})}
    if(!ok&&!S.isRetry&&!S.again[S.cur.q.id])S.again[S.cur.q.id]=1}
  else S.res.push({id:S.cur.q.id,ok});
  render();
  if(S.mode!=='mock'){const fb=document.querySelector('.fb');if(fb)fb.scrollIntoView({behavior:'smooth',block:'nearest'})}
}
function fixOk(){const S=SES;const r=S.res[S.res.length-1];
  if(!S.isRetry&&r){r.ok=true;const x=ST.q[r.id];x.x=Math.max(0,x.x-1);x.b=Math.min((x.pb||0)+1,5);x.c++;x.d=today()+IV[x.b];const lg=ST.log[today()];if(lg)lg.ok++;save();delete S.again[r.id]}
  S.ok=true;render()}
function nextQ(){
  const S=SES;S.i++;S.done=false;S.ans=null;S.sel=[];S.seq=[];S.txt='';S.ok=null;S.isRetry=false;
  if(S.i>=S.ids.length){
    if(S.mode!=='mock'){const k=Object.keys(S.again).find(k=>S.again[k]===1);if(k){S.again[k]=2;S.ids.push(k);S.isRetry=true;S.cur=prep(k);render();window.scrollTo(0,0);return}}
    finish();return}
  const id=S.ids[S.i];if(S.mode!=='mock'&&S.again[id]===2)S.isRetry=true;
  S.cur=prep(id);render();window.scrollTo(0,0)
}
function finish(){
  clearInterval(TIMER);const S=SES;
  if(S.mode==='mock'){S.res.forEach(r=>{if(r.ok!=null)rec(r.id,r.ok)})}
  VIEW='result';render();window.scrollTo(0,0)
}
function vResult(){
  const S=SES,r=S.res,ok=r.filter(x=>x.ok).reduce((s,x)=>s+1,0)+r.filter(x=>x.half).length*0.5,n=r.length||1;
  const pend=r.map((x,i)=>[x,i]).filter(([x])=>x.ok==null);
  const p=Math.round(ok/n*100);
  let h=topbar(esc(S.title)+' 結果');
  h+=`<div class="card result" style="text-align:center"><div class="score">${p}<small>点</small></div><div class="muted">${r.length}問中 ${ok}問正解${pend.length?`（記述${pend.length}問は採点待ち）`:''}${S.limit?`（制限時間 ${S.limit/60}分）`:''}</div>
   <div style="font-size:15px;margin-top:8px">${p>=90?'🌸 合格ライン突破！この調子。':p>=70?'👍 よくできています。まちがいを1回見直そう。':p>=50?'💪 あと一歩。下のまちがいを復習しよう。':'🌱 解説を読んでからもう一度やってみよう。'}</div></div>`;
  if(pend.length||r.some(x=>QMAP[x.id].t==='k'&&S.mode==='mock')){
    h+=`<div class="card"><b>記述問題の自己採点</b>${pend.length?'<p class="muted">模範解答と見比べて ○△× をつけると点数に入ります（△は0.5問分）。</p>':''}`+r.map((x,i)=>{const q=QMAP[x.id];if(q.t!=='k')return'';const txt=x.txt||'';
      return `<div style="border-top:1px solid var(--line);padding-top:10px;margin-top:10px"><div class="qtext" style="font-size:15px">${fmt(q.q)}</div>
      <div class="muted">あなたの答え</div><div style="white-space:pre-wrap;background:#fff;border-radius:8px;padding:8px;margin:4px 0 8px">${txt?esc(txt):'（書かなかった）'}</div>
      <div class="muted">模範解答</div><div class="a" style="font-weight:700">${fmt(q.a)}</div>
      <div class="kw">${q.kw.map(k=>`<span class="${k.split('|').some(y=>norm(txt).includes(norm(y)))?'hit':''}">${esc(k.split('|')[0])}</span>`).join('')}</div>
      ${q.s?`<div class="set"><b>🔗 セットで覚える</b>${fmt(q.s)}</div>`:''}
      ${x.ok==null?`<div class="row3"><button class="btn" style="background:var(--ok)" onclick="gradeK(${i},1)">○ 書けた</button><button class="btn" style="background:var(--warn)" onclick="gradeK(${i},0.5)">△ 一部</button><button class="btn" style="background:var(--ng)" onclick="gradeK(${i},0)">× まだ</button></div>`:`<div style="font-weight:800;margin-top:6px;color:${x.ok?'var(--ok)':x.half?'var(--warn)':'var(--ng)'}">${x.ok?'○ 書けた':x.half?'△ 一部':'× まだ'}</div>`}</div>`}).join('')+`</div>`;
  }
  if(S.mode==='mock'){
    const cats={};r.forEach(x=>{const c=UMAP[QMAP[x.id].u].cat;cats[c]=cats[c]||[0,0];cats[c][1]++;if(x.ok)cats[c][0]++});
    const lv={};r.forEach(x=>{const l=QMAP[x.id].lv;lv[l]=lv[l]||[0,0];lv[l][1]++;if(x.ok)lv[l][0]++});
    h+=`<div class="card"><b>分野別</b>`+Object.keys(cats).map(c=>`<div class="fieldrow"><b>${c}</b><div class="bar"><i style="width:${cats[c][0]/cats[c][1]*100}%"></i></div><em>${cats[c][0]}/${cats[c][1]}</em></div>`).join('')+
      `<b>レベル別</b>`+[1,2,3].filter(l=>lv[l]).map(l=>`<div class="fieldrow"><b>${LVN[l]}</b><div class="bar"><i style="width:${lv[l][0]/lv[l][1]*100}%"></i></div><em>${lv[l][0]}/${lv[l][1]}</em></div>`).join('')+`</div>`;
  }
  const wr=r.filter(x=>x.ok===false);
  if(wr.length){h+=`<div class="card"><b>まちがえた問題（まちがいノートに入りました）</b><ol class="wlist">`+wr.map(x=>{const q=QMAP[x.id];
    const a=q.t==='c'?q.a:q.t==='m'?q.a.join('、'):q.t==='o'?q.a.join(' → '):q.t==='n'?q.a+(q.unit||''):q.t==='k'?q.a:q.a.split('|')[0];
    return `<li>${fmt(q.q.split('\n')[0].slice(0,60))}…<br><b style="color:var(--ok)">→ ${fmt(a)}</b></li>`}).join('')+`</ol>
    <button class="btn" onclick="startSession(${esc(JSON.stringify(wr.map(x=>x.id)))},'まちがい直し')">まちがいだけもう一度</button></div>`}
  h+=`<button class="btn sub" onclick="go('home')">ホームへ</button>`;
  return h;
}
// 一問一答
let FL=null;
function startFlash(ids){if(!ids.length){toast('該当する問題がありません');return}FL={ids,i:0,show:false,ok:0};VIEW='flash';render()}
function vFlash(){
  const q=QMAP[FL.ids[FL.i]];
  let h=`<div class="qhead"><button class="iconbtn" onclick="go('home')">✕</button><div class="bar"><i style="width:${FL.i/FL.ids.length*100}%"></i></div><div class="cnt">${FL.i+1}/${FL.ids.length}</div></div>`;
  h+=`<div class="card flash"><div class="qmeta">${UMAP[q.u].cat}・${esc(UMAP[q.u].title)}</div><div class="qtext">${fmt(q.q)}</div>${figHTML(q.f)}`;
  if(FL.show){h+=`<div class="ansbig">${fmt(q.t==='n'?q.a+(q.unit||''):q.a.split('|')[0])}</div>${q.e?`<div class="muted" style="margin-top:8px;text-align:left">${fmt(q.e)}</div>`:''}${q.s?`<div class="set" style="text-align:left"><b>🔗 セットで覚える</b>${fmt(q.s)}</div>`:''}
    <div class="row2"><button class="btn" style="background:var(--ng)" onclick="flashAns(0)">× わからなかった</button><button class="btn" style="background:var(--ok)" onclick="flashAns(1)">○ 言えた</button></div>`}
  else h+=`<button class="btn" onclick="FL.show=true;render()">答えを見る（心の中で答えてから）</button>`;
  return h+'</div>';
}
function flashAns(ok){const q=FL.ids[FL.i];rec(q,!!ok);if(ok)FL.ok++;FL.i++;FL.show=false;
  if(FL.i>=FL.ids.length){toast(`${FL.ids.length}問中 ${FL.ok}問 言えた！`);go('home');return}render()}
// 記録
function vStats(){
  const s=ST.subj,ids=subjQ(s).map(q=>q.id);const t=today();
  let h=topbar('学習の記録')+seg();
  const days=[...Array(14)].map((_,i)=>t-13+i);const mx=Math.max(10,...days.map(d=>(ST.log[d]||{}).n||0));
  h+=`<div class="card"><b>最近14日（両教科）</b><div style="display:flex;align-items:flex-end;gap:4px;height:110px;margin-top:10px">`+days.map(d=>{const l=ST.log[d]||{n:0,ok:0};
    return `<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%"><div style="font-size:9px;color:var(--sub)">${l.n||''}</div><div style="width:100%;height:${l.n/mx*80}px;background:var(--acc);border-radius:4px 4px 0 0;opacity:${d===t?1:.6}"></div><div style="font-size:9px;color:var(--sub)">${dstr(d).split('/')[1]}</div></div>`}).join('')+`</div></div>`;
  let tot=0,okc=0;Object.values(ST.log).forEach(l=>{tot+=l.n;okc+=l.ok});
  h+=`<div class="grid2"><div class="tile"><span>これまでにといた数</span><b style="font-size:26px">${tot}</b></div><div class="tile"><span>正答率</span><b style="font-size:26px">${tot?Math.round(okc/tot*100):0}%</b></div>
   <div class="tile"><span>${SNAME[s]} 習得した問題</span><b style="font-size:26px">${ids.filter(isMast).length}<small style="font-size:13px"> / ${ids.length}</small></b></div><div class="tile"><span>連続学習</span><b style="font-size:26px">${streak()}日</b></div></div>`;
  const us=UNITS.filter(u=>u.s===s).map(u=>{let c=0,x=0;u.q.forEach(id=>{const r=ST.q[id];if(r){c+=r.c;x+=r.x}});return{u,c,x,r:c+x?c/(c+x):1}}).filter(o=>o.c+o.x>=3).sort((a,b)=>a.r-b.r).slice(0,6);
  h+=`<div class="card"><b>にがて単元（正答率が低い順）</b>`+(us.length?us.map(o=>`<button class="unit" onclick="openUnit('${o.u.id}')"><div class="no">${o.u.no}</div><div class="t">${esc(o.u.title)}<small>正答率 ${Math.round(o.r*100)}%</small></div></button>`).join(''):'<p class="muted">まだデータがありません。問題をといていくと表示されます。</p>')+`</div>`;
  return h;
}
function vSet(){
  let h=topbar('設定');
  h+=`<div class="card"><b>1回の問題数（図表・難関・一問一答・復習）</b><div class="pill" style="margin-top:8px">`+[10,15,20,30].map(n=>`<button class="${ST.opt.n===n?'on':''}" onclick="ST.opt.n=${n};save();render()">${n}問</button>`).join('')+`</div></div>`;
  h+=`<div class="card"><b>記録のバックアップ</b><p class="muted">記録はこの端末のブラウザに保存されます${memOnly?'<br><b style="color:var(--ng)">※この画面では保存ができない状態です。閉じると記録が消えます。</b>':''}。機種変更やブラウザのデータ消去の前に、下の文字列をコピーしてメモ帳などに保存しておけます。</p>
   <textarea class="ans" id="bk" style="min-height:70px;font-size:12px" placeholder="ここに表示／貼り付け"></textarea>
   <div class="row2"><button class="btn sub" onclick="exp()">記録を書き出してコピー</button><button class="btn sub" onclick="imp()">貼り付けた記録で復元</button></div></div>`;
  h+=`<div class="card"><b>収録内容</b><p class="muted">理科 ${subjQ('rika').length}問（${UNITS.filter(u=>u.s==='rika').length}単元）／社会 ${subjQ('shakai').length}問（${UNITS.filter(u=>u.s==='shakai').length}単元）<br>単元構成は学研「まるっとチェック」理科・社会に対応。問題・図はこのアプリのオリジナルです。地図：国土地理院「地球地図日本」をもとに作成（jpn-atlas）。統計は概数です。</p></div>`;
  h+=`<button class="btn sub" id="rst" style="color:var(--ng)" onclick="rst()">記録をリセット</button>`;
  return h;
}
function exp(){const t=$('#bk');t.value=btoa(unescape(encodeURIComponent(JSON.stringify(ST))));t.select();
  try{navigator.clipboard.writeText(t.value).then(()=>toast('コピーしました'),()=>toast('文字列を選択してコピーしてね'))}catch(e){toast('文字列を選択してコピーしてね')}}
function imp(){const s=$('#bk').value.trim();if(!s){toast('上の欄に記録の文字列を貼り付けてね');return}try{const o=JSON.parse(decodeURIComponent(escape(atob(s))));if(!o.q)throw 0;ST=Object.assign(ST,o);save();toast('復元しました');render()}catch(e){toast('読み込めませんでした')}}
let RST=0;function rst(){if(!RST){RST=1;$('#rst').textContent='本当に消す？（もう一度押す）';setTimeout(()=>{RST=0;const b=$('#rst');if(b)b.textContent='記録をリセット'},4000);return}RST=0;ST.q={};ST.log={};save();toast('リセットしました');render()}

// fixOk 用に直前の箱を覚える
const _rec=rec;rec=function(id,ok){const r=ST.q[id];const pb=r?r.b:0;_rec(id,ok);ST.q[id].pb=pb;save()};
load();render();

function gradeK(i,v){const x=SES.res[i];if(!x||x.ok!=null)return;x.ok=v>=1;x.half=v===0.5;rec(x.id,v>=1);const y=window.scrollY;render();window.scrollTo(0,y)}
