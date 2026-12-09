const genreGroups = {
  'House': 'DJ Licious|Carly Wilford|Coco Bevan|DJ Boring|Bibi Seck|Goldfish|Henri PFR|Ian Asher|John Newman|Lost Frequencies|Laidback Luke|Lucas & Steve|Romeo Blanco|Kryder|Jackie Hollander|Kaskade|KREAM|Sofi Tukker|Palmera|Rebeca Ark|GUDFELLA',
  'Tech House': 'Camila Jun|Solardo|Linska|Luuk van Dijk|ChaseWest|Dean Turnley|Dom Dolla|Green Velvet|James Hype|Jamie Jones|Loco Dice|Mau P|Max Styler|Odd Mob|OMNOM|OMRI.|Rafael',
  'Afro House': '&friends|Alex Wann|AMÉMÉ|Honeyluv|Capoon|Maxi Meraki|Onfaya|Lennert Wolfs',
  'Progressive House': 'Marsh|Yotto|Eli & Fur|Miss Monique|Dubvision|Third Party|Matisse & Sadko|Martin Garrix|Swedish House Mafia|Agents Of Time|SABAI|ALPHA 9',
  'Melodic House／Techno': 'Agents Of Time|ARTBAT|CamelPhat|Dino Lenny|DJ Tennis|Henri Bergmann|Joris Voorn|Kevin de Vries|Kölsch|Mind Against|Korolova|Vintage Culture|WhoMadeWho (Hybrid DJ Set)|Youna|Miss Monique',
  'Slap House／Brazilian Bass': 'Alok|R3hab',
  'Bass House': 'Merow|OMNOM|Odd Mob|DVBBS|Taiki Nulight',
  'Techno': 'Lilly Palmer|Charlotte de Witte|Adiel|Annē|Amber Broos|Space 92|Nakadia|Meguru|Yanamaste|Space 92 x Popof Present: Turbulences|Barbara Lago|Bravery|Quest|Tiger Drama|Yukio|Xenia Dia',
  'Hard Techno': 'Nico Moreno|Novah|I Hate Models|Clara Cuvé|Afem Syko|Restricted|Noise Mafia|VTSS',
  'Trance': 'Above & Beyond|Aly & Fila|Andrew Rayel|Amy Wiles|Cosmic Gate|Daxson|Ferry Corsten|Giuseppe Ottaviani|MaRLo|Paul van Dyk|Hannah Laing|Supergloss|Funk Tribu|Lonskii',
  'Psytrance': 'Blastoyz|Blazy|Firaga|Ghost Rider|Infected Mushroom|Mad Maxx|Puffer P|Somnia|Stryker|Tripical Note|Vegas|Vini Vici|WHITENO1SE',
  'Hardstyle／Hardcore': 'Anderex|Brennan Heart|Coone|Da Tweekaz|Darren Styles|horsegiirL|Lil Texas|MANDY|Showtek Hardstyle Set|Sickmode|Sihk|Sub Zero Project',
  'Drum & Bass': 'Andromedik|Andy C|Basstripper|Kanine|Sota|Netsky|Worship',
  'Dubstep／Bass': 'ALLEYCVT|ATLiens|Apashe|Dennett|Hamdi|Leveltronics (Subtronics B2B Level Up)|Peekaboo|Subtronics (Sunset Set)|Rayray|Taiki Nulight',
  'Trap': 'Flosstradamus|Yellow Claw|DJ Snake|Rayray|Botcash|Wukong',
  'UK Garage／Breaks': 'Hyalyte|Oppidan|Saint Ludo|Osmosis Jones|Omar+|Bella Claxton|Kyle Starkey|X CLUB.|Pegassi|Krystal Klear|Amy Wiles',
  'Big Room／EDM': '22 Bullets|Afrojack|Alan Walker|Angemi|Bassjackers|Carta|Dimitri Vegas & Like Mike|Kaku|MATTN|Martin Garrix|Mike Bond|MORTEN|Nervo|Quintino|Rave Republic|Steve Angello|Steve Aoki|Tiësto|Yves V|Wujackers|Raiden|Nuttrix|Wukong|KARTY|Sm1le',
  '電子舞曲／混合曲風': 'DVBBS|Hannah Laing|horsegiirL|Makasi|Meaghan|Whisnu Santika|Jelle DK|Jan V|Jerrooo',
  '嘻哈／混合曲風': 'DaDoo',
};
const genreIndex = new Map();
const genreKey = name => name.trim().toLowerCase().normalize('NFC');
for (const [genre, artists] of Object.entries(genreGroups)) {
  for (const artist of artists.split('|')) {
    const key = genreKey(artist);
    const previous = genreIndex.get(key) || [];
    genreIndex.set(key, [...previous, genre]);
  }
}
function genresFor(artist) {
  return genreIndex.get(genreKey(artist)) ||
    [...new Set(artist.split(/\s+b2b\s+/i).flatMap(name => genreIndex.get(genreKey(name)) || []))];
}
const festivalState = {show:'tml', days:{tml:11, edc:18}, stage:'', genre:'', query:''};
const festivalInfo = {
  tml:{name:'Tomorrowland', dates:[11,12,13], venue:'Wisdom Valley · 芭達雅'},
  edc:{name:'EDC Thailand', dates:[18,19,20], venue:'Rhythm Park · 普吉'},
};
const dayTime = time => time < '12:00' ? '隔天 ' + time : time;
const sortTime = time => time < '12:00' ? 'z' + time : time;
function festivalRows(show, day) {
  const entries = festivalSets[show][day];
  return show === 'tml' ?
    entries.map(([artist,stage,start,end]) => ({artist, stage:festivalSets.stageLabels[stage], start, end, genres:genresFor(artist)}))
      .sort((a,b) => sortTime(a.start).localeCompare(sortTime(b.start))) :
    entries.map(([artist,stage]) => ({artist, stage, start:'', end:'', genres:genresFor(artist)}));
}
const house = genres => genres.some(genre => genre.includes('House'));
const festivalEscape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value.filter(item => typeof item === 'string') : [];
  } catch { return []; }
}
function saveList(key, items) {
  try { localStorage.setItem(key, JSON.stringify([...items])); } catch {}
}
const savedSets = new Set(readList('afterglow-favorites'));
const setKey = (show, day, row) => JSON.stringify([show, Number(day), row.artist, row.stage, row.start]);
function overlaps(a,b) {
  return a.start && b.start && sortTime(a.start) < sortTime(b.end) && sortTime(b.start) < sortTime(a.end);
}
function favoritesView() {
  const groups = [];
  for (const [show, info] of Object.entries(festivalInfo)) {
    for (const day of info.dates) {
      const picks = festivalRows(show, day).filter(row => savedSets.has(setKey(show, day, row)));
      if (!picks.length) continue;
      const stages = timetableStages(show, picks).filter(stage => picks.some(row => (row.stage || '舞台待公布') === stage));
      const conflicts = picks.filter(row => picks.some(other => other !== row && overlaps(row, other)));
      const warning = conflicts.length ? `<p class="conflict">時段重疊 · ${conflicts.map(row => festivalEscape(row.artist)).join('、')}</p>` : '';
      groups.push(`<article class="card festival-panel"><h3>12/${day} · ${info.name}</h3>${warning}${timetable(show, day, picks, stages, picks)}</article>`);
    }
  }
  return `<section class="full"><div class="head"><h2 id="section-title">我的收藏</h2><a href="#dj" data-route>去挑 DJ</a></div>
    ${groups.length ? groups.join('') : '<p class="subtext">點演出旁的 ☆ 收藏</p>'}</section>`;
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-save]');
  if (!button) return;
  const key = button.dataset.save;
  if (savedSets.has(key)) savedSets.delete(key); else savedSets.add(key);
  saveList('afterglow-favorites', savedSets);
  if (location.hash === '#favorites') render();
  else {
    button.setAttribute('aria-pressed', savedSets.has(key));
    button.classList.toggle('just-saved', savedSets.has(key));
    button.textContent = button.classList.contains('grid-save') ? (savedSets.has(key) ? '★' : '☆') : (savedSets.has(key) ? '★ 已收藏' : '☆ 收藏');
  }
});
const timelineMinutes = time => {
  const [h,m] = time.split(':').map(Number);
  return h * 60 + m + (h < 12 ? 1440 : 0);
};
const timelineLabel = minute => `${String(Math.floor(minute / 60) % 24).padStart(2,'0')}:${String(minute % 60).padStart(2,'0')}`;
const rowRange = row => `${row.start}–${dayTime(row.end)}`;
function timetableStages(show, rows) {
  return show === 'tml' ? festivalSets.stageLabels : [...new Set(rows.map(row => row.stage || '舞台待公布'))];
}
function timetable(show, day, rows, stages, unfiltered) {
  const timed = unfiltered.filter(row => row.start && row.end);
  const header = stages.map((stage,index) => `<h4 class="stage-label stage-${index % 6}">${festivalEscape(stage)}</h4>`).join('');
  const timeHead = timed.length ? '時間' : '場次';
  const event = (row, index) => {
    const name = festivalEscape(row.artist);
    const key = setKey(show,day,row);
    const saved = savedSets.has(key);
    return `<div class="timetable-set stage-${index % 6}${row.start ? ' timed-set' : ''}"${row.start ? ` style="--start:${timelineMinutes(row.start)};--length:${timelineMinutes(row.end) - timelineMinutes(row.start)}"` : ''}>
      <strong>${name}</strong><small>${row.start ? rowRange(row) : (row.genres.join(' · ') || '曲風待確認')}</small>
      <button type="button" class="save-set grid-save" data-save="${festivalEscape(key)}" aria-label="收藏 ${name}" aria-pressed="${saved}">${saved ? '★' : '☆'}</button>
    </div>`;
  };
  let gridBody;
  if (timed.length) {
    const start = Math.floor(Math.min(...timed.map(row => timelineMinutes(row.start))) / 30) * 30;
    const end = Math.ceil(Math.max(...timed.map(row => timelineMinutes(row.end))) / 30) * 30;
    const ticks = Array.from({length:(end-start)/30+1}, (_,i) => start+i*30);
    gridBody = `<div class="stage-grid-body timed-grid" style="--first:${start};--duration:${end-start}">
      <div class="time-axis">${ticks.map(minute => `<time style="--tick:${minute-start}">${minute===1440 ? '<small>隔天</small>' : ''}${timelineLabel(minute)}</time>`).join('')}</div>
      ${stages.map((stage,i) => `<section class="stage-lane" aria-label="${festivalEscape(stage)}">${rows.filter(row => (row.stage || '舞台待公布')===stage).map(row => event(row,i)).join('')}</section>`).join('')}
    </div>`;
  } else {
    gridBody = `<div class="stage-grid-body pending-grid"><div class="time-axis">待公布</div>${stages.map((stage,i) => `<section class="stage-lane" aria-label="${festivalEscape(stage)}">${rows.filter(row => (row.stage || '舞台待公布')===stage).map(row => event(row,i)).join('')}</section>`).join('')}</div>`;
  }
  return `${rows.length ? '' : '<p class="set-empty">沒有符合條件的演出。</p>'}<div class="timetable-scroll" tabindex="0" role="region" aria-label="並排舞台時間表，可左右滑動">
    <div class="stage-grid" style="--stages:${stages.length}"><div class="stage-grid-head"><span class="axis-heading">${timeHead}</span>${header}</div>${gridBody}</div>
  </div>`;
}
function festivalResults() {
  const {show, days, stage, genre, query} = festivalState;
  const needle = genreKey(query);
  const allRows = festivalRows(show, days[show]);
  const rows = allRows.filter(row =>
    (!stage || (row.stage || '舞台待公布') === stage) &&
    (!needle || genreKey(row.artist).includes(needle)) &&
    (!genre || (genre === 'house' ? house(row.genres) : genre === 'unknown' ? !row.genres.length : row.genres.includes(genre))));
  const stages = timetableStages(show, allRows);
  return {html:timetable(show, days[show], rows, stage ? [stage] : stages, allRows), count:`${rows.length} 場`};
}
function festivalView() {
  const {show, days, stage, genre, query} = festivalState;
  const day = days[show];
  const event = festivalInfo[show];
  const availableStages = timetableStages(show, festivalRows(show,day));
  const options = (values, selection) => values.map(([key,label]) => `<option value="${key}"${selection === key ? ' selected' : ''}>${label}</option>`).join('');
  const results = festivalResults();
  const festivalLinks = show === 'tml' ? [
    ['Tomorrowland 官方時間表',`https://thailand.tomorrowland.com/en/line-up/?day=2026-12-${day}&page=timetable`],
    ['分舞台時間對照','https://www.pattaya.love/guides/tomorrowland-pattaya-2026/'],
  ] : [
    ['EDC 官方陣容','https://thailand.edc.com/en/lineup/'],
    ['EDC 每日分舞台陣容','https://edmnotify.com/news/edc-thailand-2026-stage-lineups-by-day'],
    ['官方時間表公布資訊','https://thailand.edc.com/en/guide/guide-faq/'],
  ];
  return `<section class="full festival" aria-labelledby="section-title">
    <div class="head"><h2 id="section-title">DJ 時間表</h2></div>
    <div class="festival-switch" role="group" aria-label="選擇音樂節">
      ${Object.entries(festivalInfo).map(([key,info]) => `<button type="button" data-festival="${key}" aria-pressed="${show===key}">${info.name}</button>`).join('')}
    </div>
    <div class="card festival-panel">
      <div class="festival-head"><div><h3>${event.venue}</h3></div>
      <div class="festival-dates" role="group" aria-label="演出日期">${event.dates.map(date => `<button type="button" class="date" data-set-day="${date}" aria-pressed="${day===date}"><span>${weekday(date)}</span><strong>12/${date}</strong></button>`).join('')}</div></div>
      <div class="festival-filters">
        <label>搜尋 DJ<input type="search" id="set-query" placeholder="輸入藝人名稱" value="${festivalEscape(query)}"></label>
        <label>舞台<select id="set-stage">${options([['','所有舞台'], ...availableStages.map(name => [name,name])],stage)}</select></label>
        <label>曲風<select id="set-genre">${options([['','所有曲風'],['house','所有 House 類型'], ...Object.keys(genreGroups).map(name => [name,name]), ['unknown','曲風待確認']],genre)}</select></label>
      </div>
      <div class="festival-meta"><button type="button" data-house id="house-filter" aria-pressed="${genre==='house'}">只看 House</button><span id="set-count" role="status">${results.count}</span></div>
      ${show === 'edc' ? '<p class="subtext">演出時間待公布</p>' : ''}
      ${links(festivalLinks)}
      <div id="set-results">${results.html}</div>
    </div></section>`;
}
function updateFestivalResults() {
  const results = festivalResults();
  document.querySelector('#set-results').innerHTML = results.html;
  document.querySelector('#set-count').textContent = results.count;
  document.querySelector('#house-filter').setAttribute('aria-pressed', festivalState.genre === 'house');
}
document.addEventListener('click', event => {
  const button = event.target.closest('[data-festival], [data-set-day], [data-house]');
  if (!button) return;
  if (button.matches('[data-house]')) {
    festivalState.genre = festivalState.genre === 'house' ? '' : 'house';
    document.querySelector('#set-genre').value = festivalState.genre;
    updateFestivalResults();
    return;
  }
  if (button.dataset.festival) {
    festivalState.show = button.dataset.festival;
    festivalState.stage = '';
  } else {
    festivalState.days[festivalState.show] = Number(button.dataset.setDay);
    const stages = timetableStages(festivalState.show, festivalRows(festivalState.show, Number(button.dataset.setDay)));
    if (!stages.includes(festivalState.stage)) festivalState.stage = '';
  }
  const focusSelector = button.dataset.festival ? `[data-festival="${button.dataset.festival}"]` : `[data-set-day="${button.dataset.setDay}"]`;
  render();
  document.querySelector(focusSelector).focus({preventScroll:true});
});
document.addEventListener('input', event => {
  if (event.target.id !== 'set-query') return;
  festivalState.query = event.target.value;
  updateFestivalResults();
});
document.addEventListener('change', event => {
  const field = {'set-stage':'stage', 'set-genre':'genre'}[event.target.id];
  if (!field) return;
  festivalState[field] = event.target.value;
  updateFestivalResults();
});
