const grid = document.getElementById('items-grid');
const search = document.getElementById('browse-search');
const category = document.getElementById('filter-category');
const area = document.getElementById('filter-location');

function render() {
    const q = search.value.trim().toLowerCase();
    const list = ALL_ITEMS.filter((i) =>
        (!category.value || i.category === category.value) &&
        (!area.value || i.area === area.value) &&
        `${i.name} ${i.location}`.toLowerCase().includes(q));

    grid.innerHTML = list.map((i) => `
        <article class="item-card" role="listitem">
            <span class="badge ${i.type === 'Lost' ? 'badge-lost' : 'badge-found'}">${escapeHtml(i.type)}</span>
            <span class="item-emoji">${i.emoji}</span>
            <h3 class="item-name">${escapeHtml(i.name)}</h3>
            <p class="item-meta">📍 ${escapeHtml(i.location)}</p>
            <p class="item-meta">📅 ${escapeHtml(i.date)}</p>
            <p class="item-meta">👤 Reported by: ${escapeHtml(i.reporter || 'Unknown')}</p>
        </article>`).join('');

    document.getElementById('results-count').textContent = `Items shown: ${list.length}`;
    document.getElementById('no-results').style.display = list.length ? 'none' : 'block';
}

search.addEventListener('input', render);
category.addEventListener('change', render);
area.addEventListener('change', render);
document.getElementById('clear-filters').addEventListener('click', () => {
    search.value = category.value = area.value = '';
    render();
});

category.value = new URLSearchParams(location.search).get('category') || '';
render();
