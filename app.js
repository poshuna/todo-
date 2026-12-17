const STORAGE_KEY = 'motto.tasks.v1';
const CATEGORY_STORAGE_KEY = 'motto.categories.v1';
const HISTORY_STORAGE_KEY = 'motto.history.v1';
const ROUTINE_STORAGE_KEY = 'motto.routines.v1';
const ROUTINE_CHECKS_KEY = 'motto.routineChecks.v1';
const DAILY_STATS_KEY = 'motto.dailyStats.v1';
const HISTORY_STATS_ADJUSTMENTS_KEY = 'motto.historyStatsAdjustments.v1';
const COFFEE_PROGRESS_KEY = 'motto.coffeeProgress.v1';
const ACTIVE_DAY_KEY = 'motto.activeDay.v1';
const THEME_COLOR_KEY = 'motto.themeColor.v1';
const DEFAULT_THEME_COLOR = '#477859';
const DEFAULT_CATEGORIES = [
  { id: 'work', name: '仕事', color: 'sage' }, { id: 'study', name: '勉強', color: 'lavender' }, { id: 'home', name: '家事', color: 'peach' },
  { id: 'shopping', name: '買い物', color: 'rose' }, { id: 'other', name: 'その他', color: 'sky' }
];
const PALETTE = [
  { id: 'rose', label: 'ローズ', tone: 'light', bg: '#FCE4EC', text: '#7B4055' }, { id: 'peach', label: 'ピーチ', tone: 'light', bg: '#FCE9DC', text: '#80543B' },
  { id: 'lemon', label: 'レモン', tone: 'light', bg: '#F8F1D2', text: '#6F602E' }, { id: 'lime', label: 'ライム', tone: 'light', bg: '#EDF2D8', text: '#59643A' },
  { id: 'sage', label: 'セージ', tone: 'light', bg: '#E2EEE3', text: '#426148' }, { id: 'aqua', label: 'アクア', tone: 'light', bg: '#DDF0EE', text: '#3D6662' },
  { id: 'ice', label: 'アイスブルー', tone: 'light', bg: '#E0EFF2', text: '#40636B' }, { id: 'lavender', label: 'ラベンダー', tone: 'light', bg: '#EAE8F7', text: '#555078' },
  { id: 'coral', label: 'コーラル', tone: 'deep', bg: '#F2A99A', text: '#512D28' }, { id: 'apricot', label: 'アプリコット', tone: 'deep', bg: '#EFB16C', text: '#4C341D' },
  { id: 'butter', label: 'バター', tone: 'deep', bg: '#E8D05F', text: '#4A4018' }, { id: 'pistachio', label: 'ピスタチオ', tone: 'deep', bg: '#A9C879', text: '#324322' },
  { id: 'mint', label: 'ミント', tone: 'deep', bg: '#76B99A', text: '#183E30' }, { id: 'sky', label: 'スカイ', tone: 'deep', bg: '#83B8E5', text: '#173B59' },
  { id: 'lilac', label: 'ライラック', tone: 'deep', bg: '#BA9BD2', text: '#3F2B50' }, { id: 'berry', label: 'ベリー', tone: 'deep', bg: '#C47FA8', text: '#4A263B' }
];
const DAILY_QUOTES = [
  { text: '千里の行も、足下より始まる。', by: '老子『道徳経』第64章' },
  { text: '己の欲せざる所、人に施すこと勿れ。', by: '孔子『論語』顔淵篇' },
  { text: '学びて時に之を習う。亦た説ばしからずや。', by: '孔子『論語』学而篇' },
  { text: '過ちて改めざる、これを過ちという。', by: '孔子『論語』衛霊公篇' },
  { text: '三人行えば、必ず我が師あり。', by: '孔子『論語』述而篇' },
  { text: '成せば成る、成さねば成らぬ何事も。', by: '上杉鷹山の歌' },
  { text: '自分自身の理性を使う勇気を持て。', by: 'イマヌエル・カント『啓蒙とは何か』' },
  { text: '妨げとなるものが、前進の助けになることもある。', by: 'マルクス・アウレリウス『自省録』第5巻20章（意訳）' },
  { text: 'よく語るより、よく成し遂げよう。', by: 'ベンジャミン・フランクリン『Poor Richard’s Almanack』（意訳）' },
  { text: '疑いは、挑めば得られたかもしれないものを失わせる。', by: 'シェイクスピア『尺には尺を』第1幕第4場（意訳）' },
  { text: 'ゆっくり、賢く進もう。急ぐ者はつまずく。', by: 'シェイクスピア『ロミオとジュリエット』第2幕第4場（意訳）' },
  { text: '思い描いた人生へ進めば、思いがけない成功に出会う。', by: 'ヘンリー・デイヴィッド・ソロー『ウォールデン』（意訳）' },
  { text: '初心忘るべからず。', by: '世阿弥『花鏡』' },
  { text: '私たちを悩ませるのは物事ではなく、物事への考え方である。', by: 'エピクテトス『提要』第5章（意訳）' },
  { text: '人生は短いのではない。私たちが多くを浪費しているのだ。', by: 'セネカ『人生の短さについて』第1章（意訳）' },
  { text: '失われた時間は、二度と見つからない。', by: 'ベンジャミン・フランクリン『Poor Richard Improved』1748年' },
  { text: '心は、繰り返し思い描くものに染まる。', by: 'マルクス・アウレリウス『自省録』第5巻16章（意訳）' },
  { text: '人の運命は星ではなく、自分自身にある。', by: 'シェイクスピア『ジュリアス・シーザー』第1幕第2場（意訳）' },
  { text: '継続は力なり。', by: '格言' },
  { text: '古きをたずねて、新しきを知る。', by: '孔子『論語』為政篇' },
  { text: '我思う、ゆえに我あり。', by: 'ルネ・デカルト『方法序説』' },
  { text: '知識は力なり。', by: 'フランシス・ベーコン『Meditationes Sacrae』' },
  { text: '物事に善悪はない。考え方がそう決める。', by: 'シェイクスピア『ハムレット』第2幕第2場（意訳）' },
  { text: '知るを知るとし、知らざるを知らずとせよ。', by: '孔子『論語』為政篇' },
  { text: '己が立とうとするなら、人を立たせよ。', by: '孔子『論語』雍也篇（意訳）' },
  { text: '人の運命には潮がある。満ち潮をつかめば、幸運へと導かれる。', by: 'シェイクスピア『ジュリアス・シーザー』第4幕第3場（意訳）' },
  { text: '正しい行いを重ねることで、正しい人になる。', by: 'アリストテレス『ニコマコス倫理学』第2巻（意訳）' },
  { text: '吟味されない人生は、生きるに値しない。', by: 'ソクラテスの言葉（プラトン『ソクラテスの弁明』38a）' },
  { text: '君子は和して同ぜず、小人は同じて和せず。', by: '孔子『論語』子路篇' },
  { text: '人生の幸福は、思考の質に左右される。', by: 'マルクス・アウレリウス『自省録』第3巻9章（Collier訳の意訳）' }
];
const today = () => localDayKey(new Date());
const state = {
  tasks: loadArray(STORAGE_KEY), categories: loadCategories(), history: loadArray(HISTORY_STORAGE_KEY),
  routines: loadArray(ROUTINE_STORAGE_KEY).map(item => ({ ...item, frequency: item.frequency || 'daily', startDate: item.startDate || today(), color: item.color || 'sage' })), routineChecks: loadObject(ROUTINE_CHECKS_KEY),
  dailyStats: loadObject(DAILY_STATS_KEY), historyStatsAdjustments: loadObject(HISTORY_STATS_ADJUSTMENTS_KEY), filter: 'all', categoryFilter: 'all', categoryColor: 'sage', routineColor: 'sage',
  historyView: 'week', historyAnchor: new Date(), selectedHistoryDay: '', coffee: loadObject(COFFEE_PROGRESS_KEY)
};
const $ = selector => document.querySelector(selector);

