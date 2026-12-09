const sources = {
  tmlHours: ['Tomorrowland 開放時間', 'https://thailand.tomorrowland.com/en/practical/opening-hours/'],
  tmlHotel: ['套裝詳情', 'https://thailand.tomorrowland.com/en/practical/hotel-packages/'],
  edcHours: ['入場規定', 'https://thailand.edc.com/en/guide/hours-info/'],
  edcShuttle: ['接駁官網', 'https://thailand.edc.com/en/travel/shuttles/'],
  air: ['行李規定', 'https://www.bangkokair.com/through-check-in'],
  ocean: ['訂票', 'https://chillpainai.com/en/products/OceanSkyPattaya-mkp'],
};
const map = (name, address) => [name, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)];
const directions = (name, from, to) => [name, 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(from) + '&destination=' + encodeURIComponent(to) + '&travelmode=driving'];
const sutusAddress = '420/100 Moo 9, Soi Buakhaw, Nongprue, Banglamung, 芭達雅中央區, 芭達雅, 泰國, 20150';
const minimalAddress = '191/21 Rat-U-Thit 200 Pee Rd 191 Rat Uthit Song Roi Pi Rd, Pa Tong, Kathu District, Phuket 83150泰國';
const sutusMap = map('地圖', 'Sutus Court 3, ' + sutusAddress);
const minimalMap = map('地圖', 'Minimal House, ' + minimalAddress);
const crystal = 'Crystal Palace Luxury Hotel Pattaya';
const deck = 'The DECK CONDOMINIUM, 81 Rat Uthit Song Roi Pi Rd, Pa Tong, Kathu District, Phuket 83150, Thailand';
const guest = 'Guesthouse Phuket Airport, Thepkasattri -Naiyang Road, Tambon Sa Khu, Thalang District, Phuket 83110, Thailand';
const rhythmPark = 'Rhythm Park, Phuket';
const phuketAirport = 'Phuket International Airport';
const tmlMap = map('Wisdom Valley 地圖', 'Wisdom Valley, Khao Mai Kaeo, Chon Buri');
const edcMap = map('Rhythm Park 地圖', rhythmPark);
const flights = [
  [10, 'CX489', 'TPE', '10:45', 'HKG', '13:00'],
  [10, 'CX751', 'HKG', '14:30', 'BKK', '16:40'],
  [16, 'PG281', 'UTP', '13:00', 'HKT', '14:40'],
  [21, 'PG270', 'HKT', '07:45', 'BKK', '09:20'],
  [21, 'CX618', 'BKK', '13:05', 'HKG', '17:00'],
  [21, 'CX402', 'HKG', '18:25', 'TPE', '20:10'],
];
const airport = {TPE:'台北桃園', HKG:'香港', BKK:'曼谷素萬那普', UTP:'烏塔堡', HKT:'普吉'};
const flightEvents = date => flights.filter(([day]) => day === date).map(([, id, from, depart, to, arrive]) =>
  [depart, `${id} · ${from} → ${to}`, `${arrive} 抵達${airport[to]}`]);
