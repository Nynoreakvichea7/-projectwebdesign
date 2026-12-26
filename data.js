const REPORT_STORAGE_KEY = 'reportedItems';

const ITEMS = [
    { emoji: '🔌', name: 'Black USB-C Charger', category: 'charger', type: 'Found', location: 'Library, 3rd Floor', area: 'library', date: 'Dec 18', reporter: 'Sopheak Chan' },
    { emoji: '🪪', name: 'Student ID Card', category: 'idcard', type: 'Lost', location: 'Canteen', area: 'cafeteria', date: 'Dec 19', reporter: 'Dara Kim' },
    { emoji: '🥤', name: 'Blue Water Bottle', category: 'waterbottle', type: 'Found', location: 'Innovation Hall', area: 'other', date: 'Dec 17', reporter: 'Mey Sok' },
    { emoji: '🎧', name: 'White AirPods', category: 'headphone', type: 'Lost', location: 'Room A204', area: 'lecture-hall', date: 'Dec 19', reporter: 'Lina Pich' },
    { emoji: '📦', name: 'Grey Laptop Sleeve', category: 'other', type: 'Found', location: 'A008', area: 'lecture-hall', date: 'Dec 16', reporter: 'Vanna Rath' },
    { emoji: '🔌', name: 'MacBook Charger', category: 'charger', type: 'Lost', location: 'F308', area: 'lecture-hall', date: 'Dec 20', reporter: 'Rithy Meas' },
    { emoji: '🥤', name: 'Clear Water Bottle', category: 'waterbottle', type: 'Found', location: 'Bathroom', area: 'other', date: 'Dec 15', reporter: 'Bopha Ung' },
];

function loadReportedItems() {
    try {
        const stored = JSON.parse(localStorage.getItem(REPORT_STORAGE_KEY) || '[]');
        return Array.isArray(stored) ? stored : [];
    } catch (error) {
        return [];
    }
}

const ALL_ITEMS = [...ITEMS, ...loadReportedItems()];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    }[char]));
}