function loadArray(key) { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } }
function loadObject(key) { try { const value = JSON.parse(localStorage.getItem(key) || '{}'); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; } catch { return {}; } }
function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATEGORY_STORAGE_KEY) || 'null');
    if (!Array.isArray(saved)) return DEFAULT_CATEGORIES.map(item => ({ ...item }));
    const valid = saved.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && item.name.trim()).map((item, index) => ({ ...item, color: item.color || DEFAULT_CATEGORIES.find(defaultItem => defaultItem.id === item.id)?.color || PALETTE[index % PALETTE.length].id }));
    return valid.length ? valid : DEFAULT_CATEGORIES.map(item => ({ ...item }));
  } catch { return DEFAULT_CATEGORIES.map(item => ({ ...item })); }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function localDayKey(date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }
function applyThemeColor(hex, persist = false) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) hex = DEFAULT_THEME_COLOR;
  const rgb = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16));
  const shade = factor => `#${rgb.map(value => Math.round(value * factor).toString(16).padStart(2, '0')).join('')}`;
  const tint = amount => `#${rgb.map(value => Math.round(value + (255 - value) * amount).toString(16).padStart(2, '0')).join('')}`;
  const luminance = rgb.map(value => { const c = value / 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }).reduce((sum, value, index) => sum + value * [.2126, .7152, .0722][index], 0);
  const root = document.documentElement;
  root.style.setProperty('--green', hex); root.style.setProperty('--green-dark', shade(.72)); root.style.setProperty('--green-foreground', luminance > .48 ? '#263229' : '#ffffff'); root.style.setProperty('--green-foreground-soft', luminance > .48 ? '#566158' : '#e2eee1');
  root.style.setProperty('--theme-fill', hex); root.style.setProperty('--theme-soft', tint(.88)); root.style.setProperty('--theme-pale', tint(.95));
  const picker = $('#theme-color'); if (picker) picker.value = hex;
  document.querySelectorAll('.theme-preset').forEach(button => {
    button.style.setProperty('--preset-color', button.dataset.themeColor);
    const selected = button.dataset.themeColor.toLowerCase() === hex.toLowerCase();
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', hex);
  if (persist) localStorage.setItem(THEME_COLOR_KEY, hex);
}
function dayOrdinal(day) { const [year, month, date] = day.split('-').map(Number); return Math.floor(Date.UTC(year, month - 1, date) / 86400000); }
const CAFE_RANKS = [
  { rank: 1, cups: 0, name: '見習いバリスタ' }, { rank: 2, cups: 5, name: '街角のバリスタ' },
  { rank: 3, cups: 15, name: '熟練バリスタ' }, { rank: 4, cups: 30, name: 'ロースター' },
  { rank: 5, cups: 50, name: 'グランドマスター' }
];
const CAFE_CUP_DESIGNS = {
  1: {
    label: 'バリスタの紙カップ',
    back: '<ellipse cx="50" cy="68" rx="28" ry="5" fill="#e8d8c5" />',
    body: '<path d="M25 26h50l-6 39c-2 7-36 7-38 0z" fill="#fffaf3" stroke="#9a7657" stroke-width="2" />',
    clip: '<path d="M29 30h42l-5 33c-2 5-30 5-32 0z" />',
    liquid: { x: 29, width: 42, bottom: 63, height: 32 },
    front: '<path d="M27 43h46l-2 12H29z" fill="#d8c1a1" opacity=".95" /><path d="M25 26h50l-2 6H27z" fill="#6b6259" /><ellipse cx="50" cy="25" rx="27" ry="4" fill="#776c60" /><path d="M44 47h12" stroke="#9a7657" stroke-width="2" stroke-linecap="round" />'
  },
  2: {
    label: '街角のマグカップ',
    back: '<path d="M72 32h8a9 9 0 0 1 0 18h-9" fill="none" stroke="#8d9b84" stroke-width="5" stroke-linecap="round" /><ellipse cx="49" cy="68" rx="34" ry="5" fill="#e8d8c5" />',
    body: '<path d="M18 27h58l-5 34c-2 8-45 8-47 0z" fill="#f1f4e9" stroke="#7e9277" stroke-width="2" />',
    clip: '<path d="M22 31h50l-4 29c-2 5-38 5-40 0z" />',
    liquid: { x: 22, width: 50, bottom: 60, height: 28 },
    front: '<path d="M21 27h52" stroke="#7e9277" stroke-width="3" stroke-linecap="round" /><path d="M27 49h40" stroke="#b8c8ad" stroke-width="2" /><circle cx="47" cy="43" r="3" fill="#7e9277" />'
  },
  3: {
    label: 'ラテアート用のカップ',
    back: '<path d="M72 33h6a8 8 0 0 1 0 16h-8" fill="none" stroke="#b88762" stroke-width="4" stroke-linecap="round" /><ellipse cx="49" cy="68" rx="36" ry="6" fill="#efe0ce" stroke="#b88762" stroke-width="1.5" />',
    body: '<path d="M16 27h66c-2 18-8 32-17 37-10 6-24 6-34 0-9-5-13-19-15-37z" fill="#fff8ef" stroke="#b88762" stroke-width="2" />',
    clip: '<path d="M20 31h58c-2 15-7 26-14 30-8 5-21 5-29 0-8-4-13-15-15-30z" />',
    liquid: { x: 20, width: 58, bottom: 61, height: 30 },
    front: '<ellipse cx="49" cy="28" rx="33" ry="4" fill="#f4e4d0" stroke="#b88762" stroke-width="1.5" /><path d="M42 34c-9 8 1 14 7 18 6-4 16-10 7-18-4-3-7 0-7 3 0-3-3-6-7-3z" fill="#f8f1e7" opacity=".85" />'
  },
  4: {
    label: 'ロースターのテイスティングカップ',
    back: '<ellipse cx="50" cy="67" rx="28" ry="5" fill="#d1c1a9" />',
    body: '<path d="M27 25h46l-4 39c-2 6-36 6-38 0z" fill="#d8c9ad" stroke="#675a48" stroke-width="2.5" />',
    clip: '<path d="M31 30h38l-3 33c-2 4-30 4-32 0z" />',
    liquid: { x: 31, width: 38, bottom: 63, height: 31 },
    front: '<path d="M27 25h46" stroke="#675a48" stroke-width="3" stroke-linecap="round" /><path d="M66 38h5M65 46h6M64 54h6" stroke="#8e7b61" stroke-width="1.5" stroke-linecap="round" /><path d="M34 58h32" stroke="#b39c79" stroke-width="2" />'
  },
  5: {
    label: 'グランドマスターの記念カップ',
    back: '<path d="M29 33h-7a8 8 0 0 0 0 16h10M71 33h7a8 8 0 0 1 0 16h-10" fill="none" stroke="#b28a42" stroke-width="4" stroke-linecap="round" /><ellipse cx="50" cy="69" rx="30" ry="5" fill="#e3cf9e" />',
    body: '<path d="M25 27h50l-5 30c-3 10-37 10-40 0z" fill="#fff3ce" stroke="#b28a42" stroke-width="2.5" />',
    clip: '<path d="M29 31h42l-4 25c-2 7-32 7-34 0z" />',
    liquid: { x: 29, width: 42, bottom: 57, height: 25 },
    front: '<ellipse cx="50" cy="28" rx="28" ry="4" fill="#f5e4b6" stroke="#b28a42" stroke-width="1.5" /><path d="M31 52h38" stroke="#d4b45f" stroke-width="2" /><path d="M45 62h10v5H45zM39 68h22v3H39z" fill="#b28a42" /><path d="m50 34 2 4 4 .5-3 3 .7 4.5-3.7-2-3.7 2 .7-4.5-3-3 4-.5z" fill="#cfad51" />'
  }
};
function initializeCoffeeProgress() {
  if (Number.isInteger(state.coffee.totalBeans) && state.coffee.totalBeans >= 0) return;
  const earned = new Set();
  state.history.filter(item => item.status === 'completed').forEach(item => earned.add(item.recordId || `${item.day}:${item.type}:${item.taskId || item.title}`));
  state.tasks.filter(task => task.done).forEach(task => earned.add(`${today()}:task:${task.id}`));
  const checks = state.routineChecks[today()] || {};
  state.routines.filter(item => routineDueOn(item, today()) && checks[item.id]).forEach(item => earned.add(`${today()}:routine:${item.id}`));
  state.coffee = { totalBeans: earned.size };
  save(COFFEE_PROGRESS_KEY, state.coffee);
}
function changeCoffeeBeans(amount) {
  const previousCups = Math.floor((Number(state.coffee.totalBeans) || 0) / 3);
  state.coffee.totalBeans = Math.max(0, (Number(state.coffee.totalBeans) || 0) + amount);
  save(COFFEE_PROGRESS_KEY, state.coffee);
  const newCups = Math.floor(state.coffee.totalBeans / 3);
  if (newCups > previousCups) {
    const cup = $('#coffee-cup-art'); cup.classList.remove('brewed'); void cup.offsetWidth; cup.classList.add('brewed');
    window.setTimeout(() => cup.classList.remove('brewed'), 1000);
  }
}
function renderCoffeeProgress() {
  const totalBeans = Math.max(0, Number(state.coffee.totalBeans) || 0), cups = Math.floor(totalBeans / 3), beans = totalBeans % 3;
  const current = [...CAFE_RANKS].reverse().find(item => cups >= item.cups) || CAFE_RANKS[0];
  const next = CAFE_RANKS.find(item => item.rank === current.rank + 1);
  $('#coffee-rank').textContent = `ランク${current.rank} ${current.name}`; $('#coffee-cups').textContent = cups;
  $('#coffee-bean-count').textContent = `豆 ${beans} / 3`; $('#coffee-cup-next').textContent = `あと${3 - beans}タスクで1杯`;
  document.querySelectorAll('.coffee-beans i').forEach((bean, index) => bean.classList.toggle('earned', index < beans));
  renderRankCupIcons(current.rank, cups - current.cups);
  const art = $('#coffee-cup-art'), design = CAFE_CUP_DESIGNS[current.rank];
  if (art.dataset.rank !== String(current.rank)) {
    art.innerHTML = `<path class="coffee-steam steam-one" d="M39 18c-5-5 5-7 0-13" /><path class="coffee-steam steam-two" d="M52 17c-5-5 5-7 0-13" /><path class="coffee-steam steam-three" d="M65 18c-5-5 5-7 0-13" />${design.back}${design.body}<defs><clipPath id="coffee-cup-clip">${design.clip}</clipPath></defs><rect id="coffee-liquid" x="${design.liquid.x}" y="${design.liquid.bottom}" width="${design.liquid.width}" height="0" fill="#9a603b" clip-path="url(#coffee-cup-clip)" />${design.front}`;
    art.dataset.rank = String(current.rank);
  }
  const liquid = $('#coffee-liquid'), liquidHeight = design.liquid.height * beans / 3;
  liquid.setAttribute('y', String(design.liquid.bottom - liquidHeight)); liquid.setAttribute('height', String(liquidHeight));
  art.setAttribute('aria-label', `${design.label}。コーヒー豆 ${beans} / 3、累計 ${cups} 杯`);
  const progress = next ? (totalBeans - current.cups * 3) / ((next.cups - current.cups) * 3) : 1;
  $('#coffee-rank-fill').style.width = `${Math.min(100, Math.max(0, progress * 100))}%`;
  $('#coffee-rank-next').textContent = next ? `次のランクまであと${next.cups - cups}杯` : '最高ランク到達！';
}
function renderRankCupIcons(rank, count) {
  const container = $('#coffee-rank-cup-icons'), cupCount = Math.max(0, count), key = `${rank}:${cupCount}`;
  $('#coffee-rank-cup-count').textContent = `${cupCount}杯`;
  container.setAttribute('aria-label', `ランク${rank}で作ったコーヒー ${cupCount} 杯`);
  if (container.dataset.rank && container.dataset.rank !== String(rank)) {
    container.replaceChildren();
    container.dataset.renderKey = '';
  }
  container.dataset.rank = String(rank);
  if (cupCount === 0) {
    container.replaceChildren();
    container.dataset.renderKey = key;
    return;
  }
  if (container.dataset.renderKey === key) return;
  container.replaceChildren();
  const design = CAFE_CUP_DESIGNS[rank], fragment = document.createDocumentFragment();
  for (let index = 0; index < cupCount; index++) {
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), clipId = `rank-${rank}-cup-${index}-clip`;
    icon.setAttribute('viewBox', '0 0 100 82'); icon.setAttribute('role', 'listitem'); icon.setAttribute('aria-label', `${design.label} ${index + 1}杯目`); icon.classList.add('coffee-made-cup');
    const liquid = design.liquid;
    icon.innerHTML = `<defs><clipPath id="${clipId}">${design.clip}</clipPath></defs>${design.back}${design.body}<rect x="${liquid.x}" y="${liquid.bottom - liquid.height}" width="${liquid.width}" height="${liquid.height}" fill="#9a603b" clip-path="url(#${clipId})" />${design.front}`;
    fragment.append(icon);
  }
  container.append(fragment); container.dataset.renderKey = key;
}
function routineDueOn(routine, day) {
  const start = routine.startDate || today();
  if (day < start) return false;
  if (routine.frequency === 'weekly') return (dayOrdinal(day) - dayOrdinal(start)) % 7 === 0;
  if (routine.frequency === 'monthly') {
    const [year, month, date] = start.split('-').map(Number), [checkYear, checkMonth] = day.split('-').map(Number);
    if ((checkYear - year) * 12 + checkMonth - month < 0) return false;
    const dueDate = Math.min(date, new Date(checkYear, checkMonth, 0).getDate());
    return Number(day.slice(-2)) === dueDate;
  }
  if (routine.frequency === 'custom') return (dayOrdinal(day) - dayOrdinal(start)) % Math.max(1, Number(routine.intervalDays) || 1) === 0;
  return true;
}
function routineFrequencyLabel(routine) {
  if (routine.frequency === 'weekly') return '1週間ごと';
  if (routine.frequency === 'monthly') return '1か月ごと';
  if (routine.frequency === 'custom') return `${routine.intervalDays || 1}日ごと`;
  return '毎日';
}
function categoryName(id) { return state.categories.find(item => item.id === id)?.name || '未分類'; }
function paletteColor(id) { return PALETTE.find(color => color.id === id) || PALETTE.find(color => color.id === 'sage'); }
function colorize(element, id) { const color = paletteColor(id); element.style.backgroundColor = color.bg; element.style.color = color.text; }
function renderColorPicker(selector, selected, onSelect) {
  const picker = $(selector); picker.replaceChildren();
  PALETTE.forEach(color => {
    if (color.id === 'rose' || color.id === 'coral') {
      const heading = document.createElement('span'); heading.className = 'color-tone-label'; heading.setAttribute('aria-hidden', 'true'); heading.textContent = color.tone === 'light' ? '薄め' : '濃いめ'; picker.append(heading);
    }
    const button = document.createElement('button'); button.type = 'button'; button.className = 'color-swatch'; button.setAttribute('role', 'radio');
    button.setAttribute('aria-label', color.label); button.setAttribute('aria-checked', String(color.id === selected)); button.title = color.label;
    button.style.backgroundColor = color.bg; button.style.setProperty('--swatch-outline', color.text);
    if (color.id === selected) { button.classList.add('selected'); button.textContent = '✓'; }
    button.addEventListener('click', () => onSelect(color.id)); picker.append(button);
  });
}
function renderColorPickers() {
  renderColorPicker('#category-color-picker', state.categoryColor, color => { state.categoryColor = color; renderColorPickers(); });
  renderColorPicker('#routine-color-picker', state.routineColor, color => { state.routineColor = color; renderColorPickers(); });
}
function makeId() { return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
function addRecord({ id, title, category, color = '', dueDate = '', status, type = 'task', day = today() }) {
  const recordId = `${day}:${type}:${id}`;
  state.history = state.history.filter(item => item.recordId !== recordId);
  const categoryColor = color || state.categories.find(item => item.id === category)?.color || '';
  state.history.unshift({ recordId, taskId: id, title, dueDate, categoryName: type === 'routine' ? 'ルーティン' : categoryName(category), color: categoryColor, status, type, day, archivedAt: new Date().toISOString() });
  save(HISTORY_STORAGE_KEY, state.history);
}
function removeRecord(id, type = 'task', day = today()) {
  state.history = state.history.filter(item => item.recordId !== `${day}:${type}:${id}`);
  save(HISTORY_STORAGE_KEY, state.history);
}
function dayCounts(day) {
  const tasks = state.tasks;
  const routines = state.routines.filter(item => routineDueOn(item, day));
  const checks = state.routineChecks[day] || {};
  return { total: tasks.length + routines.length, completed: tasks.filter(item => item.done).length + routines.filter(item => checks[item.id]).length };
}
function rolloverIfNeeded() {
  const currentDay = today();
  let previousDay = localStorage.getItem(ACTIVE_DAY_KEY);
  if (!previousDay) { localStorage.setItem(ACTIVE_DAY_KEY, currentDay); return; }
  if (previousDay >= currentDay) return;
  const counts = dayCounts(previousDay);
  state.dailyStats[previousDay] = counts;
  state.tasks.forEach(task => addRecord({ ...task, status: task.done ? 'completed' : 'unfinished', day: previousDay }));
  const checks = state.routineChecks[previousDay] || {};
  state.routines.filter(item => routineDueOn(item, previousDay)).forEach(routine => addRecord({ id: routine.id, title: routine.title, color: routine.color, status: checks[routine.id] ? 'completed' : 'unfinished', type: 'routine', day: previousDay }));
  state.tasks = [];
  state.routineChecks[currentDay] ||= {};
  localStorage.setItem(ACTIVE_DAY_KEY, currentDay);
  save(STORAGE_KEY, state.tasks); save(HISTORY_STORAGE_KEY, state.history);
  save(DAILY_STATS_KEY, state.dailyStats); save(ROUTINE_CHECKS_KEY, state.routineChecks);
}
function clearLiveCompletionRecords() {
  const taskIds = new Set(state.tasks.map(item => item.id));
  const routineIds = new Set(state.routines.map(item => item.id));
  const before = state.history.length;
  state.history = state.history.filter(item => !(item.day === today() && item.status === 'completed' && (item.type === 'routine' ? routineIds.has(item.taskId) : taskIds.has(item.taskId))));
  if (state.history.length !== before) save(HISTORY_STORAGE_KEY, state.history);
}
function persistAndRender() { save(STORAGE_KEY, state.tasks); render(); }

function renderCategoryControls() {
  renderColorPickers();
  const taskSelect = $('#task-category'), filterSelect = $('#category-filter');
  const taskValue = taskSelect.value, filterValue = state.categoryFilter;
  taskSelect.replaceChildren(); filterSelect.replaceChildren();
  const placeholder = new Option('カテゴリを選択', ''); placeholder.disabled = true; taskSelect.add(placeholder);
  filterSelect.add(new Option('すべてのカテゴリ', 'all')); filterSelect.add(new Option('未分類', ''));
  state.categories.forEach(category => { taskSelect.add(new Option(category.name, category.id)); filterSelect.add(new Option(category.name, category.id)); });
  taskSelect.value = state.categories.some(item => item.id === taskValue) ? taskValue : '';
  filterSelect.value = filterValue === 'all' || filterValue === '' || state.categories.some(item => item.id === filterValue) ? filterValue : 'all';
  state.categoryFilter = filterSelect.value;
  const list = $('#category-list'); list.replaceChildren();
  state.categories.forEach(category => {
    const row = document.createElement('li'), name = document.createElement('span'), remove = document.createElement('button');
    name.className = 'category-tag'; name.textContent = category.name; colorize(name, category.color); remove.type = 'button'; remove.className = 'category-remove'; remove.textContent = '削除';
    remove.setAttribute('aria-label', `${category.name}カテゴリを削除`); remove.addEventListener('click', () => removeCategory(category.id));
    row.append(name, remove); list.append(row);
  });
}
function renderRoutines() {
  const list = $('#routine-list'); list.replaceChildren();
  state.routines.forEach(routine => {
    const row = document.createElement('li'), dot = document.createElement('span'), info = document.createElement('span'), name = document.createElement('span'), frequency = document.createElement('small'), remove = document.createElement('button');
    dot.className = 'color-dot'; colorize(dot, routine.color); info.className = 'routine-manager-info'; name.className = 'routine-manager-name'; frequency.className = 'routine-frequency'; name.textContent = routine.title; frequency.textContent = routineFrequencyLabel(routine); info.append(name, frequency); remove.type = 'button'; remove.className = 'category-remove'; remove.textContent = '削除';
    remove.setAttribute('aria-label', `${routine.title}を削除`); remove.addEventListener('click', () => deleteRoutine(routine.id));
    row.append(dot, info, remove); list.append(row);
  });
}
function addCategory(name, color) {
  const clean = name.trim();
  if (!clean || state.categories.some(item => item.name.toLocaleLowerCase() === clean.toLocaleLowerCase())) return false;
  const id = makeId(); state.categories.push({ id, name: clean, color }); save(CATEGORY_STORAGE_KEY, state.categories); render(); $('#task-category').value = id; return true;
}
function removeCategory(id) {
  const category = state.categories.find(item => item.id === id);
  if (!category || !window.confirm(`「${category.name}」を削除しますか？このカテゴリのタスクは未分類になります。`)) return;
  state.categories = state.categories.filter(item => item.id !== id);
  state.tasks = state.tasks.map(task => task.category === id ? { ...task, category: '' } : task);
  if (state.categoryFilter === id) state.categoryFilter = 'all';
  save(CATEGORY_STORAGE_KEY, state.categories); persistAndRender();
}
function dateLabel(value) {
  if (!value) return '';
  const target = new Date(`${value}T00:00:00`), base = new Date(); base.setHours(0, 0, 0, 0);
  const tomorrow = new Date(base); tomorrow.setDate(tomorrow.getDate() + 1);
  if (+target === +base) return '今日まで'; if (+target === +tomorrow) return '明日まで';
  return `${target.getMonth() + 1}月${target.getDate()}日まで`;
}
function makeTaskRow({ id, title, done, category, dueDate, routine = false }) {
  const item = document.createElement('li'); item.className = `task-item${done ? ' done' : ''}${routine ? ' routine-task' : ''}`;
  const fillColor = paletteColor(routine ? state.routines.find(entry => entry.id === id)?.color : state.categories.find(entry => entry.id === category)?.color);
  item.style.backgroundColor = fillColor.bg; item.style.borderColor = fillColor.text; item.style.color = fillColor.text;
  const check = document.createElement('button'); check.className = 'check-button'; check.type = 'button'; check.setAttribute('aria-label', done ? '未完了に戻す' : '完了にする'); check.innerHTML = done ? '<span>✓</span>' : '';
  check.addEventListener('click', () => routine ? toggleRoutine(id) : updateTask(id, { done: !done }));
  const content = document.createElement('div'), taskTitle = document.createElement('div'); taskTitle.className = 'task-title'; taskTitle.style.color = fillColor.text; taskTitle.textContent = title; content.append(taskTitle);
  const tag = document.createElement('span'); tag.className = 'category-tag'; tag.textContent = routine ? 'ルーティン' : categoryName(category); colorize(tag, routine ? state.routines.find(item => item.id === id)?.color : state.categories.find(item => item.id === category)?.color); content.append(tag);
  if (!routine && dueDate) { const meta = document.createElement('div'); meta.className = 'task-meta'; if (!done && dueDate < today()) meta.classList.add('overdue'); meta.style.color = meta.classList.contains('overdue') ? '#9A4937' : fillColor.text; meta.textContent = `◷ ${dateLabel(dueDate)}`; content.append(meta); }
  const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete-button'; remove.style.color = fillColor.text; remove.setAttribute('aria-label', routine ? 'ルーティンを削除' : 'タスクを削除'); remove.textContent = '×';
  remove.addEventListener('click', () => routine ? deleteRoutine(id) : deleteTask(id)); item.append(check, content, remove); return item;
}
function render() {
  renderCategoryControls(); renderRoutines();
  const list = $('#task-list'), checks = state.routineChecks[today()] || {};
  const dueRoutines = state.routines.filter(item => routineDueOn(item, today()));
  const completed = state.tasks.filter(task => task.done).length + dueRoutines.filter(item => checks[item.id]).length;
  const total = state.tasks.length + dueRoutines.length, active = total - completed;
  const visibleTasks = state.tasks.filter(task => (state.filter === 'all' || (state.filter === 'active' ? !task.done : task.done)) && (state.categoryFilter === 'all' || (task.category || '') === state.categoryFilter));
  const visibleRoutines = dueRoutines.filter(item => state.filter === 'all' || (state.filter === 'active' ? !checks[item.id] : checks[item.id]));
  $('#task-total').textContent = total; $('#count-all').textContent = total; $('#count-active').textContent = active; $('#count-completed').textContent = completed;
  $('#progress-count').textContent = `${completed} / ${total} 完了`; $('#progress-fill').style.width = `${total ? completed / total * 100 : 0}%`;
  $('#progress-message').textContent = total === 0 ? 'まずは、今日やることをひとつ書いてみましょう。' : active === 0 ? 'すべて完了！今日もおつかれさまでした。' : 'ひとつずつ進めていきましょう。';
  renderCoffeeProgress();
  $('#clear-completed').hidden = completed === 0;
  document.querySelectorAll('.filter').forEach(button => { const selected = button.dataset.filter === state.filter; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  list.replaceChildren(); visibleRoutines.forEach(routine => list.append(makeTaskRow({ id: routine.id, title: routine.title, done: !!checks[routine.id], routine: true })));
  visibleTasks.forEach(task => list.append(makeTaskRow({ ...task })));
  const empty = visibleRoutines.length + visibleTasks.length === 0; $('#empty-state').hidden = !empty;
  const hasFilters = state.filter !== 'all' || state.categoryFilter !== 'all';
  $('#empty-title').textContent = total && hasFilters ? 'タスクはありません' : 'リストはまだ空です'; $('#empty-copy').textContent = total && hasFilters ? '別の絞り込みを選んでみましょう。' : '思いついたことを追加してみましょう。';
  renderHistory();
}
function renderHistory() {
  const container = $('#history-list'); $('#history-count').textContent = `${state.history.length}件`; $('#history-empty').hidden = state.history.length > 0; container.replaceChildren();
  document.querySelectorAll('.history-period-tab').forEach(button => { const selected = button.dataset.historyView === state.historyView; button.classList.toggle('active', selected); button.setAttribute('aria-pressed', String(selected)); });
  const anchor = state.historyAnchor, year = anchor.getFullYear(), month = anchor.getMonth();
  const start = state.historyView === 'week' ? new Date(year, month, anchor.getDate() - 6) : state.historyView === 'month' ? new Date(year, month, 1) : new Date(year, 0, 1);
  const end = state.historyView === 'week' ? new Date(year, month, anchor.getDate()) : state.historyView === 'month' ? new Date(year, month + 1, 0) : new Date(year, 11, 31);
  $('#history-period-label').textContent = state.historyView === 'week' ? `${localDayKey(start).slice(5).replace('-', '/')} 〜 ${localDayKey(end).slice(5).replace('-', '/')}` : state.historyView === 'month' ? `${year}年${month + 1}月` : `${year}年`;
  const next = $('#history-next'); next.disabled = state.historyView === 'week' ? localDayKey(end) >= today() : state.historyView === 'month' ? year === new Date().getFullYear() && month === new Date().getMonth() : year >= new Date().getFullYear();
  renderHistoryCalendar();
  let records = [...state.history];
  if (state.selectedHistoryDay) records = records.filter(item => (item.day || localDayKey(new Date(item.archivedAt || Date.now()))) === state.selectedHistoryDay);
  else if (state.historyView === 'month') records = records.filter(item => (item.day || '').startsWith(`${year}-${String(month + 1).padStart(2, '0')}`));
  else if (state.historyView === 'year') records = records.filter(item => (item.day || '').startsWith(`${year}-`));
  else records = records.filter(item => { const day = item.day || localDayKey(new Date(item.archivedAt || Date.now())); return day >= localDayKey(start) && day <= localDayKey(end); });
  const selection = $('#history-selection'); selection.replaceChildren();
  if (state.selectedHistoryDay) { const row = document.createElement('div'); row.className = 'history-selection-heading'; const title = document.createElement('strong'); title.textContent = `${state.selectedHistoryDay.replaceAll('-', '/')} の記録`; const back = document.createElement('button'); back.type = 'button'; back.textContent = '一覧に戻る'; back.addEventListener('click', () => { state.selectedHistoryDay = ''; renderHistory(); }); row.append(title, back); selection.append(row); }
  if (!state.history.length) $('#history-empty').hidden = false;
  else if (!records.length) { $('#history-empty').hidden = true; const empty = document.createElement('p'); empty.className = 'history-period-empty'; empty.textContent = state.selectedHistoryDay ? 'この日の記録はありません。' : 'この期間の記録はありません。'; container.append(empty); }
  const groups = new Map();
  records.sort((a, b) => (b.day || b.archivedAt || '').localeCompare(a.day || a.archivedAt || '')).forEach(item => { const day = item.day || localDayKey(new Date(item.archivedAt || Date.now())); if (!groups.has(day)) groups.set(day, []); groups.get(day).push(item); });
  groups.forEach((items, day) => {
    const group = document.createElement('details'); group.className = 'history-day'; if (state.selectedHistoryDay === day) group.open = true; const summary = document.createElement('summary');
    summary.textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(new Date(`${day}T00:00:00`));
    const list = document.createElement('ul'); list.className = 'history-task-list';
    items.forEach(item => { const row = document.createElement('li'); row.className = `history-task${item.status === 'completed' ? ' history-task-done' : ''}`; const title = document.createElement('span'); title.className = 'history-task-title'; title.textContent = item.title; const details = document.createElement('span'); details.className = 'history-task-details'; const category = document.createElement('span'); category.className = 'history-category'; category.textContent = item.categoryName || (item.type === 'routine' ? 'ルーティン' : '未分類'); if (item.color) colorize(category, item.color); const status = document.createElement('span'); status.className = 'history-task-status'; status.textContent = item.status === 'completed' ? '完了' : item.status === 'deleted' ? '削除' : '未完了'; details.append(category, status); row.append(title, details); list.append(row); });
    group.append(summary, list); container.append(group);
  });
  if (state.selectedHistoryDay) container.querySelector('.history-day[open]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  renderHistoryEditor();
}
function defaultHistoryEditDate() {
  if (state.selectedHistoryDay) return state.selectedHistoryDay;
  const anchor = state.historyAnchor, year = anchor.getFullYear(), month = anchor.getMonth(), current = new Date();
  if (state.historyView === 'week') return localDayKey(anchor);
  if (state.historyView === 'month') return year === current.getFullYear() && month === current.getMonth() ? today() : localDayKey(new Date(year, month, 1));
  return year === current.getFullYear() ? today() : localDayKey(new Date(year, 0, 1));
}
function adjustHistoryStats(day, totalDelta, completedDelta) {
  if (!state.dailyStats[day] && day !== today()) return;
  const current = state.historyStatsAdjustments[day] || { total: 0, completed: 0 };
  current.total += totalDelta; current.completed += completedDelta;
  if (!current.total && !current.completed) delete state.historyStatsAdjustments[day];
  else state.historyStatsAdjustments[day] = current;
  save(HISTORY_STATS_ADJUSTMENTS_KEY, state.historyStatsAdjustments);
}
function renderHistoryEditor() {
  const editor = $('#history-editor'); if (editor.hidden) return;
  const date = $('#history-edit-date').value;
  const categorySelect = $('#history-item-category'), selectedCategory = categorySelect.value;
  categorySelect.replaceChildren(new Option('未分類', ''));
  state.categories.forEach(category => categorySelect.add(new Option(category.name, category.id)));
  categorySelect.value = state.categories.some(item => item.id === selectedCategory) ? selectedCategory : '';
  const list = $('#history-delete-list'); list.replaceChildren();
  const records = state.history.filter(item => (item.day || localDayKey(new Date(item.archivedAt || Date.now()))) === date);
  if (!records.length) { const empty = document.createElement('li'); empty.className = 'history-delete-empty'; empty.textContent = 'この日の記録はありません。'; list.append(empty); return; }
  records.forEach(item => {
    const row = document.createElement('li'), title = document.createElement('span'), meta = document.createElement('small'), remove = document.createElement('button');
    title.className = 'history-delete-title'; title.textContent = item.title;
    meta.textContent = `${item.categoryName || '未分類'}・${item.status === 'completed' ? '完了' : item.status === 'deleted' ? '削除' : '未完了'}`;
    const info = document.createElement('span'); info.className = 'history-delete-info'; info.append(title, meta);
    remove.type = 'button'; remove.className = 'history-delete-button'; remove.textContent = '削除';
    remove.setAttribute('aria-label', `「${item.title}」の記録を削除`); remove.addEventListener('click', () => deleteHistoryRecord(item));
    row.append(info, remove); list.append(row);
  });
}
function deleteHistoryRecord(record) {
  if (!window.confirm(`「${record.title}」の記録を削除しますか？`)) return;
  state.history = state.history.filter(item => item.recordId !== record.recordId);
  save(HISTORY_STORAGE_KEY, state.history);
  const day = record.day || localDayKey(new Date(record.archivedAt || Date.now()));
  if (record.status !== 'deleted') adjustHistoryStats(day, -1, record.status === 'completed' ? -1 : 0);
  renderHistory();
}
function statsForDay(day) {
  if (state.dailyStats[day] || day === today()) {
    const stats = state.dailyStats[day] || dayCounts(day), adjustment = state.historyStatsAdjustments[day] || { total: 0, completed: 0 };
    const total = Math.max(0, stats.total + adjustment.total), completed = Math.max(0, Math.min(total, stats.completed + adjustment.completed));
    return { total, completed, unfinished: total - completed };
  }
  const items = state.history.filter(item => (item.day || '') === day);
  if (!items.length) return { total: 0, completed: 0, unfinished: 0 };
  const unique = new Map(items.map(item => [item.recordId || `${item.type}:${item.taskId || item.title}`, item]));
  const values = [...unique.values()].filter(item => item.status !== 'deleted');
  return { total: values.length, completed: values.filter(item => item.status === 'completed').length, unfinished: values.filter(item => item.status === 'unfinished').length };
}
function renderHistoryCalendar() {
  const chart = $('#history-chart'); chart.replaceChildren(); chart.className = 'history-chart';
  const anchor = state.historyAnchor, year = anchor.getFullYear(), month = anchor.getMonth();
  if (state.historyView === 'week') { renderChart(); return; }
  if (state.historyView === 'month') {
    chart.classList.add('month-calendar');
    ['日','月','火','水','木','金','土'].forEach(day => { const label = document.createElement('span'); label.className = 'calendar-weekday'; label.textContent = day; chart.append(label); });
    const first = new Date(year, month, 1), length = new Date(year, month + 1, 0).getDate();
    for (let blank = 0; blank < first.getDay(); blank++) { const spacer = document.createElement('span'); spacer.className = 'calendar-spacer'; chart.append(spacer); }
    for (let number = 1; number <= length; number++) {
      const key = localDayKey(new Date(year, month, number)), stats = statsForDay(key), future = key > today();
      const cell = document.createElement('button'); cell.type = 'button'; cell.className = `calendar-day${future ? ' future' : ''}${state.selectedHistoryDay === key ? ' selected' : ''}`;
      const rate = stats.total ? stats.completed / stats.total : 0; cell.style.setProperty('--completion-fill', `${rate * 100}%`);
      const dateNum = document.createElement('span'); dateNum.textContent = String(number); const count = document.createElement('small'); count.textContent = future || !stats.total ? '' : `✓${stats.completed} 未${stats.unfinished}`; cell.append(dateNum, count);
      cell.setAttribute('aria-label', `${key}、${stats.total ? `完了${stats.completed}件、未完了${stats.unfinished}件` : '記録なし'}`); cell.disabled = future; cell.addEventListener('click', () => { state.selectedHistoryDay = key; if (!$('#history-editor').hidden) $('#history-edit-date').value = key; renderHistory(); }); chart.append(cell);
    }
    return;
  }
  chart.classList.add('year-overview');
  for (let index = 0; index < 12; index++) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'year-month';
    const title = document.createElement('strong'); title.textContent = `${index + 1}月`; const days = new Date(year, index + 1, 0).getDate(); let total = 0, completed = 0;
    for (let d = 1; d <= days; d++) { const key = localDayKey(new Date(year, index, d)); if (key <= today()) { const stats = statsForDay(key); total += stats.total; completed += stats.completed; } }
    const percent = document.createElement('span'); percent.className = 'year-month-percent'; percent.textContent = total ? `${Math.round(completed / total * 100)}%` : '—';
    const heading = document.createElement('span'); heading.className = 'year-month-heading'; heading.append(title, percent);
    const metric = document.createElement('span'); metric.textContent = total ? `${completed} / ${total} 完了` : '記録なし';
    const track = document.createElement('span'); track.className = 'year-month-track'; const fill = document.createElement('i'); fill.style.width = `${total ? completed / total * 100 : 0}%`; track.append(fill); button.append(heading, metric, track);
    button.disabled = year > new Date().getFullYear() || (year === new Date().getFullYear() && index > new Date().getMonth());
    button.addEventListener('click', () => { state.historyView = 'month'; state.historyAnchor = new Date(year, index, 1); state.selectedHistoryDay = ''; renderHistory(); }); chart.append(button);
  }
}
function renderChart() {
  const chart = $('#history-chart'); chart.replaceChildren();
  const days = []; for (let offset = 6; offset >= 0; offset--) { const date = new Date(state.historyAnchor); date.setDate(date.getDate() - offset); const key = localDayKey(date); days.push({ key, date, ...statsForDay(key) }); }
  days.forEach(item => { const column = document.createElement('div'); column.className = 'chart-day'; const value = document.createElement('span'); value.className = 'chart-value'; value.textContent = `${item.completed}/${item.total}`; const bar = document.createElement('div'); bar.className = 'chart-bar'; const fill = document.createElement('span'); fill.style.height = `${item.total ? Math.max(6, item.completed / item.total * 100) : 0}%`; bar.append(fill); const label = document.createElement('span'); label.className = 'chart-label'; label.textContent = `${item.date.getMonth() + 1}/${item.date.getDate()}`; column.append(value, bar, label); chart.append(column); });
}
document.querySelectorAll('.history-period-tab').forEach(button => button.addEventListener('click', () => { state.historyView = button.dataset.historyView; state.historyAnchor = new Date(); state.selectedHistoryDay = ''; renderHistory(); }));
$('#history-editor-toggle').addEventListener('click', event => {
  const editor = $('#history-editor'), opening = editor.hidden;
  editor.hidden = !opening; event.currentTarget.setAttribute('aria-expanded', String(opening));
  if (opening && !$('#history-edit-date').value) $('#history-edit-date').value = defaultHistoryEditDate();
  renderHistoryEditor();
});
$('#history-edit-date').addEventListener('change', renderHistoryEditor);
document.querySelectorAll('.history-editor-tab').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.history-editor-tab').forEach(item => { const selected = item === tab; item.classList.toggle('active', selected); item.setAttribute('aria-selected', String(selected)); });
  $('#history-add-panel').hidden = tab.id !== 'history-add-tab';
  $('#history-delete-panel').hidden = tab.id !== 'history-delete-tab';
}));
$('#history-add-panel').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('#history-item-title').value.trim(), day = $('#history-edit-date').value, category = $('#history-item-category').value, status = $('#history-item-status').value;
  if (!title || !day) return;
  addRecord({ id: makeId(), title, category, status, day });
  adjustHistoryStats(day, 1, status === 'completed' ? 1 : 0);
  const [year, month, date] = day.split('-').map(Number); state.historyAnchor = new Date(year, month - 1, date); state.selectedHistoryDay = day;
  $('#history-item-title').value = ''; $('#history-item-title').focus();
  renderHistory();
});
$('#history-prev').addEventListener('click', () => { const date = state.historyAnchor; if (state.historyView === 'week') date.setDate(date.getDate() - 7); else if (state.historyView === 'month') { date.setDate(1); date.setMonth(date.getMonth() - 1); } else date.setFullYear(date.getFullYear() - 1); state.selectedHistoryDay = ''; renderHistory(); });
$('#history-next').addEventListener('click', () => { const date = state.historyAnchor; if (state.historyView === 'week') date.setDate(date.getDate() + 7); else if (state.historyView === 'month') { date.setDate(1); date.setMonth(date.getMonth() + 1); } else date.setFullYear(date.getFullYear() + 1); if (date > new Date()) state.historyAnchor = new Date(); state.selectedHistoryDay = ''; renderHistory(); });
function renderDailyQuote() {
  const firstDay = dayOrdinal('2026-01-01');
  const offset = dayOrdinal(today()) - firstDay;
  const index = ((offset % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
  const quote = DAILY_QUOTES[index];
  $('#daily-quote').textContent = quote.text;
  $('#quote-author').textContent = `— ${quote.by}`;
}
function updateTask(id, changes) {
  state.tasks = state.tasks.map(task => task.id === id ? { ...task, ...changes } : task); const task = state.tasks.find(item => item.id === id);
  if (changes.done === true && task?.done) changeCoffeeBeans(1);
  if (changes.done === false && task) changeCoffeeBeans(-1);
  if (changes.done === false) removeRecord(id);
  persistAndRender();
}
function deleteTask(id) { const task = state.tasks.find(item => item.id === id); if (!task) return; addRecord({ ...task, status: task.done ? 'completed' : 'deleted' }); state.tasks = state.tasks.filter(item => item.id !== id); persistAndRender(); }
function toggleRoutine(id) { const day = today(); state.routineChecks[day] ||= {}; state.routineChecks[day][id] = !state.routineChecks[day][id]; changeCoffeeBeans(state.routineChecks[day][id] ? 1 : -1); if (!state.routineChecks[day][id]) removeRecord(id, 'routine', day); save(ROUTINE_CHECKS_KEY, state.routineChecks); render(); }
function deleteRoutine(id) {
  const routine = state.routines.find(item => item.id === id);
  if (!routine || !window.confirm(`「${routine.title}」をルーティンから削除しますか？`)) return;
  const day = today(), done = !!state.routineChecks[day]?.[id];
  addRecord({ id, title: routine.title, color: routine.color, status: done ? 'completed' : 'deleted', type: 'routine', day });
  state.routines = state.routines.filter(item => item.id !== id);
  save(ROUTINE_STORAGE_KEY, state.routines); render();
}

$('#task-form').addEventListener('submit', event => { event.preventDefault(); const title = $('#task-input').value.trim(), category = $('#task-category').value; if (!title || !category) return; state.tasks.unshift({ id: makeId(), title, dueDate: $('#task-date').value, category, done: false, createdAt: new Date().toISOString() }); $('#task-input').value = ''; $('#task-date').value = ''; state.filter = 'all'; persistAndRender(); $('#task-input').focus(); });
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { state.filter = button.dataset.filter; render(); }));
$('#category-filter').addEventListener('change', event => { state.categoryFilter = event.target.value; render(); });
$('#category-form').addEventListener('submit', event => { event.preventDefault(); const input = $('#category-name'), added = addCategory(input.value, state.categoryColor); if (added) input.value = ''; else { input.setCustomValidity('同じ名前のカテゴリがあるか、入力が空です。'); input.reportValidity(); } });
$('#category-name').addEventListener('input', event => event.target.setCustomValidity(''));
$('#routine-frequency').addEventListener('change', event => { const custom = event.target.value === 'custom'; $('#routine-interval-wrap').hidden = !custom; $('#routine-interval').required = custom; });
$('#routine-form').addEventListener('submit', event => { event.preventDefault(); const input = $('#routine-name'), title = input.value.trim(), frequency = $('#routine-frequency').value, intervalDays = Number($('#routine-interval').value); if (!title || state.routines.some(item => item.title.toLocaleLowerCase() === title.toLocaleLowerCase())) { input.setCustomValidity('同じ名前のルーティンがあるか、入力が空です。'); input.reportValidity(); return; } if (frequency === 'custom' && (!Number.isInteger(intervalDays) || intervalDays < 1 || intervalDays > 365)) { $('#routine-interval').setCustomValidity('1〜365日の範囲で入力してください。'); $('#routine-interval').reportValidity(); return; } input.setCustomValidity(''); $('#routine-interval').setCustomValidity(''); state.routines.push({ id: makeId(), title, frequency, color: state.routineColor, ...(frequency === 'custom' ? { intervalDays } : {}), startDate: today() }); save(ROUTINE_STORAGE_KEY, state.routines); input.value = ''; render(); });
$('#routine-name').addEventListener('input', event => event.target.setCustomValidity(''));
$('#routine-interval').addEventListener('input', event => event.target.setCustomValidity(''));
$('#clear-completed').addEventListener('click', () => { state.tasks = state.tasks.filter(task => !task.done); const day = today(), checks = state.routineChecks[day] || {}; state.routines.forEach(item => { if (checks[item.id]) { checks[item.id] = false; removeRecord(item.id, 'routine', day); } }); state.routineChecks[day] = checks; save(ROUTINE_CHECKS_KEY, state.routineChecks); persistAndRender(); });
document.querySelectorAll('.manager-tab').forEach(tab => tab.addEventListener('click', () => { document.querySelectorAll('.manager-tab').forEach(item => { const selected = item === tab; item.classList.toggle('active', selected); item.setAttribute('aria-selected', String(selected)); }); document.querySelectorAll('.manager-panel').forEach(panel => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); }); }));
$('#theme-color').addEventListener('input', event => applyThemeColor(event.target.value, true));
document.querySelectorAll('.theme-preset').forEach(button => button.addEventListener('click', () => applyThemeColor(button.dataset.themeColor, true)));
$('#theme-reset').addEventListener('click', () => applyThemeColor(DEFAULT_THEME_COLOR, true));

applyThemeColor(localStorage.getItem(THEME_COLOR_KEY) || DEFAULT_THEME_COLOR);
rolloverIfNeeded();
clearLiveCompletionRecords();
initializeCoffeeProgress();
const now = new Date(); $('#today-label').textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(now).toUpperCase(); renderDailyQuote();
render();
function checkDayChange() { if (localStorage.getItem(ACTIVE_DAY_KEY) !== today()) { rolloverIfNeeded(); render(); $('#today-label').textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(new Date()).toUpperCase(); renderDailyQuote(); } }
window.addEventListener('focus', checkDayChange); document.addEventListener('visibilitychange', () => { if (!document.hidden) checkDayChange(); }); setInterval(checkDayChange, 60000);
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(() => {});
