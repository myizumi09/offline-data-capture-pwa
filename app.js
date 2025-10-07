const SYNC_URL = 'https://example.com/api/sync';

async function loadEntries() {
  const entries = JSON.parse(localStorage.getItem('entries') || '[]');
  const list = document.getElementById('entries');
  list.innerHTML = '';
  entries.forEach((e, i) => {
    const li = document.createElement('li');
    li.textContent = `${e.name} - ${e.notes}`;
    list.appendChild(li);
  });
}

document.getElementById('data-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const notes = document.getElementById('notes').value;
  const entries = JSON.parse(localStorage.getItem('entries') || '[]');
  entries.push({ name, notes, synced: false, date: new Date().toISOString() });
  localStorage.setItem('entries', JSON.stringify(entries));
  e.target.reset();
  loadEntries();
});

document.getElementById('sync-btn').addEventListener('click', async () => {
  const entries = JSON.parse(localStorage.getItem('entries') || '[]');
  const unsynced = entries.filter(e => !e.synced);
  for (let entry of unsynced) {
    try {
      const res = await fetch(SYNC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
      if (res.ok) entry.synced = true;
    } catch (err) {
      console.warn('Sync failed', err);
    }
  }
  localStorage.setItem('entries', JSON.stringify(entries));
  loadEntries();
});

loadEntries();