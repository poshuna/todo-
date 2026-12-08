const STORAGE_KEY = 'motto.tasks.v1';
const CATEGORY_STORAGE_KEY = 'motto.categories.v1';
const DEFAULT_CATEGORIES = [
  { id: 'work', name: '仕事' }, { id: 'study', name: '勉強' }, { id: 'home', name: '家事' },
  { id: 'shopping', name: '買い物' }, { id: 'other', name: 'その他' }
];
const state = { tasks: loadTasks(), categories: loadCategories(), filter: 'all', categoryFilter: 'all' };
const $ = (selector) => document.querySelector(selector);

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(task => task && typeof task.title === 'string') : [];
  } catch { return []; }
}

function loadCategories() {
  try {
    const saved = JSON.parse(localStorage.getItem(CATEGORY_STORAGE_KEY) || 'null');
    if (!Array.isArray(saved)) return DEFAULT_CATEGORIES.map(category => ({ ...category }));
    const categories = saved.filter(category => category && typeof category.id === 'string' && category.id && typeof category.name === 'string' && category.name.trim());
    return categories.length ? categories : DEFAULT_CATEGORIES.map(category => ({ ...category }));
  } catch { return DEFAULT_CATEGORIES.map(category => ({ ...category })); }
}

function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks)); }
function saveCategories() { localStorage.setItem(CATEGORY_STORAGE_KEY, JSON.stringify(state.categories)); }
function categoryName(id) { return state.categories.find(category => category.id === id)?.name || '未分類'; }
function renderCategoryControls() {
  const taskSelect = $('#task-category');
  const categorySelect = $('#category-filter');
  const taskValue = taskSelect.value;
  const filterValue = state.categoryFilter;
  taskSelect.replaceChildren();
  categorySelect.replaceChildren();
  const placeholder = new Option('カテゴリを選択', '');
  placeholder.disabled = true;
  taskSelect.add(placeholder);
  const all = new Option('すべてのカテゴリ', 'all');
  categorySelect.add(all);
  categorySelect.add(new Option('未分類', ''));
  state.categories.forEach(category => {
    taskSelect.add(new Option(category.name, category.id));
    categorySelect.add(new Option(category.name, category.id));
  });
  taskSelect.value = state.categories.some(category => category.id === taskValue) ? taskValue : '';
  categorySelect.value = filterValue === 'all' || filterValue === '' || state.categories.some(category => category.id === filterValue) ? filterValue : 'all';
  state.categoryFilter = categorySelect.value;

  const list = $('#category-list');
  list.replaceChildren();
  state.categories.forEach(category => {
    const item = document.createElement('li');
    const name = document.createElement('span'); name.textContent = category.name;
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'category-remove';
    remove.textContent = '削除'; remove.setAttribute('aria-label', `${category.name}カテゴリを削除`);
    remove.addEventListener('click', () => removeCategory(category.id));
    item.append(name, remove); list.append(item);
  });
}

