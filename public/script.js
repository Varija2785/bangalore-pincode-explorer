const tabBtns = document.querySelectorAll('.tab-btn');
const panels = {
  pincode: document.getElementById('panel-pincode'),
  area: document.getElementById('panel-area'),
};
const statusEl = document.getElementById('status');
const resultsEl = document.getElementById('results');
const allListEl = document.getElementById('allList');

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    Object.values(panels).forEach((p) => p.classList.add('hidden'));
    panels[btn.dataset.tab].classList.remove('hidden');
    statusEl.textContent = '';
    statusEl.className = '';
    resultsEl.innerHTML = '';
  });
});

function renderResults(list) {
  resultsEl.innerHTML = '';
  list.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'result-item';
    div.innerHTML = `
      <span class="pin">${item.pincode}</span>
      <span class="area">${item.area}</span>
      <span class="region">${item.region}</span>
    `;
    resultsEl.appendChild(div);
  });
}

async function searchPincode() {
  const code = document.getElementById('pincodeInput').value.trim();
  resultsEl.innerHTML = '';
  statusEl.className = '';
  if (!code) {
    statusEl.textContent = 'Please enter a pincode.';
    statusEl.className = 'error';
    return;
  }
  statusEl.textContent = 'Searching...';
  try {
    const res = await fetch(`/api/pincode?code=${encodeURIComponent(code)}`);
    const data = await res.json();
    if (!res.ok) {
      statusEl.textContent = data.error || 'No results found.';
      statusEl.className = 'error';
      return;
    }
    statusEl.textContent = `Found ${data.results.length} result(s) for "${code}"`;
    renderResults(data.results);
  } catch (err) {
    statusEl.textContent = 'Something went wrong. Please try again.';
    statusEl.className = 'error';
  }
}

async function searchArea() {
  const area = document.getElementById('areaInput').value.trim();
  resultsEl.innerHTML = '';
  statusEl.className = '';
  if (!area) {
    statusEl.textContent = 'Please enter an area name.';
    statusEl.className = 'error';
    return;
  }
  statusEl.textContent = 'Searching...';
  try {
    const res = await fetch(`/api/search?area=${encodeURIComponent(area)}`);
    const data = await res.json();
    if (!res.ok) {
      statusEl.textContent = data.error || 'No results found.';
      statusEl.className = 'error';
      return;
    }
    if (data.count === 0) {
      statusEl.textContent = `No areas matching "${area}".`;
      statusEl.className = 'error';
      return;
    }
    statusEl.textContent = `Found ${data.count} result(s) matching "${area}"`;
    renderResults(data.results);
  } catch (err) {
    statusEl.textContent = 'Something went wrong. Please try again.';
    statusEl.className = 'error';
  }
}

document.getElementById('pincodeBtn').addEventListener('click', searchPincode);
document.getElementById('areaBtn').addEventListener('click', searchArea);
document.getElementById('pincodeInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchPincode();
});
document.getElementById('areaInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') searchArea();
});

async function loadAll() {
  try {
    const res = await fetch('/api/pincodes');
    const data = await res.json();
    allListEl.innerHTML = '';
    data.results
      .sort((a, b) => a.pincode.localeCompare(b.pincode))
      .forEach((item) => {
        const div = document.createElement('div');
        div.className = 'chip';
        div.innerHTML = `<b>${item.pincode}</b> &mdash; ${item.area}`;
        allListEl.appendChild(div);
      });
  } catch (err) {
    allListEl.innerHTML = '<p>Could not load pincode list.</p>';
  }
}

loadAll();
