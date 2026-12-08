const controls = document.getElementById('filters');
const kind = document.getElementById('kind');
const lesson = document.getElementById('lesson');
const term = document.getElementById('term');
const rows = Array.from(document.querySelectorAll('.item'));
const selected = new URLSearchParams(location.search);
kind.value = selected.get('kind') || '';
lesson.value = selected.get('lesson') || '';
term.value = selected.get('q') || '';
controls.hidden = false;
function filter() {
  const query = term.value.trim().toLowerCase();
  let visible = 0;
  for (const row of rows) {
    row.hidden = Boolean((kind.value && row.dataset.kind !== kind.value)
      || (lesson.value && row.dataset.lesson !== lesson.value)
      || (query && !(row.textContent.toLowerCase()+' '+row.dataset.search).includes(query)));
    if (!row.hidden) visible += 1;
  }
  document.getElementById('count').textContent = visible + (visible === 1 ? ' entry' : ' entries');
  document.getElementById('empty').hidden = visible !== 0;
}
function remember() {
  filter();
  const params = new URLSearchParams();
  if (kind.value) params.set('kind', kind.value);
  if (lesson.value) params.set('lesson', lesson.value);
  if (term.value.trim()) params.set('q', term.value.trim());
  const search = params.toString();
  history.replaceState(null, '', location.pathname + (search ? '?' + search : ''));
}
controls.addEventListener('input', remember);
document.getElementById('clear').addEventListener('click', () => {
  kind.value = ''; lesson.value = ''; term.value = ''; remember(); term.focus();
});
filter();