function addCategory(name) {
  const cleanName = name.trim();
  if (!cleanName || state.categories.some(category => category.name.toLocaleLowerCase() === cleanName.toLocaleLowerCase())) return false;
  const id = crypto.randomUUID ? crypto.randomUUID() : `custom-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  state.categories.push({ id, name: cleanName });
  saveCategories();
  render();
  $('#task-category').value = id;
  return true;
}

function removeCategory(id) {
  const category = state.categories.find(entry => entry.id === id);
  if (!category || !window.confirm(`「${category.name}」を削除しますか？このカテゴリのタスクは未分類になります。`)) return;
  state.categories = state.categories.filter(category => category.id !== id);
  state.tasks = state.tasks.map(task => task.category === id ? { ...task, category: '' } : task);
  if (state.categoryFilter === id) state.categoryFilter = 'all';
  saveCategories();
  persistAndRender();
}

function dateLabel(value) {
  if (!value) return '';
  const today = new Date(); today.setHours(0,0,0,0);
  const date = new Date(`${value}T00:00:00`);
  const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
  if (date.getTime() === today.getTime()) return '今日まで';
  if (date.getTime() === tomorrow.getTime()) return '明日まで';
  return `${date.getMonth()+1}月${date.getDate()}日まで`;
}
function render() {
  renderCategoryControls();
  const list = $('#task-list');
  const completed = state.tasks.filter(task => task.done).length;
  const active = state.tasks.length - completed;
  const visible = state.tasks.filter(task => {
    const matchesStatus = state.filter === 'all' || (state.filter === 'active' ? !task.done : task.done);
    const matchesCategory = state.categoryFilter === 'all' || (task.category || '') === state.categoryFilter;
    return matchesStatus && matchesCategory;
  });
  $('#task-total').textContent = state.tasks.length;
  $('#count-all').textContent = state.tasks.length;
  $('#count-active').textContent = active;
  $('#count-completed').textContent = completed;
  $('#progress-count').textContent = `${completed} / ${state.tasks.length} 完了`;
  $('#progress-fill').style.width = `${state.tasks.length ? (completed / state.tasks.length) * 100 : 0}%`;
  $('#progress-message').textContent = state.tasks.length === 0 ? 'まずは、今日やることをひとつ書いてみましょう。' : active === 0 ? 'すべて完了！今日もおつかれさまでした。' : 'ひとつずつ進めていきましょう。';
  $('#clear-completed').hidden = completed === 0;
  document.querySelectorAll('.filter').forEach(button => {
    const selected = button.dataset.filter === state.filter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  list.replaceChildren();
  visible.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.done ? ' done' : ''}`;
    const check = document.createElement('button');
    check.className = 'check-button'; check.type = 'button'; check.setAttribute('aria-label', task.done ? '未完了に戻す' : '完了にする');
    check.innerHTML = task.done ? '<span>✓</span>' : '';
    check.addEventListener('click', () => updateTask(task.id, { done: !task.done }));
    const content = document.createElement('div');
    const title = document.createElement('div'); title.className = 'task-title'; title.textContent = task.title;
    content.append(title);
    const tag = document.createElement('span'); tag.className = `category-tag${['work','study','home','shopping','other'].includes(task.category) ? ` category-${task.category}` : ''}`; tag.textContent = categoryName(task.category);
    content.append(tag);
    if (task.dueDate) {
      const meta = document.createElement('div'); meta.className = 'task-meta';
      if (!task.done && task.dueDate < new Date().toISOString().slice(0,10)) meta.classList.add('overdue');
      meta.textContent = `◷ ${dateLabel(task.dueDate)}`; content.append(meta);
    }
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete-button'; remove.setAttribute('aria-label', 'タスクを削除'); remove.textContent = '×';
    remove.addEventListener('click', () => { state.tasks = state.tasks.filter(entry => entry.id !== task.id); persistAndRender(); });
    item.append(check, content, remove); list.append(item);
  });
  const empty = visible.length === 0;
  $('#empty-state').hidden = !empty;
  const hasFilters = state.filter !== 'all' || state.categoryFilter !== 'all';
  $('#empty-title').textContent = state.tasks.length && hasFilters ? 'タスクはありません' : 'リストはまだ空です';
  $('#empty-copy').textContent = state.tasks.length && hasFilters ? '別の絞り込みを選んでみましょう。' : '思いついたことを追加してみましょう。';
}
function persistAndRender() { saveTasks(); render(); }
function updateTask(id, changes) { state.tasks = state.tasks.map(task => task.id === id ? { ...task, ...changes } : task); persistAndRender(); }

$('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('#task-input').value.trim();
  const category = $('#task-category').value;
  if (!title || !category) return;
  state.tasks.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, title, dueDate: $('#task-date').value, category, done: false, createdAt: new Date().toISOString() });
  $('#task-input').value = ''; $('#task-date').value = '';
  state.filter = 'all'; persistAndRender(); $('#task-input').focus();
});
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { state.filter = button.dataset.filter; render(); }));
$('#category-filter').addEventListener('change', event => { state.categoryFilter = event.target.value; render(); });
$('#category-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = $('#category-name');
  const added = addCategory(input.value);
  if (added) input.value = '';
  else input.setCustomValidity('同じ名前のカテゴリがあるか、入力が空です。');
  if (!added) input.reportValidity();
});
$('#category-name').addEventListener('input', event => event.target.setCustomValidity(''));
$('#clear-completed').addEventListener('click', () => { state.tasks = state.tasks.filter(task => !task.done); persistAndRender(); });
const now = new Date();
$('#today-label').textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(now).toUpperCase();
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(() => {});