const tmlDay = (number, close, lastEntry) => [
  ['上午', '早午餐', '飯店櫃檯確認車次、上車點', [sources.tmlHotel]],
  ['13:00', `Tomorrowland 第 ${number} 天`, `Wisdom Valley · 最晚入場 ${lastEntry} · ${close} 結束`, [tmlMap, sources.tmlHours]],
  ['22:00 起', '搭接駁回 Crystal Palace', '班次少，先問末班時間'],
];
const edcDay = number => [
  ['上午', 'The Deck 午餐', ''],
  ['約 14:00', '出發去 Rhythm Park', 'Jungceylon 接駁（需票）／自行約車', [sources.edcShuttle, map('Jungceylon 地圖', 'Jungceylon Shopping Center, Patong')]],
  ['15:00–00:00', `EDC 第 ${number} 天`, 'Rhythm Park · 20+ · 有效附照證件', [edcMap, sources.edcHours]],
  ['散場後', '回芭東', '持票接駁 · 23:00–隔天 02:00', [sources.edcShuttle]],
];
const overnight = [
  ['12/21 約 02:00', 'EDC → 民宿', '預約會合點 · 接駁末班待確認', [sources.edcShuttle, directions('會場到民宿', rhythmPark, guest)]],
  ['回民宿後', '小睡', ''],
  ['12/21 05:15', '搭車去普吉機場', '05:45 HKT 國內線 · 07:45 PG270', [directions('民宿到機場', guest, phuketAirport)]],
];
const days = {
  10: {title:'台北 → 芭達雅', city:'台北 · 香港 · 曼谷 · 芭達雅', tag:'移動日', items:[
    ['桃園報到', '核對行李條：BKK（曼谷）', ''],
    flightEvents(10)[0],
    ['13:00–14:30', '香港轉機', ''],
    flightEvents(10)[1],
    ['入境後', '前往 Crystal Palace Hotel Pattaya', '套裝接駁／預約接送', [directions('曼谷機場到飯店', 'Suvarnabhumi Airport', crystal)]],
    ['傍晚', 'The Gathering', '18:00 接駁 · 視抵達時間', [], '#gathering'],
  ]},
  11: {title:'Tomorrowland 第一天', city:'Wisdom Valley · 芭達雅', tag:'Tomorrowland', items:tmlDay(1,'隔天 01:00','22:00')},
  12: {title:'Tomorrowland 第二天', city:'Wisdom Valley · 芭達雅', tag:'Tomorrowland', items:tmlDay(2,'隔天 01:00','22:00')},
  13: {title:'Tomorrowland 第三天', city:'Wisdom Valley · 芭達雅', tag:'Tomorrowland', items:tmlDay(3,'午夜','21:00')},
  14: {title:'芭達雅休息與跳舞', city:'芭達雅', tag:'彈性行程', items:[
    ['上午', '從 Crystal Palace 退房', ''],
    ['下午', '入住 Sutus Court 3', '', [sutusMap]],
    ['晚上首選', 'Club Panda', 'Walking Street · DJ／House 待確認', [map('地圖', 'Club Panda Walking Street Pattaya')]],
    ['備案 18:00／19:30', 'Ocean Sky Pattaya', '參考價 ฿1,680／VIP ฿2,360 · 自助餐＋表演＋船票 · Bali Hai A 碼頭提前 15 分 · 空位待確認', [sources.ocean, map('Bali Hai A 碼頭地圖', 'Bali Hai Pier A, Pattaya')]],
  ]},
  15: {title:'芭達雅自由活動', city:'芭達雅', tag:'彈性行程', items:[
    ['白天', '海邊散步', '晚上備選：Ocean Sky'],
    ['晚上', '預約明早機場接送', '烏塔堡機場（UTP）'],
  ]},
  16: {title:'芭達雅 → 普吉', city:'烏塔堡 · 普吉', tag:'移動日', items:[
    ['約 10:00', 'Sutus Court 3 退房 → 烏塔堡機場', '11:00 抵達 UTP', [map('地圖', 'U-Tapao International Airport')]],
    ...flightEvents(16),
    ['傍晚', '入住 Minimal House', '芭東', [minimalMap]],
  ]},
  17: {title:'入住芭東 The Deck', city:'芭東 · 普吉', tag:'住宿', items:[
    ['上午', 'Minimal House 退房 → The Deck', '行李寄放待確認'],
    ['下午', 'The Deck 入住', '確認 EDC 接駁', [map('地圖', deck), sources.edcShuttle]],
  ]},
  18: {title:'EDC 第一天', city:'Rhythm Park · 普吉', tag:'EDC', items:edcDay(1)},
  19: {title:'EDC 第二天', city:'Rhythm Park · 普吉', tag:'EDC', items:[
    ...edcDay(2), ['回住宿後', '先收好行李', '隔早退房'],
  ]},
  20: {title:'EDC 最後一天與跨夜接送', city:'芭東 · 奈揚 · Rhythm Park', tag:'EDC', items:[
    ['約 08:30', 'The Deck 退房', '', [directions('The Deck 到民宿', deck, guest)]],
    ['約 10:00', '到 Guesthouse Phuket Airport 寄行李', '先約寄放和凌晨進房；備案：機場附近置物處', [map('民宿地圖', guest)]],
    ['約 13:45', '前往 Rhythm Park', '預約接車 · 接駁換站需確認', [edcMap, sources.edcShuttle]],
    ['15:00–00:00', 'EDC 第三天', '', [sources.edcHours]],
    ...overnight,
  ]},
  21: {title:'普吉 → 台北', city:'普吉 · 曼谷 · 香港 · 台北', tag:'移動日', items:[
    ...overnight,
    ['普吉報到', '確認行李能否直掛 TPE（桃園）', ''],
    flightEvents(21)[0],
    ['09:20–13:05', '曼谷轉機', '行李只掛到 BKK：領行李後到國泰報到', [sources.air]],
    flightEvents(21)[1],
    ['17:00–18:25', '香港轉機', ''],
    flightEvents(21)[2],
  ]},
};
const stays = [
  ['12/10–14','Crystal Palace Hotel Pattaya','芭達雅 · Tomorrowland 飯店套裝','服務台確認接駁班次、上車點',map('地圖',crystal)],
  ['12/14–16','舒圖什庭院飯店 3（Sutus Court 3）','芭達雅',sutusAddress,sutusMap],
  ['12/16–17','Minimal House','芭東 · Trip.com 已確認',minimalAddress,minimalMap,'12/15 18:00 前免費取消（飯店當地時間）<br>入住憑 Trip.com 飯店確認函'],
  ['12/17–20','The Deck Condominium','芭東 · 普吉',deck,map('地圖',deck)],
  ['12/20–21','Guesthouse Phuket Airport','奈揚 · 普吉',guest,map('民宿地圖',guest)],
];
const tasks = [
  ['arrival','安排曼谷機場到芭達雅的車','套裝交通／接車點'],
  ['tml','確認 Crystal Palace 的接駁','Gathering 上車點 · 音樂節班次'],
  ['edc','安排 EDC 三天的交通','12/21 約 02:00 · Rhythm Park 接車'],
  ['guesthouse','確認 12/20 寄行李和凌晨進房',''],
  ['hkt','安排 12/21 去普吉機場的車','05:15 出發 · 07:45 PG270'],
  ['bags','確認回程行李是否直掛','曼谷航空／國泰 · BKK 轉機'],
];
const view = document.querySelector('#view');
const weekday = date => '週' + '日一二三四五六'[new Date(Date.UTC(2026,11,date)).getUTCDay()];
const tagClass = {'Tomorrowland':'tml','EDC':'edc','移動日':'plan'};
const marker = type => `<span class="tag ${tagClass[type] || ''}">${type}</span>`;
const links = (list = []) => list.length ? '<div class="links">' + list.map(([label,url]) =>
  `<a href="${url}"${url.startsWith('#') ? ' data-route' : ' target="_blank" rel="noopener noreferrer"'}>${label}</a>`).join('') + '</div>' : '';
