'use strict';
/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const toD=s=>new Date(s+'T12:00:00');
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const today=()=>iso(new Date());
const MES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const DIA=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const dow=d=>(d.getDay()+6)%7;
const br=s=>s?s.split('-').reverse().join('/'):'';
const sum=(a,f)=>a.reduce((t,x)=>t+(+f(x)||0),0);
const avg=a=>a.length?sum(a,x=>x)/a.length:0;
const pct=(a,b)=>b?Math.round(a/b*100):0;
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const STATUS=['Não iniciada','Em andamento','Pausada','Concluída','Cancelada'];
const COLORS=['#b4566f','#1d171a','#c79a3b','#7d8a63','#6d78a8','#8d6aa8','#8d8389','#c46a4a'];
/* ---------- ícones ---------- */
const IC={home:'M3 11l9-7 9 7M6 10v10h12V10',cal:'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',check:'M4 12l5 5L20 6',wheel:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 9a3 3 0 100 6 3 3 0 000-6zM12 3v6M12 15v6M3 12h6M15 12h6',star:'M12 3l2.6 5.8 6.4.6-4.8 4.2 1.4 6.4-5.6-3.3L6.4 20l1.4-6.4L3 9.4l6.4-.6z',flag:'M5 21V4h13l-3 4 3 4H5',image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',circle:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2',repeat:'M4 11V9a3 3 0 013-3h11l-3-3M20 13v2a3 3 0 01-3 3H6l3 3',sun:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2',chart:'M4 20V10M10 20V4M16 20v-7M2 20h20',cap:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5',bag:'M4 8h16v12H4zM9 8V5h6v3',book:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14',globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',heart:'M12 20S3 15 3 8.5C3 4 9 3 12 7c3-4 9-3 9 1.5C21 15 12 20 12 20z',leaf:'M5 19C4 9 11 4 20 4c0 10-6 16-15 15zM5 19l8-8',sparkle:'M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM19 3v4M17 5h4',users:'M9 5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM3 20c0-7 12-7 12 0M16 5a3.5 3.5 0 010 7M17 15c3 0 4 2 4 5',coin:'M12 3a9 9 0 100 18 9 9 0 000-18zM15 9c-1-2-6-2-6 .5s6 2 6 4.5-5 3-6 1M12 6v12',music:'M9 18V5l10-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM19 16a3 3 0 11-6 0 3 3 0 016 0z',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M4 7l3 2M17 15l3 2M4 17l3-2M17 9l3-2',menu:'M4 7h16M4 12h16M4 17h16',edit:'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3',trash:'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',copy:'M9 9h11v11H9zM15 9V4H4v11h5',up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',plus:'M12 5v14M5 12h14',home2:'M4 20V9l8-6 8 6v11z',pen:'M3 21c6 0 3-4 8-4M14 4l6 6-9 9H5v-6z'};
const icon=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[n]||IC.circle}"/></svg>`;
/* ---------- estado ---------- */
const DEPTS=[['academico','Vida acadêmica','cap'],['carreira','Carreira','bag'],['cursos','Cursos','pen'],['leitura','Leitura','book'],['idiomas','Idiomas','globe'],['saude','Saúde','leaf'],['autocuidado','Autocuidado','heart'],['beleza','Beleza e glow up','sparkle'],['social','Vida social','users'],['desenvolvimento','Desenvolvimento pessoal','sun'],['financas','Finanças','coin'],['lazer','Lazer e hobbies','music'],['familia','Família','home2'],['relacionamentos','Relacionamentos','heart'],['espiritualidade','Espiritualidade','star'],['organizacao','Organização pessoal','check']];
const PAGES={dashboard:['Dashboard principal','home'],calendario:['Calendário','cal'],tarefas:['Tarefas','check'],roda:['Roda de navegação','wheel'],'plano-anual':['Plano anual','star'],'plano-mes':['Plano do mês','cal'],prioridades:['Prioridades','flag'],'vision-board':['Vision board','image'],'roda-vida':['Roda da vida','circle'],habitos:['Hábitos','repeat'],rotina:['Rotina','sun'],'revisao-mensal':['Revisão mensal','pen'],'revisao-trimestral':['Revisão trimestral','chart'],retrospectiva:['Retrospectiva anual','sparkle'],versiculo:['Versículo do dia','heart'],biblia:['Plano de leitura bíblica','book'],ajustes:['Configurações','gear']};
function fresh(){return{
meta:{onboarded:false,name:'Im Planner',year:2027,theme:'amarelo',welcome:'Um ano organizado do seu jeito.',currency:'BRL',userName:'',prios:['Baixa','Média','Alta','Urgente'],dashHidden:[],dashOrder:[],water:8,bookGoal:0},
nav:[{id:'c1',title:'Início',items:['dashboard','calendario','tarefas','roda']},{id:'c2',title:'Planejamento',items:['plano-anual','plano-mes','prioridades','vision-board','roda-vida']},{id:'c3',title:'Acompanhamento',items:['habitos','rotina','revisao-mensal','revisao-trimestral','retrospectiva']},{id:'c4',title:'Vida acadêmica e profissional',items:['d:academico','d:carreira','d:cursos','d:leitura','d:idiomas']},{id:'c5',title:'Vida pessoal',items:['d:saude','d:autocuidado','d:beleza','d:social','d:desenvolvimento','d:financas','d:lazer','d:familia','d:relacionamentos','d:espiritualidade','d:organizacao']}],
pages:{},depts:DEPTS.map(([id,name,ic])=>({id,name,icon:ic,hidden:false,wheel:!['cursos','idiomas','leitura','beleza'].includes(id),subs:[]})),
bible:{start:'',done:{}},verses:{fav:{}},goals:[],tasks:[],events:[],habits:[],blocks:[],templates:[{id:'t1',name:'Minha semana'}],records:[],vision:[],texts:{},lists:{},wheel:{}}}
let S=fresh(),T={},saved={},DB=null,DBREADY=false,ASSETS=null,DL=null,UID=null,timer=null,writing=false;
const LS='im27-v1';
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function loadLocal(){const o=ls.get(LS);if(o&&o.data){Object.assign(S,o.data);S.meta=Object.assign(fresh().meta,S.meta);T=o.t||{}}migrate();for(const k in S)saved[k]=JSON.stringify(S[k])}
/* quem já tinha um menu salvo também recebe as páginas novas */
function migrate(){const miss=['versiculo','biblia'].filter(p=>!S.nav.some(c=>c.items.includes(p)));if(miss.length)S.nav.splice(1,0,{id:'bib',title:'Bíblia',items:miss});if(!S.bible.done)S.bible.done={};if(!S.verses.fav)S.verses.fav={}}
function status(t){const e=$('#sync');if(e)e.textContent=t;const f=$('#syncfoot');if(f)f.textContent=t}
function save(){let ch=false;const now=Date.now();for(const k in S){const j=JSON.stringify(S[k]);if(j!==saved[k]){saved[k]=j;T[k]=now;ch=true}}
if(!ch)return;const ok=ls.set(LS,{data:S,t:T});if(!DB)status(ok?'Salvo neste aparelho':'Não foi possível salvar: exporte um backup');schedule()}
function schedule(){clearTimeout(timer);timer=setTimeout(push,900)}
let remote={};
async function push(){if(!DB||!DBREADY)return;if(writing)return schedule();writing=true;
try{for(const k in S){const t=T[k]||0;if(!t||(remote[k]&&remote[k].t>=t))continue;status('Salvando…');const j=JSON.stringify(S[k]),n=Math.ceil(j.length/60000)||1;
for(let i=0;i<n;i++)await DB.doc(k+'-'+i).set({k,i,n,t,s:j.slice(i*60000,(i+1)*60000)});
for(let i=n;i<(remote[k]?.n||0);i++)await DB.doc(k+'-'+i).delete();remote[k]={t,n}}status('Salvo na sua conta')}
catch(e){status('Salvo só neste aparelho');console.warn(e)}writing=false}
async function pull(){const q=await DB.get();const by={};q.docs.forEach(d=>{const x=d.data();(by[x.k]=by[x.k]||[]).push(x)});let changed=false;
for(const k in by){const all=by[k];const t=Math.max(...all.map(x=>x.t));const head=all.find(x=>x.i===0&&x.t===t);if(!head)continue;const parts=all.filter(x=>x.t===t&&x.i<head.n).sort((a,b)=>a.i-b.i);if(parts.length!==head.n)continue;
remote[k]={t,n:head.n};if(t>(T[k]||0)&&k in S){try{S[k]=JSON.parse(parts.map(x=>x.s).join(''));saved[k]=JSON.stringify(S[k]);T[k]=t;changed=true}catch(e){}}}
S.meta=Object.assign(fresh().meta,S.meta);saved.meta=JSON.stringify(S.meta);migrate();saved.nav=JSON.stringify(S.nav);if(changed)ls.set(LS,{data:S,t:T});return changed}
async function connect(){if(!window.claude?.use){status('Salvo neste aparelho');return}
claude.use('downloads').then(d=>DL=d).catch(()=>{});claude.use('assets').then(a=>ASSETS=a).catch(()=>{});
try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);UID=user&&await user.id();if(!db||!UID){status('Salvo neste aparelho');return}
DB=db.collection('data/users/'+UID);const ch=await pull();DBREADY=true;status('Salvo na sua conta');if(ch){applyTheme();render();if(S.meta.onboarded&&$('#modal').dataset.kind==='setup')closeModal()}schedule()
}catch(e){status('Salvo neste aparelho');DB=null;console.warn(e)}}
document.addEventListener('visibilitychange',async()=>{if(document.hidden){push()}else if(DBREADY&&$('#modal').hidden){try{if(await pull()){applyTheme();render()}}catch(e){}}});
/* ---------- consultas ---------- */
const dept=id=>S.depts.find(d=>d.id===id);
const dname=id=>dept(id)?.name||'Geral';
const deptOpts=()=>[['','Geral'],...S.depts.filter(d=>!d.hidden).map(d=>[d.id,d.name])];
const prioOpts=()=>S.meta.prios.map((p,i)=>[i,p]);
const gp=g=>{if(g.status==='Concluída')return 100;const a=[...(g.steps||[]),...(g.subs||[])];return a.length?pct(a.filter(x=>x.done).length,a.length):clamp(+g.progress||0,0,100)};
const liveGoals=()=>S.goals.filter(g=>g.status!=='Cancelada');
const yearPct=(list=liveGoals())=>Math.round(avg(list.map(gp)));
const isDone=t=>t.status==='Concluída';
const openTask=t=>!isDone(t)&&t.status!=='Cancelada';
const late=t=>openTask(t)&&t.due&&t.due<today();
const planMonth=()=>new Date().getFullYear()==S.meta.year?new Date().getMonth():0;
const mkey=(m,y=S.meta.year)=>y+'-'+pad(+m+1);
const money=v=>{try{return new Intl.NumberFormat('pt-BR',{style:'currency',currency:S.meta.currency}).format(v||0)}catch(e){return (v||0).toFixed(2)}};
const L=k=>S.lists[k]||(S.lists[k]=[]);
const R=(coll,f)=>S.records.filter(r=>r.coll===coll&&(!f||f(r)));
/* Eventos, tarefas, metas e registros com data entram no mesmo calendário */
function occurs(e,d){if(!e.date||d<e.date||(e.until&&d>e.until))return false;const a=toD(e.date),b=toD(d);
switch(e.rec){case'Diária':return true;case'Semanal':return a.getDay()===b.getDay();case'Mensal':return a.getDate()===b.getDate();case'Anual':return d.slice(5)===e.date.slice(5);default:return d===e.date}}
function agenda(d,f){const out=[];
S.events.forEach(e=>{if(occurs(e,d))out.push({title:e.title,time:e.start||'',dept:e.dept,color:e.color,act:'editEvent',id:e.id,kind:'Compromisso',done:e.status==='Concluído',place:e.place})});
S.tasks.forEach(t=>{if(t.due===d&&t.status!=='Cancelada')out.push({title:t.title,time:'',dept:t.dept,color:'#8d8389',act:'editTask',id:t.id,kind:'Tarefa',done:isDone(t)})});
S.goals.forEach(g=>{if(g.due===d&&g.status!=='Cancelada')out.push({title:g.name,time:'',dept:g.dept,color:'#c79a3b',act:'editGoal',id:g.id,kind:'Prazo de meta',done:g.status==='Concluída'})});
S.records.forEach(r=>{const sc=SCHEMA[r.coll];if(!sc?.date)return;const v=r[sc.date];if(!v)return;const hit=sc.yearly||r.kind==='Aniversários'?v.slice(5)===d.slice(5):v===d;if(hit)out.push({title:r.title||r.name,time:r.time||'',dept:r.dept||sc.dept,color:'#8d6aa8',act:'editRec',id:r.id,kind:sc.one,done:['Realizada','Realizado','Aplicada','Paga','Entregue','Feito'].includes(r.status)})});
return out.filter(x=>!f||x.dept===f).sort((a,b)=>a.time.localeCompare(b.time))}
function upcoming(n=6,days=90,f){const out=[];for(let i=0;i<days&&out.length<n;i++){const d=iso(addD(new Date(),i));agenda(d,f).filter(x=>!x.done&&x.kind!=='Tarefa').forEach(x=>out.push({...x,date:d}))}return out.slice(0,n)}
/* ---------- componentes ---------- */
const bar=p=>`<div class="bar" role="progressbar" aria-valuenow="${p}"><i style="width:${p}%"></i></div>`;
const ring=p=>`<div class="ring" style="--p:${p}"><span>${p}%</span></div>`;
const empty=t=>`<p class="empty">${t}</p>`;
const btn=(label,act,data='',cls='')=>`<button class="btn ${cls}" data-act="${act}" ${data}>${label}</button>`;
const ib=(ic,act,id,label,extra='')=>`<button class="ib" data-act="${act}" data-id="${id}" ${extra} aria-label="${label}" title="${label}">${icon(ic)}</button>`;
const card=(title,body,extra='')=>`<section class="card">${title||extra?`<header><h2>${title}</h2><div>${extra}</div></header>`:''}${body}</section>`;
const go=(p,label='Abrir')=>`<button class="link" data-go="${p}">${label} →</button>`;
const stat=(v,l,p)=>`<button class="stat" ${p?`data-go="${p}"`:''}><b>${v}</b><span>${l}</span></button>`;
const hero=(eyebrow,title,sub='',right='')=>`<div class="hero"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>${right}</div>`;
const tabs=(key,list,cur)=>`<div class="tabs" role="tablist">${list.map(([v,l])=>`<button class="tab ${v==cur?'on':''}" data-act="tab" data-key="${key}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>`;
const txt=(key,label,ph='',area=true)=>`<label class="field"><span>${label}</span>${area?`<textarea data-text="${esc(key)}" placeholder="${esc(ph)}">${esc(S.texts[key]||'')}</textarea>`:`<input data-text="${esc(key)}" placeholder="${esc(ph)}" value="${esc(S.texts[key]||'')}">`}</label>`;
function checklist(key,ph){const a=L(key);return (a.length?a.map(x=>`<div class="row ${x.done?'done':''}"><input type="checkbox" data-chg="listCheck" data-key="${esc(key)}" data-id="${x.id}" ${x.done?'checked':''} aria-label="Concluir"><div class="grow"><span>${esc(x.t)}</span></div><div class="acts">${ib('up','listUp',x.id,'Subir',`data-key="${esc(key)}"`)}${ib('edit','listEdit',x.id,'Editar',`data-key="${esc(key)}"`)}${ib('trash','listDel',x.id,'Excluir',`data-key="${esc(key)}"`)}</div></div>`).join(''):empty('Ainda em branco, esperando por você.'))+
`<form class="inline" data-form="listAdd" data-key="${esc(key)}"><input name="t" placeholder="${esc(ph||'Adicionar item')}" aria-label="${esc(ph||'Adicionar item')}"><button class="btn">Adicionar</button></form>`}
/* ---------- modal, avisos e formulários ---------- */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),2600)}
function openModal(html,kind=''){const m=$('#modal');m.innerHTML=`<div class="box" role="dialog" aria-modal="true">${html}</div>`;m.dataset.kind=kind;m.hidden=false;const f=m.querySelector('input:not([type=checkbox]):not([type=file]),textarea');if(f&&innerWidth>900)f.focus()}
function closeModal(){$('#modal').hidden=true;$('#modal').innerHTML='';$('#modal').dataset.kind='';FORM=null;YES=null}
let FORM=null,YES=null;
function ask(msg,fn,label='Excluir'){openModal(`<h2>Confirmar</h2><p>${esc(msg)}</p><footer>${btn('Voltar','close','','g')}${btn(label,'yes','','r')}</footer>`);YES=fn}
/* campos: [chave, rótulo, tipo, opções] */
function fieldHTML([k,label,type='text',opts],v){const n=`name="${k}"`;let c;
if(type==='textarea')c=`<textarea ${n}>${esc(v)}</textarea>`;
else if(type==='select'){const o=(typeof opts==='function'?opts():opts).map(x=>Array.isArray(x)?x:[x,x]);c=`<select ${n}>${o.map(([a,b])=>`<option value="${esc(a)}" ${String(a)===String(v??'')?'selected':''}>${esc(b)}</option>`).join('')}</select>`}
else if(type==='check')return `<label class="field checks"><label><input type="checkbox" ${n} ${v?'checked':''}> ${label}</label></label>`;
else if(type==='list')c=`<textarea ${n} placeholder="Um item por linha">${esc((v||[]).map(x=>x.t).join('\n'))}</textarea>`+((v||[]).length?`<div>${v.map((x,i)=>`<label style="display:flex;gap:8px;padding:3px 0"><input type="checkbox" data-li="${k}" data-t="${esc(x.t)}" ${x.done?'checked':''}> ${esc(x.t)}</label>`).join('')}</div>`:'');
else if(type==='image')c=`<input type="file" accept="image/*" data-img="${k}"><input type="hidden" ${n} value="${esc(v)}">${v?`<img class="photo" alt="Imagem atual" src="${esc(v)}">${btn('Remover imagem','rmImg',`type="button" data-k="${k}"`,'g')}`:''}`;
else if(type==='color')c=`<input type="color" ${n} value="${esc(v||COLORS[0])}">`;
else if(type==='icon')c=`<select ${n}>${Object.keys(IC).map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('')}</select>`;
else c=`<input type="${type}" ${n} value="${esc(v)}" ${type==='number'?'step="any"':''}>`;
return `<div class="field" role="group" aria-label="${esc(label)}"><span>${label}</span>${c}</div>`}
function form(title,fields,values,onSave,onDel){FORM={fields,values,onSave,onDel};openModal(`<h2 style="margin-bottom:14px">${title}</h2><form data-form="modal">${fields.map(f=>fieldHTML(f,values[f[0]])).join('')}<footer>${onDel?btn('Excluir','formDel','type="button"','g'):''}${btn('Cancelar','close','type="button"','g')}<button class="btn">Salvar</button></footer></form>`)}
function readForm(el){const o={};for(const[k,,type='text']of FORM.fields){const i=el.elements[k];if(!i)continue;
if(type==='check')o[k]=i.checked;else if(type==='number')o[k]=i.value===''?'':+i.value;
else if(type==='list'){const done={};el.querySelectorAll(`[data-li="${k}"]`).forEach(c=>done[c.dataset.t]=c.checked);o[k]=i.value.split('\n').map(s=>s.trim()).filter(Boolean).map(t=>({t,done:!!done[t]}))}
else o[k]=i.value.trim?i.value.trim():i.value}return o}
async function imageFile(file){const url=URL.createObjectURL(file);const img=new Image();await new Promise((r,j)=>{img.onload=r;img.onerror=j;img.src=url});
const max=ASSETS?1400:520,s=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*s;c.height=img.height*s;c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);
if(ASSETS){const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));return (await ASSETS.upload(b)).url}return c.toDataURL('image/jpeg',.72)}
/* ---------- navegação ---------- */
const ui={};
let PAGE='dashboard';
const pinfo=id=>{if(id.startsWith('d:')){const d=dept(id.slice(2));return d&&{name:d.name,icon:d.icon,hidden:d.hidden||S.pages[id]?.hidden}}const p=PAGES[id];return p&&{name:S.pages[id]?.name||p[0],icon:S.pages[id]?.icon||p[1],hidden:S.pages[id]?.hidden}};
const slug=p=>p.startsWith('d:')?'area-'+p.slice(2):p;
function goTo(p){PAGE=p;try{location.hash=slug(p)}catch(e){}document.body.classList.remove('menu');render();scrollTo(0,0)}
addEventListener('hashchange',()=>{const h=location.hash.slice(1);const p=h.startsWith('area-')?'d:'+h.slice(5):h;if(p&&p!==PAGE&&(PAGES[p]||p.startsWith('d:'))){PAGE=p;render();scrollTo(0,0)}});
function count(p){if(p==='tarefas')return S.tasks.filter(openTask).length;if(p==='plano-anual')return liveGoals().filter(g=>g.status!=='Concluída').length;if(p==='prioridades')return L('prio-'+mkey(planMonth())).filter(x=>!x.done).length;if(p.startsWith('d:'))return S.tasks.filter(t=>t.dept===p.slice(2)&&openTask(t)).length+liveGoals().filter(g=>g.dept===p.slice(2)&&g.status!=='Concluída').length;return 0}
function sidebar(){const s=$('#side');const q=ui.q||'';
if(!$('#search')){s.innerHTML=`<div class="brand"><span id="bname"></span><small id="byear"></small></div><input id="search" type="search" placeholder="Pesquisar no planner" aria-label="Pesquisa global"><div id="results"></div><nav id="nav"></nav>`;}
$('#bname').textContent=S.meta.name;$('#byear').textContent='Year · '+String(S.meta.year).slice(-2)+'’';$('#topname').textContent=S.meta.name;
$('#results').innerHTML=q?search(q):'';$('#nav').hidden=!!q;
$('#nav').innerHTML=S.nav.map(c=>{const items=c.items.filter(p=>{const i=pinfo(p);return i&&!i.hidden});return `<button class="cat" data-act="toggleCat" data-id="${c.id}" aria-expanded="${!ls.get('cat-'+c.id)}"><span>${esc(c.title)}</span><span>${ls.get('cat-'+c.id)?'+':'−'}</span></button>${ls.get('cat-'+c.id)?'':items.map(p=>{const i=pinfo(p),n=count(p);return `<button class="nv ${p===PAGE?'on':''}" data-go="${p}" ${p===PAGE?'aria-current="page"':''}>${icon(i.icon)}<span>${esc(i.name)}</span>${n?`<b>${n}</b>`:''}</button>`}).join('')}`}).join('')+
`<button class="sidebtn" data-act="newDept">${icon('plus')} Novo departamento</button><button class="sidebtn" data-act="goSet" data-v="menu">${icon('edit')} Personalizar menu</button><button class="nv ${PAGE==='ajustes'?'on':''}" data-go="ajustes" style="margin-top:8px">${icon('gear')} Configurações</button>
<div class="pals">${THEMES.map(([v,l,c])=>`<button class="pal ${S.meta.theme===v?'on':''}" style="background:${c}" data-act="theme" data-v="${v}" aria-label="Paleta ${l}" title="${l}"></button>`).join('')}</div><p id="syncfoot" style="font-size:11px;opacity:.6;padding:0 10px">${esc($('#sync').textContent)}</p>`}
const THEMES=[['amarelo','Amarelo e preto','linear-gradient(135deg,#111 50%,#f8e58c 50%)'],['manteiga','Amarelo manteiga','#f7e39a'],['cinza','Cinza','#8b878f'],['rosa','Rosa','#c2607f'],['creme','Creme','#e8d5bd'],['lilas','Lilás','#a98fd0']];
function applyTheme(){document.documentElement.dataset.theme=S.meta.theme}
function search(q){const n=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const k=n(q),r=[];const hit=(...a)=>n(a.join(' ')).includes(k);
[...Object.keys(PAGES),...S.depts.map(d=>'d:'+d.id)].forEach(p=>{const i=pinfo(p);if(i&&!i.hidden&&hit(i.name))r.push([i.name,'Página',`data-go="${p}"`])});
S.goals.forEach(g=>hit(g.name,g.desc,g.notes,g.why)&&r.push([g.name,'Meta',`data-act="editGoal" data-id="${g.id}"`]));
S.tasks.forEach(t=>hit(t.title,t.desc,t.obs)&&r.push([t.title,'Tarefa',`data-act="editTask" data-id="${t.id}"`]));
S.events.forEach(t=>hit(t.title,t.desc,t.place)&&r.push([t.title,'Compromisso',`data-act="editEvent" data-id="${t.id}"`]));
S.habits.forEach(h=>hit(h.name)&&r.push([h.name,'Hábito','data-go="habitos"']));
S.records.forEach(x=>{if(SCHEMA[x.coll]&&hit(...Object.values(x).filter(v=>typeof v==='string'&&!v.startsWith('data:'))))r.push([x.title||x.name||SCHEMA[x.coll].one,SCHEMA[x.coll].one,`data-act="editRec" data-id="${x.id}"`])});
S.vision.forEach(v=>hit(v.title,v.text)&&r.push([v.title||v.text,'Vision board','data-go="vision-board"']));
for(const key in S.texts)if(hit(S.texts[key]))r.push([S.texts[key].slice(0,40),'Anotação',`data-go="${textPage(key)}"`]);
for(const key in S.lists)S.lists[key].forEach(x=>hit(x.t)&&r.push([x.t,'Item',`data-go="${textPage(key)}"`]));
return r.length?r.slice(0,25).map(([t,k,a])=>`<button class="nv" ${a}><span>${esc(t)}</span><small>${k}</small></button>`).join(''):'<p style="padding:6px 10px;opacity:.7">Nada encontrado.</p>'}
function textPage(k){if(k.startsWith('bib-'))return 'biblia';if(k.startsWith('vr-'))return 'versiculo';if(k.startsWith('notes-'))return 'd:'+k.slice(6);if(k.startsWith('sub-'))return 'd:'+k.split('-')[1];if(k.startsWith('rm-'))return 'revisao-mensal';if(k.startsWith('rq-'))return 'revisao-trimestral';if(k.startsWith('ry-'))return 'retrospectiva';if(k.startsWith('ver-'))return 'vision-board';if(k.startsWith('m-')||/^(dates|dev|quit|proj|forget|prio-\d)/.test(k))return k.startsWith('prio-')?'prioridades':'plano-mes';return 'plano-anual'}
function render(){sidebar();const m=$('#main');const y=scrollY;const sc=[...m.querySelectorAll('.tabs,.scroll')].map(e=>e.scrollLeft),fresh_=ui.last!==PAGE;
let html;if(PAGE.startsWith('d:'))html=dept(PAGE.slice(2))?deptPage(PAGE.slice(2)):VIEW.dashboard();else html=(VIEW[PAGE]||VIEW.dashboard)();
m.innerHTML=`<div class="${ui.last===PAGE?'':'page'}">${html}</div>`;ui.last=PAGE;m.querySelectorAll('.tabs,.scroll').forEach((e,i)=>e.scrollLeft=sc[i]||0);const th=fresh_&&m.querySelector('[data-today]');if(th){const box=th.closest('.scroll');box.scrollLeft=Math.max(0,th.offsetLeft-box.clientWidth+80)}scrollTo(0,y)}
const commit=msg=>{save();render();if(msg)toast(msg)};
/* ---------- eventos globais ---------- */
const A={},C={},F={};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){ui.q='';const s=$('#search');if(s)s.value='';closeModal();goTo(g.dataset.go);return}
const a=e.target.closest('[data-act]');if(a&&A[a.dataset.act]){A[a.dataset.act](a.dataset,a,e)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();document.body.classList.remove('menu')}if((e.key==='Enter'||e.key===' ')&&e.target.matches('path[data-go]')){e.preventDefault();goTo(e.target.dataset.go)}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='search'){ui.q=t.value.trim();sidebar();return}
if(t.dataset.text!==undefined){S.texts[t.dataset.text]=t.value;if(!t.value)delete S.texts[t.dataset.text];save()}
if(t.dataset.live)C[t.dataset.live](t.dataset,t)});
document.addEventListener('change',async e=>{const t=e.target;
if(t.dataset.img&&t.files[0]){const h=t.form.elements[t.dataset.img],sub=t.form.querySelector('footer .btn:not([type])');sub.disabled=true;toast('Preparando imagem…');try{h.value=await imageFile(t.files[0]);toast('Imagem pronta')}catch(x){toast('Não consegui ler essa imagem. Tente JPG ou PNG.')}sub.disabled=false;return}
if(t.dataset.chg)C[t.dataset.chg](t.dataset,t)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.form;if(k==='modal'){const o=readForm(f),fn=FORM.onSave;const first=FORM.fields[0];if((first[2]||'text')==='text'&&!o[first[0]]){toast('Preencha: '+first[1]);return}closeModal();fn(o);commit('Salvo')}else F[k](f.dataset,f)});
A.openMenu=()=>document.body.classList.add('menu');A.closeMenu=()=>document.body.classList.remove('menu');
A.close=()=>closeModal();A.yes=()=>{const f=YES;closeModal();if(f){f();commit('Feito')}};
A.formDel=()=>{const f=FORM.onDel;ask('Excluir este item? Esta ação não pode ser desfeita.',f)};
A.rmImg=(d,el)=>{const f=el.closest('form');f.elements[d.k].value='';el.previousElementSibling.remove();el.remove()};
A.tab=d=>{ui[d.key]=d.v;render()};
A.theme=d=>{S.meta.theme=d.v;applyTheme();commit()};
A.toggleCat=d=>{ls.set('cat-'+d.id,!ls.get('cat-'+d.id));sidebar()};
F.listAdd=(d,f)=>{const v=f.elements.t.value.trim();if(!v)return;L(d.key).push({id:uid(),t:v,done:false});commit();const i=$(`form[data-key="${CSS.escape(d.key)}"] input`);i&&i.focus()};
C.listCheck=(d,el)=>{L(d.key).find(x=>x.id===d.id).done=el.checked;commit()};
A.listDel=d=>ask('Excluir este item?',()=>{S.lists[d.key]=L(d.key).filter(x=>x.id!==d.id)});
A.listEdit=d=>{const x=L(d.key).find(y=>y.id===d.id);form('Editar item',[['t','Texto']],x,o=>Object.assign(x,o))};
function move(arr,id,dir=-1,same=()=>true){const i=arr.findIndex(x=>x.id===id);let j=i+dir;while(j>=0&&j<arr.length&&!same(arr[j]))j+=dir;if(j>=0&&j<arr.length)[arr[i],arr[j]]=[arr[j],arr[i]]}
A.listUp=d=>{move(L(d.key),d.id);commit()};
