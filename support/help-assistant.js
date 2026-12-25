// Client-side debounced search + strictly grounded Help Assistant (connects to optional Worker or local guide matcher)
(function () {
  const WORKER_ENDPOINT = window.IKAI_HELP_API || ''; // e.g. 'https://help-api.getikai.com/ask' once deployed
  let lang = 'hi';
  let activeCat = 'All';
  let searchTerm = '';
  let debounceTimer = null;

  const BLOCKED_TECH_PATTERNS = /\b(source code|database|sql|postgres|supabase|railway|cloudflare|api key|secret|token|password|prompt|system prompt|architecture|backend|schema|table name|internal|env var|rls)\b/i;

  const I18N = {
    en: {
      brand_tag: 'Help Center',
      open_app: 'Open Ikai App',
      hero_h1: 'How can we help your counter today?',
      hero_sub: 'Simple step-by-step guides for daily billing, WhatsApp bills, collections, Marg & Tally sync, and stock cleanup.',
      ask_btn: 'Ask Help',
      chat_welcome: 'Hi! Ask me how to do anything in Ikai: creating a GST bill, sending bills with Ctrl+P on WhatsApp, checking collections, or reconciling Marg and Tally.'
    },
    hi: {
      brand_tag: 'Help Center',
      open_app: 'Ikai App Kholein',
      hero_h1: 'Aaj aapke counter mein kya madad chahiye?',
      hero_sub: 'Roz ki billing, WhatsApp bill, collections, Marg & Tally sync aur stock cleanup ke aasaan guides.',
      ask_btn: 'Poochein',
      chat_welcome: 'Namaste! Ikai ke baare mein kuch bhi poochein: GST bill banana, Ctrl+P se WhatsApp bhejna, collections dekhna, ya Marg aur Tally milan.'
    }
  };

  function getGuides() {
    return Array.isArray(window.IKAI_GUIDES) ? window.IKAI_GUIDES : [];
  }

  function renderCategories() {
    const cats = ['All', ...new Set(getGuides().map(g => g.category))];
    const el = document.getElementById('cats');
    el.innerHTML = cats.map(c =>
      `<button type="button" class="cat-btn${c === activeCat ? ' active' : ''}" onclick="setCat('${c}')">${c}</button>`
    ).join('');
  }

  function filteredGuides() {
    const q = searchTerm.trim().toLowerCase();
    return getGuides().filter(g => {
      if (activeCat !== 'All' && g.category !== activeCat) return false;
      if (!q) return true;
      const hay = [g.title, g.title_hi, g.summary, g.category, ...(g.keywords || []), ...(g.steps || [])].join(' ').toLowerCase();
      return q.split(/\s+/).every(word => hay.includes(word));
    });
  }

  function renderGuides() {
    const grid = document.getElementById('guides-grid');
    const items = filteredGuides();
    if (!items.length) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1;">
        <h3>No exact guide found for "${escapeHtml(searchTerm)}"</h3>
        <p>Ask the Ikai Help Assistant in the bottom-right corner or email support@getikai.com.</p>
        <button type="button" class="btn btn-primary" onclick="openChatWithSearch()">Ask Ikai Help</button>
      </div>`;
      return;
    }
    grid.innerHTML = items.map(g => {
      const title = lang === 'hi' && g.title_hi ? g.title_hi : g.title;
      return `<button type="button" class="card" onclick="openGuide('${g.id}')">
        <div>
          <div class="card-cat">${escapeHtml(g.category)}</div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(g.summary)}</p>
        </div>
        <div class="card-meta">${g.steps.length} steps · Read guide →</div>
      </button>`;
    }).join('');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  window.setCat = function (c) {
    activeCat = c;
    renderCategories();
    renderGuides();
  };

  window.setLang = function (next) {
    lang = I18N[next] ? next : 'en';
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    renderGuides();
  };

  window.openGuide = function (id) {
    const g = getGuides().find(item => item.id === id);
    if (!g) return;
    if (history.replaceState) history.replaceState(null, '', '#' + g.id);
    const title = lang === 'hi' && g.title_hi ? g.title_hi : g.title;
    const content = document.getElementById('reader-content');
    const figureHtml = g.screenshot
      ? `<figure class="reader-figure"><img src="${escapeHtml(g.screenshot)}" alt="${escapeHtml(title)}" width="1200" height="675" loading="lazy">${g.screenshotCaption ? `<figcaption>${escapeHtml(g.screenshotCaption)}</figcaption>` : ''}</figure>`
      : '';
    content.innerHTML = `
      <button type="button" class="reader-close" onclick="closeGuide()" aria-label="Close">✕</button>
      <div class="card-cat">${escapeHtml(g.category)}</div>
      <h2>${escapeHtml(title)}</h2>
      <p class="reader-lead">${escapeHtml(g.summary)}</p>
      ${figureHtml}
      <ol class="steps">${g.steps.map(s => `<li><span>${escapeHtml(s)}</span></li>`).join('')}</ol>
      ${g.tip ? `<div class="tip-box"><strong>Tip:</strong> ${escapeHtml(g.tip)}</div>` : ''}
      <div class="reader-actions">
        <a class="btn btn-primary" href="https://app.getikai.com/${g.appHash}" target="_blank" rel="noopener">Open this screen in Ikai →</a>
        <a class="btn btn-wa" href="https://wa.me/917838854327?text=${encodeURIComponent('Hi Ikai Support, I need help with: ' + g.title)}" target="_blank" rel="noopener">WhatsApp Support</a>
        <a class="btn btn-soft" href="mailto:support@getikai.com?subject=${encodeURIComponent('[Ikai Support] ' + g.title)}">Email</a>
      </div>`;
    document.getElementById('reader-bg').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeGuide = function () {
    document.getElementById('reader-bg').classList.remove('open');
    document.body.style.overflow = '';
  };

  window.toggleChat = function (forceOpen) {
    const box = document.getElementById('chat-box');
    if (forceOpen === true) box.classList.add('open');
    else box.classList.toggle('open');
    if (box.classList.contains('open')) {
      setTimeout(() => document.getElementById('chat-input')?.focus(), 40);
    }
  };

  window.openChatWithSearch = function () {
    toggleChat(true);
    const val = document.getElementById('search-input')?.value?.trim();
    if (val) {
      document.getElementById('chat-input').value = val;
      document.getElementById('chat-input').focus();
    }
  };

  function appendMsg(html, role) {
    const wrap = document.getElementById('chat-msgs');
    const div = document.createElement('div');
    div.className = `msg ${role}`;
    div.innerHTML = html;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
    return div;
  }

  function matchLocalGuide(question) {
    const words = question.toLowerCase().replace(/[^a-z0-9+ ]+/g, ' ').split(/\s+/).filter(w => w.length > 2);
    let best = null;
    let bestScore = 0;
    for (const g of getGuides()) {
      const hay = [g.title, g.summary, ...(g.keywords || []), ...(g.steps || [])].join(' ').toLowerCase();
      let score = 0;
      for (const w of words) {
        if ((g.keywords || []).some(k => k.includes(w))) score += 3;
        else if (hay.includes(w)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        best = g;
      }
    }
    return bestScore >= 2 ? best : null;
  }

  window.sendQuestion = async function (event) {
    event.preventDefault();
    const input = document.getElementById('chat-input');
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    appendMsg(escapeHtml(q), 'user');

    // Hard client-side boundary (backed by server-side boundary in Worker)
    if (BLOCKED_TECH_PATTERNS.test(q)) {
      appendMsg('I can only help with day-to-day Ikai usage (billing, WhatsApp bills, collections, sync, and stock). For account questions, email <a href="mailto:support@getikai.com">support@getikai.com</a>.', 'bot');
      return;
    }

    if (WORKER_ENDPOINT) {
      const thinking = appendMsg('Checking Ikai guides…', 'bot');
      try {
        const res = await fetch(WORKER_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: q, lang })
        });
        const data = await res.json();
        if (res.ok && data.answer) {
          thinking.innerHTML = escapeHtml(data.answer).replace(/\n/g, '<br>') +
            (data.guideId ? `<br><br><a href="#" onclick="openGuide('${escapeHtml(data.guideId)}');return false;">Open step-by-step guide →</a>` : '');
          return;
        }
      } catch (_) {
        thinking.remove();
      }
    }

    const match = matchLocalGuide(q);
    if (match) {
      const stepsHtml = match.steps.slice(0, 3).map((s, i) => `${i + 1}. ${escapeHtml(s)}`).join('<br>');
      appendMsg(
        `<strong>${escapeHtml(match.title)}</strong><br><br>${stepsHtml}<br><br>` +
        `<a href="#" onclick="openGuide('${match.id}');return false;">View full guide (${match.steps.length} steps) →</a>`,
        'bot'
      );
    } else {
      appendMsg('I couldn’t find an exact guide for that yet. Try searching with keywords like <em>invoice</em>, <em>Ctrl+P</em>, <em>Tally</em>, or <em>negative stock</em>, or email <a href="mailto:support@getikai.com">support@getikai.com</a>.', 'bot');
    }
  };

  // Debounced search (200ms)
  document.getElementById('search-input')?.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchTerm = e.target.value || '';
      renderGuides();
    }, 200);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeGuide();
  });

  const langSelect = document.getElementById('lang-select');
  if (langSelect) langSelect.value = lang;
  setLang(lang);
  renderCategories();
  const initialHash = (location.hash || '').replace(/^#/, '');
  if (initialHash) openGuide(initialHash);
})();