function eventRow([time,title,desc,list,titleRoute]) {
  const heading = titleRoute ? `<a class="event-title-link" href="${titleRoute}" ${titleRoute === '#gathering' ? 'data-gathering aria-haspopup="dialog"' : 'data-route'}>${title}</a>` : title;
  return `<li class="event"><div class="event-time">${time}</div><div><strong>${heading}</strong>${desc ? `<p>${desc}</p>` : ''}${links(list)}</div></li>`;
}
function itinerary(day) {
  const plan = days[day];
  return `<div class="layout">
    <section aria-labelledby="section-title">
      <div class="head"><h2 id="section-title">每日行程</h2></div>
      <div class="dates" role="group" aria-label="選擇日期"><button class="date overview-date" type="button" data-day="overview" aria-pressed="${!day}">總覽</button>${Object.keys(days).map(d => `<button class="date" type="button" data-day="${d}" aria-label="12 月 ${d} 日 ${weekday(d)}" aria-pressed="${+d === day}"><span>${weekday(d)}</span><strong>${d}</strong></button>`).join('')}</div>
      ${plan ? `<article class="card day" id="day-plan" tabindex="-1">
        <header class="day-head"><div><h3>${plan.title}</h3></div></header>
        <ol class="events">${plan.items.map(eventRow).join('')}</ol>
      </article>` : overviewView()}
    </section>
</div>`;
}
function overviewView() {
  const chapters = [
    [10,'12/10','台北出發','香港轉機 · 曼谷接車'],
    [11,'12/11–13','Tomorrowland','Wisdom Valley · 飯店接駁'],
    [14,'12/14–15','芭達雅自由日','Sutus Court 3 · Club Panda'],
    [16,'12/16–17','飛往普吉','Minimal House · The Deck'],
    [18,'12/18–20','EDC Thailand','Rhythm Park · 最後一天寄行李'],
    [21,'12/21','散場與返程','02:00 回民宿 · 05:15 去機場'],
  ];
  return `<section class="overview"><div class="cover"><div><h3 class="cover-title" lang="en">Pattaya <span>&amp; Phuket</span></h3><p>Tomorrowland Thailand ／ EDC Thailand</p><a class="action" data-route href="#dj">查看 DJ 時間表</a></div><div class="cover-art" aria-hidden="true">
    <svg viewBox="0 0 320 220" fill="none" focusable="false">
      <circle cx="160" cy="100" r="66" stroke="currentColor" stroke-width="2"/>
      <circle cx="160" cy="100" r="52" stroke="currentColor" stroke-opacity=".28" stroke-width="2"/>
      <path d="M10 104h89l14-17 16 35 18-67 22 91 19-64 16 22h106" stroke="#526c89" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M105 183h110m-89 14h68" stroke="currentColor" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>
      <circle cx="62" cy="55" r="3" fill="currentColor"/>
      <circle cx="257" cy="147" r="3" fill="#526c89"/>
    </svg>
  </div></div>
  <h2>旅程總覽</h2><div class="chapters">${chapters.map(([day,date,title,desc])=>`<a class="chapter" data-route href="#day-${day}"><time>${date}</time><div><h3>${title}</h3><p>${desc}</p></div></a>`).join('')}</div></section>`;
}
function gatheringView() {
  const timetable = [
    ['16:00／18:00','指定去程接駁','接駁手環 · Crystal Palace 服務台確認上車點'],
    ['17:00–23:00','The Gathering','DJ 待公布',[tmlMap]],
    ['21:00 起','回程接駁',''],
  ];
  return `<section class="gathering-sheet" aria-labelledby="gathering-title">
    <div class="head"><h2 id="gathering-title">The Gathering</h2><span class="subtext">12/10 · Wisdom Valley</span></div>
    <div class="card note"><h3>18:00 接駁未定</h3><p>16:40 抵達 BKK · 入境、領行李後前往芭達雅</p></div>
    <div class="card"><ol class="events">${timetable.map(eventRow).join('')}</ol></div>
    ${links([sources.tmlHotel])}
  </section>`;
}
const flightsView = () => `<section class="full" aria-labelledby="section-title">
  <div class="head"><h2 id="section-title">航班</h2></div>
  <div class="grid">${flights.map(([day,id,from,depart,to,arrive]) => `<article class="card">
    <div class="day-head"><h3>${id}</h3>${marker('12/' + day)}</div>
    <div class="flight-pair"><div><small>起飛 · ${airport[from]}</small><b>${from}</b><span>${depart}</span></div><span aria-hidden="true">···</span><div><small>抵達 · ${airport[to]}</small><b>${to}</b><span>${arrive}</span></div></div>
  </article>`).join('')}</div>
  <div class="card connection"><h3>轉機時間</h3><p class="subtext">12/10 香港 1 小時 30 分<br>12/21 曼谷 3 小時 45 分、香港 1 小時 25 分</p><p class="subtext">HKT 確認行李直掛 TPE。僅掛 BKK：領行李、國泰報到。</p>${links([sources.air])}</div>
</section>`;
const staysView = () => `<section class="full" aria-labelledby="stays-title"><div class="head"><h2 id="stays-title">住宿</h2></div>
  <div class="grid">${stays.map(([dates,name,location,desc,link,booking]) => `<article class="card">
    <div class="day-head"><h3>${name}</h3>${marker(dates)}</div>
    ${location ? `<p class="subtext"><strong>${location}</strong></p>` : ''}${desc ? `<p class="subtext">${desc}</p>` : ''}${booking ? `<p class="subtext">${booking}</p>` : ''}${links([link])}
  </article>`).join('')}</div></section>`;
