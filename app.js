
const STORAGE_KEY = 'ibge_study_v1';
const EXAM_DEFAULT = '2027-01-31';
const AREA_LABEL = {Tecnicos:'Conhecimentos Técnicos', Portugues:'Língua Portuguesa', Matematica:'Matemática'};
const AREA_SHORT = {Tecnicos:'Técnicos', Portugues:'Português', Matematica:'Matemática'};
const PRIO_WEIGHT = {'Altíssima':4,'Alta':3,'Média':2,'Baixa':1};
const STATUS_ORDER = {'Novo':0,'Estudando':1,'Estudado':2,'Dominado':3};

function todayISO(){ const d=new Date(); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function parseISO(s){ const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d); }
function fmtDate(s){ if(!s) return '—'; const d=parseISO(s); return d.toLocaleDateString('pt-BR'); }
function addDays(iso, days){ const d=parseISO(iso); d.setDate(d.getDate()+days); d.setMinutes(d.getMinutes()-d.getTimezoneOffset()); return d.toISOString().slice(0,10); }
function daysBetween(a,b){ return Math.round((parseISO(b)-parseISO(a))/86400000); }
function uid(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function esc(s){ return String(s??'').replace(/[&<>"']/g, m=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m])); }

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw){ const s = JSON.parse(raw); return migrate(s); }
  }catch(e){ console.error('load error', e); }
  return defaultState();
}
function defaultState(){
  const topicsState = {};
  TOPICS.forEach(t=>{ topicsState[t.id] = {status:'Novo', lastStudied:null, nextReview:null, level:0, reps:0, totalMinutes:0, lastPerf:null}; });
  return {version:1, config:{examDate:EXAM_DEFAULT, dailyMinutes:90}, topicsState, logs:[], questionState:{answers:{}, history:[]}, coach:{date: todayISO(), steps: [], current: 0, lastBuilt:null}, videoPrefs:{}, flashcards:{cards:{}, stats:{reviewed:0,lastReview:null}}};
}
function migrate(s){
  const def = defaultState();
  s.version = 1;
  s.config = Object.assign(def.config, s.config||{});
  s.topicsState = s.topicsState || {};
  TOPICS.forEach(t=>{ if(!s.topicsState[t.id]) s.topicsState[t.id] = def.topicsState[t.id]; else {
    const d=def.topicsState[t.id]; for(const k in d){ if(s.topicsState[t.id][k]===undefined) s.topicsState[t.id][k]=d[k]; }
  }});
  s.logs = s.logs || [];
  s.questionState = s.questionState || {answers:{}, history:[]};
  s.questionState.answers = s.questionState.answers || {};
  s.questionState.history = s.questionState.history || [];
  s.coach = s.coach || {date: todayISO(), steps: [], current: 0, lastBuilt:null};
  s.coach.steps = s.coach.steps || [];
  if(s.coach.current===undefined) s.coach.current=0;
  s.videoPrefs = s.videoPrefs || {};
  s.flashcards = s.flashcards || {cards:{}, stats:{reviewed:0,lastReview:null}};
  s.flashcards.cards = s.flashcards.cards || {};
  s.flashcards.stats = s.flashcards.stats || {reviewed:0,lastReview:null};
  return s;
}
let state = loadState();
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }

function getTopic(id){ return TOPICS.find(t=>t.id===id); }
function getTS(id){ return state.topicsState[id]; }

function computeNextReview(perf, level, fromDate){
  // returns {nextReview, newLevel, status}
  let newLevel = level;
  let interval = 3;
  let status = 'Estudado';
  if(perf==='ruim'){
    newLevel = Math.max(0, level-1);
    interval = [1,2,3,5][newLevel] || 1;
    status = 'Estudando';
  } else if(perf==='medio'){
    newLevel = Math.max(0, level);
    interval = [2,4,7,12][Math.min(newLevel,3)] || 2;
    status = 'Estudando';
  } else if(perf==='bom'){
    newLevel = Math.min(4, level+1);
    interval = [3,7,14,25,35][Math.min(newLevel,4)] || 7;
    status = 'Estudado';
  } else if(perf==='dominei'){
    newLevel = 4;
    interval = [14,30,45][Math.min(Math.floor(level/2),2)] || 30;
    status = 'Dominado';
  }
  return {nextReview:addDays(fromDate, interval), newLevel, status, interval};
}

function areaOf(id){ const t=getTopic(id); return t? t.area : null; }

function nextTopicForArea(area){
  const candidates = TOPICS.filter(t=>t.area===area && getTS(t.id).status!=='Dominado');
  candidates.sort((a,b)=>{
    const sa=getTS(a.id), sb=getTS(b.id);
    // prefer Novo, then Estudando, then Estudado (for continued study) but also by priority
    const pa=PRIO_WEIGHT[a.priority], pb=PRIO_WEIGHT[b.priority];
    if(pb!==pa) return pb-pa;
    const stA=STATUS_ORDER[sa.status], stB=STATUS_ORDER[sb.status];
    if(stA!==stB) return stA-stB; // Novo before Estudando before Estudado
    // older studied first
    const da=sa.lastStudied||'0000-00-00', db=sb.lastStudied||'0000-00-00';
    if(da!==db) return da<db?-1:1;
    return 0;
  });
  return candidates[0] || null;
}

function nextNewTopicForArea(area){
  const cand = TOPICS.filter(t=>t.area===area && (getTS(t.id).status==='Novo' || getTS(t.id).status==='Estudando'));
  cand.sort((a,b)=>{
    const pa=PRIO_WEIGHT[a.priority], pb=PRIO_WEIGHT[b.priority];
    if(pb!==pa) return pb-pa;
    const sa=STATUS_ORDER[getTS(a.id).status], sb=STATUS_ORDER[getTS(b.id).status];
    if(sa!==sb) return sa-sb;
    return 0;
  });
  return cand[0] || nextTopicForArea(area);
}

function getDueReviews(referenceDate){
  const ref = referenceDate || todayISO();
  return TOPICS.map(t=>({topic:t, st:getTS(t.id)}))
    .filter(x=>x.st.nextReview && x.st.status!=='Novo')
    .map(x=>{ const days=daysBetween(x.st.nextReview, ref); return {...x, daysLate:days, dueDate:x.st.nextReview}; })
    .sort((a,b)=>{
      // overdue first (more late = first), then today, then future
      if(b.daysLate!==a.daysLate) return b.daysLate-a.daysLate;
      return PRIO_WEIGHT[b.topic.priority]-PRIO_WEIGHT[a.topic.priority];
    });
}

function getDueNow(ref){
  return getDueReviews(ref).filter(x=>x.daysLate>=0);
}
function getUpcoming(ref){
  return getDueReviews(ref).filter(x=>x.daysLate<0 && x.daysLate>=-7).sort((a,b)=>a.daysLate-b.daysLate);
}

function recommendationAfterStudy(justStudiedArea){
  const ref = todayISO();
  const due = getDueNow(ref);
  // prefer other areas
  let pick = null;
  if(justStudiedArea){
    pick = due.find(x=>x.topic.area!==justStudiedArea);
    if(!pick) pick = due.find(x=>x.topic.area===justStudiedArea); // fallback
  } else {
    pick = due[0];
  }
  // if nothing due, suggest preventive review from other area (studied but not due soon)
  if(!pick && justStudiedArea){
    const studiedOther = TOPICS.filter(t=>t.area!==justStudiedArea && getTS(t.id).lastStudied && getTS(t.id).status!=='Novo')
      .map(t=>({topic:t, st:getTS(t.id)}))
      .sort((a,b)=>{
        const da=a.st.lastStudied||'0000', db=b.st.lastStudied||'0000';
        if(da!==db) return da<db?-1:1;
        return PRIO_WEIGHT[b.topic.priority]-PRIO_WEIGHT[a.topic.priority];
      });
    if(studiedOther[0]) pick = {...studiedOther[0], preventive:true, daysLate:0};
  }
  // next new topic for the area just studied
  let nextSame = justStudiedArea ? nextNewTopicForArea(justStudiedArea) : null;
  // next overall
  const nextTec = nextNewTopicForArea('Tecnicos');
  const nextPor = nextNewTopicForArea('Portugues');
  const nextMat = nextNewTopicForArea('Matematica');
  return {pick, nextSame, nextTec, nextPor, nextMat};
}


function statusTag(s){ return `<span class="tag s-${esc(s)}">${esc(s==='Novo'?'Não estudado':s)}</span>`; }
function prioTag(p){ return `<span class="tag p-${esc(p)}">${esc(p)}</span>`; }
function areaDot(a){ return `<span class="dot ${a}"></span>${esc(AREA_SHORT[a])}`; }

