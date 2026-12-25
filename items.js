const grid = document.getElementById('items-grid');
const search = document.getElementById('browse-search');
const category = document.getElementById('filter-category');
const area = document.getElementById('filter-location');

function render() {
    const q = search.value.trim().toLowerCase();
    const list = ITEMS.filter((i) =>
        (!category.value || i.category === category.value) &&
        (!area.value || i.area === area.value) &&
        `${i.name} ${i.location}`.toLowerCase().includes(q));

    grid.innerHTML = list.map((i) => `
        <article class="item-card" role="listitem">
            <span class="badge badge-${i.type.toLowerCase()}">${i.type}</span>
            <span class="item-emoji">${i.emoji}</span>
            <h3 class="item-name">${i.name}</h3>
            <p class="item-meta">📍 ${i.location}</p>
            <p class="item-meta">📅 ${i.date}</p>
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