let checked;
try {
  const saved = JSON.parse(localStorage.getItem('afterglow-checklist') || '[]');
  checked = new Set(Array.isArray(saved) ? saved.filter(id => tasks.some(([key]) => key === id)) : []);
} catch { checked = new Set(); }
const checklist = () => `<section class="full" aria-labelledby="section-title"><div class="head"><h2 id="section-title">待辦清單</h2><span class="subtext" id="check-progress" aria-live="polite"></span></div>
  <div class="card todo">${tasks.map(([id,label,note]) => `<label><input type="checkbox" data-task="${id}" ${checked.has(id) ? 'checked' : ''}><span><strong>${label}</strong>${note ? `<small>${note}</small>` : ''}</span></label>`).join('')}</div></section>`;
function updateCount() {
  const progress = document.querySelector('#check-progress');
  if (progress) progress.textContent = `已完成 ${checked.size}／${tasks.length} 項`;
}
const sections = {favorites:favoritesView, travel:() => location.hash === '#stays' ? staysView() + flightsView() : flightsView() + staysView(), checklist, dj:festivalView};
const tripDate = new Intl.DateTimeFormat('en', {timeZone:'Asia/Bangkok', year:'numeric', month:'numeric', day:'numeric'});
function defaultTripDay(now = new Date()) {
  const parts = Object.fromEntries(tripDate.formatToParts(now).map(({type,value}) => [type,Number(value)]));
  return parts.year === 2026 && parts.month === 12 && Object.hasOwn(days, parts.day) ? parts.day : null;
}
const gatheringDialog = document.querySelector('#gathering-dialog');
function openGathering() {
  if (gatheringDialog.open) return;
  document.querySelector('#gathering-content').innerHTML = gatheringView();
  gatheringDialog.showModal();
}
gatheringDialog.addEventListener('click', event => {
  if (event.target === gatheringDialog) gatheringDialog.close();
});
gatheringDialog.addEventListener('close', () => {
  if (location.hash === '#gathering') history.replaceState(null, '', '#day-10');
});
function render({focusDay = false, scroll = false} = {}) {
  const hash = location.hash.slice(1);
  const day = hash === 'final-night' ? 20 : hash === 'gathering' ? 10 :
    /^day-[0-9]+$/.test(hash) ? Number(hash.slice(4)) :
    !hash || hash === 'itinerary' ? defaultTripDay() : null;
  const active = ['flights','stays'].includes(hash) ? 'travel' : Object.hasOwn(sections, hash) ? hash : 'itinerary';
  document.querySelectorAll('[data-tab]').forEach(link => {
    if (link.dataset.tab === active) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  view.innerHTML = active === 'itinerary' ? itinerary(days[day] ? day : null) : sections[active]();
  const selected = view.querySelector('.dates .date[aria-pressed="true"]');
  if (selected) {
    const strip = selected.parentElement;
    strip.scrollLeft = selected.offsetLeft - strip.offsetLeft - strip.clientWidth / 2 + selected.clientWidth / 2;
    if (focusDay) selected.focus({preventScroll:true});
  }
  const deepLink = hash === 'final-night';
  if (scroll || deepLink) {
    const destination = hash === 'final-night' ? view.querySelector('#day-plan') : document.querySelector('.tabs');
    destination.scrollIntoView({block:'start'});
    const heading = hash === 'final-night' ? destination : view.querySelector('#section-title');
    heading?.setAttribute('tabindex', '-1');
    heading?.focus({preventScroll:true});
  }
  updateCount();
  if (hash === 'gathering') openGathering();
  else if (gatheringDialog.open) gatheringDialog.close();
}
document.addEventListener('click', event => {
  if (event.target.closest("[data-gathering]")) {
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); openGathering(); }
    return;
  }
  const day = event.target.closest('[data-day]');
  if (day) {
    const target = day.dataset.day === 'overview' ? '#overview' : '#day-' + day.dataset.day;
    if (location.hash !== target) history.pushState(null, '', target);
    render({focusDay:true});
    return;
  }
  const nav = event.target.closest('[data-tab], [data-route], .brand');
  if (nav && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    if (location.hash !== nav.hash) history.pushState(null, '', nav.hash);
    render({scroll:!nav.matches('.brand')});
    if (nav.matches('.brand')) window.scrollTo({top:0});
  }
});
view.addEventListener('change', event => {
  const task = event.target.dataset.task;
  if (!task) return;
  if (event.target.checked) checked.add(task); else checked.delete(task);
  try { localStorage.setItem('afterglow-checklist', JSON.stringify([...checked])); } catch {}
  updateCount();
});
window.addEventListener('hashchange', () => render());
render();

