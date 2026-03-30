// ===== Mobile Nav Toggle =====
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== Publications Page =====
  const pubList = document.getElementById('pub-list');
  if (!pubList) return;

  loadPublications();
});

function loadPublications() {
  const pubList = document.getElementById('pub-list');
  const filterBar = document.getElementById('filter-bar');
  const pubCount = document.getElementById('pub-count');

  if (typeof PUBLICATIONS === 'undefined') {
    pubList.innerHTML = '<p style="color: #888;">Could not load publications.</p>';
    return;
  }

  const pubs = [...PUBLICATIONS];

  // Sort by year (newest first)
  pubs.sort((a, b) => b.year - a.year);

  // Extract unique topics
  const topics = [...new Set(pubs.map(p => p.topic))];

  // Build filter buttons
  filterBar.innerHTML = '';
  const allBtn = createFilterBtn('All', true);
  filterBar.appendChild(allBtn);

  topics.forEach(topic => {
    filterBar.appendChild(createFilterBtn(topic, false));
  });

  // Render all publications
  renderPubs(pubs, pubList, pubCount);

  // Filter click handlers
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const topic = btn.dataset.topic;
    const filtered = topic === 'all' ? pubs : pubs.filter(p => p.topic === topic);
    renderPubs(filtered, pubList, pubCount);
  });
}

function createFilterBtn(label, active) {
  const btn = document.createElement('button');
  btn.className = 'filter-btn' + (active ? ' active' : '');
  btn.dataset.topic = label === 'All' ? 'all' : label;
  btn.textContent = label;
  return btn;
}

function renderPubs(pubs, container, countEl) {
  countEl.textContent = `Showing ${pubs.length} publication${pubs.length !== 1 ? 's' : ''}`;

  container.innerHTML = pubs.map(pub => {
    const authors = highlightAuthor(pub.authors);
    const links = renderLinks(pub.links);
    const note = pub.note ? `<span class="pub-note">${pub.note}</span>` : '';

    return `
      <div class="pub-card" data-topic="${pub.topic}">
        <div class="pub-card-header">
          <h3>${pub.title}</h3>
          <span class="pub-year">${pub.year}</span>
        </div>
        <p class="pub-authors">${authors}</p>
        <div class="pub-meta">
          <span class="pub-venue">${pub.venue}${note}</span>
          <span class="pub-topic">${pub.topic}</span>
        </div>
        ${links}
      </div>
    `;
  }).join('');
}

function highlightAuthor(authors) {
  return authors.replace(
    /Unsoo Ha/g,
    '<span class="me">Unsoo Ha</span>'
  );
}

function renderLinks(links) {
  if (!links || Object.keys(links).length === 0) return '';

  const labels = {
    paper: 'Paper',
    video: 'Video',
    demo: 'Demo',
    media: 'Media',
    code: 'Code',
    slides: 'Slides'
  };

  const html = Object.entries(links).map(([key, url]) => {
    const label = labels[key] || key;
    return `<a href="${url}" class="pub-link" target="_blank" rel="noopener">${label}</a>`;
  }).join('');

  return `<div class="pub-links">${html}</div>`;
}