function getVideoPrefs(topicId){ return (state.videoPrefs && state.videoPrefs[topicId]) || {}; }
function setVideoPrefs(topicId, patch){ state.videoPrefs = state.videoPrefs || {}; state.videoPrefs[topicId] = Object.assign(getVideoPrefs(topicId), patch); saveState(); }
function extractYoutubeId(input){
  if(!input) return '';
  const s = String(input).trim();
  if(/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  try{
    const u = new URL(s);
    if(u.hostname.includes('youtu.be')) return (u.pathname.split('/').filter(Boolean)[0]||'').slice(0,11);
    const v = u.searchParams.get('v'); if(v) return v.slice(0,11);
    const m = s.match(/(?:embed\/|shorts\/|v\/)([a-zA-Z0-9_-]{11})/); if(m) return m[1];
  }catch(e){
    const m = s.match(/([a-zA-Z0-9_-]{11})/); if(m) return m[1];
  }
  return '';
}
function videoEmbedUrl(videoId){
  if(!videoId) return '';
  return 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?rel=0&modestbranding=1&playsinline=1';
}

function videoBox(topic, compact){
  const q = topic.videoQuery || (topic.name + ' concurso IBGE aula');
  const url = topic.videoUrl || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  const id = 'vid-' + topic.id + '-' + (compact ? 'c' : 'f');
  const pref = getVideoPrefs(topic.id);
  const suggested = topic.videoId || '';
  const hasSaved = !!pref.videoId;
  const label = hasSaved ? 'Carregar vídeo salvo' : (suggested ? 'Carregar videoaula aqui' : 'Carregar aqui');
  return `<div class="video-box">
    <div class="video-head">
      <div class="video-title">🎥 Videoaula (opcional)</div>
      <div class="video-actions">
        <button class="btn sm sec" onclick="toggleVideo('${id}','${topic.id}')">${label}</button>
        <a class="link-btn" href="${esc(url)}" target="_blank" rel="noopener">Abrir no YouTube ↗</a>
      </div>
    </div>
    <div class="small" style="margin-top:4px">Opção 1 (mais rápida): aula escrita. Opção 2: videoaula. ${suggested?'<b>Já deixei uma videoaula sugerida deste assunto.</b>':'Busque uma aula e salve o link.'}</div>
    <div class="row" style="margin-top:8px;gap:8px">
      <input id="${id}-url" type="text" placeholder="Cole outro link do YouTube (opcional)" value="${esc(pref.url||'')}" style="flex:1;min-width:220px" />
      <button class="btn sm ghost" onclick="saveVideoPref('${topic.id}','${id}-url')">Salvar link</button>
      ${hasSaved?`<button class="btn sm ghost" onclick="clearVideoPref('${topic.id}','${id}')">Usar sugestão</button>`:''}
    </div>
    <div class="small" style="margin-top:6px">Busca sugerida: <span class="mono">${esc(q)}</span></div>
    <div class="video-frame" id="${id}" data-q="${esc(q)}" data-tid="${esc(topic.id)}"></div>
  </div>`;
}

function toggleVideo(id, topicId){
  const el = document.getElementById(id);
  if(!el) return;
  if(el.classList.contains('open')){
    el.classList.remove('open');
    el.innerHTML = '';
    const t = getTopic(topicId || el.dataset.tid);
    const pref = getVideoPrefs(topicId || el.dataset.tid);
    const btn = el.parentElement && el.parentElement.querySelector('button');
    if(btn) btn.textContent = pref.videoId ? 'Carregar vídeo salvo' : (t && t.videoId ? 'Carregar videoaula aqui' : 'Carregar aqui');
    return;
  }
  const query = el.dataset.q || '';
  const tid = topicId || el.dataset.tid;
  const pref = getVideoPrefs(tid);
  const t = getTopic(tid);
  const vid = pref.videoId || (t && t.videoId) || '';
  const watchUrl = vid ? ('https://www.youtube.com/watch?v=' + encodeURIComponent(vid)) : ('https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
  if(vid){
    const embed = videoEmbedUrl(vid);
    el.innerHTML = `<iframe loading="lazy" src="${embed}" title="Videoaula" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      <div class="small" style="margin-top:6px">${pref.videoId ? 'Tocando o vídeo salvo por você.' : 'Tocando videoaula sugerida para este assunto.'} <a class="link-btn" href="${watchUrl}" target="_blank" rel="noopener">Abrir no YouTube ↗</a></div>
      <div class="small muted" style="margin-top:4px">Se aparecer erro do player, clique em <b>Abrir no YouTube</b> (alguns vídeos bloqueiam reprodução embutida).</div>`;
  } else {
    el.innerHTML = `<div class="notice amber" style="margin:0">
      <b>Sem vídeo específico salvo para este assunto.</b> Abra a busca no YouTube e cole o link de uma aula no campo acima para tocar dentro do site.
      <div style="margin-top:8px"><a class="btn sm sec" href="${watchUrl}" target="_blank" rel="noopener">Abrir busca no YouTube ↗</a></div>
    </div>`;
  }
  el.classList.add('open');
  const btn = el.parentElement && el.parentElement.querySelector('button');
  if(btn) btn.textContent = 'Fechar vídeo';
}

function updateExamCountdown(){
  const examDate = new Date((state.config.examDate||EXAM_DEFAULT) + 'T00:00:00-03:00');
  const startDate = new Date('2026-12-19T00:00:00-03:00');
  const now = new Date();
  let diff = examDate - now;
  if (diff < 0) diff = 0;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const setAll = (sel, val) => document.querySelectorAll(sel).forEach(el => el.textContent = val);
  setAll('.cd-days', String(days));
  setAll('.cd-hours', String(hours).padStart(2,'0'));
  setAll('.cd-mins', String(mins).padStart(2,'0'));
  setAll('.cd-secs', String(secs).padStart(2,'0'));
  document.querySelectorAll('.countdown-msg').forEach(msg => {
    if (days > 30) msg.textContent = `Faltam ${days} dias. Ritmo constante: um pouco todo dia.`;
    else if (days > 7) msg.textContent = `Faltam ${days} dias. Foque no essencial e revise com frequência.`;
    else if (days > 0) msg.textContent = `Reta final: ${days} dia(s). Revisão leve, sono bom e constância.`;
    else msg.textContent = 'É dia de prova. Respire fundo e confie no que você construiu.';
  });
  const totalWindow = examDate - startDate;
  const elapsed = Math.min(Math.max(now - startDate, 0), totalWindow);
  const pct = totalWindow > 0 ? (elapsed / totalWindow) * 100 : 100;
  document.querySelectorAll('.study-progress-bar').forEach(el => el.style.width = pct.toFixed(2) + '%');
}

function renderKPIs(){
  const ref=todayISO();
  const exam=state.config.examDate||EXAM_DEFAULT;
  const daysLeft=daysBetween(ref, exam);
  const studied = TOPICS.filter(t=>getTS(t.id).status!=='Novo').length;
  const dominated = TOPICS.filter(t=>getTS(t.id).status==='Dominado').length;
  const due = getDueNow(ref).length;
  const totalMin = state.logs.reduce((a,l)=>a+(Number(l.minutes)||0),0);
  const pct = Math.round((studied/TOPICS.length)*100);
  const kpis = [
    {label:'Tópicos iniciados', value:`${studied}/${TOPICS.length}`, small:`${pct}% do conteúdo tocado`},
    {label:'Tópicos dominados', value:`${dominated}`, small:`${TOPICS.length-dominated} ainda faltam consolidar`},
    {label:'Revisões devidas agora', value:`${due}`, small: due>0?'faça antes de conteúdo novo':'nenhuma atrasada 🎯'},
    {label:'Horas estudadas (registradas)', value:`${(totalMin/60).toFixed(1)}h`, small:`meta diária: ${state.config.dailyMinutes||90} min`}
  ];
  document.getElementById('kpis').innerHTML = kpis.map(k=>`
    <div class="card"><div class="kpi"><div>
      <div class="label">${esc(k.label)}</div>
      <div class="value mono">${esc(k.value)}</div>
      <div class="small">${esc(k.small)}</div>
    </div></div>${k.label==='Tópicos iniciados'?`<div class="progress"><span style="width:${pct}%"></span></div>`:''}</div>`).join('');
  document.getElementById('pillDays').textContent = daysLeft>=0 ? `${daysLeft} dias até a prova` : 'Prova chegou / passou';
  document.getElementById('pillToday').textContent = `Hoje: ${new Date().toLocaleDateString('pt-BR', {weekday:'long', day:'2-digit', month:'2-digit', year:'numeric'})}`;
  document.getElementById('paceInfo').innerHTML = (() => {
    const remaining = TOPICS.length - dominated;
    const weeks = Math.max(1, Math.ceil(daysLeft/7));
    const perWeek = (remaining/weeks).toFixed(1);
    const hours = (totalMin/60).toFixed(1);
    const qAnswered = Object.keys((state.questionState&&state.questionState.answers)||{}).length;
    const qTotal = (typeof QUESTION_BANK!=='undefined')?QUESTION_BANK.length:0;
    return `<b>Foco prova 31/01/2027:</b> faltam <b>${daysLeft}</b> dias (${weeks} semanas) para a prova. Ritmo mínimo: <b>${perWeek} tópicos/semana</b> para consolidar os ${remaining} restantes. Você registrou <b>${hours}h</b> e respondeu <b>${qAnswered}/${qTotal}</b> questões. <br><span class="small"><b>Prioridade de prova:</b> Técnicos (50%) todo dia + Português/Matemática intercalados + revisão dos erros. Se apertar, garanta os tópicos Altíssima/Alta.</span>`;
  })();
  updateExamCountdown();
}

function renderNextByArea(){
  const areas=['Tecnicos','Portugues','Matematica'];
  document.getElementById('nextByArea').innerHTML = areas.map(a=>{
    const t = nextNewTopicForArea(a);
    const ts = t ? getTS(t.id) : null;
    return `<div class="topic-card">
      <div class="row between">
        <div><span class="dot ${a}"></span><b>${esc(AREA_SHORT[a])}</b></div>
        ${t?prioTag(t.priority):''}
      </div>
      ${t ? `<div class="topic-title" style="margin-top:8px">${esc(t.name)}</div>
        <div class="small">${esc(t.details)}</div>
        <div class="topic-meta">
          ${statusTag(ts.status)}
          ${t.est?`<span class="small">Estimativa na prova: ~${t.est} questão(ões)</span>`:''}
          ${ts.lastStudied?`<span class="small">Último estudo: ${fmtDate(ts.lastStudied)}</span>`:''}
        </div>
        <div class="row">
          <button class="btn sm" onclick="prefillLog('${t.id}')">Registrar estudo</button>
          <button class="btn sm sec" onclick="showTopic('${t.id}')">Ver no tópico</button>
        </div>
        ${lessonBox(t.id,true)}
        ${videoBox(t,true)}` : `<div class="small" style="margin-top:8px">Todos os tópicos desta matéria foram dominados. Faça revisões e questões.</div>`}
    </div>`;
  }).join('');
}

function renderSmartRecommendation(){
  const sel = document.getElementById('justStudiedArea').value;
  const rec = recommendationAfterStudy(sel);
  const ref = todayISO();
  let html = '';
  if(sel){
    const areaName = AREA_SHORT[sel];
    const otherName = sel==='Tecnicos' ? 'outra matéria' : 'outra matéria (priorize Técnicos se houver)';
    if(rec.pick){
      const t = rec.pick.topic; const st = rec.pick.st;
      const reason = rec.pick.preventive ? 'revisão preventiva (nenhuma vencida agora)' : (rec.pick.daysLate>0 ? `ATRASADA ${rec.pick.daysLate} dia(s)` : 'VENCE HOJE');
      html += `<div class="notice ${rec.pick.daysLate>0?'red':'amber'}" style="margin:0 0 10px 0">
        <b>Você acabou de estudar ${esc(areaName)}.</b><br>
        Agora faça a revisão de <b>${esc(t.name)}</b> <span class="small">(${esc(AREA_SHORT[t.area])})</span> — <b>${esc(reason)}</b>.
      </div>
      <div class="topic-card" style="margin:0">
        <div class="row between"><div><span class="dot ${t.area}"></span><b>${esc(AREA_SHORT[t.area])}</b> • Revisão</div>${prioTag(t.priority)}</div>
        <div class="topic-title" style="margin-top:8px">${esc(t.name)}</div>
        <div class="small">${esc(t.details)}</div>
        <div class="topic-meta">
          <span class="small">Último estudo: ${fmtDate(st.lastStudied)}</span>
          <span class="small">Revisão prevista: ${fmtDate(st.nextReview)}</span>
          ${statusTag(st.status)}
        </div>
        <div class="row">
          <button class="btn sm green" onclick="prefillReview('${t.id}')">Registrar revisão feita</button>
          <button class="btn sm sec" onclick="showTopic('${t.id}')">Ver tópico</button>
        </div>
        ${lessonBox(t.id,true)}
        ${videoBox(t,true)}
      </div>`;
    } else {
      html += `<div class="notice green" style="margin:0 0 10px 0">
        <b>Você acabou de estudar ${esc(areaName)}.</b><br>
        Nenhuma revisão de outra matéria está vencida agora. Você pode: (1) fazer o próximo tópico de ${esc(areaName)}, (2) adiantar uma revisão futura, ou (3) resolver questões.
      </div>`;
    }
    if(rec.nextSame){
      html += `<div style="margin-top:10px" class="small"><b>Próximo novo tópico de ${esc(areaName)}:</b> ${esc(rec.nextSame.name)} ${prioTag(rec.nextSame.priority)}</div>`;
    }
  } else {
    const due = getDueNow(ref);
    if(due.length){
      const p = due[0];
      html += `<div class="notice amber" style="margin:0 0 10px 0"><b>Comece por uma revisão vencida.</b> Isso rende mais do que empurrar conteúdo novo.</div>`;
      html += `<div class="topic-card" style="margin:0">
        <div class="row between"><div><span class="dot ${p.topic.area}"></span><b>${esc(AREA_SHORT[p.topic.area])}</b> • Revisão</div>${prioTag(p.topic.priority)}</div>
        <div class="topic-title" style="margin-top:8px">${esc(p.topic.name)}</div>
        <div class="small">${esc(p.topic.details)}</div>
        <div class="topic-meta"><span class="small">Revisão: ${fmtDate(p.st.nextReview)} (${p.daysLate>0?`atrasada ${p.daysLate}d`:'hoje'})</span>${statusTag(p.st.status)}</div>
        <div class="row"><button class="btn sm green" onclick="prefillReview('${p.topic.id}')">Registrar revisão</button><button class="btn sm sec" onclick="prefillLog('${p.topic.id}')">Registrar estudo</button></div>
        ${lessonBox(p.topic.id,true)}
        ${videoBox(p.topic,true)}
      </div>`;
    } else {
      const nextT = nextNewTopicForArea('Tecnicos');
      html += `<div class="notice blue" style="margin:0 0 10px 0"><b>Sem revisões vencidas.</b> Siga o próximo tópico por prioridade. Sugestão: comece por Técnicos (50% da prova).</div>`;
      if(nextT){
        html += `<div class="topic-card" style="margin:0">
          <div class="row between"><div><span class="dot Tecnicos"></span><b>Técnicos</b> • Próximo por prioridade</div>${prioTag(nextT.priority)}</div>
          <div class="topic-title" style="margin-top:8px">${esc(nextT.name)}</div>
          <div class="small">${esc(nextT.details)}</div>
          <div class="row" style="margin-top:8px"><button class="btn sm" onclick="prefillLog('${nextT.id}')">Registrar estudo</button></div>
          ${lessonBox(nextT.id,true)}
          ${videoBox(nextT,true)}
        </div>`;
      }
    }
  }
  document.getElementById('smartRecommendation').innerHTML = html;
}

function renderDueReviews(){
  const ref=todayISO();
  const due=getDueNow(ref).slice(0,6);
  const up=getUpcoming(ref).slice(0,4);
  const el=document.getElementById('dueReviews');
  if(!due.length && !up.length){
    el.innerHTML = `<div class="empty" style="margin-top:10px">Nenhuma revisão agendada ainda. Quando você registrar um estudo, o cronograma aparece aqui.</div>`;
    return;
  }
  let html='';
  if(due.length){
    html += `<div class="notice red" style="margin-top:10px"><b>${due.length} revisão(ões) para fazer agora.</b></div>`;
    html += due.map(x=>reviewRow(x, ref)).join('');
  } else {
    html += `<div class="notice green" style="margin-top:10px"><b>Nenhuma revisão atrasada.</b></div>`;
  }
  if(up.length){
    html += `<div class="divider"></div><div class="small"><b>Próximas (7 dias):</b></div>`;
    html += up.map(x=>reviewRow(x, ref)).join('');
  }
  el.innerHTML = html;
}

function reviewRow(x, ref){
  const t=x.topic, st=x.st;
  const late = x.daysLate;
  let whenClass='future', whenText=fmtDate(st.nextReview);
  if(late>0){ whenClass='overdue'; whenText=`Atrasada ${late}d (${fmtDate(st.nextReview)})`; }
  else if(late===0){ whenClass='today'; whenText=`Hoje (${fmtDate(st.nextReview)})`; }
  else { whenClass='soon'; whenText=`Em ${Math.abs(late)}d (${fmtDate(st.nextReview)})`; }
  return `<div class="review-item">
    <div class="when ${whenClass}">${esc(whenText)}</div>
    <div style="flex:1">
      <div><span class="dot ${t.area}"></span><b>${esc(t.name)}</b> <span class="small">(${esc(AREA_SHORT[t.area])})</span></div>
      <div class="small">${prioTag(t.priority)} ${statusTag(st.status)} • último estudo: ${fmtDate(st.lastStudied)}</div>
    </div>
    <div><button class="btn sm sec" onclick="prefillReview('${t.id}')">Revisar</button></div>
  </div>`;
}


function renderAreaProgress(){
  const areas=['Tecnicos','Portugues','Matematica'];
  document.getElementById('areaProgress').innerHTML = areas.map(a=>{
    const list=TOPICS.filter(t=>t.area===a);
    const studied=list.filter(t=>getTS(t.id).status!=='Novo').length;
    const dominated=list.filter(t=>getTS(t.id).status==='Dominado').length;
    const pct=Math.round((studied/list.length)*100);
    const next=nextNewTopicForArea(a);
    return `<div style="margin-bottom:14px">
      <div class="row between"><div><span class="dot ${a}"></span><b>${esc(AREA_LABEL[a])}</b></div><div class="small mono">${studied}/${list.length} iniciados • ${dominated} dominados</div></div>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <div class="small" style="margin-top:6px">Próximo: ${next?`<b>${esc(next.name)}</b> (${esc(next.priority)})`:'<b>Concluído</b> — focar em revisão/questões'}</div>
    </div>`;
  }).join('');
}

function renderTodayQueue(){
  const ref=todayISO();
  const due=getDueNow(ref);
  const items=[];
  // 1. due reviews (max 2)
  due.slice(0,2).forEach(x=>items.push({kind:'Revisão', topic:x.topic, reason:x.daysLate>0?`Atrasada ${x.daysLate}d`:'Vence hoje'}));
  // 2. new study Tecnicos
  const nt=nextNewTopicForArea('Tecnicos'); if(nt) items.push({kind:'Estudo novo', topic:nt, reason:'Maior peso na prova (50%)'});
  // 3. review other area if exists
  const dueOther = due.filter(x=>x.topic.area!=='Tecnicos');
  if(dueOther[0] && !items.find(i=>i.topic.id===dueOther[0].topic.id)) items.push({kind:'Revisão', topic:dueOther[0].topic, reason:'Revisão de outra matéria'});
  // 4. portugues
  const np=nextNewTopicForArea('Portugues'); if(np) items.push({kind:'Estudo novo', topic:np, reason:'25% da prova'});
  // 5. matematica
  const nm=nextNewTopicForArea('Matematica'); if(nm) items.push({kind:'Estudo novo', topic:nm, reason:'25% da prova'});
  // 6. another tecnico
  const nt2 = TOPICS.filter(t=>t.area==='Tecnicos' && getTS(t.id).status!=='Dominado' && (!nt || t.id!==nt.id)).sort((a,b)=>PRIO_WEIGHT[b.priority]-PRIO_WEIGHT[a.priority] || STATUS_ORDER[getTS(a.id).status]-STATUS_ORDER[getTS(b.id).status])[0];
  if(nt2) items.push({kind:'Estudo/Questões', topic:nt2, reason:'Reforço em Técnicos'});
  // dedupe by topic+kind
  const seen=new Set();
  const final=items.filter(i=>{ const k=i.kind+i.topic.id; if(seen.has(k)) return false; seen.add(k); return true; }).slice(0,7);
  if(!final.length){ document.getElementById('todayQueue').innerHTML='<div class="empty">Tudo dominado! Faça simulados e revisões leves.</div>'; return; }
  document.getElementById('todayQueue').innerHTML = `<ol class="list" style="padding-left:18px;list-style:decimal">${final.map((i,idx)=>`
    <li style="padding:10px 0">
      <div><b>${esc(i.kind)}:</b> <span class="dot ${i.topic.area}"></span>${esc(i.topic.name)}</div>
      <div class="small">${esc(AREA_SHORT[i.topic.area])} • ${prioTag(i.topic.priority)} • ${esc(i.reason)}</div>
      <div style="margin-top:6px"><button class="btn sm sec" onclick="prefillLog('${i.topic.id}','${i.kind==='Revisão'?'revisao':'estudo'}')">Registrar</button></div>
    </li>`).join('')}</ol>`;
}

function renderWeeklyPlan(){
  const plan=[
    {day:'Segunda', foco:'Técnicos (Estabelecimento/Setor) + questões', rev:'Revisar 1 tópico de Português (15-20 min)'},
    {day:'Terça', foco:'Português (Interpretação + gramática) + questões', rev:'Revisar 1 tópico de Técnicos (15-20 min)'},
    {day:'Quarta', foco:'Técnicos (Situações especiais/Instrumentos/Endereço)', rev:'Revisar 1 tópico de Matemática (15-20 min)'},
    {day:'Quinta', foco:'Matemática (Porcentagem/Medidas/Gráficos) + questões', rev:'Revisar 1 tópico de Técnicos (15-20 min)'},
    {day:'Sexta', foco:'Técnicos (PCTs, Navegação, Estrutura, IBGE)', rev:'Revisar 1 tópico de Português (15-20 min)'},
    {day:'Sábado', foco:'Simulado/questões mistas (60 questões quando possível)', rev:'Revisar erros do simulado (todas as matérias)'},
    {day:'Domingo', foco:'Revisão leve + tópicos fracos da semana', rev:'Planejar a próxima semana (10 min)'},
  ];
  document.getElementById('weeklyPlan').innerHTML = plan.map(p=>`<tr><td><b>${p.day}</b></td><td>${p.foco}</td><td>${p.rev}</td></tr>`).join('');
}

function renderReviews(){
  const ref=todayISO();
  const filter=document.getElementById('reviewFilter').value;
  let items=getDueReviews(ref);
  if(filter==='pendentes') items = items.filter(x=>x.daysLate>= -7);
  else if(filter==='atrasadas') items = items.filter(x=>x.daysLate>0);
  else if(filter==='hoje') items = items.filter(x=>x.daysLate===0);
  else if(filter==='futuras') items = items.filter(x=>x.daysLate<0);
  // sort: for future view, nearest first
  if(filter==='futuras') items.sort((a,b)=>a.daysLate-b.daysLate);
  const el=document.getElementById('reviewSchedule');
  if(!items.length){
    const msg = state.logs.length ? 'Nada neste filtro. Bom sinal.' : 'Nenhuma revisão agendada ainda. Registre seus estudos para gerar o cronograma.';
    el.innerHTML = `<div class="empty" style="margin-top:10px">${esc(msg)}</div>`;
    return;
  }
  el.innerHTML = `<div style="margin-top:10px">${items.map(x=>{
    const t=x.topic, st=x.st; const late=x.daysLate;
    let whenClass='future', label=`Em ${Math.abs(late)} dia(s) — ${fmtDate(st.nextReview)}`;
    if(late>0){ whenClass='overdue'; label=`Atrasada ${late} dia(s) — era ${fmtDate(st.nextReview)}`; }
    else if(late===0){ whenClass='today'; label=`Hoje — ${fmtDate(st.nextReview)}`; }
    return `<div class="review-item">
      <div class="when ${whenClass}">${esc(label)}</div>
      <div style="flex:1">
        <div><span class="dot ${t.area}"></span><b>${esc(t.name)}</b></div>
        <div class="small">${esc(AREA_SHORT[t.area])} • ${prioTag(t.priority)} ${statusTag(st.status)} • último: ${fmtDate(st.lastStudied)} • repetições: ${st.reps||0}</div>
        <div class="small">Próxima ação sugerida: ${late>=0 ? '<b>revisar agora</b>' : 'aguardar (ou adiantar se quiser)'}</div>
      </div>
      <div class="row" style="gap:6px">
        <button class="btn sm green" onclick="prefillReview('${t.id}')">Registrar revisão</button>
        <button class="btn sm ghost" onclick="snoozeReview('${t.id}',1)">+1d</button>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function snoozeReview(topicId, days){
  const st=getTS(topicId); if(!st || !st.nextReview) return;
  st.nextReview = addDays(todayISO(), days);
  saveState(); renderAll();
}


function renderTopics(){
  const area=document.getElementById('fArea').value;
  const prio=document.getElementById('fPrio').value;
  const status=document.getElementById('fStatus').value;
  const q=(document.getElementById('fSearch').value||'').toLowerCase().trim();
  let list=TOPICS.filter(t=>{
    if(area && t.area!==area) return false;
    if(prio && t.priority!==prio) return false;
    if(status && getTS(t.id).status!==status) return false;
    if(q){
      const hay=(t.name+' '+t.details+' '+t.area).toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
  list.sort((a,b)=>{
    const pa=PRIO_WEIGHT[a.priority], pb=PRIO_WEIGHT[b.priority];
    if(pb!==pa) return pb-pa;
    const oa=AREA_SHORT[a.area], ob=AREA_SHORT[b.area];
    if(a.area!==b.area){
      const order={Tecnicos:0,Portugues:1,Matematica:2}; return order[a.area]-order[b.area];
    }
    return a.id.localeCompare(b.id, 'pt-BR', {numeric:true});
  });
  document.getElementById('topicsCount').textContent = `${list.length} tópico(s)`;
  const el=document.getElementById('topicsList');
  if(!list.length){ el.innerHTML='<div class="empty">Nenhum tópico com esses filtros.</div>'; return; }
  el.innerHTML = list.map(t=>{
    const st=getTS(t.id);
    return `<div class="topic-card" id="topic-${t.id}">
      <div class="row between">
        <div style="flex:1">
          <div class="topic-title"><span class="dot ${t.area}"></span>${esc(t.name)}</div>
          <div class="small">${esc(AREA_LABEL[t.area])} ${t.pages!=='-'?`• apostila: ${esc(t.pages)} pág.`:''} ${t.est?`• estimativa: ~${esc(t.est)} questão(ões)`:''}</div>
        </div>
        <div class="row" style="gap:6px">${prioTag(t.priority)} ${statusTag(st.status)}</div>
      </div>
      <div class="small" style="margin-top:8px">${esc(t.details)}</div>
      <div class="topic-meta">
        <span class="small">Último estudo: <b>${fmtDate(st.lastStudied)}</b></span>
        <span class="small">Próxima revisão: <b>${st.nextReview?fmtDate(st.nextReview):'—'}</b></span>
        <span class="small">Repetições: ${st.reps||0}</span>
        ${st.totalMinutes?`<span class="small">Minutos: ${st.totalMinutes}</span>`:''}
      </div>
      <div class="row">
        <button class="btn sm" onclick="prefillLog('${t.id}')">Registrar estudo</button>
        <button class="btn sm sec" onclick="prefillReview('${t.id}')">Registrar revisão</button>
        <button class="btn sm ghost" onclick="setStatus('${t.id}','Dominado')">Marcar dominado</button>
        <button class="btn sm ghost" onclick="setStatus('${t.id}','Novo')">Resetar</button>
      </div>
      ${lessonBox(t.id,false)}
      ${videoBox(t,false)}
    </div>`;
  }).join('');
}

function setStatus(id, status){
  const st=getTS(id); if(!st) return;
  st.status=status;
  if(status==='Novo'){ st.nextReview=null; st.lastStudied=null; st.level=0; st.reps=0; st.lastPerf=null; }
  if(status==='Dominado' && !st.nextReview){ st.nextReview=addDays(todayISO(), 14); }
  saveState(); renderAll();
}

function showTopic(id){
  showTab('topicos');
  document.getElementById('fSearch').value='';
  document.getElementById('fArea').value='';
  document.getElementById('fPrio').value='';
  document.getElementById('fStatus').value='';
  renderTopics();
  setTimeout(()=>{
    const el=document.getElementById('topic-'+id);
    if(el){ el.scrollIntoView({behavior:'smooth', block:'center'}); el.style.boxShadow='0 0 0 2px #7fb3ea'; setTimeout(()=>el.style.boxShadow='', 1800); }
  }, 50);
}


function syncTopicSelect(){
  const area=document.getElementById('logArea').value;
  const sel=document.getElementById('logTopic');
  const current=sel.value;
  const list=TOPICS.filter(t=>t.area===area).sort((a,b)=>PRIO_WEIGHT[b.priority]-PRIO_WEIGHT[a.priority] || STATUS_ORDER[getTS(a.id).status]-STATUS_ORDER[getTS(b.id).status]);
  sel.innerHTML = list.map(t=>{
    const st=getTS(t.id);
    const mark = st.status==='Novo'?'[NOVO] ': st.status==='Dominado'?'[DOMINADO] ': st.status==='Estudando'?'[ESTUDANDO] ':'';
    return `<option value="${t.id}">${mark}${t.name} — ${t.priority}</option>`;
  }).join('');
  // keep selection if possible
  if(current && list.find(t=>t.id===current)) sel.value=current;
}

function prefillLog(topicId, kind){
  const t=getTopic(topicId); if(!t) return;
  showTab('registrar');
  document.getElementById('logDate').value=todayISO();
  document.getElementById('logArea').value=t.area;
  syncTopicSelect();
  document.getElementById('logTopic').value=topicId;
  if(kind) document.getElementById('logKind').value=kind;
  document.getElementById('saveMsg').innerHTML='';
  window.scrollTo({top:0,behavior:'smooth'});
}
function prefillReview(topicId){
  prefillLog(topicId,'revisao');
}

function saveStudyLog(){
  const date=document.getElementById('logDate').value || todayISO();
  const area=document.getElementById('logArea').value;
  const topicId=document.getElementById('logTopic').value;
  const kind=document.getElementById('logKind').value;
  const minutes=parseInt(document.getElementById('logMinutes').value||'0',10)||0;
  const perf=document.getElementById('logPerf').value;
  const notes=document.getElementById('logNotes').value.trim();
  const t=getTopic(topicId);
  if(!t){ alert('Selecione um tópico.'); return; }
  const st=getTS(topicId);

  // update topic state
  const prev = JSON.parse(JSON.stringify(st));
  st.lastStudied = date;
  st.lastPerf = perf;
  st.reps = (st.reps||0)+1;
  st.totalMinutes = (st.totalMinutes||0)+minutes;
  const sched = computeNextReview(perf, st.level||0, date);
  st.level = sched.newLevel;
  st.nextReview = sched.nextReview;
  // don't downgrade Dominado on a medium/bom review unless perf ruim
  if(st.status==='Dominado' && perf!=='ruim' && perf!=='medio'){
    st.status='Dominado';
  } else {
    st.status = sched.status;
  }

  const log = {id:uid(), date, area, topicId, kind, minutes, perf, notes, nextReview:st.nextReview, statusAfter:st.status, prevState:prev};
  state.logs.unshift(log);
  if(state.logs.length>500) state.logs.length=500;
  saveState();
  renderAll();

  // message & next action
  const nextSame = nextNewTopicForArea(area);
  const rec = recommendationAfterStudy(area);
  document.getElementById('saveMsg').innerHTML = `<div class="notice green">✅ Salvo! <b>${esc(t.name)}</b> marcado como <b>${esc(st.status)}</b>. Próxima revisão: <b>${fmtDate(st.nextReview)}</b> (${sched.interval} dia(s)).</div>`;
  renderPostSave(t, st, area, nextSame, rec);
  // clear notes/minutes
  document.getElementById('logMinutes').value='';
  document.getElementById('logNotes').value='';
}

function quickMarkDone(){
  const topicId=document.getElementById('logTopic').value;
  const date=document.getElementById('logDate').value || todayISO();
  const t=getTopic(topicId); if(!t) return;
  const st=getTS(topicId);
  const prev=JSON.parse(JSON.stringify(st));
  st.status='Dominado'; st.lastStudied=date; st.lastPerf='dominei'; st.level=4; st.reps=(st.reps||0)+1;
  st.nextReview = addDays(date, 14);
  state.logs.unshift({id:uid(), date, area:t.area, topicId, kind:'estudo', minutes:0, perf:'dominei', notes:'Marcado como dominado (manual).', nextReview:st.nextReview, statusAfter:'Dominado', prevState:prev});
  saveState(); renderAll();
  const rec=recommendationAfterStudy(t.area);
  document.getElementById('saveMsg').innerHTML=`<div class="notice green">✅ <b>${esc(t.name)}</b> marcado como Dominado. Revisão de manutenção: ${fmtDate(st.nextReview)}.</div>`;
  renderPostSave(t,st,t.area,nextNewTopicForArea(t.area),rec);
}

function renderPostSave(topic, st, area, nextSame, rec){
  const otherName = area==='Tecnicos' ? 'Português ou Matemática' : 'Conhecimentos Técnicos (prioridade) / outra matéria';
  let html = `<div class="next-box">
    <div class="notice blue" style="margin:0 0 10px 0"><b>Próximo passo recomendado:</b></div>`;
  // 1) review other area
  if(rec.pick){
    const p=rec.pick; const reason = rec.pick.preventive?'revisão preventiva':'revisão devida';
    html += `<div style="margin-bottom:10px"><b>1) Agora revise (outra matéria):</b><br>
      <span class="dot ${p.topic.area}"></span>${esc(p.topic.name)} <span class="small">(${esc(AREA_SHORT[p.topic.area])} • ${reason} • ${fmtDate(p.st.nextReview)})</span>
      <div style="margin-top:6px"><button class="btn sm green" onclick="prefillReview('${p.topic.id}')">Registrar essa revisão</button></div>
      ${lessonBox(p.topic.id,true)}
      ${videoBox(p.topic,true)}
    </div>`;
  } else {
    html += `<div style="margin-bottom:10px"><b>1) Revisão de outra matéria:</b> nenhuma revisão vencida agora. Se quiser, faça 10 min de questões de ${esc(otherName)}.</div>`;
  }
  // 2) next in same area
  if(nextSame){
    html += `<div style="margin-bottom:10px"><b>2) Próximo assunto de ${esc(AREA_SHORT[area])} (por prioridade):</b><br>
      <span class="dot ${area}"></span>${esc(nextSame.name)} ${prioTag(nextSame.priority)}
      <div class="small" style="margin-top:4px">${esc(nextSame.details)}</div>
      <div style="margin-top:6px"><button class="btn sm sec" onclick="prefillLog('${nextSame.id}')">Estudar este próximo</button></div>
      ${lessonBox(nextSame.id,true)}
      ${videoBox(nextSame,true)}
    </div>`;
  } else {
    html += `<div style="margin-bottom:10px"><b>2) ${esc(AREA_SHORT[area])}:</b> você já tocou/dominou todos os tópicos desta matéria. Faça revisão e questões.</div>`;
  }
  // 3) what to do next by day logic
  html += `<div class="small"><b>Regra:</b> terminou ${esc(AREA_SHORT[area])} → revise outra matéria → depois volte para o próximo tópico da fila. Assim você não esquece o que já viu.</div>`;
  html += `</div>`;
  document.getElementById('postSave').innerHTML = html;
}

function renderHistory(){
  const el=document.getElementById('historyList');
  if(!state.logs.length){ el.innerHTML='<div class="empty">Nenhum estudo registrado ainda.</div>'; return; }
  el.innerHTML = state.logs.slice(0,12).map(l=>{
    const t=getTopic(l.topicId);
    return `<div class="history-item">
      <div><b>${fmtDate(l.date)}</b> • <span class="dot ${l.area}"></span>${esc(AREA_SHORT[l.area])} • ${esc(kindLabel(l.kind))}</div>
      <div>${esc(t? t.name : l.topicId)} ${statusTag(l.statusAfter||'Estudado')}</div>
      <div class="small">Desempenho: ${esc(perfLabel(l.perf))}${l.minutes?` • ${l.minutes} min`:''}${l.nextReview?` • próxima revisão: ${fmtDate(l.nextReview)}`:''}</div>
      ${l.notes?`<div class="small">Nota: ${esc(l.notes)}</div>`:''}
    </div>`;
  }).join('');
}
function kindLabel(k){ return ({estudo:'Estudo', revisao:'Revisão', questoes:'Questões', simulado:'Simulado'})[k]||k; }
function perfLabel(p){ return ({ruim:'errei muito', medio:'médio', bom:'bom', dominei:'dominei'})[p]||p; }

function undoLastLog(){
  const last = state.logs.shift();
  if(!last){ alert('Não há registro para desfazer.'); return; }
  // restore previous state for that topic
  if(last.prevState && last.topicId){
    state.topicsState[last.topicId] = last.prevState;
  } else {
    // rebuild from remaining logs
    state = defaultState();
    const logs = [...state.logs]; // empty
    // not possible; keep default
  }
  saveState(); renderAll();
  document.getElementById('saveMsg').innerHTML = '<div class="notice amber">Último registro desfeito.</div>';
}


function showTab(name){
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===name));
  document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active', s.id==='sec-'+name));
  if(name==='cronograma') renderReviews();
  if(name==='topicos') renderTopics();
  if(name==='registrar') { syncTopicSelect(); renderHistory(); }
  if(name==='questoes') { syncQuestionTopicFilter(); renderQuestions(); }
  if(name==='flashcards') { buildFlashcards(false); syncFlashTopicFilter(); renderFlashcards(); }
  if(name==='desempenho') renderDesempenho();
  if(name==='foco' && window.initFocoMode && !window.__focoReady){ window.__focoReady=true; window.initFocoMode(); }
}

function exportData(){
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ibge-estudos-backup-${todayISO()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  document.getElementById('backupMsg').innerHTML = '<div class="notice green">Backup exportado. Guarde esse arquivo em local seguro (OneDrive/pasta).</div>';
}

function importData(ev){
  const file = ev.target.files && ev.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const imported = JSON.parse(reader.result);
      if(!imported || !imported.topicsState || !imported.logs) throw new Error('Formato inválido');
      if(!confirm('Importar este backup vai SUBSTITUIR os dados atuais deste navegador. Continuar?')) return;
      state = migrate(imported);
      saveState(); renderAll();
      document.getElementById('backupMsg').innerHTML = '<div class="notice green">Backup importado com sucesso.</div>';
    }catch(e){
      document.getElementById('backupMsg').innerHTML = '<div class="notice red">Erro ao importar: '+esc(e.message)+'</div>';
    }
  };
  reader.readAsText(file);
  ev.target.value='';
}

function resetProgress(){
  if(!confirm('Tem certeza? Isso vai apagar todo o progresso e histórico neste navegador.')) return;
  if(!confirm('Segunda confirmação: quer mesmo zerar tudo? (faça backup antes se precisar)')) return;
  state = defaultState();
  saveState();
  try { localStorage.removeItem('modo_foco_estudos_v1'); } catch(e) {}
  if(window.resetFocoState) { try { window.resetFocoState(); } catch(e) {} }
  renderAll();
  document.getElementById('backupMsg').innerHTML = '<div class="notice amber">Progresso zerado (IBGE + Modo Foco).</div>';
}

function saveConfig(){
  state.config.examDate = document.getElementById('cfgExamDate').value || EXAM_DEFAULT;
  state.config.dailyMinutes = parseInt(document.getElementById('cfgDailyMinutes').value||'90',10) || 90;
  saveState(); renderAll();
}

function renderAll(){
  renderKPIs();
  renderCoach();
  renderSmartRecommendation();
  renderNextByArea();
  renderDueReviews();
  renderTodayQueue();
  renderAreaProgress();
  renderWeeklyPlan();
  renderReviews();
  renderTopics();
  renderHistory();
  renderQuestions();
  renderDesempenho();
  buildFlashcards(false);
  // keep config inputs in sync
  const cfgExam=document.getElementById('cfgExamDate');
  const cfgMin=document.getElementById('cfgDailyMinutes');
  if(cfgExam) cfgExam.value = state.config.examDate || EXAM_DEFAULT;
  if(cfgMin) cfgMin.value = state.config.dailyMinutes || 90;
}

function init(){
  // reset via ?reset=1
  try {
    const p = new URLSearchParams(location.search);
    if (p.get('reset') === '1') {
      state = defaultState(); saveState();
      try { localStorage.removeItem('modo_foco_estudos_v1'); } catch(e) {}
      if(window.resetFocoState) window.resetFocoState();
      p.delete('reset');
      const clean = location.pathname + (p.toString()?('?'+p.toString()):'') + location.hash;
      history.replaceState(null,'', clean);
      setTimeout(()=>{ const el=document.getElementById('backupMsg'); if(el) el.innerHTML='<div class="notice green">Progresso zerado (IBGE + Modo Foco).</div>'; showTab('config'); }, 50);
    }
  } catch(e) {}
  // tabs
  document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click', ()=>showTab(btn.dataset.tab)));
  // defaults
  document.getElementById('logDate').value = todayISO();
  document.getElementById('justStudiedArea').addEventListener('change', renderSmartRecommendation);
  syncTopicSelect();
  ensureCoachPlan();
  renderAll();
  // refresh recommendation clock + countdown
  document.getElementById('nowClock').textContent = new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  updateExamCountdown();
  setInterval(updateExamCountdown, 1000);
}

window.updateExamCountdown = updateExamCountdown;
document.addEventListener('DOMContentLoaded', init);


// ===== FLASHCARDS =====
let fcSession = {ids:[], idx:0, show:false};

function buildFlashcards(force){
  state.flashcards = state.flashcards || {cards:{}, stats:{reviewed:0,lastReview:null}};
  state.flashcards.cards = state.flashcards.cards || {};
  const cards = state.flashcards.cards;
  const prevKeys = new Set(Object.keys(cards));
  let changed = false;
  TOPICS.forEach(t => {
    const L = (typeof LESSONS !== 'undefined' && LESSONS && LESSONS[t.id]) ? LESSONS[t.id] : null;
    if(!L) return;
    const defs = [];
    defs.push({k:`${t.id}::obj`, front:`Objetivo: ${t.name}`, back: L.objetivo || '' , kind:'Objetivo'});
    defs.push({k:`${t.id}::res`, front:`Resumo: ${t.name}`, back: L.resumo || '' , kind:'Resumo'});
    (L.pontos||[]).forEach((p,i)=> defs.push({k:`${t.id}::pt${i}`, front:`${t.name} - ponto-chave`, back:p, kind:'Ponto-chave'}));
    (L.pegadinhas||[]).forEach((p,i)=> defs.push({k:`${t.id}::peg${i}`, front:`Pegadinha: ${t.name}`, back:p, kind:'Pegadinha'}));
    if(L.comoCai) defs.push({k:`${t.id}::cai`, front:`Como cai na prova: ${t.name}`, back:L.comoCai, kind:'Como cai'});
    if(L.miniExercicio) defs.push({k:`${t.id}::ex`, front:`Mini exercício: ${t.name}`, back:L.miniExercicio, kind:'Exercício'});
    defs.forEach(d=>{
      if(!d.back) return;
      if(!cards[d.k]){
        cards[d.k] = {id:d.k, topicId:t.id, area:t.area, front:d.front, back:d.back, kind:d.kind, box:1, due: todayISO(), reps:0, lapses:0, last:null};
        changed = true;
      } else if(force){
        const oldc = cards[d.k];
        if(oldc.front!==d.front || oldc.back!==d.back || oldc.kind!==d.kind || oldc.topicId!==t.id || oldc.area!==t.area){
          Object.assign(oldc,{front:d.front,back:d.back,kind:d.kind,topicId:t.id,area:t.area});
          changed=true;
        }
      }
      prevKeys.delete(d.k);
    });
  });
  if(force){ prevKeys.forEach(k=>{ delete cards[k]; changed=true; }); }
  if(changed) saveState();
  return cards;
}

function getFlashcardsFiltered(){
  const area = (document.getElementById('fcArea')||{}).value || 'todas';
  const topic = (document.getElementById('fcTopic')||{}).value || 'all';
  const mode = (document.getElementById('fcMode')||{}).value || 'due';
  const ref = todayISO();
  const all = Object.values((state.flashcards&&state.flashcards.cards)||{});
  return all.filter(c=>{
    if(area!=='todas' && c.area!==area) return false;
    if(topic!=='all' && c.topicId!==topic) return false;
    if(mode==='due') return !c.due || c.due <= ref;
    if(mode==='new') return !c.last;
    return true;
  }).sort((a,b)=>{
    const da=a.due||'0000-00-00', db=b.due||'0000-00-00';
    if(da!==db) return da<db?-1:1;
    if(a.area!==b.area) return String(a.area).localeCompare(String(b.area));
    return String(a.topicId||'').localeCompare(String(b.topicId||''));
  });
}

function syncFlashTopicFilter(){
  const areaSel = document.getElementById('fcArea');
  const topicSel = document.getElementById('fcTopic');
  if(!areaSel || !topicSel) return;
  const area = areaSel.value || 'todas';
  const keep = topicSel.value || 'all';
  const topics = TOPICS.filter(t=> area==='todas' ? true : t.area===area);
  topicSel.innerHTML = `<option value="all">Todos os assuntos</option>` + topics.map(t=>`<option value="${t.id}">${esc((AREA_SHORT[t.area]||t.area)+' - '+t.name)}</option>`).join('');
  if(Array.from(topicSel.options).some(o=>o.value===keep)) topicSel.value = keep;
}

function startFlashSession(){
  buildFlashcards(false);
  const ids = getFlashcardsFiltered().map(c=>c.id);
  fcSession = {ids, idx:0, show:false};
  if(!ids.length){
    renderFlashcards();
    const box=document.getElementById('fcCardBox');
    if(box) box.innerHTML = `<div class="notice green">Nenhum card para revisar nesse filtro agora. Troque para <b>Todos</b> ou para <b>Só cards novos</b>.</div>`;
    return;
  }
  renderFlashcards();
}

function revealFlashcard(){ fcSession.show = true; renderFlashcards(); }

function rateFlashcard(id, rating){
  const c = state.flashcards.cards[id]; if(!c) return;
  const now = todayISO();
  let box = c.box || 1;
  let add = 1;
  if(rating==='again'){ box = 1; add = 0; c.lapses = (c.lapses||0)+1; }
  else if(rating==='hard'){ box = Math.max(1, box); add = 1; }
  else if(rating==='good'){ box = Math.min(5, box+1); add = [0,1,3,7,14,30][box] || 3; }
  else if(rating==='easy'){ box = Math.min(5, box+2); add = [0,2,5,10,20,35][box] || 10; }
  c.box = box; c.reps = (c.reps||0)+1; c.last = now; c.due = addDays(now, add);
  state.flashcards.stats = state.flashcards.stats || {reviewed:0,lastReview:null};
  state.flashcards.stats.reviewed = (state.flashcards.stats.reviewed||0)+1;
  state.flashcards.stats.lastReview = now;
  saveState();
  if(rating==='again'){ fcSession.ids.push(id); }
  fcSession.idx++; fcSession.show = false;
  renderFlashcards();
  renderDesempenho();
}

function renderFlashcards(){
  const areaSel = document.getElementById('fcArea');
  if(!areaSel) return;
  buildFlashcards(false);
  syncFlashTopicFilter();
  const all = Object.values(state.flashcards.cards||{});
  const ref = todayISO();
  const due = all.filter(c=>!c.due || c.due<=ref).length;
  const learned = all.filter(c=>(c.reps||0)>0).length;
  const stats = state.flashcards.stats || {};
  const statsEl = document.getElementById('fcStats');
  if(statsEl) statsEl.innerHTML = `
    <div class="grid g4">
      <div class="card kpi"><div class="label">Cards no total</div><div class="value">${all.length}</div><div class="small">gerados das aulas escritas</div></div>
      <div class="card kpi"><div class="label">Para revisar agora</div><div class="value">${due}</div><div class="small">vencidos/novos do dia</div></div>
      <div class="card kpi"><div class="label">Já estudados</div><div class="value">${learned}</div><div class="small">com pelo menos 1 revisão</div></div>
      <div class="card kpi"><div class="label">Revisões feitas</div><div class="value">${stats.reviewed||0}</div><div class="small">${stats.lastReview?('última: '+fmtDate(stats.lastReview)):'ainda sem revisão'}</div></div>
    </div>`;
  const box = document.getElementById('fcCardBox');
  const prog = document.getElementById('fcProgress');
  if(!box || !prog) return;
  if(!fcSession.ids.length){
    const avail = getFlashcardsFiltered().length;
    prog.textContent = `${avail} card(s) disponíveis no filtro`;
    box.innerHTML = `<div class="notice blue"><b>Pronto para revisar.</b> Clique em <b>Começar sessão</b> para estudar os flashcards deste filtro. Dica: use <b>Somente para revisar</b> todo dia.</div>`;
    return;
  }
  if(fcSession.idx >= fcSession.ids.length){
    prog.textContent = `Sessão concluída`;
    box.innerHTML = `<div class="notice green"><b>Sessão concluída!</b> Você revisou os cards desta rodada (incluindo repetições de "Errei").</div>
      <div class="row" style="margin-top:10px"><button class="btn" onclick="startFlashSession()">Nova sessão</button><button class="btn sec" onclick="fcSession={ids:[],idx:0,show:false}; renderFlashcards()">Fechar</button></div>`;
    return;
  }
  const id = fcSession.ids[fcSession.idx];
  const card = state.flashcards.cards[id];
  if(!card){ fcSession.idx++; renderFlashcards(); return; }
  const t = getTopic(card.topicId);
  prog.textContent = `Card ${fcSession.idx+1} de ${fcSession.ids.length}`;
  box.innerHTML = `
    <div class="fc-card">
      <div class="fc-meta">
        <span class="badge blue">${esc(AREA_SHORT[card.area]||card.area||'')}</span>
        <span class="badge gray">${esc(t ? t.name : (card.topicId||''))}</span>
        <span class="badge amber">${esc(card.kind||'Card')}</span>
      </div>
      <div class="fc-front">${esc(card.front)}</div>
      <div class="fc-back ${fcSession.show?'show':''}" id="fcBack"><b>Resposta:</b><br>${esc(card.back).replace(/\\n/g,'<br>')}</div>
    </div>
    <div class="fc-actions">
      ${!fcSession.show ? `<button class="btn" onclick="revealFlashcard()">Mostrar resposta</button>` : `
        <button class="btn fc-again" onclick="rateFlashcard('${esc(id)}','again')">Errei (rever)</button>
        <button class="btn fc-hard" onclick="rateFlashcard('${esc(id)}','hard')">Difícil (1 dia)</button>
        <button class="btn fc-good" onclick="rateFlashcard('${esc(id)}','good')">Bom</button>
        <button class="btn fc-easy" onclick="rateFlashcard('${esc(id)}','easy')">Fácil</button>
      `}
      <button class="btn ghost" onclick="fcSession={ids:[],idx:0,show:false}; renderFlashcards()">Encerrar</button>
    </div>`;
}

// ===== MODO FOCO (unificado) =====
(function(){
    // ===== Countdown =====
    const examDate = new Date('2027-01-31T00:00:00-03:00');
    const startDate = new Date('2026-12-19T00:00:00-03:00');
    function updateCountdown() {
      const now = new Date();
      let diff = examDate - now;
      if (diff < 0) diff = 0;
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      document.getElementById('cdDays').textContent = days;
      document.getElementById('cdHours').textContent = String(hours).padStart(2,'0');
      document.getElementById('cdMins').textContent = String(mins).padStart(2,'0');
      document.getElementById('cdSecs').textContent = String(secs).padStart(2,'0');
      const msg = document.getElementById('countdownMsg');
      if (days > 30) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Dá tempo de construir uma base sólida se você começar agora. Foque no básico bem feito.';
      else if (days > 7) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Hora de intensificar revisões e questões.';
      else if (days > 0) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Reta final: revise o que você já viu e cuide do sono.';
      else msg.innerHTML = '<strong>É dia de prova.</strong> Confie no que você estudou. Boa sorte!';
      const totalWindow = Math.max(1, examDate - startDate);
      const elapsed = Math.min(totalWindow, Math.max(0, now - startDate));
      const pct = Math.min(100, Math.max(0, (elapsed / totalWindow) * 100));
      document.getElementById('studyProgress').style.width = pct + '%';
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // ===== State =====
    const stateKey = 'focus_dashboard_v1';
    function todayKey() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    }
    function focoLoadState() { try { return JSON.parse(localStorage.getItem(FOCO_STATE_KEY)) || {}; } catch { return {}; } }
    function focoSaveState(s) { localStorage.setItem(FOCO_STATE_KEY, JSON.stringify(s)); }

    let focoState = focoLoadState();
    if (!focoState.settings) focoState.settings = { focusMin: 25, breakMin: 5 };
    if (!focoState.daily) focoState.daily = {};
    if (!focoState.daily[todayKey()]) focoState.daily[todayKey()] = { pomodoros: 0, minutes: 0 };
    if (!focoState.tasks) focoState.tasks = [];
    if (typeof focoState.notes !== 'string') focoState.notes = '';
    if (!focoState.psy) focoState.psy = {};
    if (typeof focoState.psy.implWhen !== 'string') focoState.psy.implWhen = '';
    if (typeof focoState.psy.implWhat !== 'string') focoState.psy.implWhat = '';
    if (typeof focoState.psy.commitStart !== 'boolean') focoState.psy.commitStart = false;
    if (!Array.isArray(focoState.psy.urges)) focoState.psy.urges = [];
    if (typeof focoState.psy.reward !== 'string') focoState.psy.reward = '';
    if (!focoState.psy.env) focoState.psy.env = {phone:false, water:false, desk:false, tabs:false, goal:false};
    if (focoState.musicVolume === undefined) focoState.musicVolume = 35;
    if (focoState.musicAuto === undefined) focoState.musicAuto = true;

    let timerMode = 'focus';
    let remaining = focoState.settings.focusMin * 60;
    let running = false;
    let intervalId = null;

    const timerDisplay = document.getElementById('timerDisplay');
    const timerModeEl = document.getElementById('timerMode');
    const badge = document.getElementById('focusBadge');

    function fmt(sec) { const m = Math.floor(sec/60); const s = sec%60; return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0'); }
    function renderTimer() {
      timerDisplay.textContent = fmt(remaining);
      timerModeEl.textContent = timerMode === 'focus' ? 'Modo: Foco' : 'Modo: Pausa';
      timerModeEl.style.color = timerMode === 'focus' ? 'var(--accent2)' : 'var(--warn)';
      badge.textContent = running ? (timerMode === 'focus' ? 'Foco ativo - você consegue!' : 'Pausa - respire e volte') : 'Sessão pronta para começar';
      badge.style.background = running ? (timerMode === 'focus' ? '#052e1a' : '#3a2503') : '#0b1a2e';
      badge.style.color = running ? (timerMode === 'focus' ? '#86efac' : '#fcd34d') : '#93c5fd';
      badge.style.borderColor = running ? (timerMode === 'focus' ? '#14532d' : '#78350f') : '#1e3a5f';
    }
    function renderStats() {
      const d = focoState.daily[todayKey()] || {pomodoros:0, minutes:0};
      document.getElementById('todayPomodoros').textContent = d.pomodoros;
      document.getElementById('todayMinutes').textContent = d.minutes;
    }
    function focoPersist() { focoSaveState(focoState); }

    function playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        o.start(); o.stop(ctx.currentTime + 0.65);
      } catch(e) {}
    }
    function notify(msg) {
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('Modo Foco', { body: msg }); } catch(e) {}
      }
    }
    function switchMode(next) {
      timerMode = next;
      remaining = (next === 'focus' ? focoState.settings.focusMin : focoState.settings.breakMin) * 60;
      renderTimer();
    }

    // ===== Music =====
    const music = document.getElementById('focusMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicVolume = document.getElementById('musicVolume');
    const musicAuto = document.getElementById('musicAuto');
    const musicStatus = document.getElementById('musicStatus');
    music.volume = Math.max(0, Math.min(1, (Number(focoState.musicVolume) || 35) / 100));
    musicVolume.value = String(focoState.musicVolume);
    musicAuto.checked = !!focoState.musicAuto;

    function setMusicStatus(msg) { musicStatus.textContent = msg; }
    function updateMusicButton() {
      musicToggle.textContent = music.paused ? 'Tocar música' : 'Pausar música';
      musicToggle.className = music.paused ? 'primary' : '';
    }
    async function playMusic() {
      try { await music.play(); setMusicStatus('Tocando: lofi de foco (em loop).'); }
      catch (e) { setMusicStatus('Clique em "Tocar música" para permitir o áudio.'); }
      updateMusicButton();
    }
    function pauseMusic() { music.pause(); setMusicStatus('Música pausada.'); updateMusicButton(); }
    musicToggle.addEventListener('click', async () => { if (music.paused) await playMusic(); else pauseMusic(); });
    musicVolume.addEventListener('input', () => { focoState.musicVolume = Number(musicVolume.value); music.volume = Math.max(0, Math.min(1, focoState.musicVolume / 100)); focoPersist(); });
    musicAuto.addEventListener('change', () => { focoState.musicAuto = musicAuto.checked; focoPersist(); });
    music.addEventListener('play', updateMusicButton);
    music.addEventListener('pause', updateMusicButton);
    music.addEventListener('error', () => setMusicStatus('Não foi possível carregar a música. Verifique o arquivo musica-foco.mp3 na pasta.'));

    function startTimer() {
      if (running) return;
      if ('Notification' in window && Notification.permission === 'default') { Notification.requestPermission().catch(() => {}); }
      running = true;
      document.getElementById('startPauseBtn').textContent = 'Pausar';
      renderTimer();
      intervalId = setInterval(tick, 1000);
      if (timerMode === 'focus' && musicAuto.checked && music.paused) { playMusic(); }
    }
    function pauseTimer() {
      running = false;
      document.getElementById('startPauseBtn').textContent = 'Iniciar';
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
      renderTimer();
    }

    function onComplete() {
      playBeep();
      if (timerMode === 'focus') {
        const dk = todayKey();
        if (!focoState.daily[dk]) focoState.daily[dk] = {pomodoros:0, minutes:0};
        focoState.daily[dk].pomodoros += 1;
        focoState.daily[dk].minutes += Number(focoState.settings.focusMin);
        focoPersist(); renderStats(); pauseMusic();
        notify('Foco concluído! Hora de uma pausa de ' + focoState.settings.breakMin + ' min.');
        alert('Pomodoro concluído! Faça uma pausa de ' + focoState.settings.breakMin + ' minutos.');
        switchMode('break');
      } else {
        notify('Pausa terminou! Bora voltar ao foco.');
        alert('Pausa terminou! Vamos voltar ao foco.');
        switchMode('focus');
      }
      startTimer();
    }

    function tick() {
      if (remaining > 0) { remaining -= 1; renderTimer(); }
      else { pauseTimer(); onComplete(); }
    }

    document.getElementById('startPauseBtn').addEventListener('click', () => { if (running) pauseTimer(); else startTimer(); });
    document.getElementById('resetBtn').addEventListener('click', () => { pauseTimer(); remaining = (timerMode === 'focus' ? focoState.settings.focusMin : focoState.settings.breakMin) * 60; renderTimer(); });
    document.getElementById('skipBtn').addEventListener('click', () => { pauseTimer(); switchMode(timerMode === 'focus' ? 'break' : 'focus'); });
    document.getElementById('saveTimerSettings').addEventListener('click', () => {
      const f = Math.max(1, Math.min(120, parseInt(document.getElementById('focusMin').value || '25', 10)));
      const b = Math.max(1, Math.min(60, parseInt(document.getElementById('breakMin').value || '5', 10)));
      focoState.settings.focusMin = f; focoState.settings.breakMin = b; focoPersist(); pauseTimer();
      remaining = (timerMode === 'focus' ? f : b) * 60; renderTimer();
    });
    document.getElementById('resetToday').addEventListener('click', () => {
      if (!confirm('Zerar os pomodoros de hoje?')) return;
      focoState.daily[todayKey()] = {pomodoros:0, minutes:0}; focoPersist(); renderStats();
    });

    // ===== Tasks =====
    function renderTasks() {
      const list = document.getElementById('taskList');
      list.innerHTML = '';
      if (!focoState.tasks.length) {
        const empty = document.createElement('div');
        empty.className = 'small'; empty.style.padding = '10px 0';
        empty.textContent = 'Nenhuma tarefa ainda. Adicione o que você vai estudar hoje.';
        list.appendChild(empty); return;
      }
      focoState.tasks.forEach((t, i) => {
        const li = document.createElement('li');
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!t.done;
        cb.addEventListener('change', () => { focoState.tasks[i].done = cb.checked; focoPersist(); renderTasks(); });
        const span = document.createElement('div'); span.className = 'task-text' + (t.done ? ' done' : ''); span.textContent = t.text;
        const del = document.createElement('button'); del.textContent = 'X'; del.style.padding = '4px 8px';
        del.addEventListener('click', () => { focoState.tasks.splice(i,1); focoPersist(); renderTasks(); });
        li.appendChild(cb); li.appendChild(span); li.appendChild(del); list.appendChild(li);
      });
    }
    function addTask() {
      const inp = document.getElementById('newTask'); const text = inp.value.trim(); if (!text) return;
      focoState.tasks.push({text, done:false}); inp.value = ''; focoPersist(); renderTasks();
    }
    document.getElementById('addTaskBtn').addEventListener('click', addTask);
    document.getElementById('newTask').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });
    document.getElementById('clearDoneBtn').addEventListener('click', () => { focoState.tasks = focoState.tasks.filter(t => !t.done); focoPersist(); renderTasks(); });
    document.getElementById('addDefaultBtn').addEventListener('click', () => {
      const defaults = [
        'Organizar o material da prova e o edital',
        'Definir as matérias principais e o peso de cada uma',
        'Estudar 1 bloco de teoria (25 min)',
        'Resolver questões sobre o que estudou',
        'Revisar os erros das questões',
        'Fazer um resumo curto do que aprendeu hoje'
      ];
      defaults.forEach(t => { if (!focoState.tasks.some(x => x.text === t)) focoState.tasks.push({text:t, done:false}); });
      focoPersist(); renderTasks();
    });

    // ===== Notes =====
    const notes = document.getElementById('planNotes');
    notes.value = focoState.notes || '';
    document.getElementById('saveNotes').addEventListener('click', () => {
      focoState.notes = notes.value; focoPersist();
      const s = document.getElementById('notesSaved'); s.textContent = 'Plano salvo.'; setTimeout(() => s.textContent = '', 2000);
    });

    // ===== Psychology tools =====
    const implWhen = document.getElementById('implWhen');
    const implWhat = document.getElementById('implWhat');
    const commitStart = document.getElementById('commitStart');
    const rewardInput = document.getElementById('rewardInput');
    const psySaved = document.getElementById('psySaved');

    function loadPsy() {
      implWhen.value = focoState.psy.implWhen || '';
      implWhat.value = focoState.psy.implWhat || '';
      commitStart.checked = !!focoState.psy.commitStart;
      rewardInput.value = focoState.psy.reward || '';
      renderUrges(); renderEnv();
    }
    function savePsy(showMsg) {
      focoState.psy.implWhen = implWhen.value.trim();
      focoState.psy.implWhat = implWhat.value.trim();
      focoState.psy.commitStart = commitStart.checked;
      focoState.psy.reward = rewardInput.value.trim();
      focoPersist();
      if (showMsg) { psySaved.textContent = 'Compromisso salvo.'; setTimeout(() => psySaved.textContent = '', 2000); }
    }
    document.getElementById('savePsy').addEventListener('click', () => savePsy(true));
    [implWhen, implWhat, rewardInput].forEach(el => el.addEventListener('change', () => savePsy(false)));
    commitStart.addEventListener('change', () => savePsy(false));

    function renderUrges() {
      const list = document.getElementById('urgeList');
      list.innerHTML = '';
      const urges = focoState.psy.urges || [];
      if (!urges.length) {
        const empty = document.createElement('div'); empty.className = 'small'; empty.style.padding = '6px 0';
        empty.textContent = 'Nenhuma distração anotada. (Isso é bom!)'; list.appendChild(empty); return;
      }
      urges.slice().reverse().forEach((u, revIdx) => {
        const i = urges.length - 1 - revIdx;
        const li = document.createElement('li');
        const span = document.createElement('div'); span.className = 'task-text'; span.textContent = u.text + (u.time ? ' - ' + u.time : '');
        const del = document.createElement('button'); del.textContent = 'X'; del.style.padding = '4px 8px';
        del.addEventListener('click', () => { focoState.psy.urges.splice(i,1); focoPersist(); renderUrges(); });
        li.appendChild(span); li.appendChild(del); list.appendChild(li);
      });
    }
    function addUrge() {
      const inp = document.getElementById('urgeInput'); const text = inp.value.trim(); if (!text) return;
      const d = new Date(); const time = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
      focoState.psy.urges.push({text, time}); inp.value = ''; focoPersist(); renderUrges();
      try { setMusicStatus('Anotado. Volte para a tarefa por só 2 minutos.'); } catch(e) {}
    }
    document.getElementById('urgeAdd').addEventListener('click', addUrge);
    document.getElementById('urgeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addUrge(); });
    document.getElementById('urgeClear').addEventListener('click', () => { focoState.psy.urges = []; focoPersist(); renderUrges(); });

    let urgeInterval = null;
    let urgeRemaining = 0;
    function renderUrgeTimer() {
      const el = document.getElementById('urgeTimer');
      if (urgeRemaining <= 0) { el.textContent = ''; return; }
      const m = Math.floor(urgeRemaining/60); const s = urgeRemaining%60;
      el.textContent = 'Aguarde: ' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0') + ' (a vontade passa)';
    }
    document.getElementById('urgeSurf').addEventListener('click', () => {
      if (urgeInterval) { clearInterval(urgeInterval); urgeInterval = null; urgeRemaining = 0; renderUrgeTimer(); return; }
      urgeRemaining = 10 * 60; renderUrgeTimer();
      urgeInterval = setInterval(() => {
        urgeRemaining -= 1;
        if (urgeRemaining <= 0) { clearInterval(urgeInterval); urgeInterval = null; urgeRemaining = 0; renderUrgeTimer(); alert('10 minutos passaram. A vontade diminuiu? Volte só por 2 minutos.'); }
        else { renderUrgeTimer(); }
      }, 1000);
    });

    const envItems = [
      {k:'phone', t:'Celular longe / em outro cômodo (ou modo avião)'},
      {k:'water', t:'Água por perto'},
      {k:'desk', t:'Mesa limpa, só o material do estudo'},
      {k:'tabs', t:'Fechei abas/apps que não vou usar'},
      {k:'goal', t:'Defini UMA tarefa clara para este bloco'}
    ];
    function renderEnv() {
      const box = document.getElementById('envChecklist');
      box.innerHTML = '';
      envItems.forEach(item => {
        const label = document.createElement('label');
        label.style.display = 'flex'; label.style.gap = '8px'; label.style.alignItems = 'flex-start'; label.style.padding = '6px 0'; label.style.cursor = 'pointer';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!focoState.psy.env[item.k];
        cb.addEventListener('change', () => { focoState.psy.env[item.k] = cb.checked; focoPersist(); });
        const span = document.createElement('span'); span.textContent = item.t;
        label.appendChild(cb); label.appendChild(span); box.appendChild(label);
      });
    }

    const quotes = [
      'Ação vem antes da motivação: comece por 2 minutos e a vontade aparece.',
      'Você não precisa estudar perfeito, só precisa cumprir o próximo bloco de 25 minutos.',
      'Procrastinação é evitar desconforto, não preguiça. O desconforto passa quando você começa.',
      'Se-então: quando a hora chegar, eu já sei o que fazer. Isso remove a decisão do momento.',
      'Cada pomodoro é um voto no tipo de pessoa que você quer ser: alguém que cumpre o que promete.',
      'Um passo pequeno hoje vale mais que um plano perfeito amanhã.'
    ];
    document.getElementById('quoteBox').textContent = quotes[Math.floor(Math.random() * quotes.length)];

    function initFocoMode(){
      if(!document.getElementById('timerDisplay')) return;
      document.getElementById('focusMin').value = focoState.settings.focusMin;
      document.getElementById('breakMin').value = focoState.settings.breakMin;
      renderTimer(); renderStats(); renderTasks(); loadPsy();
      if(window.updateExamCountdown) window.updateExamCountdown();
    }
    window.initFocoMode = initFocoMode;
    window.resetFocoState = function(){
      try { localStorage.removeItem(FOCO_STATE_KEY); } catch(e) {}
      focoState = focoLoadState();
      ensureToday(focoState); normalizeTasks(focoState); normalizePsy(focoState);
      if(document.getElementById('focusMin')) document.getElementById('focusMin').value = focoState.settings.focusMin;
      if(document.getElementById('breakMin')) document.getElementById('breakMin').value = focoState.settings.breakMin;
      try { renderTimer(); renderStats(); renderTasks(); loadPsy(); } catch(e) {}
    };
})();