function setupTabOrder() {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  if (!tabs.length) return;
  const switcher = document.querySelector('#order-switch');
  const dialog = document.querySelector('#order-dialog');
  const list = document.querySelector('#order-list');
  const ids = tabs.map(tab => tab.dataset.tab);
  const order = [...new Set([...readList('afterglow-tab-order').map(id => ['flights','stays'].includes(id) ? 'travel' : id), ...ids])].filter(id => ids.includes(id));
  function applyOrder() {
    for (const id of order) switcher.before(tabs.find(tab => tab.dataset.tab === id));
  }
  const status = document.querySelector('#order-status');
  let drag = null;
  let keyboard = null;
  function drawList() {
    list.innerHTML = order.map(id => {
      const name = tabs.find(tab => tab.dataset.tab === id).firstChild.textContent.trim();
      return `<li data-sort-id="${id}"><span>${name}</span><button type="button" class="drag-handle" aria-label="拖曳排序：${name}。鍵盤可按空白鍵抓取，再用方向鍵移動。"><span aria-hidden="true">⠿</span></button></li>`;
    }).join('');
  }
  function commit(from, to) {
    if (from === to || to < 0 || to >= order.length) return;
    const [id] = order.splice(from, 1);
    order.splice(to, 0, id);
    applyOrder();
    saveList('afterglow-tab-order', order);
    drawList();
    const button = list.querySelector(`[data-sort-id="${id}"] button`);
    if (keyboard) button.setAttribute('aria-pressed','true');
    button.focus({preventScroll:true});
    status.textContent = `${button.previousElementSibling.textContent}移至第 ${to + 1} 位`;
  }
  function clearDrag() {
    list.querySelectorAll('.is-dragging,.drop-before,.drop-after').forEach(row => row.classList.remove('is-dragging','drop-before','drop-after'));
  }
  applyOrder();
  switcher.addEventListener('click', () => { keyboard = null; status.textContent = ''; drawList(); dialog.showModal(); });
  dialog.addEventListener('close', () => { keyboard = null; drag = null; clearDrag(); });
  list.addEventListener('pointerdown', event => {
    const handle = event.target.closest('.drag-handle');
    if (!handle || event.button !== 0 || drag) return;
    const row = handle.closest('li');
    drag = {pointer:event.pointerId, from:order.indexOf(row.dataset.sortId), to:order.indexOf(row.dataset.sortId)};
    list.setPointerCapture(event.pointerId);
    row.classList.add('is-dragging');
  });
  list.addEventListener('pointermove', event => {
    if (!drag || drag.pointer !== event.pointerId) return;
    const rows = [...list.children];
    const target = rows.findIndex(row => {const r = row.getBoundingClientRect(); return event.clientY < (r.top + r.bottom) / 2;});
    const slot = target < 0 ? rows.length : target;
    drag.to = slot > drag.from ? slot - 1 : slot;
    rows.forEach(row => row.classList.remove('drop-before','drop-after'));
    if (drag.to === drag.from) return;
    if (slot === rows.length) rows.at(-1).classList.add('drop-after');
    else rows[slot].classList.add('drop-before');
  });
  function endDrag(event, save) {
    if (!drag || event.pointerId !== drag.pointer) return;
    const {from, to} = drag;
    drag = null;
    clearDrag();
    if (save) commit(from, to);
  }
  list.addEventListener('pointerup', event => endDrag(event, true));
  list.addEventListener('pointercancel', event => endDrag(event, false));
  list.addEventListener('lostpointercapture', event => endDrag(event, false));
  list.addEventListener('keydown', event => {
    const handle = event.target.closest('.drag-handle');
    if (!handle) return;
    const id = handle.closest('li').dataset.sortId;
    if ([' ', 'Enter'].includes(event.key)) {
      event.preventDefault();
      keyboard = keyboard === id ? null : id;
      handle.setAttribute('aria-pressed', String(keyboard === id));
      status.textContent = keyboard ? '已抓取，使用方向鍵移動。' : '已放下。';
    } else if (keyboard === id && ['ArrowUp','ArrowDown'].includes(event.key)) {
      event.preventDefault();
      const from = order.indexOf(id);
      commit(from, from + (event.key === 'ArrowUp' ? -1 : 1));
    }
  });
}
setupTabOrder();
