const reportForm = document.getElementById('report-form');
const reportSuccess = document.getElementById('report-success');
const reportError = document.getElementById('report-error');
const reportAgain = document.getElementById('report-again');

const CATEGORY_EMOJI = {
    charger: '🔌',
    idcard: '🪪',
    waterbottle: '🥤',
    headphone: '🎧',
    other: '📦',
};

function formatReportDate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

if (reportForm && reportSuccess && reportError) {
    reportForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const data = new FormData(reportForm);
        const fields = {
            type: (data.get('type') || '').trim(),
            reporter: (data.get('reporter') || '').trim(),
            name: (data.get('name') || '').trim(),
            category: data.get('category') || '',
            area: data.get('area') || '',
            location: (data.get('location') || '').trim(),
            date: data.get('date') || '',
            contact: (data.get('contact') || '').trim(),
        };

        const hasMissingField = Object.values(fields).some((value) => !value);

        if (hasMissingField) {
            reportError.textContent = 'Please fill in every field before submitting.';
            reportError.hidden = false;
            return;
        }

        reportError.hidden = true;

        const item = {
            emoji: CATEGORY_EMOJI[fields.category] || '📦',
            name: fields.name,
            category: fields.category,
            type: fields.type,
            location: fields.location,
            area: fields.area,
            date: formatReportDate(fields.date),
            reporter: fields.reporter,
            contact: fields.contact,
        };

        try {
            const saved = loadReportedItems();
            saved.push(item);
            localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(saved));
        } catch (error) {
            reportError.textContent = 'Your report could not be saved. Please try again.';
            reportError.hidden = false;
            return;
        }

        reportForm.hidden = true;
        reportSuccess.hidden = false;
    });
}

if (reportAgain) {
    reportAgain.addEventListener('click', () => {
        reportForm.reset();
        reportForm.hidden = false;
        reportSuccess.hidden = true;
    });
}