// ===================== QUESTOES =====================
let questionOrder = [];

function qBank(){ return (typeof QUESTION_BANK !== 'undefined' && Array.isArray(QUESTION_BANK)) ? QUESTION_BANK : []; }
function getQState(id){ return (state.questionState && state.questionState.answers) ? state.questionState.answers[id] : null; }

function syncQuestionTopicFilter(){
  const area = document.getElementById('qArea') ? document.getElementById('qArea').value : '';
  const sel = document.getElementById('qTopic');
  if(!sel) return;
  const topics = TOPICS.filter(t=>!area || t.area===area);
  const current = sel.value;
  sel.innerHTML = '<option value="">Todos</option>' + topics.map(t=>`<option value="${t.id}">${esc(AREA_SHORT[t.area])} — ${esc(t.name)}</option>`).join('');
  if(current && topics.find(t=>t.id===current)) sel.value=current;
}

function resetQuestionFilters(){
  ['qArea','qTopic','qDiff','qStatus'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  syncQuestionTopicFilter();
  renderQuestions();
}

function shuffleQuestions(){
  questionOrder = qBank().map(q=>q.id);
  for(let i=questionOrder.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [questionOrder[i],questionOrder[j]]=[questionOrder[j],questionOrder[i]]; }
  renderQuestions(true);
}

function getFilteredQuestions(){
  const bank = qBank();
  const area = document.getElementById('qArea')?.value || '';
  const topic = document.getElementById('qTopic')?.value || '';
  const diff = document.getElementById('qDiff')?.value || '';
  const status = document.getElementById('qStatus')?.value || '';
  let list = bank.filter(q=>{
    if(area && q.area!==area) return false;
    if(topic && q.topicId!==topic) return false;
    if(diff && q.difficulty!==diff) return false;
    const a = getQState(q.id);
    if(status==='nao' && a) return false;
    if(status==='errei' && (!a || a.correct)) return false;
    if(status==='acertei' && (!a || !a.correct)) return false;
    return true;
  });
  if(questionOrder.length){
    const pos = new Map(questionOrder.map((id,i)=>[id,i]));
    list.sort((a,b)=>(pos.has(a.id)?pos.get(a.id):9999)-(pos.has(b.id)?pos.get(b.id):9999));
  } else {
    list.sort((a,b)=>{
      const da={ 'Fácil':0,'Média':1,'Difícil':2 }[a.difficulty]??9;
      const db={ 'Fácil':0,'Média':1,'Difícil':2 }[b.difficulty]??9;
      if(a.area!==b.area) return ['Tecnicos','Portugues','Matematica'].indexOf(a.area)-['Tecnicos','Portugues','Matematica'].indexOf(b.area);
      if(a.topicId!==b.topicId) return a.topicId.localeCompare(b.topicId,'pt-BR',{numeric:true});
      return da-db;
    });
  }
  return list;
}

function getLesson(topicId){ return (typeof LESSONS !== 'undefined' && LESSONS[topicId]) ? LESSONS[topicId] : null; }
function lessonBox(topicId, compact){
  const L = getLesson(topicId);
  const id = 'les-' + topicId + '-' + (compact?'c':'f');
  if(!L){
    return `<div class="lesson-box"><div class="lesson-head"><div class="lesson-title">📖 Aula escrita</div><div class="small">Aula escrita ainda não disponível para este tópico. Use a videoaula ou a apostila.</div></div></div>`;
  }
  const pts = (L.pontos||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  const peg = (L.pegadinhas||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  return `<div class="lesson-box">
    <div class="lesson-head">
      <div>
        <div class="lesson-title">📖 Aula escrita (leitura rápida)</div>
        <div class="small">Tempo estimado: ${esc(L.tempo||'10-15 min')} • Estude por texto, sem depender de vídeo</div>
      </div>
      <div class="video-actions">
        <button class="btn sm sec" onclick="toggleLesson('${id}')">Ler aula</button>
      </div>
    </div>
    <div class="lesson-body" id="${id}">
      <div class="notice blue" style="margin-top:0"><b>Objetivo:</b> ${esc(L.objetivo||'')}</div>
      <div class="lesson-grid" style="margin-top:10px">
        <div class="lesson-card"><h4>Resumo</h4><p>${esc(L.resumo||'')}</p></div>
        <div class="lesson-card"><h4>Como cai na prova</h4><p>${esc(L.comoCai||'')}</p><div class="notice amber" style="margin-top:10px"><b>Mini exercício:</b> ${esc(L.miniExercicio||'')}</div></div>
      </div>
      <div class="lesson-grid" style="margin-top:10px">
        <div class="lesson-card"><h4>Pontos-chave (memorizar)</h4><ul>${pts}</ul></div>
        <div class="lesson-card"><h4>Pegadinhas</h4><ul>${peg}</ul></div>
      </div>
    </div>
  </div>`;
}
function toggleLesson(id){
  const el=document.getElementById(id); if(!el) return;
  const open = el.classList.toggle('open');
  const btn = el.parentElement?.querySelector('button');
  if(btn) btn.textContent = open ? 'Fechar aula' : 'Ler aula';
}
function printLesson(topicId){
  const t=getTopic(topicId); const L=getLesson(topicId);
  if(!t||!L){ alert('Aula não encontrada.'); return; }
  const w = window.open('', '_blank');
  const pts=(L.pontos||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  const peg=(L.pegadinhas||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(t.name)} - Aula</title>
  <style>body{font-family:Arial,sans-serif;max-width:900px;margin:30px auto;padding:0 20px;line-height:1.5;color:#1f2a37}
  h1{color:#163a5f} h2{color:#163a5f;font-size:18px;margin-top:22px} .box{background:#f7faff;border:1px solid #dbe7f3;padding:12px;border-radius:8px}
  li{margin:6px 0}</style></head><body>
  <h1>${esc(t.name)}</h1>
  <p><b>Matéria:</b> ${esc(AREA_LABEL[t.area]||t.area)} | <b>Prioridade:</b> ${esc(t.priority)} | <b>Tempo:</b> ${esc(L.tempo||'')}</p>
  <div class="box"><b>Objetivo:</b> ${esc(L.objetivo||'')}</div>
  <h2>Resumo</h2><p>${esc(L.resumo||'')}</p>
  <h2>Pontos-chave</h2><ul>${pts}</ul>
  <h2>Pegadinhas</h2><ul>${peg}</ul>
  <h2>Como cai na prova</h2><p>${esc(L.comoCai||'')}</p>
  <h2>Mini exercício</h2><p>${esc(L.miniExercicio||'')}</p>
  <p style="margin-top:30px;color:#666;font-size:12px">Apostila de estudo — IBGE Recenseador 2027 (Edital 03/2026)</p>
  <script>window.print()</script></body></html>`);
  w.document.close();
}

function videoBox(topic, compact){
  const q = topic.videoQuery || (topic.name + ' concurso IBGE aula');
  const url = topic.videoUrl || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(q));
  const id = 'vid-' + topic.id + '-' + (compact ? 'c' : 'f');
  const pref = getVideoPrefs(topic.id);
  const suggested = topic.videoId || '';
  const hasSaved = !!pref.videoId;
  const label = hasSaved ? 'Carregar vídeo salvo' : (suggested ? 'Carregar videoaula aqui' : 'Carregar aqui');
  return `<div class="video-box">
    <div class="video-head">
      <div class="video-title">🎥 Videoaula (opcional)</div>
      <div class="video-actions">
        <button class="btn sm sec" onclick="toggleVideo('${id}','${topic.id}')">${label}</button>
        <a class="link-btn" href="${esc(url)}" target="_blank" rel="noopener">Abrir no YouTube ↗</a>
      </div>
    </div>
    <div class="small" style="margin-top:4px">Opção 1 (mais rápida): aula escrita. Opção 2: videoaula. ${suggested?'<b>Já deixei uma videoaula sugerida deste assunto.</b>':'Busque uma aula e salve o link.'}</div>
    <div class="row" style="margin-top:8px;gap:8px">
      <input id="${id}-url" type="text" placeholder="Cole outro link do YouTube (opcional)" value="${esc(pref.url||'')}" style="flex:1;min-width:220px" />
      <button class="btn sm ghost" onclick="saveVideoPref('${topic.id}','${id}-url')">Salvar link</button>
      ${hasSaved?`<button class="btn sm ghost" onclick="clearVideoPref('${topic.id}','${id}')">Usar sugestão</button>`:''}
    </div>
    <div class="small" style="margin-top:6px">Busca sugerida: <span class="mono">${esc(q)}</span></div>
    <div class="video-frame" id="${id}" data-q="${esc(q)}" data-tid="${esc(topic.id)}"></div>
  </div>`;
}
function saveVideoPref(topicId, inputId){
  const inp = document.getElementById(inputId);
  const url = (inp?.value||'').trim();
  const vid = extractYoutubeId(url);
  if(!url || !vid){ alert('Cole um link válido do YouTube (ou ID de 11 caracteres).'); return; }
  setVideoPrefs(topicId, {url, videoId: vid});
  renderAll();
}
function clearVideoPref(topicId, frameId){
  state.videoPrefs = state.videoPrefs || {};
  delete state.videoPrefs[topicId];
  saveState();
  renderAll();
}
function toggleVideo(id, topicId){
  const el = document.getElementById(id);
  if(!el) return;
  if(el.classList.contains('open')){
    el.classList.remove('open');
    el.innerHTML = '';
    const t = getTopic(topicId || el.dataset.tid);
    const pref = getVideoPrefs(topicId || el.dataset.tid);
    const btn = el.parentElement && el.parentElement.querySelector('button');
    if(btn) btn.textContent = pref.videoId ? 'Carregar vídeo salvo' : (t && t.videoId ? 'Carregar videoaula aqui' : 'Carregar aqui');
    return;
  }
  const query = el.dataset.q || '';
  const tid = topicId || el.dataset.tid;
  const pref = getVideoPrefs(tid);
  const t = getTopic(tid);
  const vid = pref.videoId || (t && t.videoId) || '';
  const watchUrl = vid ? ('https://www.youtube.com/watch?v=' + encodeURIComponent(vid)) : ('https://www.youtube.com/results?search_query=' + encodeURIComponent(query));
  if(vid){
    const embed = videoEmbedUrl(vid);
    const watch = watchUrl;
    el.innerHTML = `<iframe loading="lazy" src="${embed}" title="Videoaula" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      <div class="small" style="margin-top:6px">${pref.videoId ? 'Tocando o vídeo salvo por você.' : 'Tocando videoaula sugerida para este assunto.'} <a class="link-btn" href="${watch}" target="_blank" rel="noopener">Abrir no YouTube ↗</a></div>
      <div class="small muted" style="margin-top:4px">Se aparecer erro do player, clique em <b>Abrir no YouTube</b> (alguns vídeos bloqueiam reprodução embutida).</div>`;
  } else {
    el.innerHTML = `<div class="notice amber" style="margin:0">
      <b>Sem vídeo específico salvo para este assunto.</b> Abra a busca no YouTube e cole o link de uma aula no campo acima para tocar dentro do site.
      <div style="margin-top:8px"><a class="btn sm sec" href="${watchUrl}" target="_blank" rel="noopener">Abrir busca no YouTube ↗</a></div>
    </div>`;
  }
  el.classList.add('open');
  const btn = el.parentElement && el.parentElement.querySelector('button');
  if(btn) btn.textContent = 'Fechar vídeo';
}

function updateExamCountdown(){
  const examDate = new Date((state.config.examDate||EXAM_DEFAULT) + 'T00:00:00-03:00');
  const startDate = new Date('2026-12-19T00:00:00-03:00');
  const now = new Date();
  let diff = examDate - now;
  if (diff < 0) diff = 0;
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const setAll = (sel, val) => document.querySelectorAll(sel).forEach(el => el.textContent = val);
  setAll('.cd-days', String(days));
  setAll('.cd-hours', String(hours).padStart(2,'0'));
  setAll('.cd-mins', String(mins).padStart(2,'0'));
  setAll('.cd-secs', String(secs).padStart(2,'0'));
  document.querySelectorAll('.countdown-msg').forEach(msg => {
    if (days > 30) msg.textContent = `Faltam ${days} dias. Ritmo constante: um pouco todo dia.`;
    else if (days > 7) msg.textContent = `Faltam ${days} dias. Foque no essencial e revise com frequência.`;
    else if (days > 0) msg.textContent = `Reta final: ${days} dia(s). Revisão leve, sono bom e constância.`;
    else msg.textContent = 'É dia de prova. Respire fundo e confie no que você construiu.';
  });
  const totalWindow = examDate - startDate;
  const elapsed = Math.min(Math.max(now - startDate, 0), totalWindow);
  const pct = totalWindow > 0 ? (elapsed / totalWindow) * 100 : 100;
  document.querySelectorAll('.study-progress-bar').forEach(el => el.style.width = pct.toFixed(2) + '%');
}

function renderKPIs(){
  const ref=todayISO();
  const exam=state.config.examDate||EXAM_DEFAULT;
  const daysLeft=daysBetween(ref, exam);
  const studied = TOPICS.filter(t=>getTS(t.id).status!=='Novo').length;
  const dominated = TOPICS.filter(t=>getTS(t.id).status==='Dominado').length;
  const due = getDueNow(ref).length;
  const totalMin = state.logs.reduce((a,l)=>a+(Number(l.minutes)||0),0);
  const pct = Math.round((studied/TOPICS.length)*100);
  const kpis = [
    {label:'Tópicos iniciados', value:`${studied}/${TOPICS.length}`, small:`${pct}% do conteúdo tocado`},
    {label:'Tópicos dominados', value:`${dominated}`, small:`${TOPICS.length-dominated} ainda faltam consolidar`},
    {label:'Revisões devidas agora', value:`${due}`, small: due>0?'faça antes de conteúdo novo':'nenhuma atrasada 🎯'},
    {label:'Horas estudadas (registradas)', value:`${(totalMin/60).toFixed(1)}h`, small:`meta diária: ${state.config.dailyMinutes||90} min`}
  ];
  document.getElementById('kpis').innerHTML = kpis.map(k=>`
    <div class="card"><div class="kpi"><div>
      <div class="label">${esc(k.label)}</div>
      <div class="value mono">${esc(k.value)}</div>
      <div class="small">${esc(k.small)}</div>
    </div></div>${k.label==='Tópicos iniciados'?`<div class="progress"><span style="width:${pct}%"></span></div>`:''}</div>`).join('');
  document.getElementById('pillDays').textContent = daysLeft>=0 ? `${daysLeft} dias até a prova` : 'Prova chegou / passou';
  document.getElementById('pillToday').textContent = `Hoje: ${new Date().toLocaleDateString('pt-BR', {weekday:'long', day:'2-digit', month:'2-digit', year:'numeric'})}`;
  document.getElementById('paceInfo').innerHTML = (() => {
    const remaining = TOPICS.length - dominated;
    const weeks = Math.max(1, Math.ceil(daysLeft/7));
    const perWeek = (remaining/weeks).toFixed(1);
    const hours = (totalMin/60).toFixed(1);
    const qAnswered = Object.keys((state.questionState&&state.questionState.answers)||{}).length;
    const qTotal = (typeof QUESTION_BANK!=='undefined')?QUESTION_BANK.length:0;
    return `<b>Foco prova 31/01/2027:</b> faltam <b>${daysLeft}</b> dias (${weeks} semanas) para a prova. Ritmo mínimo: <b>${perWeek} tópicos/semana</b> para consolidar os ${remaining} restantes. Você registrou <b>${hours}h</b> e respondeu <b>${qAnswered}/${qTotal}</b> questões. <br><span class="small"><b>Prioridade de prova:</b> Técnicos (50%) todo dia + Português/Matemática intercalados + revisão dos erros. Se apertar, garanta os tópicos Altíssima/Alta.</span>`;
  })();
  updateExamCountdown();
}

function renderNextByArea(){
  const areas=['Tecnicos','Portugues','Matematica'];
  document.getElementById('nextByArea').innerHTML = areas.map(a=>{
    const t = nextNewTopicForArea(a);
    const ts = t ? getTS(t.id) : null;
    return `<div class="topic-card">
      <div class="row between">
        <div><span class="dot ${a}"></span><b>${esc(AREA_SHORT[a])}</b></div>
        ${t?prioTag(t.priority):''}
      </div>
      ${t ? `<div class="topic-title" style="margin-top:8px">${esc(t.name)}</div>
        <div class="small">${esc(t.details)}</div>
        <div class="topic-meta">
          ${statusTag(ts.status)}
          ${t.est?`<span class="small">Estimativa na prova: ~${t.est} questão(ões)</span>`:''}
          ${ts.lastStudied?`<span class="small">Último estudo: ${fmtDate(ts.lastStudied)}</span>`:''}
        </div>
        <div class="row">
          <button class="btn sm" onclick="prefillLog('${t.id}')">Registrar estudo</button>
          <button class="btn sm sec" onclick="showTopic('${t.id}')">Ver no tópico</button>
        </div>
        ${lessonBox(t.id,true)}
        ${videoBox(t,true)}` : `<div class="small" style="margin-top:8px">Todos os tópicos desta matéria foram dominados. Faça revisões e questões.</div>`}
    </div>`;
  }).join('');
}

function renderSmartRecommendation(){
  const sel = document.getElementById('justStudiedArea').value;
  const rec = recommendationAfterStudy(sel);
  const ref = todayISO();
  let html = '';
  if(sel){
    const areaName = AREA_SHORT[sel];
    const otherName = sel==='Tecnicos' ? 'outra matéria' : 'outra matéria (priorize Técnicos se houver)';
    if(rec.pick){
      const t = rec.pick.topic; const st = rec.pick.st;
      const reason = rec.pick.preventive ? 'revisão preventiva (nenhuma vencida agora)' : (rec.pick.daysLate>0 ? `ATRASADA ${rec.pick.daysLate} dia(s)` : 'VENCE HOJE');
      html += `<div class="notice ${rec.pick.daysLate>0?'red':'amber'}" style="margin:0 0 10px 0">
        <b>Você acabou de estudar ${esc(areaName)}.</b><br>
        Agora faça a revisão de <b>${esc(t.name)}</b> <span class="small">(${esc(AREA_SHORT[t.area])})</span> — <b>${esc(reason)}</b>.
      </div>
      <div class="topic-card" style="margin:0">
        <div class="row between"><div><span class="dot ${t.area}"></span><b>${esc(AREA_SHORT[t.area])}</b> • Revisão</div>${prioTag(t.priority)}</div>
        <div class="topic-title" style="margin-top:8px">${esc(t.name)}</div>
        <div class="small">${esc(t.details)}</div>
        <div class="topic-meta">
          <span class="small">Último estudo: ${fmtDate(st.lastStudied)}</span>
          <span class="small">Revisão prevista: ${fmtDate(st.nextReview)}</span>
          ${statusTag(st.status)}
        </div>
        <div class="row">
          <button class="btn sm green" onclick="prefillReview('${t.id}')">Registrar revisão feita</button>
          <button class="btn sm sec" onclick="showTopic('${t.id}')">Ver tópico</button>
        </div>
        ${lessonBox(t.id,true)}
        ${videoBox(t,true)}
      </div>`;
    } else {
      html += `<div class="notice green" style="margin:0 0 10px 0">
        <b>Você acabou de estudar ${esc(areaName)}.</b><br>
        Nenhuma revisão de outra matéria está vencida agora. Você pode: (1) fazer o próximo tópico de ${esc(areaName)}, (2) adiantar uma revisão futura, ou (3) resolver questões.
      </div>`;
    }
    if(rec.nextSame){
      html += `<div style="margin-top:10px" class="small"><b>Próximo novo tópico de ${esc(areaName)}:</b> ${esc(rec.nextSame.name)} ${prioTag(rec.nextSame.priority)}</div>`;
    }
  } else {
    const due = getDueNow(ref);
    if(due.length){
      const p = due[0];
      html += `<div class="notice amber" style="margin:0 0 10px 0"><b>Comece por uma revisão vencida.</b> Isso rende mais do que empurrar conteúdo novo.</div>`;
      html += `<div class="topic-card" style="margin:0">
        <div class="row between"><div><span class="dot ${p.topic.area}"></span><b>${esc(AREA_SHORT[p.topic.area])}</b> • Revisão</div>${prioTag(p.topic.priority)}</div>
        <div class="topic-title" style="margin-top:8px">${esc(p.topic.name)}</div>
        <div class="small">${esc(p.topic.details)}</div>
        <div class="topic-meta"><span class="small">Revisão: ${fmtDate(p.st.nextReview)} (${p.daysLate>0?`atrasada ${p.daysLate}d`:'hoje'})</span>${statusTag(p.st.status)}</div>
        <div class="row"><button class="btn sm green" onclick="prefillReview('${p.topic.id}')">Registrar revisão</button><button class="btn sm sec" onclick="prefillLog('${p.topic.id}')">Registrar estudo</button></div>
        ${lessonBox(p.topic.id,true)}
        ${videoBox(p.topic,true)}
      </div>`;
    } else {
      const nextT = nextNewTopicForArea('Tecnicos');
      html += `<div class="notice blue" style="margin:0 0 10px 0"><b>Sem revisões vencidas.</b> Siga o próximo tópico por prioridade. Sugestão: comece por Técnicos (50% da prova).</div>`;
      if(nextT){
        html += `<div class="topic-card" style="margin:0">
          <div class="row between"><div><span class="dot Tecnicos"></span><b>Técnicos</b> • Próximo por prioridade</div>${prioTag(nextT.priority)}</div>
          <div class="topic-title" style="margin-top:8px">${esc(nextT.name)}</div>
          <div class="small">${esc(nextT.details)}</div>
          <div class="row" style="margin-top:8px"><button class="btn sm" onclick="prefillLog('${nextT.id}')">Registrar estudo</button></div>
          ${lessonBox(nextT.id,true)}
          ${videoBox(nextT,true)}
        </div>`;
      }
    }
  }
  document.getElementById('smartRecommendation').innerHTML = html;
}

function renderDueReviews(){
  const ref=todayISO();
  const due=getDueNow(ref).slice(0,6);
  const up=getUpcoming(ref).slice(0,4);
  const el=document.getElementById('dueReviews');
  if(!due.length && !up.length){
    el.innerHTML = `<div class="empty" style="margin-top:10px">Nenhuma revisão agendada ainda. Quando você registrar um estudo, o cronograma aparece aqui.</div>`;
    return;
  }
  let html='';
  if(due.length){
    html += `<div class="notice red" style="margin-top:10px"><b>${due.length} revisão(ões) para fazer agora.</b></div>`;
    html += due.map(x=>reviewRow(x, ref)).join('');
  } else {
    html += `<div class="notice green" style="margin-top:10px"><b>Nenhuma revisão atrasada.</b></div>`;
  }
  if(up.length){
    html += `<div class="divider"></div><div class="small"><b>Próximas (7 dias):</b></div>`;
    html += up.map(x=>reviewRow(x, ref)).join('');
  }
  el.innerHTML = html;
}

function reviewRow(x, ref){
  const t=x.topic, st=x.st;
  const late = x.daysLate;
  let whenClass='future', whenText=fmtDate(st.nextReview);
  if(late>0){ whenClass='overdue'; whenText=`Atrasada ${late}d (${fmtDate(st.nextReview)})`; }
  else if(late===0){ whenClass='today'; whenText=`Hoje (${fmtDate(st.nextReview)})`; }
  else { whenClass='soon'; whenText=`Em ${Math.abs(late)}d (${fmtDate(st.nextReview)})`; }
  return `<div class="review-item">
    <div class="when ${whenClass}">${esc(whenText)}</div>
    <div style="flex:1">
      <div><span class="dot ${t.area}"></span><b>${esc(t.name)}</b> <span class="small">(${esc(AREA_SHORT[t.area])})</span></div>
      <div class="small">${prioTag(t.priority)} ${statusTag(st.status)} • último estudo: ${fmtDate(st.lastStudied)}</div>
    </div>
    <div><button class="btn sm sec" onclick="prefillReview('${t.id}')">Revisar</button></div>
  </div>`;
}


function renderAreaProgress(){
  const areas=['Tecnicos','Portugues','Matematica'];
  document.getElementById('areaProgress').innerHTML = areas.map(a=>{
    const list=TOPICS.filter(t=>t.area===a);
    const studied=list.filter(t=>getTS(t.id).status!=='Novo').length;
    const dominated=list.filter(t=>getTS(t.id).status==='Dominado').length;
    const pct=Math.round((studied/list.length)*100);
    const next=nextNewTopicForArea(a);
    return `<div style="margin-bottom:14px">
      <div class="row between"><div><span class="dot ${a}"></span><b>${esc(AREA_LABEL[a])}</b></div><div class="small mono">${studied}/${list.length} iniciados • ${dominated} dominados</div></div>
      <div class="progress"><span style="width:${pct}%"></span></div>
      <div class="small" style="margin-top:6px">Próximo: ${next?`<b>${esc(next.name)}</b> (${esc(next.priority)})`:'<b>Concluído</b> — focar em revisão/questões'}</div>
    </div>`;
  }).join('');
}

function renderTodayQueue(){
  const ref=todayISO();
  const due=getDueNow(ref);
  const items=[];
  // 1. due reviews (max 2)
  due.slice(0,2).forEach(x=>items.push({kind:'Revisão', topic:x.topic, reason:x.daysLate>0?`Atrasada ${x.daysLate}d`:'Vence hoje'}));
  // 2. new study Tecnicos
  const nt=nextNewTopicForArea('Tecnicos'); if(nt) items.push({kind:'Estudo novo', topic:nt, reason:'Maior peso na prova (50%)'});
  // 3. review other area if exists
  const dueOther = due.filter(x=>x.topic.area!=='Tecnicos');
  if(dueOther[0] && !items.find(i=>i.topic.id===dueOther[0].topic.id)) items.push({kind:'Revisão', topic:dueOther[0].topic, reason:'Revisão de outra matéria'});
  // 4. portugues
  const np=nextNewTopicForArea('Portugues'); if(np) items.push({kind:'Estudo novo', topic:np, reason:'25% da prova'});
  // 5. matematica
  const nm=nextNewTopicForArea('Matematica'); if(nm) items.push({kind:'Estudo novo', topic:nm, reason:'25% da prova'});
  // 6. another tecnico
  const nt2 = TOPICS.filter(t=>t.area==='Tecnicos' && getTS(t.id).status!=='Dominado' && (!nt || t.id!==nt.id)).sort((a,b)=>PRIO_WEIGHT[b.priority]-PRIO_WEIGHT[a.priority] || STATUS_ORDER[getTS(a.id).status]-STATUS_ORDER[getTS(b.id).status])[0];
  if(nt2) items.push({kind:'Estudo/Questões', topic:nt2, reason:'Reforço em Técnicos'});
  // dedupe by topic+kind
  const seen=new Set();
  const final=items.filter(i=>{ const k=i.kind+i.topic.id; if(seen.has(k)) return false; seen.add(k); return true; }).slice(0,7);
  if(!final.length){ document.getElementById('todayQueue').innerHTML='<div class="empty">Tudo dominado! Faça simulados e revisões leves.</div>'; return; }
  document.getElementById('todayQueue').innerHTML = `<ol class="list" style="padding-left:18px;list-style:decimal">${final.map((i,idx)=>`
    <li style="padding:10px 0">
      <div><b>${esc(i.kind)}:</b> <span class="dot ${i.topic.area}"></span>${esc(i.topic.name)}</div>
      <div class="small">${esc(AREA_SHORT[i.topic.area])} • ${prioTag(i.topic.priority)} • ${esc(i.reason)}</div>
      <div style="margin-top:6px"><button class="btn sm sec" onclick="prefillLog('${i.topic.id}','${i.kind==='Revisão'?'revisao':'estudo'}')">Registrar</button></div>
    </li>`).join('')}</ol>`;
}

function renderWeeklyPlan(){
  const plan=[
    {day:'Segunda', foco:'Técnicos (Estabelecimento/Setor) + questões', rev:'Revisar 1 tópico de Português (15-20 min)'},
    {day:'Terça', foco:'Português (Interpretação + gramática) + questões', rev:'Revisar 1 tópico de Técnicos (15-20 min)'},
    {day:'Quarta', foco:'Técnicos (Situações especiais/Instrumentos/Endereço)', rev:'Revisar 1 tópico de Matemática (15-20 min)'},
    {day:'Quinta', foco:'Matemática (Porcentagem/Medidas/Gráficos) + questões', rev:'Revisar 1 tópico de Técnicos (15-20 min)'},
    {day:'Sexta', foco:'Técnicos (PCTs, Navegação, Estrutura, IBGE)', rev:'Revisar 1 tópico de Português (15-20 min)'},
    {day:'Sábado', foco:'Simulado/questões mistas (60 questões quando possível)', rev:'Revisar erros do simulado (todas as matérias)'},
    {day:'Domingo', foco:'Revisão leve + tópicos fracos da semana', rev:'Planejar a próxima semana (10 min)'},
  ];
  document.getElementById('weeklyPlan').innerHTML = plan.map(p=>`<tr><td><b>${p.day}</b></td><td>${p.foco}</td><td>${p.rev}</td></tr>`).join('');
}

function renderReviews(){
  const ref=todayISO();
  const filter=document.getElementById('reviewFilter').value;
  let items=getDueReviews(ref);
  if(filter==='pendentes') items = items.filter(x=>x.daysLate>= -7);
  else if(filter==='atrasadas') items = items.filter(x=>x.daysLate>0);
  else if(filter==='hoje') items = items.filter(x=>x.daysLate===0);
  else if(filter==='futuras') items = items.filter(x=>x.daysLate<0);
  // sort: for future view, nearest first
  if(filter==='futuras') items.sort((a,b)=>a.daysLate-b.daysLate);
  const el=document.getElementById('reviewSchedule');
  if(!items.length){
    const msg = state.logs.length ? 'Nada neste filtro. Bom sinal.' : 'Nenhuma revisão agendada ainda. Registre seus estudos para gerar o cronograma.';
    el.innerHTML = `<div class="empty" style="margin-top:10px">${esc(msg)}</div>`;
    return;
  }
  el.innerHTML = `<div style="margin-top:10px">${items.map(x=>{
    const t=x.topic, st=x.st; const late=x.daysLate;
    let whenClass='future', label=`Em ${Math.abs(late)} dia(s) — ${fmtDate(st.nextReview)}`;
    if(late>0){ whenClass='overdue'; label=`Atrasada ${late} dia(s) — era ${fmtDate(st.nextReview)}`; }
    else if(late===0){ whenClass='today'; label=`Hoje — ${fmtDate(st.nextReview)}`; }
    return `<div class="review-item">
      <div class="when ${whenClass}">${esc(label)}</div>
      <div style="flex:1">
        <div><span class="dot ${t.area}"></span><b>${esc(t.name)}</b></div>
        <div class="small">${esc(AREA_SHORT[t.area])} • ${prioTag(t.priority)} ${statusTag(st.status)} • último: ${fmtDate(st.lastStudied)} • repetições: ${st.reps||0}</div>
        <div class="small">Próxima ação sugerida: ${late>=0 ? '<b>revisar agora</b>' : 'aguardar (ou adiantar se quiser)'}</div>
      </div>
      <div class="row" style="gap:6px">
        <button class="btn sm green" onclick="prefillReview('${t.id}')">Registrar revisão</button>
        <button class="btn sm ghost" onclick="snoozeReview('${t.id}',1)">+1d</button>
      </div>
    </div>`;
  }).join('')}</div>`;
}

function snoozeReview(topicId, days){
  const st=getTS(topicId); if(!st || !st.nextReview) return;
  st.nextReview = addDays(todayISO(), days);
  saveState(); renderAll();
}


function renderTopics(){
  const area=document.getElementById('fArea').value;
  const prio=document.getElementById('fPrio').value;
  const status=document.getElementById('fStatus').value;
  const q=(document.getElementById('fSearch').value||'').toLowerCase().trim();
  let list=TOPICS.filter(t=>{
    if(area && t.area!==area) return false;
    if(prio && t.priority!==prio) return false;
    if(status && getTS(t.id).status!==status) return false;
    if(q){
      const hay=(t.name+' '+t.details+' '+t.area).toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
  list.sort((a,b)=>{
    const pa=PRIO_WEIGHT[a.priority], pb=PRIO_WEIGHT[b.priority];
    if(pb!==pa) return pb-pa;
    const oa=AREA_SHORT[a.area], ob=AREA_SHORT[b.area];
    if(a.area!==b.area){
      const order={Tecnicos:0,Portugues:1,Matematica:2}; return order[a.area]-order[b.area];
    }
    return a.id.localeCompare(b.id, 'pt-BR', {numeric:true});
  });
  document.getElementById('topicsCount').textContent = `${list.length} tópico(s)`;
  const el=document.getElementById('topicsList');
  if(!list.length){ el.innerHTML='<div class="empty">Nenhum tópico com esses filtros.</div>'; return; }
  el.innerHTML = list.map(t=>{
    const st=getTS(t.id);
    return `<div class="topic-card" id="topic-${t.id}">
      <div class="row between">
        <div style="flex:1">
          <div class="topic-title"><span class="dot ${t.area}"></span>${esc(t.name)}</div>
          <div class="small">${esc(AREA_LABEL[t.area])} ${t.pages!=='-'?`• apostila: ${esc(t.pages)} pág.`:''} ${t.est?`• estimativa: ~${esc(t.est)} questão(ões)`:''}</div>
        </div>
        <div class="row" style="gap:6px">${prioTag(t.priority)} ${statusTag(st.status)}</div>
      </div>
      <div class="small" style="margin-top:8px">${esc(t.details)}</div>
      <div class="topic-meta">
        <span class="small">Último estudo: <b>${fmtDate(st.lastStudied)}</b></span>
        <span class="small">Próxima revisão: <b>${st.nextReview?fmtDate(st.nextReview):'—'}</b></span>
        <span class="small">Repetições: ${st.reps||0}</span>
        ${st.totalMinutes?`<span class="small">Minutos: ${st.totalMinutes}</span>`:''}
      </div>
      <div class="row">
        <button class="btn sm" onclick="prefillLog('${t.id}')">Registrar estudo</button>
        <button class="btn sm sec" onclick="prefillReview('${t.id}')">Registrar revisão</button>
        <button class="btn sm ghost" onclick="setStatus('${t.id}','Dominado')">Marcar dominado</button>
        <button class="btn sm ghost" onclick="setStatus('${t.id}','Novo')">Resetar</button>
      </div>
      ${lessonBox(t.id,false)}
      ${videoBox(t,false)}
    </div>`;
  }).join('');
}

function setStatus(id, status){
  const st=getTS(id); if(!st) return;
  st.status=status;
  if(status==='Novo'){ st.nextReview=null; st.lastStudied=null; st.level=0; st.reps=0; st.lastPerf=null; }
  if(status==='Dominado' && !st.nextReview){ st.nextReview=addDays(todayISO(), 14); }
  saveState(); renderAll();
}

function showTopic(id){
  showTab('topicos');
  document.getElementById('fSearch').value='';
  document.getElementById('fArea').value='';
  document.getElementById('fPrio').value='';
  document.getElementById('fStatus').value='';
  renderTopics();
  setTimeout(()=>{
    const el=document.getElementById('topic-'+id);
    if(el){ el.scrollIntoView({behavior:'smooth', block:'center'}); el.style.boxShadow='0 0 0 2px #7fb3ea'; setTimeout(()=>el.style.boxShadow='', 1800); }
  }, 50);
}


function syncTopicSelect(){
  const area=document.getElementById('logArea').value;
  const sel=document.getElementById('logTopic');
  const current=sel.value;
  const list=TOPICS.filter(t=>t.area===area).sort((a,b)=>PRIO_WEIGHT[b.priority]-PRIO_WEIGHT[a.priority] || STATUS_ORDER[getTS(a.id).status]-STATUS_ORDER[getTS(b.id).status]);
  sel.innerHTML = list.map(t=>{
    const st=getTS(t.id);
    const mark = st.status==='Novo'?'[NOVO] ': st.status==='Dominado'?'[DOMINADO] ': st.status==='Estudando'?'[ESTUDANDO] ':'';
    return `<option value="${t.id}">${mark}${t.name} — ${t.priority}</option>`;
  }).join('');
  // keep selection if possible
  if(current && list.find(t=>t.id===current)) sel.value=current;
}

function prefillLog(topicId, kind){
  const t=getTopic(topicId); if(!t) return;
  showTab('registrar');
  document.getElementById('logDate').value=todayISO();
  document.getElementById('logArea').value=t.area;
  syncTopicSelect();
  document.getElementById('logTopic').value=topicId;
  if(kind) document.getElementById('logKind').value=kind;
  document.getElementById('saveMsg').innerHTML='';
  window.scrollTo({top:0,behavior:'smooth'});
}
function prefillReview(topicId){
  prefillLog(topicId,'revisao');
}

function saveStudyLog(){
  const date=document.getElementById('logDate').value || todayISO();
  const area=document.getElementById('logArea').value;
  const topicId=document.getElementById('logTopic').value;
  const kind=document.getElementById('logKind').value;
  const minutes=parseInt(document.getElementById('logMinutes').value||'0',10)||0;
  const perf=document.getElementById('logPerf').value;
  const notes=document.getElementById('logNotes').value.trim();
  const t=getTopic(topicId);
  if(!t){ alert('Selecione um tópico.'); return; }
  const st=getTS(topicId);

  // update topic state
  const prev = JSON.parse(JSON.stringify(st));
  st.lastStudied = date;
  st.lastPerf = perf;
  st.reps = (st.reps||0)+1;
  st.totalMinutes = (st.totalMinutes||0)+minutes;
  const sched = computeNextReview(perf, st.level||0, date);
  st.level = sched.newLevel;
  st.nextReview = sched.nextReview;
  // don't downgrade Dominado on a medium/bom review unless perf ruim
  if(st.status==='Dominado' && perf!=='ruim' && perf!=='medio'){
    st.status='Dominado';
  } else {
    st.status = sched.status;
  }

  const log = {id:uid(), date, area, topicId, kind, minutes, perf, notes, nextReview:st.nextReview, statusAfter:st.status, prevState:prev};
  state.logs.unshift(log);
  if(state.logs.length>500) state.logs.length=500;
  saveState();
  renderAll();

  // message & next action
  const nextSame = nextNewTopicForArea(area);
  const rec = recommendationAfterStudy(area);
  document.getElementById('saveMsg').innerHTML = `<div class="notice green">✅ Salvo! <b>${esc(t.name)}</b> marcado como <b>${esc(st.status)}</b>. Próxima revisão: <b>${fmtDate(st.nextReview)}</b> (${sched.interval} dia(s)).</div>`;
  renderPostSave(t, st, area, nextSame, rec);
  // clear notes/minutes
  document.getElementById('logMinutes').value='';
  document.getElementById('logNotes').value='';
}

function quickMarkDone(){
  const topicId=document.getElementById('logTopic').value;
  const date=document.getElementById('logDate').value || todayISO();
  const t=getTopic(topicId); if(!t) return;
  const st=getTS(topicId);
  const prev=JSON.parse(JSON.stringify(st));
  st.status='Dominado'; st.lastStudied=date; st.lastPerf='dominei'; st.level=4; st.reps=(st.reps||0)+1;
  st.nextReview = addDays(date, 14);
  state.logs.unshift({id:uid(), date, area:t.area, topicId, kind:'estudo', minutes:0, perf:'dominei', notes:'Marcado como dominado (manual).', nextReview:st.nextReview, statusAfter:'Dominado', prevState:prev});
  saveState(); renderAll();
  const rec=recommendationAfterStudy(t.area);
  document.getElementById('saveMsg').innerHTML=`<div class="notice green">✅ <b>${esc(t.name)}</b> marcado como Dominado. Revisão de manutenção: ${fmtDate(st.nextReview)}.</div>`;
  renderPostSave(t,st,t.area,nextNewTopicForArea(t.area),rec);
}

function renderPostSave(topic, st, area, nextSame, rec){
  const otherName = area==='Tecnicos' ? 'Português ou Matemática' : 'Conhecimentos Técnicos (prioridade) / outra matéria';
  let html = `<div class="next-box">
    <div class="notice blue" style="margin:0 0 10px 0"><b>Próximo passo recomendado:</b></div>`;
  // 1) review other area
  if(rec.pick){
    const p=rec.pick; const reason = rec.pick.preventive?'revisão preventiva':'revisão devida';
    html += `<div style="margin-bottom:10px"><b>1) Agora revise (outra matéria):</b><br>
      <span class="dot ${p.topic.area}"></span>${esc(p.topic.name)} <span class="small">(${esc(AREA_SHORT[p.topic.area])} • ${reason} • ${fmtDate(p.st.nextReview)})</span>
      <div style="margin-top:6px"><button class="btn sm green" onclick="prefillReview('${p.topic.id}')">Registrar essa revisão</button></div>
      ${lessonBox(p.topic.id,true)}
      ${videoBox(p.topic,true)}
    </div>`;
  } else {
    html += `<div style="margin-bottom:10px"><b>1) Revisão de outra matéria:</b> nenhuma revisão vencida agora. Se quiser, faça 10 min de questões de ${esc(otherName)}.</div>`;
  }
  // 2) next in same area
  if(nextSame){
    html += `<div style="margin-bottom:10px"><b>2) Próximo assunto de ${esc(AREA_SHORT[area])} (por prioridade):</b><br>
      <span class="dot ${area}"></span>${esc(nextSame.name)} ${prioTag(nextSame.priority)}
      <div class="small" style="margin-top:4px">${esc(nextSame.details)}</div>
      <div style="margin-top:6px"><button class="btn sm sec" onclick="prefillLog('${nextSame.id}')">Estudar este próximo</button></div>
      ${lessonBox(nextSame.id,true)}
      ${videoBox(nextSame,true)}
    </div>`;
  } else {
    html += `<div style="margin-bottom:10px"><b>2) ${esc(AREA_SHORT[area])}:</b> você já tocou/dominou todos os tópicos desta matéria. Faça revisão e questões.</div>`;
  }
  // 3) what to do next by day logic
  html += `<div class="small"><b>Regra:</b> terminou ${esc(AREA_SHORT[area])} → revise outra matéria → depois volte para o próximo tópico da fila. Assim você não esquece o que já viu.</div>`;
  html += `</div>`;
  document.getElementById('postSave').innerHTML = html;
}

function renderHistory(){
  const el=document.getElementById('historyList');
  if(!state.logs.length){ el.innerHTML='<div class="empty">Nenhum estudo registrado ainda.</div>'; return; }
  el.innerHTML = state.logs.slice(0,12).map(l=>{
    const t=getTopic(l.topicId);
    return `<div class="history-item">
      <div><b>${fmtDate(l.date)}</b> • <span class="dot ${l.area}"></span>${esc(AREA_SHORT[l.area])} • ${esc(kindLabel(l.kind))}</div>
      <div>${esc(t? t.name : l.topicId)} ${statusTag(l.statusAfter||'Estudado')}</div>
      <div class="small">Desempenho: ${esc(perfLabel(l.perf))}${l.minutes?` • ${l.minutes} min`:''}${l.nextReview?` • próxima revisão: ${fmtDate(l.nextReview)}`:''}</div>
      ${l.notes?`<div class="small">Nota: ${esc(l.notes)}</div>`:''}
    </div>`;
  }).join('');
}
function kindLabel(k){ return ({estudo:'Estudo', revisao:'Revisão', questoes:'Questões', simulado:'Simulado'})[k]||k; }
function perfLabel(p){ return ({ruim:'errei muito', medio:'médio', bom:'bom', dominei:'dominei'})[p]||p; }

function undoLastLog(){
  const last = state.logs.shift();
  if(!last){ alert('Não há registro para desfazer.'); return; }
  // restore previous state for that topic
  if(last.prevState && last.topicId){
    state.topicsState[last.topicId] = last.prevState;
  } else {
    // rebuild from remaining logs
    state = defaultState();
    const logs = [...state.logs]; // empty
    // not possible; keep default
  }
  saveState(); renderAll();
  document.getElementById('saveMsg').innerHTML = '<div class="notice amber">Último registro desfeito.</div>';
}


function showTab(name){
  document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active', b.dataset.tab===name));
  document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active', s.id==='sec-'+name));
  if(name==='cronograma') renderReviews();
  if(name==='topicos') renderTopics();
  if(name==='registrar') { syncTopicSelect(); renderHistory(); }
  if(name==='questoes') { syncQuestionTopicFilter(); renderQuestions(); }
  if(name==='desempenho') renderDesempenho();
  if(name==='foco' && window.initFocoMode && !window.__focoReady){ window.__focoReady=true; window.initFocoMode(); }
}

function exportData(){
  const blob = new Blob([JSON.stringify(state, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ibge-estudos-backup-${todayISO()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  document.getElementById('backupMsg').innerHTML = '<div class="notice green">Backup exportado. Guarde esse arquivo em local seguro (OneDrive/pasta).</div>';
}

function importData(ev){
  const file = ev.target.files && ev.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try{
      const imported = JSON.parse(reader.result);
      if(!imported || !imported.topicsState || !imported.logs) throw new Error('Formato inválido');
      if(!confirm('Importar este backup vai SUBSTITUIR os dados atuais deste navegador. Continuar?')) return;
      state = migrate(imported);
      saveState(); renderAll();
      document.getElementById('backupMsg').innerHTML = '<div class="notice green">Backup importado com sucesso.</div>';
    }catch(e){
      document.getElementById('backupMsg').innerHTML = '<div class="notice red">Erro ao importar: '+esc(e.message)+'</div>';
    }
  };
  reader.readAsText(file);
  ev.target.value='';
}

function resetProgress(){
  if(!confirm('Tem certeza? Isso vai apagar todo o progresso e histórico neste navegador.')) return;
  if(!confirm('Segunda confirmação: quer mesmo zerar tudo? (faça backup antes se precisar)')) return;
  state = defaultState();
  saveState();
  try { localStorage.removeItem('modo_foco_estudos_v1'); } catch(e) {}
  if(window.resetFocoState) { try { window.resetFocoState(); } catch(e) {} }
  renderAll();
  document.getElementById('backupMsg').innerHTML = '<div class="notice amber">Progresso zerado (IBGE + Modo Foco).</div>';
}

function saveConfig(){
  state.config.examDate = document.getElementById('cfgExamDate').value || EXAM_DEFAULT;
  state.config.dailyMinutes = parseInt(document.getElementById('cfgDailyMinutes').value||'90',10) || 90;
  saveState(); renderAll();
}

function renderAll(){
  renderKPIs();
  renderCoach();
  renderSmartRecommendation();
  renderNextByArea();
  renderDueReviews();
  renderTodayQueue();
  renderAreaProgress();
  renderWeeklyPlan();
  renderReviews();
  renderTopics();
  renderHistory();
  renderQuestions();
  renderDesempenho();
  // keep config inputs in sync
  const cfgExam=document.getElementById('cfgExamDate');
  const cfgMin=document.getElementById('cfgDailyMinutes');
  if(cfgExam) cfgExam.value = state.config.examDate || EXAM_DEFAULT;
  if(cfgMin) cfgMin.value = state.config.dailyMinutes || 90;
}

function init(){
  // reset via ?reset=1
  try {
    const p = new URLSearchParams(location.search);
    if (p.get('reset') === '1') {
      state = defaultState(); saveState();
      try { localStorage.removeItem('modo_foco_estudos_v1'); } catch(e) {}
      if(window.resetFocoState) window.resetFocoState();
      p.delete('reset');
      const clean = location.pathname + (p.toString()?('?'+p.toString()):'') + location.hash;
      history.replaceState(null,'', clean);
      setTimeout(()=>{ const el=document.getElementById('backupMsg'); if(el) el.innerHTML='<div class="notice green">Progresso zerado (IBGE + Modo Foco).</div>'; showTab('config'); }, 50);
    }
  } catch(e) {}
  // tabs
  document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click', ()=>showTab(btn.dataset.tab)));
  // defaults
  document.getElementById('logDate').value = todayISO();
  document.getElementById('justStudiedArea').addEventListener('change', renderSmartRecommendation);
  syncTopicSelect();
  ensureCoachPlan();
  renderAll();
  // refresh recommendation clock + countdown
  document.getElementById('nowClock').textContent = new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  updateExamCountdown();
  setInterval(updateExamCountdown, 1000);
}

window.updateExamCountdown = updateExamCountdown;
document.addEventListener('DOMContentLoaded', init);


// ===== MODO FOCO (unificado) =====
(function(){
    // ===== Countdown =====
    const examDate = new Date('2027-01-31T00:00:00-03:00');
    const startDate = new Date('2026-12-19T00:00:00-03:00');
    function updateCountdown() {
      const now = new Date();
      let diff = examDate - now;
      if (diff < 0) diff = 0;
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;
      document.getElementById('cdDays').textContent = days;
      document.getElementById('cdHours').textContent = String(hours).padStart(2,'0');
      document.getElementById('cdMins').textContent = String(mins).padStart(2,'0');
      document.getElementById('cdSecs').textContent = String(secs).padStart(2,'0');
      const msg = document.getElementById('countdownMsg');
      if (days > 30) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Dá tempo de construir uma base sólida se você começar agora. Foque no básico bem feito.';
      else if (days > 7) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Hora de intensificar revisões e questões.';
      else if (days > 0) msg.innerHTML = 'Faltam <strong>' + days + ' dias</strong>. Reta final: revise o que você já viu e cuide do sono.';
      else msg.innerHTML = '<strong>É dia de prova.</strong> Confie no que você estudou. Boa sorte!';
      const totalWindow = Math.max(1, examDate - startDate);
      const elapsed = Math.min(totalWindow, Math.max(0, now - startDate));
      const pct = Math.min(100, Math.max(0, (elapsed / totalWindow) * 100));
      document.getElementById('studyProgress').style.width = pct + '%';
    }
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // ===== State =====
    const stateKey = 'focus_dashboard_v1';
    function todayKey() {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
    }
    function focoLoadState() { try { return JSON.parse(localStorage.getItem(FOCO_STATE_KEY)) || {}; } catch { return {}; } }
    function focoSaveState(s) { localStorage.setItem(FOCO_STATE_KEY, JSON.stringify(s)); }

    let focoState = focoLoadState();
    if (!focoState.settings) focoState.settings = { focusMin: 25, breakMin: 5 };
    if (!focoState.daily) focoState.daily = {};
    if (!focoState.daily[todayKey()]) focoState.daily[todayKey()] = { pomodoros: 0, minutes: 0 };
    if (!focoState.tasks) focoState.tasks = [];
    if (typeof focoState.notes !== 'string') focoState.notes = '';
    if (!focoState.psy) focoState.psy = {};
    if (typeof focoState.psy.implWhen !== 'string') focoState.psy.implWhen = '';
    if (typeof focoState.psy.implWhat !== 'string') focoState.psy.implWhat = '';
    if (typeof focoState.psy.commitStart !== 'boolean') focoState.psy.commitStart = false;
    if (!Array.isArray(focoState.psy.urges)) focoState.psy.urges = [];
    if (typeof focoState.psy.reward !== 'string') focoState.psy.reward = '';
    if (!focoState.psy.env) focoState.psy.env = {phone:false, water:false, desk:false, tabs:false, goal:false};
    if (focoState.musicVolume === undefined) focoState.musicVolume = 35;
    if (focoState.musicAuto === undefined) focoState.musicAuto = true;

    let timerMode = 'focus';
    let remaining = focoState.settings.focusMin * 60;
    let running = false;
    let intervalId = null;

    const timerDisplay = document.getElementById('timerDisplay');
    const timerModeEl = document.getElementById('timerMode');
    const badge = document.getElementById('focusBadge');

    function fmt(sec) { const m = Math.floor(sec/60); const s = sec%60; return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0'); }
    function renderTimer() {
      timerDisplay.textContent = fmt(remaining);
      timerModeEl.textContent = timerMode === 'focus' ? 'Modo: Foco' : 'Modo: Pausa';
      timerModeEl.style.color = timerMode === 'focus' ? 'var(--accent2)' : 'var(--warn)';
      badge.textContent = running ? (timerMode === 'focus' ? 'Foco ativo - você consegue!' : 'Pausa - respire e volte') : 'Sessão pronta para começar';
      badge.style.background = running ? (timerMode === 'focus' ? '#052e1a' : '#3a2503') : '#0b1a2e';
      badge.style.color = running ? (timerMode === 'focus' ? '#86efac' : '#fcd34d') : '#93c5fd';
      badge.style.borderColor = running ? (timerMode === 'focus' ? '#14532d' : '#78350f') : '#1e3a5f';
    }
    function renderStats() {
      const d = focoState.daily[todayKey()] || {pomodoros:0, minutes:0};
      document.getElementById('todayPomodoros').textContent = d.pomodoros;
      document.getElementById('todayMinutes').textContent = d.minutes;
    }
    function focoPersist() { focoSaveState(focoState); }

    function playBeep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.connect(g); g.connect(ctx.destination);
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.001, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        o.start(); o.stop(ctx.currentTime + 0.65);
      } catch(e) {}
    }
    function notify(msg) {
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('Modo Foco', { body: msg }); } catch(e) {}
      }
    }
    function switchMode(next) {
      timerMode = next;
      remaining = (next === 'focus' ? focoState.settings.focusMin : focoState.settings.breakMin) * 60;
      renderTimer();
    }

    // ===== Music =====
    const music = document.getElementById('focusMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicVolume = document.getElementById('musicVolume');
    const musicAuto = document.getElementById('musicAuto');
    const musicStatus = document.getElementById('musicStatus');
    music.volume = Math.max(0, Math.min(1, (Number(focoState.musicVolume) || 35) / 100));
    musicVolume.value = String(focoState.musicVolume);
    musicAuto.checked = !!focoState.musicAuto;

    function setMusicStatus(msg) { musicStatus.textContent = msg; }
    function updateMusicButton() {
      musicToggle.textContent = music.paused ? 'Tocar música' : 'Pausar música';
      musicToggle.className = music.paused ? 'primary' : '';
    }
    async function playMusic() {
      try { await music.play(); setMusicStatus('Tocando: lofi de foco (em loop).'); }
      catch (e) { setMusicStatus('Clique em "Tocar música" para permitir o áudio.'); }
      updateMusicButton();
    }
    function pauseMusic() { music.pause(); setMusicStatus('Música pausada.'); updateMusicButton(); }
    musicToggle.addEventListener('click', async () => { if (music.paused) await playMusic(); else pauseMusic(); });
    musicVolume.addEventListener('input', () => { focoState.musicVolume = Number(musicVolume.value); music.volume = Math.max(0, Math.min(1, focoState.musicVolume / 100)); focoPersist(); });
    musicAuto.addEventListener('change', () => { focoState.musicAuto = musicAuto.checked; focoPersist(); });
    music.addEventListener('play', updateMusicButton);
    music.addEventListener('pause', updateMusicButton);
    music.addEventListener('error', () => setMusicStatus('Não foi possível carregar a música. Verifique o arquivo musica-foco.mp3 na pasta.'));

    function startTimer() {
      if (running) return;
      if ('Notification' in window && Notification.permission === 'default') { Notification.requestPermission().catch(() => {}); }
      running = true;
      document.getElementById('startPauseBtn').textContent = 'Pausar';
      renderTimer();
      intervalId = setInterval(tick, 1000);
      if (timerMode === 'focus' && musicAuto.checked && music.paused) { playMusic(); }
    }
    function pauseTimer() {
      running = false;
      document.getElementById('startPauseBtn').textContent = 'Iniciar';
      if (intervalId) { clearInterval(intervalId); intervalId = null; }
      renderTimer();
    }

    function onComplete() {
      playBeep();
      if (timerMode === 'focus') {
        const dk = todayKey();
        if (!focoState.daily[dk]) focoState.daily[dk] = {pomodoros:0, minutes:0};
        focoState.daily[dk].pomodoros += 1;
        focoState.daily[dk].minutes += Number(focoState.settings.focusMin);
        focoPersist(); renderStats(); pauseMusic();
        notify('Foco concluído! Hora de uma pausa de ' + focoState.settings.breakMin + ' min.');
        alert('Pomodoro concluído! Faça uma pausa de ' + focoState.settings.breakMin + ' minutos.');
        switchMode('break');
      } else {
        notify('Pausa terminou! Bora voltar ao foco.');
        alert('Pausa terminou! Vamos voltar ao foco.');
        switchMode('focus');
      }
      startTimer();
    }

    function tick() {
      if (remaining > 0) { remaining -= 1; renderTimer(); }
      else { pauseTimer(); onComplete(); }
    }

    document.getElementById('startPauseBtn').addEventListener('click', () => { if (running) pauseTimer(); else startTimer(); });
    document.getElementById('resetBtn').addEventListener('click', () => { pauseTimer(); remaining = (timerMode === 'focus' ? focoState.settings.focusMin : focoState.settings.breakMin) * 60; renderTimer(); });
    document.getElementById('skipBtn').addEventListener('click', () => { pauseTimer(); switchMode(timerMode === 'focus' ? 'break' : 'focus'); });
    document.getElementById('saveTimerSettings').addEventListener('click', () => {
      const f = Math.max(1, Math.min(120, parseInt(document.getElementById('focusMin').value || '25', 10)));
      const b = Math.max(1, Math.min(60, parseInt(document.getElementById('breakMin').value || '5', 10)));
      focoState.settings.focusMin = f; focoState.settings.breakMin = b; focoPersist(); pauseTimer();
      remaining = (timerMode === 'focus' ? f : b) * 60; renderTimer();
    });
    document.getElementById('resetToday').addEventListener('click', () => {
      if (!confirm('Zerar os pomodoros de hoje?')) return;
      focoState.daily[todayKey()] = {pomodoros:0, minutes:0}; focoPersist(); renderStats();
    });

    // ===== Tasks =====
    function renderTasks() {
      const list = document.getElementById('taskList');
      list.innerHTML = '';
      if (!focoState.tasks.length) {
        const empty = document.createElement('div');
        empty.className = 'small'; empty.style.padding = '10px 0';
        empty.textContent = 'Nenhuma tarefa ainda. Adicione o que você vai estudar hoje.';
        list.appendChild(empty); return;
      }
      focoState.tasks.forEach((t, i) => {
        const li = document.createElement('li');
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!t.done;
        cb.addEventListener('change', () => { focoState.tasks[i].done = cb.checked; focoPersist(); renderTasks(); });
        const span = document.createElement('div'); span.className = 'task-text' + (t.done ? ' done' : ''); span.textContent = t.text;
        const del = document.createElement('button'); del.textContent = 'X'; del.style.padding = '4px 8px';
        del.addEventListener('click', () => { focoState.tasks.splice(i,1); focoPersist(); renderTasks(); });
        li.appendChild(cb); li.appendChild(span); li.appendChild(del); list.appendChild(li);
      });
    }
    function addTask() {
      const inp = document.getElementById('newTask'); const text = inp.value.trim(); if (!text) return;
      focoState.tasks.push({text, done:false}); inp.value = ''; focoPersist(); renderTasks();
    }
    document.getElementById('addTaskBtn').addEventListener('click', addTask);
    document.getElementById('newTask').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTask(); });
    document.getElementById('clearDoneBtn').addEventListener('click', () => { focoState.tasks = focoState.tasks.filter(t => !t.done); focoPersist(); renderTasks(); });
    document.getElementById('addDefaultBtn').addEventListener('click', () => {
      const defaults = [
        'Organizar o material da prova e o edital',
        'Definir as matérias principais e o peso de cada uma',
        'Estudar 1 bloco de teoria (25 min)',
        'Resolver questões sobre o que estudou',
        'Revisar os erros das questões',
        'Fazer um resumo curto do que aprendeu hoje'
      ];
      defaults.forEach(t => { if (!focoState.tasks.some(x => x.text === t)) focoState.tasks.push({text:t, done:false}); });
      focoPersist(); renderTasks();
    });

    // ===== Notes =====
    const notes = document.getElementById('planNotes');
    notes.value = focoState.notes || '';
    document.getElementById('saveNotes').addEventListener('click', () => {
      focoState.notes = notes.value; focoPersist();
      const s = document.getElementById('notesSaved'); s.textContent = 'Plano salvo.'; setTimeout(() => s.textContent = '', 2000);
    });

    // ===== Psychology tools =====
    const implWhen = document.getElementById('implWhen');
    const implWhat = document.getElementById('implWhat');
    const commitStart = document.getElementById('commitStart');
    const rewardInput = document.getElementById('rewardInput');
    const psySaved = document.getElementById('psySaved');

    function loadPsy() {
      implWhen.value = focoState.psy.implWhen || '';
      implWhat.value = focoState.psy.implWhat || '';
      commitStart.checked = !!focoState.psy.commitStart;
      rewardInput.value = focoState.psy.reward || '';
      renderUrges(); renderEnv();
    }
    function savePsy(showMsg) {
      focoState.psy.implWhen = implWhen.value.trim();
      focoState.psy.implWhat = implWhat.value.trim();
      focoState.psy.commitStart = commitStart.checked;
      focoState.psy.reward = rewardInput.value.trim();
      focoPersist();
      if (showMsg) { psySaved.textContent = 'Compromisso salvo.'; setTimeout(() => psySaved.textContent = '', 2000); }
    }
    document.getElementById('savePsy').addEventListener('click', () => savePsy(true));
    [implWhen, implWhat, rewardInput].forEach(el => el.addEventListener('change', () => savePsy(false)));
    commitStart.addEventListener('change', () => savePsy(false));

    function renderUrges() {
      const list = document.getElementById('urgeList');
      list.innerHTML = '';
      const urges = focoState.psy.urges || [];
      if (!urges.length) {
        const empty = document.createElement('div'); empty.className = 'small'; empty.style.padding = '6px 0';
        empty.textContent = 'Nenhuma distração anotada. (Isso é bom!)'; list.appendChild(empty); return;
      }
      urges.slice().reverse().forEach((u, revIdx) => {
        const i = urges.length - 1 - revIdx;
        const li = document.createElement('li');
        const span = document.createElement('div'); span.className = 'task-text'; span.textContent = u.text + (u.time ? ' - ' + u.time : '');
        const del = document.createElement('button'); del.textContent = 'X'; del.style.padding = '4px 8px';
        del.addEventListener('click', () => { focoState.psy.urges.splice(i,1); focoPersist(); renderUrges(); });
        li.appendChild(span); li.appendChild(del); list.appendChild(li);
      });
    }
    function addUrge() {
      const inp = document.getElementById('urgeInput'); const text = inp.value.trim(); if (!text) return;
      const d = new Date(); const time = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
      focoState.psy.urges.push({text, time}); inp.value = ''; focoPersist(); renderUrges();
      try { setMusicStatus('Anotado. Volte para a tarefa por só 2 minutos.'); } catch(e) {}
    }
    document.getElementById('urgeAdd').addEventListener('click', addUrge);
    document.getElementById('urgeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addUrge(); });
    document.getElementById('urgeClear').addEventListener('click', () => { focoState.psy.urges = []; focoPersist(); renderUrges(); });

    let urgeInterval = null;
    let urgeRemaining = 0;
    function renderUrgeTimer() {
      const el = document.getElementById('urgeTimer');
      if (urgeRemaining <= 0) { el.textContent = ''; return; }
      const m = Math.floor(urgeRemaining/60); const s = urgeRemaining%60;
      el.textContent = 'Aguarde: ' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0') + ' (a vontade passa)';
    }
    document.getElementById('urgeSurf').addEventListener('click', () => {
      if (urgeInterval) { clearInterval(urgeInterval); urgeInterval = null; urgeRemaining = 0; renderUrgeTimer(); return; }
      urgeRemaining = 10 * 60; renderUrgeTimer();
      urgeInterval = setInterval(() => {
        urgeRemaining -= 1;
        if (urgeRemaining <= 0) { clearInterval(urgeInterval); urgeInterval = null; urgeRemaining = 0; renderUrgeTimer(); alert('10 minutos passaram. A vontade diminuiu? Volte só por 2 minutos.'); }
        else { renderUrgeTimer(); }
      }, 1000);
    });

    const envItems = [
      {k:'phone', t:'Celular longe / em outro cômodo (ou modo avião)'},
      {k:'water', t:'Água por perto'},
      {k:'desk', t:'Mesa limpa, só o material do estudo'},
      {k:'tabs', t:'Fechei abas/apps que não vou usar'},
      {k:'goal', t:'Defini UMA tarefa clara para este bloco'}
    ];
    function renderEnv() {
      const box = document.getElementById('envChecklist');
      box.innerHTML = '';
      envItems.forEach(item => {
        const label = document.createElement('label');
        label.style.display = 'flex'; label.style.gap = '8px'; label.style.alignItems = 'flex-start'; label.style.padding = '6px 0'; label.style.cursor = 'pointer';
        const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!focoState.psy.env[item.k];
        cb.addEventListener('change', () => { focoState.psy.env[item.k] = cb.checked; focoPersist(); });
        const span = document.createElement('span'); span.textContent = item.t;
        label.appendChild(cb); label.appendChild(span); box.appendChild(label);
      });
    }

    const quotes = [
      'Ação vem antes da motivação: comece por 2 minutos e a vontade aparece.',
      'Você não precisa estudar perfeito, só precisa cumprir o próximo bloco de 25 minutos.',
      'Procrastinação é evitar desconforto, não preguiça. O desconforto passa quando você começa.',
      'Se-então: quando a hora chegar, eu já sei o que fazer. Isso remove a decisão do momento.',
      'Cada pomodoro é um voto no tipo de pessoa que você quer ser: alguém que cumpre o que promete.',
      'Um passo pequeno hoje vale mais que um plano perfeito amanhã.'
    ];
    document.getElementById('quoteBox').textContent = quotes[Math.floor(Math.random() * quotes.length)];

    function initFocoMode(){
      if(!document.getElementById('timerDisplay')) return;
      document.getElementById('focusMin').value = focoState.settings.focusMin;
      document.getElementById('breakMin').value = focoState.settings.breakMin;
      renderTimer(); renderStats(); renderTasks(); loadPsy();
      if(window.updateExamCountdown) window.updateExamCountdown();
    }
    window.initFocoMode = initFocoMode;
    window.resetFocoState = function(){
      try { localStorage.removeItem(FOCO_STATE_KEY); } catch(e) {}
      focoState = focoLoadState();
      ensureToday(focoState); normalizeTasks(focoState); normalizePsy(focoState);
      if(document.getElementById('focusMin')) document.getElementById('focusMin').value = focoState.settings.focusMin;
      if(document.getElementById('breakMin')) document.getElementById('breakMin').value = focoState.settings.breakMin;
      try { renderTimer(); renderStats(); renderTasks(); loadPsy(); } catch(e) {}
    };
})();


// ===================== QUESTOES =====================
let questionOrder = [];

function qBank(){ return (typeof QUESTION_BANK !== 'undefined' && Array.isArray(QUESTION_BANK)) ? QUESTION_BANK : []; }
function getQState(id){ return (state.questionState && state.questionState.answers) ? state.questionState.answers[id] : null; }

function syncQuestionTopicFilter(){
  const area = document.getElementById('qArea') ? document.getElementById('qArea').value : '';
  const sel = document.getElementById('qTopic');
  if(!sel) return;
  const topics = TOPICS.filter(t=>!area || t.area===area);
  const current = sel.value;
  sel.innerHTML = '<option value="">Todos</option>' + topics.map(t=>`<option value="${t.id}">${esc(AREA_SHORT[t.area])} — ${esc(t.name)}</option>`).join('');
  if(current && topics.find(t=>t.id===current)) sel.value=current;
}

function resetQuestionFilters(){
  ['qArea','qTopic','qDiff','qStatus'].forEach(id=>{ const el=document.getElementById(id); if(el) el.value=''; });
  syncQuestionTopicFilter();
  renderQuestions();
}

function shuffleQuestions(){
  questionOrder = qBank().map(q=>q.id);
  for(let i=questionOrder.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [questionOrder[i],questionOrder[j]]=[questionOrder[j],questionOrder[i]]; }
  renderQuestions(true);
}

function getFilteredQuestions(){
  const bank = qBank();
  const area = document.getElementById('qArea')?.value || '';
  const topic = document.getElementById('qTopic')?.value || '';
  const diff = document.getElementById('qDiff')?.value || '';
  const status = document.getElementById('qStatus')?.value || '';
  let list = bank.filter(q=>{
    if(area && q.area!==area) return false;
    if(topic && q.topicId!==topic) return false;
    if(diff && q.difficulty!==diff) return false;
    const a = getQState(q.id);
    if(status==='nao' && a) return false;
    if(status==='errei' && (!a || a.correct)) return false;
    if(status==='acertei' && (!a || !a.correct)) return false;
    return true;
  });
  if(questionOrder.length){
    const pos = new Map(questionOrder.map((id,i)=>[id,i]));
    list.sort((a,b)=>(pos.has(a.id)?pos.get(a.id):9999)-(pos.has(b.id)?pos.get(b.id):9999));
  } else {
    list.sort((a,b)=>{
      const da={ 'Fácil':0,'Média':1,'Difícil':2 }[a.difficulty]??9;
      const db={ 'Fácil':0,'Média':1,'Difícil':2 }[b.difficulty]??9;
      if(a.area!==b.area) return ['Tecnicos','Portugues','Matematica'].indexOf(a.area)-['Tecnicos','Portugues','Matematica'].indexOf(b.area);
      if(a.topicId!==b.topicId) return a.topicId.localeCompare(b.topicId,'pt-BR',{numeric:true});
      return da-db;
    });
  }
  return list;
}

function renderQuestions(keepOrder){
  const el = document.getElementById('questionsList');
  if(!el) return;
  const bank = qBank();
  const list = getFilteredQuestions();
  const answered = bank.filter(q=>getQState(q.id)).length;
  const correct = bank.filter(q=>{ const a=getQState(q.id); return a && a.correct; }).length;
  const pct = answered ? Math.round((correct/answered)*100) : 0;
  const statsEl = document.getElementById('questionStats');
  if(statsEl) statsEl.innerHTML = `<b>Banco:</b> ${bank.length} questões • <b>Respondidas:</b> ${answered} • <b>Acertos:</b> ${correct} (${pct}%) • <b>Erradas:</b> ${answered-correct}`;
  const countEl = document.getElementById('qCount'); if(countEl) countEl.textContent = `${bank.length} questões no banco`;
  const showingEl = document.getElementById('qShowing'); if(showingEl) showingEl.textContent = `Mostrando ${Math.min(list.length, 60)} de ${list.length}`;
  if(!list.length){ el.innerHTML = '<div class="empty">Nenhuma questão com esses filtros.</div>'; return; }
  const shown = list.slice(0,60);
  el.innerHTML = shown.map((q, idx)=>{
    const a = getQState(q.id);
    const topic = getTopic(q.topicId);
    const opts = ['A','B','C','D','E'].map(letter=>{
      const txt = q.options[letter] || '';
      let cls = 'q-opt';
      if(a){
        if(letter===q.answer) cls += ' correct';
        if(letter===a.chosen && a.chosen!==q.answer) cls += ' wrong';
        if(letter===a.chosen) cls += ' selected';
      }
      const dis = a ? 'disabled' : '';
      return `<button class="${cls}" ${dis} onclick="answerQuestion('${q.id}','${letter}')" style="width:100%;text-align:left">
        <span class="q-letter">${letter})</span><span>${esc(txt)}</span>
      </button>`;
    }).join('');
    const feedback = a ? `<div class="q-feedback ${a.correct?'ok':'no'}">
      <b>${a.correct?'✅ Acertou!':'❌ Errou.'}</b> Resposta correta: <b>${q.answer}</b>.
      <div style="margin-top:6px">${esc(q.explanation||'')}</div>
      <div class="small" style="margin-top:6px">Fonte/referência: ${esc(q.source||'')}</div>
    </div>` : '';
    return `<div class="q-card" id="q-${q.id}">
      <div class="q-meta">
        <span class="dot ${q.area}"></span><span class="small"><b>${esc(AREA_SHORT[q.area])}</b></span>
        <span class="tag p-${esc(topic?topic.priority:'Média')}">${esc(topic?topic.priority:'Tema')}</span>
        <span class="tag ${q.difficulty==='Fácil'?'p-Baixa':q.difficulty==='Média'?'p-Média':'p-Alta'}">${esc(q.difficulty)}</span>
        <span class="small">${esc(topic?topic.name:q.topicId)}</span>
      </div>
      <div class="q-stem"><b>Q${idx+1}.</b> ${esc(q.stem)}</div>
      <div>${opts}</div>
      ${feedback}
      <div class="row" style="margin-top:8px">
        ${a?`<button class="btn sm ghost" onclick="redoQuestion('${q.id}')">Responder de novo</button>`:''}
        <button class="btn sm sec" onclick="showTopic('${q.topicId}')">Ver tópico</button>
      </div>
    </div>`;
  }).join('');
}

function answerQuestion(id, chosen){
  const bank=qBank();
  const q = bank.find(x=>x.id===id);
  if(!q) return;
  const prev = getQState(id);
  if(prev) return;
  const correct = chosen === q.answer;
  const entry = {chosen, correct, date: todayISO(), ts: Date.now()};
  state.questionState.answers[id] = entry;
  state.questionState.history.unshift({id, chosen, correct, date:entry.date, area:q.area, topicId:q.topicId, difficulty:q.difficulty});
  if(state.questionState.history.length>2000) state.questionState.history.length=2000;
  saveState();
  renderQuestions(true);
  renderDesempenho();
}

function redoQuestion(id){
  const ans = state.questionState.answers[id];
  if(ans){ delete state.questionState.answers[id]; saveState(); renderQuestions(true); renderDesempenho(); }
}

function getStudyDates(){
  const s = new Set();
  (state.logs||[]).forEach(l=>{ if(l.date) s.add(l.date); });
  (state.questionState?.history||[]).forEach(h=>{ if(h.date) s.add(h.date); });
  return Array.from(s).sort();
}

function calcStreak(dates){
  const set = new Set(dates);
  let cur = 0;
  let d = todayISO();
  if(!set.has(d)){
    const y = addDays(d, -1);
    if(set.has(y)) { d = y; while(set.has(d)){ cur++; d = addDays(d,-1); } }
  } else {
    while(set.has(d)){ cur++; d = addDays(d,-1); }
  }
  let best=0, run=0, prev=null;
  const sorted=[...dates].sort();
  for(const dt of sorted){
    if(prev && daysBetween(prev, dt)===1) run++; else run=1;
    if(run>best) best=run;
    prev=dt;
  }
  return {current:cur, best};
}

function renderDesempenho(){
  const host = document.getElementById('perfKpis');
  if(!host) return;
  const bank=qBank();
  const hist = (state.questionState?.history||[]);
  const answers = Object.values(state.questionState?.answers||{});
  const total = answers.length;
  const correct = answers.filter(a=>a.correct).length;
  const pct = total?Math.round((correct/total)*100):0;
  const dates = getStudyDates();
  const streak = calcStreak(dates);

  host.innerHTML = [
    {label:'Questões respondidas', value:`${total}/${bank.length}`, small:`${bank.length-total} ainda não feitas`},
    {label:'Taxa de acerto', value:`${pct}%`, small:`${correct} acertos / ${total-correct} erros`},
    {label:'Sequência atual', value:`${streak.current} dia(s)`, small:`melhor sequência: ${streak.best} dia(s)`},
    {label:'Dias estudados', value:`${dates.length}`, small:`contando estudo + questões`}
  ].map(k=>`<div class="card"><div class="kpi"><div><div class="label">${esc(k.label)}</div><div class="value mono">${esc(k.value)}</div><div class="small">${esc(k.small)}</div></div></div></div>`).join('');

  const byDay = {};
  hist.forEach(h=>{ if(!byDay[h.date]) byDay[h.date]={total:0,correct:0}; byDay[h.date].total++; if(h.correct) byDay[h.date].correct++; });
  const days = Object.keys(byDay).sort().slice(-14);
  const chartTl = document.getElementById('chartTimeline');
  if(chartTl){
    if(!days.length){ chartTl.innerHTML='<div class="empty">Responda questões para ver seu gráfico.</div>'; }
    else {
      chartTl.innerHTML = days.map(d=>{
        const o=byDay[d]; const p = o.total?Math.round((o.correct/o.total)*100):0;
        return `<div class="bar-row"><div class="bar-label">${fmtDate(d)} <span class="small">(${o.correct}/${o.total})</span></div><div class="bar-track"><div class="bar-fill" style="width:${p}%;background:linear-gradient(90deg,#22c55e,#5ad08a)"></div></div><div class="bar-val">${p}%</div></div>`;
      }).join('');
    }
  }

  const areas=['Tecnicos','Portugues','Matematica'];
  const areaHtml = areas.map(a=>{
    const qs = bank.filter(q=>q.area===a);
    const ans = qs.map(q=>getQState(q.id)).filter(Boolean);
    const c0 = ans.filter(x=>x.correct).length;
    const t = ans.length;
    const p = t?Math.round((c0/t)*100):0;
    return `<div class="bar-row"><div class="bar-label"><span class="dot ${a}"></span>${esc(AREA_SHORT[a])} <span class="small">(${c0}/${t})</span></div><div class="bar-track"><div class="bar-fill" style="width:${p}%"></div></div><div class="bar-val">${p}%</div></div>`;
  }).join('');
  const chartArea = document.getElementById('chartArea'); if(chartArea) chartArea.innerHTML = areaHtml || '<div class="empty">Sem dados.</div>';

  const byTopic = {};
  bank.forEach(q=>{ const a=getQState(q.id); if(!a) return; if(!byTopic[q.topicId]) byTopic[q.topicId]={total:0,correct:0,area:q.area}; byTopic[q.topicId].total++; if(a.correct) byTopic[q.topicId].correct++; });
  const topicRows = Object.keys(byTopic).map(tid=>{ const o=byTopic[tid]; const t=getTopic(tid); return {tid, name:t?t.name:tid, area:o.area, total:o.total, correct:o.correct, pct: Math.round((o.correct/o.total)*100)}; })
    .sort((a,b)=>a.pct-b.pct || b.total-a.total).slice(0,12);
  const chartTopic = document.getElementById('chartTopic');
  if(chartTopic){
    chartTopic.innerHTML = topicRows.length ? topicRows.map(r=>`<div class="bar-row"><div class="bar-label" title="${esc(r.name)}"><span class="dot ${r.area}"></span>${esc(r.name.slice(0,28))}${r.name.length>28?'…':''} <span class="small">(${r.correct}/${r.total})</span></div><div class="bar-track"><div class="bar-fill" style="width:${r.pct}%;background:linear-gradient(90deg,#f59e0b,#fbbf24)"></div></div><div class="bar-val">${r.pct}%</div></div>`).join('') : '<div class="empty">Responda questões para ver por assunto.</div>';
  }

  const streakBox = document.getElementById('streakBox');
  if(streakBox){
    streakBox.innerHTML = `<div class="streak-box">
      <div><div class="small">Sequência atual</div><div class="streak-num">${streak.current} 🔥</div><div class="small">dias seguidos</div></div>
      <div><div class="small">Melhor sequência</div><div class="streak-num" style="color:#2f7d57">${streak.best}</div><div class="small">dias</div></div>
      <div><div class="small">Hoje</div><div style="margin-top:8px">${dates.includes(todayISO())?'<span class="tag s-Estudado">já estudou/respondeu</span>':'<span class="tag s-Novo">ainda não registrou</span>'}</div></div>
    </div>`;
  }
  const cal = document.getElementById('streakCal');
  if(cal){
    const set = new Set(dates);
    const cells=[];
    for(let i=83;i>=0;i--){ const d=addDays(todayISO(), -i); const on=set.has(d); cells.push(`<span class="${on?'on':''}" title="${fmtDate(d)}${on?' — estudou':''}"></span>`); }
    cal.innerHTML = cells.join('');
  }

  const ah = document.getElementById('answerHistory');
  if(ah){
    const last = hist.slice(0,50);
    if(!last.length){ ah.innerHTML='<div class="empty">Nenhuma questão respondida ainda.</div>'; }
    else {
      ah.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Data</th><th>Matéria</th><th>Assunto</th><th>Dificuldade</th><th>Resultado</th></tr></thead><tbody>
        ${last.map(h=>{ const t=getTopic(h.topicId); return `<tr><td>${fmtDate(h.date)}</td><td>${esc(AREA_SHORT[h.area]||h.area)}</td><td>${esc(t?t.name:h.topicId)}</td><td>${esc(h.difficulty||'')}</td><td>${h.correct?'<span class="tag s-Dominado">Acertou</span>':'<span class="tag p-Altíssima">Errou</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>`;
    }
  }
}


