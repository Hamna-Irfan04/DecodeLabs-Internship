const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primary-nav');
navToggle.addEventListener('click', () => {
  const isOpen = primaryNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

const matters = [
  { id: 'meridian',  name: 'Meridian v. Coastal Freight',   daysLeft: -2, filed: false },
  { id: 'whitfield', name: 'Whitfield v. Sorrel Holdings',   daysLeft: 3,  filed: false },
  { id: 'calloway',  name: 'Estate of R. Calloway',          daysLeft: 9,  filed: false },
  { id: 'nguyen',    name: 'Nguyen Family Trust',            daysLeft: 21, filed: false },
];

function urgencyOf(daysLeft) {
  if (daysLeft < 0) return 'overdue';
  if (daysLeft <= 7) return 'soon';
  return 'ontrack';
}

function daysLabel(daysLeft) {
  if (daysLeft < 0) return `${Math.abs(daysLeft)} day${Math.abs(daysLeft) === 1 ? '' : 's'} overdue`;
  if (daysLeft === 0) return 'Due today';
  return `Due in ${daysLeft} day${daysLeft === 1 ? '' : 's'}`;
}

function renderCountdown() {
  const list = document.getElementById('countdownList');
  list.innerHTML = '';

  const sorted = [...matters].sort((a, b) => a.daysLeft - b.daysLeft);

  let overdue = 0, soon = 0, ontrack = 0;

  sorted.forEach(matter => {
    const urgency = urgencyOf(matter.daysLeft);
    if (!matter.filed) {
      if (urgency === 'overdue') overdue++;
      else if (urgency === 'soon') soon++;
      else ontrack++;
    }

    const li = document.createElement('li');
    li.className = `countdown-item urgency-${urgency}${matter.filed ? ' is-filed' : ''}`;
    li.innerHTML = `
      <div>
        <div class="matter-name">${matter.name}</div>
        <div class="matter-days">${matter.filed ? 'Filed' : daysLabel(matter.daysLeft)}</div>
      </div>
      <button class="file-btn" data-id="${matter.id}" ${matter.filed ? 'disabled' : ''}>
        ${matter.filed ? 'Filed' : 'Mark filed'}
      </button>
    `;
    list.appendChild(li);
  });

  document.getElementById('countOverdue').textContent = overdue;
  document.getElementById('countSoon').textContent = soon;
  document.getElementById('countOnTrack').textContent = ontrack;

  list.querySelectorAll('.file-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const matter = matters.find(m => m.id === btn.dataset.id);
      if (matter) {
        matter.filed = true;
        renderCountdown();
      }
    });
  });
}

renderCountdown();

const filterTabs = document.querySelectorAll('#filterTabs button');
const rows = document.querySelectorAll('#docketBody tr');
const searchInput = document.getElementById('matterSearch');
let activeFilter = 'all';

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  rows.forEach(row => {
    const matchesFilter = activeFilter === 'all' || row.dataset.status === activeFilter;
    const matchesSearch = row.dataset.name.includes(query);
    row.classList.toggle('row-hidden', !(matchesFilter && matchesSearch));
  });
}

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    activeFilter = tab.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);