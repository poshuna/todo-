const STORAGE_KEY = 'motto.tasks.v1';
const state = { tasks: loadTasks(), filter: 'all' };
const $ = (selector) => document.querySelector(selector);

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(task => task && typeof task.title === 'string') : [];
  } catch { return []; }
}

function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks)); }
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
  const list = $('#task-list');
  const completed = state.tasks.filter(task => task.done).length;
  const active = state.tasks.length - completed;
  const visible = state.tasks.filter(task => state.filter === 'all' || (state.filter === 'active' ? !task.done : task.done));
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
  $('#empty-title').textContent = state.tasks.length && state.filter !== 'all' ? 'タスクはありません' : 'リストはまだ空です';
  $('#empty-copy').textContent = state.tasks.length && state.filter !== 'all' ? '別の絞り込みを選んでみましょう。' : '思いついたことを追加してみましょう。';
}
function persistAndRender() { saveTasks(); render(); }
function updateTask(id, changes) { state.tasks = state.tasks.map(task => task.id === id ? { ...task, ...changes } : task); persistAndRender(); }

$('#task-form').addEventListener('submit', event => {
  event.preventDefault();
  const title = $('#task-input').value.trim();
  if (!title) return;
  state.tasks.unshift({ id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, title, dueDate: $('#task-date').value, done: false, createdAt: new Date().toISOString() });
  $('#task-input').value = ''; $('#task-date').value = '';
  state.filter = 'all'; persistAndRender(); $('#task-input').focus();
});
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => { state.filter = button.dataset.filter; render(); }));
$('#clear-completed').addEventListener('click', () => { state.tasks = state.tasks.filter(task => !task.done); persistAndRender(); });
const now = new Date();
$('#today-label').textContent = new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(now).toUpperCase();
render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('./sw.js').catch(() => {});