// ===================== COACH MODE =====================
function getQuestionById(id){ return qBank().find(q=>q.id===id); }
function unansweredQuestionsForTopic(topicId, diff){
  return qBank().filter(q=>q.topicId===topicId && (!diff || q.difficulty===diff) && !getQState(q.id));
}
function pickQuestionsForTopic(topicId, n){
  const out=[];
  const prefs = ['Fácil','Fácil','Média','Média','Difícil','Fácil','Média'];
  for(let i=0;i<n;i++){
    const pref = prefs[i] || (i%2===0?'Média':'Fácil');
    let pool = unansweredQuestionsForTopic(topicId, pref);
    if(!pool.length) pool = unansweredQuestionsForTopic(topicId);
    if(!pool.length) pool = qBank().filter(q=>q.topicId===topicId && !out.includes(q.id)); // allow redo as last resort
    const q = pool.find(x=>!out.includes(x.id));
    if(q) out.push(q.id); else break;
  }
  return out;
}

function buildCoachPlan(){
  const ref = todayISO();
  const steps = [];
  let idc=0; const mk=(obj)=>Object.assign({id:'S'+(Date.now())+'_'+(++idc), done:false}, obj);
  // 1) warmup due review
  const due = getDueNow(ref).filter(x=>x.st && x.st.status!=='Novo');
  if(due.length){
    const r = due[0];
    steps.push(mk({
      type:'review', area:r.topic.area, topicId:r.topic.id,
      title:`Revisão rápida: ${r.topic.name}`,
      minutes:15,
      instruction:`Revise por 15 min usando a aula escrita/resumo (rápido, sem vídeo). Depois responda 3 questões para confirmar.`,
      questionIds: pickQuestionsForTopic(r.topic.id, 3),
      reason: r.daysLate>0?`Revisão atrasada (${r.daysLate} dia(s))`:'Revisão de hoje'
    }));
  }
  // 2) main study topic (priority, alternate by last logs)
  const lastArea = (state.logs && state.logs[0] && state.logs[0].area) || null;
  const preferredOrder = lastArea==='Tecnicos' ? ['Portugues','Matematica','Tecnicos'] : (lastArea==='Portugues'?['Matematica','Tecnicos','Portugues'] : ['Tecnicos','Portugues','Matematica']);
  // but keep 50% weight tendency by inserting Tecnicos as first main if not in review
  const mainOrder = ['Tecnicos','Portugues','Matematica'];
  const mainTopic = nextNewTopicForArea('Tecnicos') || nextNewTopicForArea('Portugues') || nextNewTopicForArea('Matematica');
  if(mainTopic){
    const qCount = mainTopic.area==='Tecnicos'?8:6;
    steps.push(mk({
      type:'study', area:mainTopic.area, topicId:mainTopic.id,
      title:`Estudo guiado: ${mainTopic.name}`,
      minutes:40,
      instruction:`1) Leia a aula escrita (ou assista vídeo, se preferir) por 25 min. 2) Faça anotações curtas (5 min). 3) Responda ${qCount} questões agora (10-15 min).`,
      questionIds: pickQuestionsForTopic(mainTopic.id, qCount),
      reason:`Próximo assunto por prioridade (${AREA_LABEL[mainTopic.area]})`
    }));
  }
  // 3) after-study review in different area
  const reviewOther = getDueNow(ref).find(x=>!mainTopic || x.topic.area!==mainTopic.area) || null;
  if(reviewOther){
    steps.push(mk({type:'review', area:reviewOther.topic.area, topicId:reviewOther.topic.id, title:`Revisão de outra matéria: ${reviewOther.topic.name}`, minutes:15, instruction:`Faça revisão de 15 min pela aula escrita (matéria diferente) e responda 3 questões.`, questionIds: pickQuestionsForTopic(reviewOther.topic.id,3), reason:'Alternância para fixar memória'}));
  } else {
    // pick a studied topic from other area
    const other = TOPICS.filter(t=>(!mainTopic || t.area!==mainTopic.area) && getTS(t.id).status!=='Novo')
      .sort((a,b)=> (getTS(a.id).nextReview||'9999') < (getTS(b.id).nextReview||'9999') ? -1:1)[0];
    if(other){
      steps.push(mk({type:'review', area:other.area, topicId:other.id, title:`Revisão de outra matéria: ${other.name}`, minutes:15, instruction:`Revisão rápida (15 min) pela aula escrita + 3 questões para não esquecer.`, questionIds: pickQuestionsForTopic(other.id,3), reason:'Alternância entre matérias'}));
    }
  }
  // 4) secondary study topic different area
  const secondAreaOrder = mainTopic ? (mainTopic.area==='Tecnicos' ? ['Portugues','Matematica'] : ['Tecnicos']) : ['Portugues','Matematica'];
  let second=null;
  for(const a of secondAreaOrder){ const cand = nextNewTopicForArea(a); if(cand && (!mainTopic || cand.id!==mainTopic.id)){ second=cand; break; } }
  if(second){
    steps.push(mk({type:'study', area:second.area, topicId:second.id, title:`Segundo bloco: ${second.name}`, minutes:35, instruction:`Leia a aula escrita por 20-25 min e depois faça 6 questões deste assunto.`, questionIds: pickQuestionsForTopic(second.id,6), reason:`Rodízio de matérias (peso da prova)`}));
  }
  // 5) quick practice block (prova)
  const practiceTopic = nextNewTopicForArea('Matematica') || nextNewTopicForArea('Portugues') || nextNewTopicForArea('Tecnicos');
  if(practiceTopic && (!second || practiceTopic.id!==second.id) && (!mainTopic || practiceTopic.id!==mainTopic.id)){
    steps.push(mk({type:'practice', area:practiceTopic.area, topicId:practiceTopic.id, title:`Prática de prova: ${practiceTopic.name}`, minutes:20, instruction:`Faça 5 questões em 20 min (simulando prova). Se errar, leia o comentário e volte na aula escrita do tópico.`, questionIds: pickQuestionsForTopic(practiceTopic.id,5), reason:'Fechamento do dia no formato da prova'}));
  }

  state.coach = {date:ref, steps, current:0, lastBuilt:new Date().toISOString()};
  saveState();
  renderCoach();
}

