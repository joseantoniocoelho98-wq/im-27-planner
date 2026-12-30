'use strict';
/* nome|total de versículos do livro|versículos por capítulo */
const BOOKS=`Gênesis|1533|31 25 24 26 32 22 24 22 29 32 32 20 18 24 21 16 27 33 38 18 34 24 20 67 34 35 46 22 35 43 55 32 20 31 29 43 36 30 23 23 57 38 34 34 28 34 31 22 33 26
Êxodo|1213|22 25 22 31 23 30 25 32 35 29 10 51 22 31 27 36 16 27 25 26 36 31 33 18 40 37 21 43 46 38 18 35 23 35 35 38 29 31 43 38
Levítico|859|17 16 17 35 19 30 38 36 24 20 47 8 59 57 33 34 16 30 37 27 24 33 44 23 55 46 34
Números|1288|54 34 51 49 31 27 89 26 23 36 35 16 33 45 41 50 13 32 22 29 35 41 30 25 18 65 23 31 40 16 54 42 56 29 34 13
Deuteronômio|959|46 37 29 49 33 25 26 20 29 22 32 32 18 29 23 22 20 22 21 20 23 30 25 22 19 19 26 68 29 20 30 52 29 12
Josué|658|18 24 17 24 15 27 26 35 27 43 23 24 33 15 63 10 18 28 51 9 45 34 16 33
Juízes|618|36 23 31 24 31 40 25 35 57 18 40 15 25 20 20 31 13 31 30 48 25
Rute|85|22 23 18 22
1 Samuel|810|28 36 21 22 12 21 17 22 27 27 15 25 23 52 35 23 58 30 24 42 15 23 29 22 44 25 12 25 11 31 13
2 Samuel|695|27 32 39 12 25 23 29 18 13 19 27 31 39 33 37 23 29 33 43 26 22 51 39 25
1 Reis|816|53 46 28 34 18 38 51 66 28 29 43 33 34 31 34 34 24 46 21 43 29 53
2 Reis|719|18 25 27 44 27 33 20 29 37 36 21 21 25 29 38 20 41 37 37 21 26 20 37 20 30
1 Crônicas|942|54 55 24 43 26 81 40 40 44 14 47 40 14 17 29 43 27 17 19 8 30 19 32 31 31 32 34 21 30
2 Crônicas|822|17 18 17 22 14 42 22 18 31 19 23 16 22 15 19 14 19 34 11 37 20 12 21 27 28 23 9 27 36 27 21 33 25 33 27 23
Esdras|280|11 70 13 24 17 22 28 36 15 44
Neemias|406|11 20 32 23 19 19 73 18 38 39 36 47 31
Ester|167|22 23 15 17 14 14 10 17 32 3
Jó|1070|22 13 26 21 27 30 21 22 35 22 20 25 28 22 35 22 16 21 29 29 34 30 17 25 6 14 23 28 25 31 40 22 33 37 16 33 24 41 30 24 34 17
Salmos|2461|6 12 8 8 12 10 17 9 20 18 7 8 6 7 5 11 15 50 14 9 13 31 6 10 22 12 14 9 11 12 24 11 22 22 28 12 40 22 13 17 13 11 5 26 17 11 9 14 20 23 19 9 6 7 23 13 11 11 17 12 8 12 11 10 13 20 7 35 36 5 24 20 28 23 10 12 20 72 13 19 16 8 18 12 13 17 7 18 52 17 16 15 5 23 11 13 12 9 9 5 8 28 22 35 45 48 43 13 31 7 10 10 9 8 18 19 2 29 176 7 8 9 4 8 5 6 5 6 8 8 3 18 3 3 21 26 9 8 24 13 10 7 12 15 21 10 20 14 9 6
Provérbios|915|33 22 35 27 23 35 27 36 18 32 31 28 25 35 33 33 28 24 29 30 31 29 35 34 28 28 27 28 27 33 31
Eclesiastes|222|18 26 22 16 20 12 29 17 18 20 10 14
Cânticos|117|17 17 11 16 16 13 13 14
Isaías|1292|31 22 26 6 30 13 25 22 21 34 16 6 22 32 9 14 14 7 25 6 17 25 18 23 12 21 13 29 24 33 9 20 24 17 10 22 38 22 8 31 29 25 28 28 25 13 15 22 26 11 23 15 12 17 13 12 21 14 21 22 11 12 19 12 25 24
Jeremias|1364|19 37 25 31 31 30 34 22 26 25 23 17 27 22 21 21 27 23 15 18 14 30 40 10 38 24 22 17 32 24 40 44 26 22 19 32 21 28 18 16 18 22 13 30 5 28 7 47 39 46 64 34
Lamentações|154|22 22 66 22 22
Ezequiel|1273|28 10 27 17 17 14 27 18 11 22 25 28 23 23 8 63 24 32 14 49 32 31 49 27 17 21 36 26 21 26 18 32 33 31 15 38 28 23 29 49 26 20 27 31 25 24 23 35
Daniel|357|21 49 30 37 31 28 28 27 27 21 45 13
Oseias|197|11 23 5 19 15 11 16 14 17 15 12 14 16 9
Joel|73|20 32 21
Amós|146|15 16 15 13 27 14 17 14 15
Obadias|21|21
Jonas|48|17 10 10 11
Miqueias|105|16 13 12 13 15 16 20
Naum|47|15 13 19
Habacuque|56|17 20 19
Sofonias|53|18 15 20
Ageu|38|15 23
Zacarias|211|21 13 10 14 11 15 14 23 17 12 17 14 9 21
Malaquias|55|14 17 18 6
Mateus|1071|25 23 17 25 48 34 29 34 38 42 30 50 58 36 39 28 27 35 30 34 46 46 39 51 46 75 66 20
Marcos|678|45 28 35 41 43 56 37 38 50 52 33 44 37 72 47 20
Lucas|1151|80 52 38 44 39 49 50 56 62 42 54 59 35 35 32 31 37 43 48 47 38 71 56 53
João|879|51 25 36 54 47 71 53 59 41 42 57 50 38 31 27 33 26 40 42 31 25
Atos|1007|26 47 26 37 42 15 60 40 43 48 30 25 52 28 41 40 34 28 41 38 40 30 35 27 27 32 44 31
Romanos|433|32 29 31 25 21 23 25 39 33 21 36 21 14 23 33 27
1 Coríntios|437|31 16 23 21 13 20 40 13 27 33 34 31 13 40 58 24
2 Coríntios|257|24 17 18 18 21 18 16 24 15 18 33 21 14
Gálatas|149|24 21 29 31 26 18
Efésios|155|23 22 21 32 33 24
Filipenses|104|30 30 21 23
Colossenses|95|29 23 25 18
1 Tessalonicenses|89|10 20 13 18 28
2 Tessalonicenses|47|12 17 18
1 Timóteo|113|20 15 16 16 25 21
2 Timóteo|83|18 26 17 22
Tito|46|16 15 15
Filemom|25|25
Hebreus|303|14 18 19 16 14 20 28 13 28 39 40 29 25
Tiago|108|27 26 18 17 20
1 Pedro|105|25 25 22 19 14
2 Pedro|61|21 22 18
1 João|105|10 29 24 21 21
2 João|13|13
3 João|14|14
Judas|25|25
Apocalipse|404|20 29 22 11 14 17 17 13 21 11 19 17 18 20 8 21 18 24 21 15 27 21`.split('\n').map(l=>{const[n,t,v]=l.split('|');return{n,t:+t,v:v.split(' ').map(Number)}});
const CHAPS=BOOKS.flatMap((b,bi)=>b.v.map((v,i)=>({bi,c:i+1,v})));
const TOTAL_V=CHAPS.reduce((a,c)=>a+c.v,0);
/* 365 dias, em ordem, equilibrados pelo número de versículos */
const PLAN=(()=>{const days=[];let i=0,acc=0;for(let d=1;d<=365;d++){const goal=TOTAL_V*d/365,ch=[];do{ch.push(CHAPS[i]);acc+=CHAPS[i].v;i++}while(i<CHAPS.length&&CHAPS.length-i>365-d&&(d===365||acc+CHAPS[i].v/2<=goal));days.push({d,ch,v:ch.reduce((a,c)=>a+c.v,0)})}return days})();
function dayRef(p){const g=[];p.ch.forEach(c=>{const l=g[g.length-1];if(l&&l.bi===c.bi)l.to=c;else g.push({bi:c.bi,from:c,to:c})});
return g.map(x=>{const n=BOOKS[x.bi].n;return x.from===x.to?`${n} ${x.from.c}:1–${x.from.v}`:`${n} ${x.from.c}:1 – ${x.to.c}:${x.to.v}`}).join(' · ')}
/* ---------- progresso ---------- */
const B=()=>S.bible;
const diffDays=(a,b)=>Math.round((toD(b)-toD(a))/864e5);
const planDay=()=>B().start?diffDays(B().start,today())+1:0;
const dateOf=d=>B().start?iso(addD(toD(B().start),d-1)):'';
function bStats(){const done=PLAN.filter(p=>B().done[p.d]),verses=sum(done,p=>p.v),dates=new Set(Object.values(B().done));
let streak=0,x=new Date();if(!dates.has(iso(x)))x=addD(x,-1);while(dates.has(iso(x))){streak++;x=addD(x,-1)}
return{n:done.length,verses,pct:done.length===365?100:Math.floor(verses/TOTAL_V*1000)/10,left:365-done.length,streak,chapters:sum(done,p=>p.ch.length),behind:B().start?clamp(planDay()-1,0,365)-PLAN.slice(0,clamp(planDay()-1,0,365)).filter(p=>B().done[p.d]).length:0}}
C.bibleDay=(d,el)=>{if(el.checked)B().done[d.d]=today();else delete B().done[d.d];commit(el.checked?(Object.keys(B().done).length===365?'Você concluiu a Bíblia inteira!':'Leitura concluída'):'Marcação removida')};
C.bibleStart=(d,el)=>{if(el.value){B().start=el.value;ui.bm=undefined;commit('Plano ajustado')}};
A.bibleStartQuick=d=>{B().start=d.v||today();ui.bm=undefined;commit('Plano iniciado')};
A.bibleOpen=d=>{ui['bo'+d.d]=!ui['bo'+d.d];render()};
A.bibleGo=d=>{ui.bm=dateOf(+d.d).slice(0,7);ui['bo'+d.d]=true;render();const e=$('#bd'+d.d);e&&e.scrollIntoView({block:'center'})};
const chapNotes=p=>p.ch.map(c=>txt(`bib-c-${c.bi}-${c.c}`,`${BOOKS[c.bi].n} ${c.c} (versículos 1 a ${c.v})`,'O que este capítulo me disse?')).join('');
const dayNotes=p=>txt('bib-d-'+p.d,'Reflexão da leitura do dia','Uma frase, uma oração, um aprendizado')+chapNotes(p);
function dayRow(p){const ok=!!B().done[p.d],date=dateOf(p.d),open=ui['bo'+p.d];return `<div id="bd${p.d}" class="row ${ok?'done':''} ${!ok&&date&&date<today()?'late':''}" style="align-items:flex-start;flex-wrap:wrap"><input type="checkbox" data-chg="bibleDay" data-d="${p.d}" ${ok?'checked':''} aria-label="Concluir dia ${p.d}"><div class="grow"><span>Dia ${p.d} · ${dayRef(p)}</span><small>${date?br(date)+' · ':''}${p.ch.length} capítulo(s) · ${p.v} versículos</small></div><button class="link" data-act="bibleOpen" data-d="${p.d}" aria-expanded="${!!open}">${open?'Fechar':'Anotar'}</button>${open?`<div style="flex-basis:100%">${dayNotes(p)}</div>`:''}</div>`}
VIEW.biblia=()=>{const s=bStats(),start=B().start,td=planDay(),cur=PLAN[clamp(td||1,1,365)-1],ok=!!B().done[cur.d];
const months=[];for(let d=1;d<=365;d++){const k=start?dateOf(d).slice(0,7):String(Math.min(11,Math.floor((d-1)/30.42)));if(!months.includes(k))months.push(k)}
const keyOf=d=>start?dateOf(d).slice(0,7):String(Math.min(11,Math.floor((d-1)/30.42)));
const m=months.includes(ui.bm)?ui.bm:keyOf(cur.d);const label=k=>start?MES[+k.slice(5)-1].slice(0,3)+' '+k.slice(2,4):'Parte '+(+k+1);
const eyebrow=!start?'Dia 1 · escolha quando começar':td<1?`Começa em ${1-td} dia(s) · prévia do dia 1`:td>365?'Plano de 365 dias encerrado':`Leitura de hoje · dia ${td} de 365`;
return hero('Bíblia em 1 ano','Plano de leitura','De Gênesis a Apocalipse, um dia de cada vez.',ring(Math.floor(s.pct)))+
`<section class="card today"><div class="eyebrow" style="color:var(--rose)">${eyebrow}</div><h2>${dayRef(cur)}</h2><p class="mut">${cur.ch.length} capítulo(s) · ${cur.v} versículos</p><label class="checks"><label><input type="checkbox" data-chg="bibleDay" data-d="${cur.d}" ${ok?'checked':''}> ${ok?'Leitura concluída':'Marcar como concluída'}</label></label>${dayNotes(cur).replace(/<label class="field">/g,'<label class="field" style="margin-top:10px">')}</section>`+
card('Meu progresso',`<p><b>${s.pct.toLocaleString('pt-BR')}% da Bíblia lida</b> · ${s.verses.toLocaleString('pt-BR')} de ${TOTAL_V.toLocaleString('pt-BR')} versículos</p>${bar(s.pct)}<div class="grid sm" style="margin-top:14px">${stat(s.n+'/365','Dias concluídos')}${stat(s.left,'Dias restantes')}${stat(s.streak,'Dias seguidos')}${stat(s.chapters+'/1189','Capítulos')}</div>`+
`<label class="field"><span>Data de início</span><input type="date" data-chg="bibleStart" value="${start}"></label>${start?`<p class="mut">Término previsto: ${br(dateOf(365))}${s.behind>0?` · ${s.behind} leitura(s) anterior(es) em aberto, no seu ritmo`:''}</p>`:`<div class="inline">${btn('Começar hoje','bibleStartQuick')}${btn('Começar em 01/01/'+S.meta.year,'bibleStartQuick',`data-v="${S.meta.year}-01-01"`,'g')}</div>`}`)+
`<div class="tabs">${months.map(k=>`<button class="tab ${k===m?'on':''}" data-act="tab" data-key="bm" data-v="${k}">${label(k)}</button>`).join('')}</div>`+
card(start?MES[+m.slice(5)-1]+' '+m.slice(0,4):'Parte '+(+m+1),PLAN.filter(p=>keyOf(p.d)===m).map(dayRow).join(''))};
/* ---------- versículo do dia ---------- */
const vIndex=date=>{const n=Math.round(toD(date)/864e5);return ((n%VERSES.length)+VERSES.length)%VERSES.length};
const vGet=id=>VERSES.find(v=>v[0]===id);
const vShare=v=>`“${v[1]}” — ${v[0]} (Almeida)`;
const vButtons=id=>{const fav=S.verses.fav[id];return `<div class="vbtns"><button class="btn g" data-act="vFav" data-id="${id}" aria-pressed="${!!fav}">${fav?'♥ Favorito':'♡ Favoritar'}</button><button class="btn g" data-act="vCopy" data-id="${id}">Copiar</button><button class="btn g" data-act="vSend" data-id="${id}">Compartilhar</button></div>`};
const vCard=(date,big)=>{const v=VERSES[vIndex(date)];return `<figure class="verse ${big?'big':''}"><div class="eyebrow">${date===today()?'Versículo do dia':br(date)}</div><blockquote>“${v[1]}”</blockquote><figcaption>${v[0]}</figcaption>${vButtons(v[0])}</figure>`};
A.vFav=d=>{if(S.verses.fav[d.id])delete S.verses.fav[d.id];else S.verses.fav[d.id]=today();commit()};
function copyText(t){const fallback=()=>openModal(`<h2>Copiar versículo</h2><textarea style="min-height:140px">${esc(t)}</textarea><footer>${btn('Fechar','close')}</footer>`);try{navigator.clipboard.writeText(t).then(()=>toast('Copiado'),fallback)}catch(e){fallback()}}
A.vCopy=d=>copyText(vShare(vGet(d.id)));
A.vSend=d=>{const t=vShare(vGet(d.id));openModal(`<h2>Compartilhar</h2><p>${esc(t)}</p><footer>${btn('Fechar','close','','g')}${btn('Copiar','vCopy',`data-id="${esc(d.id)}"`,'g')}${navigator.share&&!window.claude?btn('Outros apps','vNative',`data-id="${esc(d.id)}"`,'g'):''}<a class="btn" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">WhatsApp</a></footer>`)};
A.vNative=d=>navigator.share({text:vShare(vGet(d.id))}).catch(()=>{});
A.vPick=d=>{ui.vd=d.v;ui.vt='hoje';render();scrollTo(0,0)};
A.vMore=()=>{ui.vn=(ui.vn||14)+30;render()};
VIEW.versiculo=()=>{const t=ui.vt||'hoje',date=ui.vd&&ui.vd<=today()?ui.vd:today(),v=VERSES[vIndex(date)];let body;
if(t==='hoje')body=vCard(date,true)+card('Minha reflexão',txt('vr-'+v[0],v[0],'O que este versículo me diz?'))+(date!==today()?`<div class="tools">${btn('Voltar para hoje','vPick',`data-v="${today()}"`)}</div>`:'');
else if(t==='anteriores'){const n=ui.vn||14;body=card('Dias anteriores',[...Array(n)].map((_,i)=>{const x=iso(addD(new Date(),-i-1)),y=VERSES[vIndex(x)];return `<button class="nv" style="color:inherit;display:block;border-bottom:1px solid var(--line);border-radius:0" data-act="vPick" data-v="${x}"><small class="mut">${br(x)} · ${y[0]}</small><br>${y[1]}</button>`}).join('')+`<div class="inline">${btn('Ver mais dias','vMore','','g')}</div>`)}
else if(t==='favoritos'){const l=Object.keys(S.verses.fav).map(vGet).filter(Boolean);body=l.length?l.map(x=>card(x[0],`<p style="font:italic 21px/1.35 var(--serif)">“${x[1]}”</p>`+vButtons(x[0])+txt('vr-'+x[0],'Minha reflexão'))).join(''):card('',empty('Toque no coração para guardar os versículos que falam com você.'))}
else{const l=VERSES.filter(x=>S.texts['vr-'+x[0]]);body=l.length?l.map(x=>card(x[0],`<p class="mut">“${x[1]}”</p>`+txt('vr-'+x[0],'Minha reflexão'))).join(''):card('',empty('Suas reflexões aparecem aqui.'))}
return hero('Bíblia','Versículo do dia','Uma palavra para levar com você.')+tabs('vt',[['hoje','Hoje'],['anteriores','Anteriores'],['favoritos','Favoritos'],['reflexoes','Reflexões']],t)+body+`<p class="mut">Redação tradicional da tradução de João Ferreira de Almeida. São ${VERSES.length} versículos, que se alternam dia a dia.</p>`};
const VERSES=[["Lucas 1:37","Porque para Deus nada é impossível."],
["1 Tessalonicenses 5:17","Orai sem cessar."],
["Salmos 24:1","Do Senhor é a terra e a sua plenitude, o mundo e aqueles que nele habitam."],
["Lucas 6:31","E como vós quereis que os homens vos façam, da mesma maneira fazei-lhes vós também."],
["Salmos 19:1","Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos."],
["2 Coríntios 5:7","Porque andamos por fé e não por vista."],
["Salmos 51:10","Cria em mim, ó Deus, um coração puro e renova em mim um espírito reto."],
["1 João 4:19","Nós o amamos porque ele nos amou primeiro."],
["Salmos 56:3","Em qualquer tempo em que eu temer, confiarei em ti."],
["Mateus 7:7","Pedi, e dar-se-vos-á; buscai e encontrareis; batei, e abrir-se-vos-á."],
["Lamentações 3:23","Novas são cada manhã; grande é a tua fidelidade."],
["Josué 1:9","Não to mandei eu? Esforça-te e tem bom ânimo; não pasmes, nem te espantes, porque o Senhor, teu Deus, é contigo, por onde quer que andares."],
["Salmos 150:6","Tudo quanto tem fôlego louve ao Senhor. Louvai ao Senhor!"],
["Salmos 55:22","Lança o teu cuidado sobre o Senhor, e ele te susterá; nunca permitirá que o justo seja abalado."],
["Números 6:25","O Senhor faça resplandecer o seu rosto sobre ti e tenha misericórdia de ti."],
["1 Coríntios 16:14","Todas as vossas coisas sejam feitas com caridade."],
["João 13:34","Um novo mandamento vos dou: Que vos ameis uns aos outros; como eu vos amei a vós."],
["Mateus 5:9","Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus."],
["Salmos 8:1","Ó Senhor, Senhor nosso, quão admirável é o teu nome em toda a terra!"],
["Tiago 1:5","E, se algum de vós tem falta de sabedoria, peça-a a Deus, que a todos dá liberalmente e não o lança em rosto; e ser-lhe-á dada."],
["Salmos 37:5","Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará."],
["Provérbios 17:22","O coração alegre serve de bom remédio, mas o espírito abatido virá a secar os ossos."],
["Filipenses 4:13","Posso todas as coisas naquele que me fortalece."],
["João 14:27","Deixo-vos a paz, a minha paz vos dou; não vo-la dou como o mundo a dá. Não se turbe o vosso coração, nem se atemorize."],
["Salmos 46:5","Deus está no meio dela; não será abalada; Deus a ajudará ao romper da manhã."],
["Sofonias 3:17","O Senhor, teu Deus, está no meio de ti, poderoso para te salvar."],
["Números 6:24","O Senhor te abençoe e te guarde."],
["Filipenses 4:4","Regozijai-vos, sempre, no Senhor; outra vez digo: regozijai-vos."],
["João 15:5","Eu sou a videira, vós, as varas; quem está em mim, e eu nele, este dá muito fruto, porque sem mim nada podereis fazer."],
["2 Coríntios 12:9","A minha graça te basta, porque o meu poder se aperfeiçoa na fraqueza."],
["Gálatas 5:22","Mas o fruto do Espírito é: caridade, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança."],
["Filipenses 4:6","Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus, pela oração e súplicas, com ação de graças."],
["Hebreus 13:8","Jesus Cristo é o mesmo ontem, e hoje, e eternamente."],
["Êxodo 14:14","O Senhor pelejará por vós, e vos calareis."],
["Eclesiastes 3:1","Tudo tem o seu tempo determinado, e há tempo para todo o propósito debaixo do céu."],
["Salmos 126:5","Os que semeiam em lágrimas segarão com alegria."],
["Isaías 41:10","Não temas, porque eu sou contigo; não te assombres, porque eu sou o teu Deus; eu te esforço, e te ajudo, e te sustento com a destra da minha justiça."],
["1 João 4:8","Aquele que não ama não conhece a Deus, porque Deus é caridade."],
["1 Coríntios 10:31","Portanto, quer comais, quer bebais ou façais outra qualquer coisa, fazei tudo para a glória de Deus."],
["Isaías 40:31","Mas os que esperam no Senhor renovarão as suas forças e subirão com asas como águias; correrão e não se cansarão; caminharão e não se fatigarão."],
["Mateus 5:8","Bem-aventurados os limpos de coração, porque eles verão a Deus."],
["Gênesis 1:1","No princípio, criou Deus os céus e a terra."],
["1 João 1:9","Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça."],
["Jeremias 29:11","Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que esperais."],
["Salmos 127:1","Se o Senhor não edificar a casa, em vão trabalham os que a edificam."],
["Mateus 19:26","Aos homens é isso impossível, mas a Deus tudo é possível."],
["Atos 20:35","Mais bem-aventurada coisa é dar do que receber."],
["1 Pedro 5:7","Lançando sobre ele toda a vossa ansiedade, porque ele tem cuidado de vós."],
["João 14:6","Disse-lhe Jesus: Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai senão por mim."],
["Salmos 40:1","Esperei com paciência no Senhor, e ele se inclinou para mim, e ouviu o meu clamor."],
["Efésios 2:8","Porque pela graça sois salvos, por meio da fé; e isso não vem de vós; é dom de Deus."],
["Salmos 23:1","O Senhor é o meu pastor; nada me faltará."],
["João 16:33","No mundo tereis aflições, mas tende bom ânimo; eu venci o mundo."],
["Isaías 43:2","Quando passares pelas águas, estarei contigo, e, quando pelos rios, eles não te submergirão."],
["Salmos 4:8","Em paz também me deitarei e dormirei, porque só tu, Senhor, me fazes habitar em segurança."],
["Mateus 5:14","Vós sois a luz do mundo; não se pode esconder uma cidade edificada sobre um monte."],
["Salmos 103:2","Bendize, ó minha alma, ao Senhor, e não te esqueças de nenhum de seus benefícios."],
["Salmos 1:1","Bem-aventurado o varão que não anda segundo o conselho dos ímpios, nem se detém no caminho dos pecadores, nem se assenta na roda dos escarnecedores."],
["Lamentações 3:22","As misericórdias do Senhor são a causa de não sermos consumidos; porque as suas misericórdias não têm fim."],
["1 Tessalonicenses 5:18","Em tudo dai graças, porque esta é a vontade de Deus em Cristo Jesus para convosco."],
["Tiago 4:8","Chegai-vos a Deus, e ele se chegará a vós."],
["Miqueias 6:8","Ele te declarou, ó homem, o que é bom; e que é o que o Senhor pede de ti, senão que pratiques a justiça, e ames a beneficência, e andes humildemente com o teu Deus?"],
["Salmos 62:1","A minha alma espera somente em Deus; dele vem a minha salvação."],
["Gálatas 6:9","E não nos cansemos de fazer o bem, porque a seu tempo ceifaremos, se não houvermos desfalecido."],
["Colossenses 3:23","E, tudo quanto fizerdes, fazei-o de todo o coração, como ao Senhor e não aos homens."],
["1 Samuel 16:7","O homem vê o que está diante dos olhos, porém o Senhor olha para o coração."],
["Salmos 121:2","O meu socorro vem do Senhor, que fez o céu e a terra."],
["Rute 1:16","O teu povo é o meu povo, o teu Deus é o meu Deus."],
["Provérbios 4:23","Sobre tudo o que se deve guardar, guarda o teu coração, porque dele procedem as saídas da vida."],
["2 Timóteo 1:7","Porque Deus não nos deu o espírito de temor, mas de fortaleza, e de amor, e de moderação."],
["1 Tessalonicenses 5:16","Regozijai-vos sempre."],
["Salmos 121:1","Elevo os meus olhos para os montes: de onde me virá o socorro?"],
["Mateus 28:20","Eis que eu estou convosco todos os dias, até à consumação dos séculos."],
["Isaías 40:8","Seca-se a erva, e caem as flores, mas a palavra de nosso Deus subsiste eternamente."],
["Provérbios 3:5","Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento."],
["João 8:12","Eu sou a luz do mundo; quem me segue não andará em trevas, mas terá a luz da vida."],
["Mateus 5:4","Bem-aventurados os que choram, porque eles serão consolados."],
["Mateus 6:33","Mas buscai primeiro o Reino de Deus, e a sua justiça, e todas essas coisas vos serão acrescentadas."],
["Salmos 91:1","Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará."],
["Salmos 90:12","Ensina-nos a contar os nossos dias, de tal maneira que alcancemos coração sábio."],
["Romanos 12:2","E não vos conformeis com este mundo, mas transformai-vos pela renovação do vosso entendimento, para que experimenteis qual seja a boa, agradável e perfeita vontade de Deus."],
["Marcos 9:23","Tudo é possível ao que crê."],
["Provérbios 31:25","A força e a glória são as suas vestes, e ri-se do dia futuro."],
["Mateus 22:39","Amarás o teu próximo como a ti mesmo."],
["Provérbios 16:3","Confia ao Senhor as tuas obras, e teus pensamentos serão estabelecidos."],
["2 Coríntios 5:17","Assim que, se alguém está em Cristo, nova criatura é: as coisas velhas já passaram; eis que tudo se fez novo."],
["Apocalipse 3:20","Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e com ele cearei, e ele, comigo."],
["Isaías 55:8","Porque os meus pensamentos não são os vossos pensamentos, nem os vossos caminhos, os meus caminhos, diz o Senhor."],
["João 3:16","Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna."],
["Provérbios 31:30","Enganosa é a graça, e vaidade, a formosura, mas a mulher que teme ao Senhor, essa será louvada."],
["Provérbios 18:10","Torre forte é o nome do Senhor; para ela correrá o justo e estará em alto retiro."],
["Deuteronômio 31:6","Esforçai-vos, e animai-vos; não temais, nem vos espanteis diante deles, porque o Senhor, vosso Deus, é o que vai convosco; não vos deixará nem vos desamparará."],
["Romanos 8:28","E sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus, daqueles que são chamados por seu decreto."],
["Salmos 19:14","Sejam agradáveis as palavras da minha boca e a meditação do meu coração perante a tua face, Senhor, rocha minha e libertador meu!"],
["Provérbios 15:1","A resposta branda desvia o furor, mas a palavra dura suscita a ira."],
["Isaías 26:3","Tu conservarás em paz aquele cuja mente está firme em ti; porque ele confia em ti."],
["Salmos 119:105","Lâmpada para os meus pés é tua palavra e luz, para o meu caminho."],
["Apocalipse 21:4","E Deus limpará de seus olhos toda lágrima, e não haverá mais morte, nem pranto, nem clamor, nem dor."],
["Salmos 42:11","Por que estás abatida, ó minha alma, e por que te perturbas dentro de mim? Espera em Deus, pois ainda o louvarei."],
["Isaías 53:5","Mas ele foi ferido pelas nossas transgressões e moído pelas nossas iniquidades; o castigo que nos traz a paz estava sobre ele, e, pelas suas pisaduras, fomos sarados."],
["Mateus 6:34","Não vos inquieteis, pois, pelo dia de amanhã, porque o dia de amanhã cuidará de si mesmo. Basta a cada dia o seu mal."],
["Colossenses 3:2","Pensai nas coisas que são de cima e não nas que são da terra."],
["Salmos 103:1","Bendize, ó minha alma, ao Senhor, e tudo o que há em mim bendiga o seu santo nome."],
["1 Coríntios 13:4","A caridade é sofredora, é benigna; a caridade não é invejosa; a caridade não trata com leviandade, não se ensoberbece."],
["1 Coríntios 13:13","Agora, pois, permanecem a fé, a esperança e a caridade, estas três; mas a maior destas é a caridade."],
["Hebreus 11:1","Ora, a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem."],
["Salmos 30:5","O choro pode durar uma noite, mas a alegria vem pela manhã."],
["Romanos 5:8","Mas Deus prova o seu amor para conosco em que Cristo morreu por nós, sendo nós ainda pecadores."],
["Romanos 12:12","Alegrai-vos na esperança, sede pacientes na tribulação, perseverai na oração."],
["Romanos 15:13","Ora, o Deus de esperança vos encha de todo o gozo e paz em crença, para que abundeis em esperança pela virtude do Espírito Santo."],
["Efésios 4:32","Antes, sede uns para com os outros benignos, misericordiosos, perdoando-vos uns aos outros, como também Deus vos perdoou em Cristo."],
["Salmos 139:14","Eu te louvarei, porque de um modo terrível e tão maravilhoso fui formado; maravilhosas são as tuas obras, e a minha alma o sabe muito bem."],
["Salmos 133:1","Oh! Quão bom e quão suave é que os irmãos vivam em união!"],
["Romanos 8:31","Se Deus é por nós, quem será contra nós?"],
["Salmos 118:24","Este é o dia que fez o Senhor; regozijemo-nos e alegremo-nos nele."],
["Mateus 11:28","Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei."],
["Salmos 46:1","Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia."],
["Salmos 27:1","O Senhor é a minha luz e a minha salvação; a quem temerei? O Senhor é a força da minha vida; de quem me recearei?"],
["Salmos 34:8","Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia."],
["Filipenses 4:7","E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus."],
["Neemias 8:10","A alegria do Senhor é a vossa força."],
["Salmos 100:5","Porque o Senhor é bom, e eterna, a sua misericórdia; e a sua verdade estende-se de geração a geração."],
["Jeremias 33:3","Clama a mim, e responder-te-ei e anunciar-te-ei coisas grandes e firmes, que não sabes."]];