function ensureCoachPlan(){
  if(!state.coach) state.coach = {date:todayISO(), steps:[], current:0, lastBuilt:null};
  if(state.coach.date !== todayISO() || !Array.isArray(state.coach.steps) || state.coach.steps.length===0){
    buildCoachPlan();
  }
}

function rebuildCoachPlan(){
  if(!confirm('Refazer o roteiro de hoje? (o progresso dos estudos/questões já salvos não será apagado)')) return;
  buildCoachPlan();
}

function currentCoachStep(){
  ensureCoachPlan();
  const steps = state.coach.steps||[];
  if(!steps.length) return null;
  const idx = Math.min(state.coach.current||0, steps.length-1);
  return {step:steps[idx], idx, total:steps.length};
}

function setCoachStep(i){
  ensureCoachPlan();
  const max = Math.max(0,(state.coach.steps||[]).length-1);
  state.coach.current = Math.min(Math.max(0,i), max);
  saveState(); renderCoach();
}

function completeCoachStep(){
  const cur = currentCoachStep(); if(!cur) return;
  const s = cur.step;
  s.done = true; s.doneAt = new Date().toISOString();
  // auto log minimal study record if study/review
  if((s.type==='study' || s.type==='review' || s.type==='practice') && s.topicId){
    const t = getTopic(s.topicId);
    if(t){
      const st = getTS(s.topicId);
      const prev = JSON.parse(JSON.stringify(st));
      const perf = 'bom';
      st.lastStudied = todayISO(); st.lastPerf = perf; st.reps=(st.reps||0)+1; st.totalMinutes=(st.totalMinutes||0)+(s.minutes||0);
      const sched = computeNextReview(s.type==='review'?'bom':'bom', st.level||0, todayISO());
      st.level = sched.newLevel; st.nextReview = sched.nextReview; st.status = (st.status==='Dominado'?'Dominado':sched.status);
      state.logs.unshift({id:uid(), date:todayISO(), area:t.area, topicId:s.topicId, kind:s.type==='review'?'revisao':(s.type==='practice'?'questoes':'estudo'), minutes:s.minutes||0, perf:'bom', notes:`Concluído pelo Modo Guiado: ${s.title}`, nextReview:st.nextReview, statusAfter:st.status, prevState:prev});
      if(state.logs.length>500) state.logs.length=500;
    }
  }
  // advance
  if(state.coach.current < (state.coach.steps.length-1)) state.coach.current += 1;
  saveState();
  renderAll();
  showTab('hoje');
}

function skipCoachStep(){
  const cur=currentCoachStep(); if(!cur) return;
  cur.step.skipped=true; cur.step.done=true;
  if(state.coach.current < (state.coach.steps.length-1)) state.coach.current += 1;
  saveState(); renderCoach();
}

function openCoachQuestions(stepId){
  const step = (state.coach.steps||[]).find(s=>s.id===stepId);
  if(!step) return;
  // set question filters to this topic and show unanswered first
  showTab('questoes');
  const qa=document.getElementById('qArea'); if(qa) qa.value=step.area||'';
  syncQuestionTopicFilter();
  const qt=document.getElementById('qTopic'); if(qt) qt.value=step.topicId||'';
  const qs=document.getElementById('qStatus'); if(qs) qs.value='nao';
  const qd=document.getElementById('qDiff'); if(qd) qd.value='';
  // custom order: selected ids first
  questionOrder = [...(step.questionIds||[]), ...qBank().filter(q=>q.topicId===step.topicId && !(step.questionIds||[]).includes(q.id)).map(q=>q.id)];
  renderQuestions(true);
  window.scrollTo({top:0,behavior:'smooth'});
}

function renderCoach(){
  const now = document.getElementById('coachNow');
  const queue = document.getElementById('coachQueue');
  if(!now || !queue) return;
  ensureCoachPlan();
  const steps = state.coach.steps||[];
  const idx = Math.min(state.coach.current||0, Math.max(0,steps.length-1));
  const step = steps[idx];
  if(!step){
    now.innerHTML = '<div class="empty">Sem roteiro. Clique em "Refazer plano de hoje".</div>';
    queue.innerHTML='';
    return;
  }
  const t = getTopic(step.topicId);
  const doneCount = steps.filter(s=>s.done).length;
  const qIds = step.questionIds||[];
  const qDone = qIds.filter(id=>!!getQState(id)).length;
  const pct = Math.round((doneCount/steps.length)*100);
  const topicLink = t ? `<button class="btn sm sec" onclick="showTopic('${t.id}')">Abrir tópico</button>` : '';
  const videoBtn = t ? `<a class="link-btn" href="${esc(t.videoUrl||('#'))}" target="_blank" rel="noopener">Abrir videoaula ↗</a>` : '';
  now.innerHTML = `
    <div class="next-box" style="border-width:2px">
      <div class="row between" style="align-items:flex-start">
        <div>
          <div class="small">Passo ${idx+1} de ${steps.length} • ${doneCount} concluído(s)</div>
          <div style="font-size:22px;font-weight:800;color:#163a5f;margin-top:4px">${esc(step.title)}</div>
          <div class="topic-meta" style="margin-top:8px">
            <span class="dot ${step.area||'Tecnicos'}"></span><span class="small"><b>${esc(AREA_LABEL[step.area]||'')}</b></span>
            <span class="tag ${step.type==='review'?'s-Estudando':step.type==='practice'?'p-Alta':'s-Estudado'}">${esc(step.type==='review'?'Revisão':step.type==='practice'?'Prática':'Estudo')}</span>
            <span class="tag p-Média">${step.minutes||0} min</span>
            ${step.reason?`<span class="small">${esc(step.reason)}</span>`:''}
          </div>
        </div>
        <div style="min-width:220px">
          <div class="small">Progresso do dia</div>
          <div class="progress"><span style="width:${pct}%"></span></div>
          <div class="small" style="margin-top:4px">${pct}%</div>
        </div>
      </div>
      <div class="notice blue" style="margin-top:10px"><b>Faça agora:</b> ${esc(step.instruction||'')}</div>
      <div class="row" style="margin-top:10px">
        <button class="btn green" onclick="completeCoachStep()">Concluí este passo</button>
        <button class="btn sec" onclick="openCoachQuestions('${step.id}')">Fazer as questões deste passo (${qDone}/${qIds.length})</button>
        ${topicLink}
        ${videoBtn}
        <button class="btn ghost" onclick="skipCoachStep()">Pular</button>
      </div>
      ${t ? `<div style="margin-top:12px">${lessonBox(t.id,true)}${videoBox(t,true)}</div>` : ''}
      ${qIds.length?`<div class="small" style="margin-top:10px">Questões selecionadas: ${qIds.map(id=>{const a=getQState(id); return `<span class="tag ${a?(a.correct?'s-Dominado':'p-Altíssima'):'s-Novo'}" style="margin:2px 4px 0 0">${id}${a?(a.correct?' ✓':' ✗'):''}</span>`;}).join('')}</div>`:''}
    </div>`;

  queue.innerHTML = steps.map((s,i)=>{
    const t=getTopic(s.topicId); const active=i===idx;
    return `<div class="topic-card" style="${active?'border-color:#8fb7e6;background:#f6faff':''}">
      <div class="row between">
        <div><b>${i+1}. ${esc(s.title)}</b> <span class="small">(${s.minutes||0} min • ${esc(AREA_SHORT[s.area]||'')})</span></div>
        <div class="row" style="gap:6px">${s.done?'<span class="tag s-Dominado">Concluído</span>':(active?'<span class="tag s-Estudando">Agora</span>':'<span class="tag s-Novo">Pendente</span>')}</div>
      </div>
      <div class="small" style="margin-top:6px">${esc(s.instruction||'')}</div>
      <div class="row" style="margin-top:8px"><button class="btn sm ghost" onclick="setCoachStep(${i})">Ir para este passo</button></div>
    </div>`;
  }).join('');
}
