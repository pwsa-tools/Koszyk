import {
  CATEGORIES,
  CATEGORY_MAP,
  CATALOG,
  TEMPLATES,
  UNITS,
  normalizePolish,
  parseNaturalInput,
  searchCatalog,
} from './catalog.js';
import { createTranslator } from './i18n.js';
import { Store, makeItemFromCatalog } from './store.js';
import { CloudSync } from './sync.js';

const store = new Store();
const cloudSync = new CloudSync(store);
let t = createTranslator(store.state.lang);

// Transient UI state
let acResults = [];
let acIndex = -1;
let catalogCategoryFilter = 'all';
let catalogSearchQuery = '';
let wakeLock = null;
let recognition = null;

// DOM Elements
const els = {
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  btnSidebarToggle: document.getElementById('btn-sidebar-toggle'),
  listsContainer: document.getElementById('lists-container'),
  templatesContainer: document.getElementById('templates-container'),
  btnNewList: document.getElementById('btn-new-list'),
  btnSync: document.getElementById('btn-sync'),
  syncDot: document.getElementById('sync-dot'),
  syncLabel: document.getElementById('sync-label'),
  btnShoppingMode: document.getElementById('btn-shopping-mode'),
  btnTools: document.getElementById('btn-tools'),
  mobBtnTools: document.getElementById('mob-btn-tools'),
  btnLang: document.getElementById('btn-lang'),
  btnTheme: document.getElementById('btn-theme'),
  activeListDot: document.getElementById('active-list-dot'),
  activeListTitle: document.getElementById('active-list-title'),
  btnEditList: document.getElementById('btn-edit-list'),
  btnRecipeImport: document.getElementById('btn-recipe-import'),
  btnShareList: document.getElementById('btn-share-list'),
  statRemaining: document.getElementById('stat-remaining'),
  statInCart: document.getElementById('stat-in-cart'),
  statTotal: document.getElementById('stat-total'),
  budgetBarWrap: document.getElementById('budget-bar-wrap'),
  budgetLabelLeft: document.getElementById('budget-label-left'),
  budgetLabelRight: document.getElementById('budget-label-right'),
  budgetProgressFill: document.getElementById('budget-progress-fill'),
  addItemForm: document.getElementById('add-item-form'),
  addItemInput: document.getElementById('add-item-input'),
  btnVoice: document.getElementById('btn-voice'),
  acDropdown: document.getElementById('autocomplete-dropdown'),
  suggestionsStrip: document.getElementById('suggestions-strip'),
  itemsContainer: document.getElementById('items-container'),
  checkedSection: document.getElementById('checked-section'),
  btnToggleChecked: document.getElementById('btn-toggle-checked'),
  checkedChevron: document.getElementById('checked-chevron'),
  checkedCount: document.getElementById('checked-count'),
  btnClearChecked: document.getElementById('btn-clear-checked'),
  checkedItemsContainer: document.getElementById('checked-items-container'),
  btnUncheckAll: document.getElementById('btn-uncheck-all'),
  catalogSearch: document.getElementById('catalog-search'),
  catalogCategoryPills: document.getElementById('catalog-category-pills'),
  catalogGrid: document.getElementById('catalog-grid'),
  pantryAddForm: document.getElementById('pantry-add-form'),
  pantryAddInput: document.getElementById('pantry-add-input'),
  pantryList: document.getElementById('pantry-list'),
  modalOverlay: document.getElementById('modal-overlay'),
  modalTitle: document.getElementById('modal-title'),
  modalBody: document.getElementById('modal-body'),
  modalClose: document.getElementById('modal-close'),
  toastContainer: document.getElementById('toast-container'),
};

const LIST_COLORS = ['#16a34a', '#2563eb', '#d97706', '#dc2626', '#9333ea', '#0d9488', '#ec4899'];

// === HELPERS ===
function formatPLN(val) {
  const n = Number(val) || 0;
  return n.toFixed(2).replace('.', ',') + ' zł';
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getCatLabel(catId) {
  const cat = CATEGORY_MAP[catId] || CATEGORY_MAP.other;
  return store.state.lang === 'en' ? cat.en : cat.pl;
}

function showToast(message, { undo = false, duration = 3200 } = {}) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
  if (undo) {
    const btn = document.createElement('button');
    btn.className = 'toast-undo';
    btn.textContent = t('undo');
    btn.addEventListener('click', () => {
      if (store.undoLast()) {
        toast.remove();
      }
    });
    toast.appendChild(btn);
  }
  els.toastContainer.innerHTML = '';
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    if (toast.isConnected) toast.remove();
  }, duration);
}

function vibrate(ms = 12) {
  if (navigator.vibrate) {
    try { navigator.vibrate(ms); } catch { /* noop */ }
  }
}

async function syncWakeLock() {
  if (!('wakeLock' in navigator)) return;
  try {
    if (store.state.shoppingMode) {
      if (!wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
    } else if (wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch {
    // Wake Lock not permitted or unsupported
  }
}

// === MODAL ENGINE ===
function openModal(title, bodyHtml, onMount) {
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = bodyHtml;
  els.modalOverlay.classList.remove('hidden');
  if (onMount) onMount(els.modalBody);
}

function closeModal() {
  els.modalOverlay.classList.add('hidden');
  els.modalBody.innerHTML = '';
}

// === RENDERING ===
function applyStaticI18n() {
  t = createTranslator(store.state.lang);
  document.documentElement.lang = store.state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  els.addItemInput.placeholder = t('searchAddPlaceholder');
  els.catalogSearch.placeholder = t('catalogSearchPlaceholder');
  els.pantryAddInput.placeholder = t('pantryAddPlaceholder');
  els.btnLang.textContent = store.state.lang.toUpperCase();
}

function applyThemeAndModes() {
  document.documentElement.setAttribute('data-theme', store.state.theme);
  els.btnTheme.textContent = store.state.theme === 'dark' ? '☀️' : '🌙';
  document.body.classList.toggle('shopping-mode', store.state.shoppingMode);
  els.btnShoppingMode.classList.toggle('active', store.state.shoppingMode);
  syncWakeLock();
}

function renderTabs() {
  const active = store.state.activeTab;
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === active);
  });
  document.getElementById('view-list').classList.toggle('active', active === 'list');
  document.getElementById('view-catalog').classList.toggle('active', active === 'catalog');
  document.getElementById('view-pantry').classList.toggle('active', active === 'pantry');
}

function renderSidebar() {
  const activeId = store.state.activeListId;
  els.listsContainer.innerHTML = store.state.lists.map(list => {
    const remaining = list.items.filter(i => !i.checked).length;
    const total = list.items.length;
    return `
      <div class="list-nav-item ${list.id === activeId ? 'active' : ''}" data-list-id="${list.id}">
        <div class="list-nav-left">
          <span class="list-color-dot" style="background:${escapeHtml(list.color || '#16a34a')}"></span>
          <span class="list-nav-name">${escapeHtml(list.name)}</span>
        </div>
        <span class="list-nav-meta">${remaining}/${total}</span>
      </div>
    `;
  }).join('');

  els.templatesContainer.innerHTML = TEMPLATES.map(tpl => {
    const label = store.state.lang === 'en' ? tpl.en : tpl.pl;
    return `
      <button class="template-btn" data-template-id="${tpl.id}">
        <span>${tpl.icon} ${escapeHtml(label)}</span>
        <span class="template-plus">+${tpl.items.length}</span>
      </button>
    `;
  }).join('');
}

function renderActiveList() {
  const list = store.getActiveList();
  if (!list) return;

  els.activeListTitle.textContent = list.name;
  els.activeListDot.style.background = list.color || '#16a34a';

  const unchecked = list.items.filter(i => !i.checked);
  const checked = list.items.filter(i => i.checked);

  const inCartSum = checked.reduce((sum, i) => sum + (Number(i.price) || 0), 0);
  const totalSum = list.items.reduce((sum, i) => sum + (Number(i.price) || 0), 0);

  els.statRemaining.textContent = `${unchecked.length} ${t('itemsCount')}`;
  els.statInCart.textContent = formatPLN(inCartSum);
  els.statTotal.textContent = formatPLN(totalSum);

  // Budget progress bar
  if (list.budget && list.budget > 0) {
    els.budgetBarWrap.classList.remove('hidden');
    const pct = Math.min((totalSum / list.budget) * 100, 100);
    const diff = list.budget - totalSum;
    els.budgetLabelLeft.textContent = `${t('budget')}: ${formatPLN(list.budget)}`;
    els.budgetLabelRight.textContent = diff >= 0
      ? `${t('budgetLeft')}: ${formatPLN(diff)}`
      : `${t('budgetOver')}: ${formatPLN(Math.abs(diff))}`;
    els.budgetProgressFill.style.width = `${pct}%`;
    els.budgetProgressFill.className = 'progress-fill' + (diff < 0 ? ' over' : pct >= 85 ? ' warn' : '');
  } else {
    els.budgetBarWrap.classList.add('hidden');
  }

  // Sort buttons active state
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.sort === store.state.sortMode);
  });

  // Frequent suggestions (exclude items already unchecked on list)
  renderSuggestions(list);

  // Render unchecked items
  if (unchecked.length === 0) {
    els.itemsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h3>${escapeHtml(t('emptyListTitle'))}</h3>
        <p>${escapeHtml(t('emptyListDesc'))}</p>
      </div>
    `;
  } else if (store.state.sortMode === 'aisle') {
    const orderIdx = Object.fromEntries(store.state.aisleOrder.map((id, i) => [id, i]));
    const groups = new Map();
    for (const item of unchecked) {
      const catId = CATEGORY_MAP[item.category] ? item.category : 'other';
      if (!groups.has(catId)) groups.set(catId, []);
      groups.get(catId).push(item);
    }
    const sortedCatIds = [...groups.keys()].sort((a, b) => (orderIdx[a] ?? 99) - (orderIdx[b] ?? 99));
    els.itemsContainer.innerHTML = sortedCatIds.map(catId => {
      const cat = CATEGORY_MAP[catId] || CATEGORY_MAP.other;
      const items = groups.get(catId).sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0));
      return `
        <div class="aisle-group">
          <div class="aisle-header">
            <span class="aisle-pill" style="background:${cat.color}"></span>
            <span>${cat.icon}</span>
            <span class="aisle-title">${escapeHtml(getCatLabel(catId))}</span>
            <span class="aisle-count">${items.length}</span>
          </div>
          <div class="item-list">
            ${items.map(renderItemRow).join('')}
          </div>
        </div>
      `;
    }).join('');
  } else {
    const sorted = [...unchecked].sort((a, b) => {
      if (store.state.sortMode === 'alpha') {
        return a.name.localeCompare(b.name, 'pl');
      }
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
    els.itemsContainer.innerHTML = `<div class="item-list">${sorted.map(renderItemRow).join('')}</div>`;
  }

  // Render checked items
  if (checked.length > 0) {
    els.checkedSection.classList.remove('hidden');
    els.checkedCount.textContent = checked.length;
    els.checkedChevron.textContent = store.state.checkedCollapsed ? '▸' : '▾';
    els.checkedItemsContainer.classList.toggle('hidden', store.state.checkedCollapsed);
    els.checkedItemsContainer.innerHTML = `<div class="item-list">${checked.map(renderItemRow).join('')}</div>`;
  } else {
    els.checkedSection.classList.add('hidden');
  }
}

function renderItemRow(item) {
  const inPantry = !item.checked && store.isInPantry(item.catalogId, item.name);
  const priceStr = item.price > 0 ? formatPLN(item.price) : '';
  return `
    <div class="item-row ${item.checked ? 'checked' : ''} ${item.urgent && !item.checked ? 'urgent' : ''}" data-item-id="${item.id}">
      <button class="check-circle" data-action="toggle" aria-label="Toggle item">✓</button>
      <span class="item-icon">${escapeHtml(item.icon || '📦')}</span>
      <div class="item-main" data-action="edit">
        <div class="item-name-line">
          <span class="item-name">${escapeHtml(item.name)}</span>
          ${item.urgent && !item.checked ? `<span class="pantry-chip" style="background:var(--danger-soft);color:var(--danger)">★ ${escapeHtml(t('urgent'))}</span>` : ''}
          ${inPantry ? `<span class="pantry-chip">🏠 ${escapeHtml(t('inPantryBadge'))}</span>` : ''}
        </div>
        ${item.note ? `<div class="item-note">📝 ${escapeHtml(item.note)}</div>` : ''}
      </div>
      <div class="item-right">
        <span class="qty-badge" data-action="edit">${escapeHtml(item.qty)} ${escapeHtml(item.unit)}</span>
        ${priceStr ? `<span class="price-tag">${priceStr}</span>` : ''}
        <button class="item-del-btn" data-action="delete" title="${escapeHtml(t('delete'))}">✕</button>
      </div>
    </div>
  `;
}

function renderSuggestions(list) {
  const onListIds = new Set(list.items.filter(i => !i.checked).map(i => i.catalogId).filter(Boolean));
  const freq = store.state.frequencyMap || {};
  const candidates = CATALOG
    .filter(p => !onListIds.has(p.id))
    .sort((a, b) => (freq[b.id] || 0) - (freq[a.id] || 0))
    .slice(0, 10);

  els.suggestionsStrip.innerHTML = candidates.map(p => `
    <button class="suggestion-chip" data-suggest-id="${p.id}">
      <span>${p.icon}</span>
      <span>${escapeHtml(p.pl)}</span>
      <span style="color:var(--primary)">+</span>
    </button>
  `).join('');
}

function renderCatalog() {
  const list = store.getActiveList();
  const onListIds = new Set(list ? list.items.filter(i => !i.checked).map(i => i.catalogId) : []);

  // Category filter pills
  els.catalogCategoryPills.innerHTML = `
    <button class="cat-pill ${catalogCategoryFilter === 'all' ? 'active' : ''}" data-cat="all">${escapeHtml(t('allCategories'))}</button>
    ${CATEGORIES.map(c => `
      <button class="cat-pill ${catalogCategoryFilter === c.id ? 'active' : ''}" data-cat="${c.id}">
        ${c.icon} ${escapeHtml(store.state.lang === 'en' ? c.en : c.pl)}
      </button>
    `).join('')}
  `;

  // Filter catalog items
  const q = normalizePolish(catalogSearchQuery);
  const filtered = CATALOG.filter(item => {
    if (catalogCategoryFilter !== 'all' && item.category !== catalogCategoryFilter) return false;
    if (q && !item._search.includes(q)) return false;
    return true;
  });

  els.catalogGrid.innerHTML = filtered.map(item => {
    const isAdded = onListIds.has(item.id);
    const price = store.getLearnedPrice(item.id, item.pl, item.estPrice);
    return `
      <button class="catalog-card ${isAdded ? 'on-list' : ''}" data-catalog-id="${item.id}">
        <div>
          <div class="catalog-card-top">
            <span class="catalog-card-ico">${item.icon}</span>
            ${isAdded ? `<span class="catalog-card-status">✓ ${escapeHtml(t('onList'))}</span>` : ''}
          </div>
          <div class="catalog-card-name">${escapeHtml(item.pl)}</div>
          <div class="catalog-card-sub">${escapeHtml(item.en)}</div>
        </div>
        <div class="catalog-card-meta">
          <span>${item.defaultQty} ${escapeHtml(item.defaultUnit)}</span>
          <span>~${formatPLN(price)}</span>
        </div>
      </button>
    `;
  }).join('');
}

function renderPantry() {
  if (store.state.pantry.length === 0) {
    els.pantryList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🏠</div>
        <p>${escapeHtml(t('pantryEmpty'))}</p>
      </div>
    `;
    return;
  }

  const statusLabels = {
    in_stock: t('pantryStatusInStock'),
    low: t('pantryStatusLow'),
    out: t('pantryStatusOut'),
  };

  els.pantryList.innerHTML = store.state.pantry.map(p => `
    <div class="pantry-row" data-pantry-id="${p.id}">
      <div class="pantry-left">
        <span class="item-icon">${escapeHtml(p.icon || '📦')}</span>
        <div>
          <div class="item-name">${escapeHtml(p.name)}</div>
          <div class="ac-sub">${escapeHtml(getCatLabel(p.category))}</div>
        </div>
      </div>
      <div class="pantry-actions">
        <button class="status-pill status-${p.status}" data-pantry-action="cycle">${escapeHtml(statusLabels[p.status] || statusLabels.in_stock)}</button>
        <button class="btn btn-ghost btn-xs" data-pantry-action="to-list">+ ${escapeHtml(t('moveToList'))}</button>
        <button class="item-del-btn" data-pantry-action="delete" title="${escapeHtml(t('delete'))}">✕</button>
      </div>
    </div>
  `).join('');
}

function updateSyncIndicator() {
  const status = cloudSync.status;
  els.syncDot.className = `sync-dot ${status}`;
  const labelMap = {
    local: store.state.lang === 'en' ? 'Sync' : 'Chmura',
    connecting: '...',
    syncing: '...',
    synced: store.state.lang === 'en' ? 'Synced' : 'Live',
    offline: 'Offline',
    error: '!',
  };
  els.syncLabel.textContent = labelMap[status] || 'Sync';
}

function renderAll() {
  applyStaticI18n();
  applyThemeAndModes();
  updateSyncIndicator();
  renderTabs();
  renderSidebar();
  renderActiveList();
  if (store.state.activeTab === 'catalog') renderCatalog();
  if (store.state.activeTab === 'pantry') renderPantry();
}

// === AUTOCOMPLETE ===
function updateAutocomplete() {
  const val = els.addItemInput.value.trim();
  if (!val) {
    hideAutocomplete();
    return;
  }
  acResults = searchCatalog(val, 7, store.state.frequencyMap);
  acIndex = -1;
  if (acResults.length === 0) {
    hideAutocomplete();
    return;
  }

  els.acDropdown.innerHTML = acResults.map((p, idx) => {
    const inPantry = store.isInPantry(p.id, p.pl);
    const price = store.getLearnedPrice(p.id, p.pl, p.estPrice);
    return `
      <div class="ac-item ${idx === acIndex ? 'selected' : ''}" data-ac-idx="${idx}">
        <div class="ac-left">
          <span class="ac-icon">${p.icon}</span>
          <div>
            <div class="ac-name">${escapeHtml(p.pl)}</div>
            <div class="ac-sub">${escapeHtml(getCatLabel(p.category))} • ${escapeHtml(p.en)}</div>
          </div>
        </div>
        <div class="ac-right">
          ${inPantry ? `<span class="pantry-chip">🏠 ${escapeHtml(t('inPantryBadge'))}</span>` : ''}
          <span>${p.defaultQty} ${escapeHtml(p.defaultUnit)}</span>
          <span>~${formatPLN(price)}</span>
        </div>
      </div>
    `;
  }).join('');
  els.acDropdown.classList.remove('hidden');
}

function hideAutocomplete() {
  els.acDropdown.classList.add('hidden');
  acResults = [];
  acIndex = -1;
}

function addFromCatalogItem(prod) {
  const price = store.getLearnedPrice(prod.id, prod.pl, prod.estPrice);
  const res = store.addItem({
    catalogId: prod.id,
    name: prod.pl,
    category: prod.category,
    qty: prod.defaultQty,
    unit: prod.defaultUnit,
    price,
    icon: prod.icon,
  });
  vibrate(10);
  if (res.inPantry) {
    showToast(`🏠 ${t('pantryWarnToast')}`);
  } else {
    showToast(`${prod.icon} ${prod.pl} — ${res.status === 'incremented' ? t('alreadyOnList') : t('addedToList')}`);
  }
}

// === VOICE INPUT ===
function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast(t('voiceUnsupported'));
    return;
  }
  if (recognition) {
    recognition.stop();
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = store.state.lang === 'en' ? 'en-US' : 'pl-PL';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  els.btnVoice.classList.add('listening');
  showToast(`🎤 ${t('voiceListening')}`, { duration: 4000 });

  recognition.onresult = (event) => {
    const transcript = event.results[0]?.[0]?.transcript || '';
    if (transcript) {
      // Allow comma or " i " separated items from voice!
      const parts = transcript.split(/,|\bi\b/i).map(s => s.trim()).filter(Boolean);
      for (const part of parts) {
        const parsed = parseNaturalInput(part);
        if (parsed) store.addItem(parsed);
      }
      showToast(`🎤 ${t('addedToList')}: ${transcript}`);
    }
  };
  recognition.onerror = () => {
    els.btnVoice.classList.remove('listening');
    recognition = null;
  };
  recognition.onend = () => {
    els.btnVoice.classList.remove('listening');
    recognition = null;
  };
  recognition.start();
}

// === MODALS ===
function openNewListModal() {
  let selectedColor = LIST_COLORS[0];
  openModal(t('newList'), `
    <form id="modal-new-list-form">
      <div class="form-group">
        <label>${escapeHtml(t('newList'))}</label>
        <input type="text" name="name" class="text-input" placeholder="${escapeHtml(t('listNamePlaceholder'))}" required autofocus />
      </div>
      <div class="form-group">
        <label>${escapeHtml(t('budgetPlaceholder'))}</label>
        <input type="number" name="budget" class="text-input" min="0" step="1" placeholder="150" />
      </div>
      <div class="form-group">
        <label>Kolor</label>
        <div class="color-swatches">
          ${LIST_COLORS.map((c, idx) => `<button type="button" class="color-swatch ${idx === 0 ? 'selected' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
        </div>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" data-close>${escapeHtml(t('cancel'))}</button>
        <button type="submit" class="btn btn-primary">${escapeHtml(t('create'))}</button>
      </div>
    </form>
  `, (body) => {
    body.querySelectorAll('.color-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedColor = btn.dataset.color;
      });
    });
    body.querySelector('[data-close]').addEventListener('click', closeModal);
    body.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.createList(fd.get('name'), fd.get('budget'), selectedColor);
      closeModal();
      closeSidebarMobile();
    });
  });
}

function openEditListModal() {
  const list = store.getActiveList();
  if (!list) return;
  let selectedColor = list.color || LIST_COLORS[0];

  openModal(t('renameList'), `
    <form id="modal-edit-list-form">
      <div class="form-group">
        <label>${escapeHtml(t('newList'))}</label>
        <input type="text" name="name" class="text-input" value="${escapeHtml(list.name)}" required />
      </div>
      <div class="form-group">
        <label>${escapeHtml(t('budgetPlaceholder'))}</label>
        <input type="number" name="budget" class="text-input" min="0" step="1" value="${list.budget || ''}" />
      </div>
      <div class="form-group">
        <label>Kolor</label>
        <div class="color-swatches">
          ${LIST_COLORS.map(c => `<button type="button" class="color-swatch ${c === selectedColor ? 'selected' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
        </div>
      </div>
      <div class="modal-footer" style="justify-content:space-between">
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-ghost btn-sm" id="btn-dup-list">${escapeHtml(t('duplicateList'))}</button>
          <button type="button" class="btn btn-danger-ghost btn-sm" id="btn-del-list">${escapeHtml(t('delete'))}</button>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-ghost btn-sm" data-close>${escapeHtml(t('cancel'))}</button>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('save'))}</button>
        </div>
      </div>
    </form>
  `, (body) => {
    body.querySelectorAll('.color-swatch').forEach(btn => {
      btn.addEventListener('click', () => {
        body.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedColor = btn.dataset.color;
      });
    });
    body.querySelector('[data-close]').addEventListener('click', closeModal);
    body.querySelector('#btn-dup-list').addEventListener('click', () => {
      store.duplicateList(list.id);
      closeModal();
    });
    body.querySelector('#btn-del-list').addEventListener('click', () => {
      if (confirm(t('deleteListConfirm'))) {
        store.deleteList(list.id);
        closeModal();
      }
    });
    body.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      store.updateList(list.id, {
        name: String(fd.get('name')).trim() || list.name,
        budget: Number(fd.get('budget')) || 0,
        color: selectedColor,
      });
      closeModal();
    });
  });
}

function openEditItemModal(itemId) {
  const list = store.getActiveList();
  const item = list?.items.find(i => i.id === itemId);
  if (!item) return;

  openModal(t('editItem'), `
    <form id="modal-edit-item-form">
      <div class="form-group">
        <label>Nazwa</label>
        <input type="text" name="name" class="text-input" value="${escapeHtml(item.name)}" required />
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>${escapeHtml(t('qty'))}</label>
          <input type="number" name="qty" class="text-input" min="0.05" step="any" value="${item.qty}" required />
        </div>
        <div class="form-group">
          <label>${escapeHtml(t('unit'))}</label>
          <select name="unit" class="select-input">
            ${UNITS.map(u => `<option value="${escapeHtml(u)}" ${item.unit === u ? 'selected' : ''}>${escapeHtml(u)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>${escapeHtml(t('priceEst'))}</label>
          <input type="number" name="price" class="text-input" min="0" step="0.01" value="${item.price || ''}" placeholder="0.00" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(t('category'))}</label>
          <select name="category" class="select-input">
            ${CATEGORIES.map(c => `<option value="${c.id}" ${item.category === c.id ? 'selected' : ''}>${c.icon} ${escapeHtml(getCatLabel(c.id))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-group">
        <label>📝 Notatka</label>
        <input type="text" name="note" class="text-input" value="${escapeHtml(item.note || '')}" placeholder="${escapeHtml(t('notePlaceholder'))}" />
      </div>
      <div class="form-group">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text)">
          <input type="checkbox" name="urgent" ${item.urgent ? 'checked' : ''} />
          <span>★ ${escapeHtml(t('urgent'))}</span>
        </label>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" data-close>${escapeHtml(t('cancel'))}</button>
        <button type="submit" class="btn btn-primary">${escapeHtml(t('save'))}</button>
      </div>
    </form>
  `, (body) => {
    body.querySelector('[data-close]').addEventListener('click', closeModal);
    body.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const catId = fd.get('category');
      store.updateItem(item.id, {
        name: String(fd.get('name')).trim() || item.name,
        qty: parseFloat(fd.get('qty')) || 1,
        unit: fd.get('unit'),
        price: parseFloat(fd.get('price')) || 0,
        category: catId,
        note: String(fd.get('note')).trim(),
        urgent: fd.get('urgent') === 'on',
      });
      closeModal();
    });
  });
}

function openRecipeImportModal() {
  openModal(t('recipeImportTitle'), `
    <p class="muted-text" style="margin-top:0">${escapeHtml(t('recipeImportDesc'))}</p>
    <form id="recipe-import-form">
      <div class="form-group">
        <textarea name="text" class="textarea-input" placeholder="${escapeHtml(t('recipePlaceholder'))}" required></textarea>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-ghost" data-close>${escapeHtml(t('cancel'))}</button>
        <button type="submit" class="btn btn-primary">${escapeHtml(t('importBtn'))}</button>
      </div>
    </form>
  `, (body) => {
    body.querySelector('[data-close]').addEventListener('click', closeModal);
    body.querySelector('form').addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = String(new FormData(e.target).get('text') || '');
      const lines = raw
        .split(/\r?\n|,(?=\s*\D)/)
        .map(l => l.trim())
        .filter(Boolean);
      let count = 0;
      for (const line of lines) {
        const parsed = parseNaturalInput(line);
        if (parsed) {
          store.addItem(parsed);
          count++;
        }
      }
      closeModal();
      showToast(`📋 ${t('importedCount')} ${count}`);
    });
  });
}

function openSyncModal() {
  const user = cloudSync.user;
  const statusTextMap = {
    local: t('syncStatusLocal'),
    connecting: t('syncStatusSyncing'),
    syncing: t('syncStatusSyncing'),
    synced: t('syncStatusSynced'),
    offline: t('syncStatusOffline'),
    error: t('syncStatusError'),
  };

  if (user) {
    openModal(t('syncTitle'), `
      <div class="sync-status-card">
        <span class="sync-dot ${cloudSync.status}"></span>
        <div>
          <div>${escapeHtml(statusTextMap[cloudSync.status] || t('syncStatusSynced'))}</div>
          <div class="ac-sub">${escapeHtml(t('signedInAs'))}: ${escapeHtml(user.email)}</div>
        </div>
      </div>
      <div class="tools-stack">
        <button class="btn btn-primary" id="btn-sync-now">🔄 ${escapeHtml(t('syncNow'))}</button>
        <button class="btn btn-danger-ghost" id="btn-sign-out">${escapeHtml(t('signOut'))}</button>
      </div>
    `, (body) => {
      body.querySelector('#btn-sync-now').addEventListener('click', async () => {
        await cloudSync.pushNow();
        closeModal();
      });
      body.querySelector('#btn-sign-out').addEventListener('click', async () => {
        await cloudSync.signOut();
        closeModal();
        showToast(t('signedOutToast'));
      });
    });
    return;
  }

  let mode = 'signin';
  const renderAuthForm = (msg = '', isError = false) => {
    openModal(t('syncTitle'), `
      <p class="muted-text" style="margin-top:0">${escapeHtml(t('syncDesc'))}</p>
      <div class="segmented-control" style="margin-bottom:14px;width:100%">
        <button type="button" class="seg-btn ${mode === 'signin' ? 'active' : ''}" data-auth-mode="signin" style="flex:1">${escapeHtml(t('signIn'))}</button>
        <button type="button" class="seg-btn ${mode === 'signup' ? 'active' : ''}" data-auth-mode="signup" style="flex:1">${escapeHtml(t('signUp'))}</button>
      </div>
      ${msg ? `<div class="${isError ? 'auth-error' : 'auth-info'}">${escapeHtml(msg)}</div>` : ''}
      <form id="auth-form">
        <div class="form-group">
          <label>${escapeHtml(t('emailLabel'))}</label>
          <input type="email" name="email" class="text-input" required autocomplete="email" placeholder="twoj@email.pl" />
        </div>
        <div class="form-group">
          <label>${escapeHtml(t('passwordLabel'))}</label>
          <input type="password" name="password" class="text-input" required minlength="6" autocomplete="${mode === 'signin' ? 'current-password' : 'new-password'}" />
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-ghost" data-close>${escapeHtml(t('cancel'))}</button>
          <button type="submit" class="btn btn-primary" id="auth-submit">${escapeHtml(mode === 'signin' ? t('signIn') : t('signUp'))}</button>
        </div>
      </form>
    `, (body) => {
      body.querySelectorAll('[data-auth-mode]').forEach(btn => {
        btn.addEventListener('click', () => {
          mode = btn.dataset.authMode;
          renderAuthForm();
        });
      });
      body.querySelector('[data-close]').addEventListener('click', closeModal);
      body.querySelector('#auth-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = body.querySelector('#auth-submit');
        submitBtn.disabled = true;
        const fd = new FormData(e.target);
        const email = String(fd.get('email')).trim();
        const password = String(fd.get('password'));

        if (mode === 'signin') {
          const { error } = await cloudSync.signIn(email, password);
          if (error) {
            renderAuthForm(error.message, true);
          } else {
            closeModal();
            showToast(`☁️ ${t('signedInToast')}`);
          }
        } else {
          const { data, error } = await cloudSync.signUp(email, password);
          if (error) {
            renderAuthForm(error.message, true);
          } else if (data?.session) {
            closeModal();
            showToast(`☁️ ${t('signedInToast')}`);
          } else {
            mode = 'signin';
            renderAuthForm(t('signUpConfirmNote'), false);
          }
        }
      });
    });
  };
  renderAuthForm();
}

function openToolsModal() {
  openModal(t('tools'), `
    <div class="tools-stack">
      <button class="tool-card-btn" id="tool-aisle-order">
        <span>🗺️ ${escapeHtml(t('aisleOrderTitle'))}</span>
        <span>→</span>
      </button>
      <button class="tool-card-btn" id="tool-recipe">
        <span>📋 ${escapeHtml(t('recipeImportTitle'))}</span>
        <span>→</span>
      </button>
      <button class="tool-card-btn" id="tool-copy-text">
        <span>💬 ${escapeHtml(t('copyText'))}</span>
        <span>→</span>
      </button>
      <button class="tool-card-btn" id="tool-copy-link">
        <span>🔗 ${escapeHtml(t('copyLink'))}</span>
        <span>→</span>
      </button>
      <button class="tool-card-btn" id="tool-export-json">
        <span>💾 ${escapeHtml(t('exportJson'))}</span>
        <span>→</span>
      </button>
      <button class="tool-card-btn" id="tool-import-json">
        <span>📂 ${escapeHtml(t('importJson'))}</span>
        <span>→</span>
      </button>
      <input type="file" id="json-file-input" accept=".json" class="hidden" />
    </div>
  `, (body) => {
    body.querySelector('#tool-aisle-order').addEventListener('click', openAisleOrderModal);
    body.querySelector('#tool-recipe').addEventListener('click', openRecipeImportModal);
    body.querySelector('#tool-copy-text').addEventListener('click', () => {
      copyActiveListAsText();
      closeModal();
    });
    body.querySelector('#tool-copy-link').addEventListener('click', () => {
      copyShareLink();
      closeModal();
    });
    body.querySelector('#tool-export-json').addEventListener('click', () => {
      const blob = new Blob([store.exportBackupJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `koszyk-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      closeModal();
    });
    const fileInput = body.querySelector('#json-file-input');
    body.querySelector('#tool-import-json').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const ok = store.importBackupJSON(String(reader.result));
        showToast(ok ? t('backupRestored') : t('invalidBackup'));
        closeModal();
      };
      reader.readAsText(file);
    });
  });
}

function openAisleOrderModal() {
  const renderOrderBody = () => {
    const rows = store.state.aisleOrder.map((catId, idx) => {
      const cat = CATEGORY_MAP[catId];
      if (!cat) return '';
      return `
        <div class="aisle-order-row">
          <span>${cat.icon} ${escapeHtml(getCatLabel(catId))}</span>
          <div style="display:flex;gap:4px">
            <button type="button" class="btn btn-ghost btn-xs" data-move="${catId}" data-dir="-1" ${idx === 0 ? 'disabled' : ''}>▲</button>
            <button type="button" class="btn btn-ghost btn-xs" data-move="${catId}" data-dir="1" ${idx === store.state.aisleOrder.length - 1 ? 'disabled' : ''}>▼</button>
          </div>
        </div>
      `;
    }).join('');

    openModal(t('aisleOrderTitle'), `
      <p class="muted-text" style="margin-top:0">${escapeHtml(t('aisleOrderDesc'))}</p>
      <div class="aisle-order-list">${rows}</div>
      <div class="modal-footer" style="justify-content:space-between">
        <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-aisles">${escapeHtml(t('resetOrder'))}</button>
        <button type="button" class="btn btn-primary btn-sm" data-close>${escapeHtml(t('close'))}</button>
      </div>
    `, (body) => {
      body.querySelectorAll('[data-move]').forEach(btn => {
        btn.addEventListener('click', () => {
          store.moveAisle(btn.dataset.move, Number(btn.dataset.dir));
          renderOrderBody();
        });
      });
      body.querySelector('#btn-reset-aisles').addEventListener('click', () => {
        store.resetAisleOrder();
        renderOrderBody();
      });
      body.querySelector('[data-close]').addEventListener('click', closeModal);
    });
  };
  renderOrderBody();
}

function copyActiveListAsText() {
  const list = store.getActiveList();
  if (!list) return;
  const unchecked = list.items.filter(i => !i.checked);
  const lines = [`🛒 ${list.name}`, ''];
  const orderIdx = Object.fromEntries(store.state.aisleOrder.map((id, i) => [id, i]));
  const groups = new Map();
  for (const item of unchecked) {
    const cat = item.category || 'other';
    if (!groups.has(cat)) groups.set(cat, []);
    groups.get(cat).push(item);
  }
  const sortedCats = [...groups.keys()].sort((a, b) => (orderIdx[a] ?? 99) - (orderIdx[b] ?? 99));
  for (const catId of sortedCats) {
    const cat = CATEGORY_MAP[catId] || CATEGORY_MAP.other;
    lines.push(`${cat.icon} ${getCatLabel(catId)}:`);
    for (const it of groups.get(catId)) {
      const notePart = it.note ? ` (${it.note})` : '';
      lines.push(`  • ${it.name} — ${it.qty} ${it.unit}${notePart}`);
    }
    lines.push('');
  }
  navigator.clipboard?.writeText(lines.join('\n')).then(() => {
    showToast(t('copiedText'));
  }).catch(() => {
    showToast(t('copiedText'));
  });
}

function copyShareLink() {
  const hash = store.encodeActiveListToShareHash();
  const url = `${window.location.origin}${window.location.pathname}${hash}`;
  navigator.clipboard?.writeText(url).then(() => {
    showToast(t('copiedLink'), { duration: 4200 });
  }).catch(() => {
    prompt('Link:', url);
  });
}

// === MOBILE SIDEBAR ===
function openSidebarMobile() {
  els.sidebar.classList.add('open');
  els.sidebarBackdrop.classList.remove('hidden');
}

function closeSidebarMobile() {
  els.sidebar.classList.remove('open');
  els.sidebarBackdrop.classList.add('hidden');
}

// === EVENT LISTENERS ===
function bindEvents() {
  store.subscribe(renderAll);

  // Navigation tabs
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      store.setTab(btn.dataset.tab);
      closeSidebarMobile();
    });
  });

  // Mobile sidebar
  els.btnSidebarToggle.addEventListener('click', openSidebarMobile);
  els.sidebarBackdrop.addEventListener('click', closeSidebarMobile);

  // Theme & Language & Shopping Mode
  els.btnTheme.addEventListener('click', () => {
    store.setTheme(store.state.theme === 'dark' ? 'light' : 'dark');
  });
  els.btnLang.addEventListener('click', () => {
    store.setLang(store.state.lang === 'pl' ? 'en' : 'pl');
  });
  els.btnShoppingMode.addEventListener('click', () => {
    store.toggleShoppingMode();
    vibrate(15);
  });

  // Tools & Modals
  els.btnSync.addEventListener('click', openSyncModal);
  els.btnTools.addEventListener('click', openToolsModal);
  els.mobBtnTools.addEventListener('click', openToolsModal);
  els.btnNewList.addEventListener('click', openNewListModal);
  els.btnEditList.addEventListener('click', openEditListModal);
  els.btnRecipeImport.addEventListener('click', openRecipeImportModal);
  els.btnShareList.addEventListener('click', copyShareLink);

  els.modalClose.addEventListener('click', closeModal);
  els.modalOverlay.addEventListener('click', (e) => {
    if (e.target === els.modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      hideAutocomplete();
    }
  });

  // Sidebar list selection
  els.listsContainer.addEventListener('click', (e) => {
    const row = e.target.closest('[data-list-id]');
    if (!row) return;
    store.selectList(row.dataset.listId);
    closeSidebarMobile();
  });

  // Templates
  els.templatesContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-template-id]');
    if (!btn) return;
    const tpl = TEMPLATES.find(x => x.id === btn.dataset.templateId);
    if (!tpl) return;
    for (const catId of tpl.items) {
      const item = makeItemFromCatalog(catId);
      if (item) store.addItem(item);
    }
    showToast(`${tpl.icon} ${t('addedTemplate')}`);
    closeSidebarMobile();
  });

  // Smart Add Form + Autocomplete
  els.addItemInput.addEventListener('input', updateAutocomplete);
  els.addItemInput.addEventListener('keydown', (e) => {
    if (acResults.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      acIndex = (acIndex + 1) % acResults.length;
      updateAutocompleteSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      acIndex = (acIndex - 1 + acResults.length) % acResults.length;
      updateAutocompleteSelection();
    } else if (e.key === 'Enter' && acIndex >= 0) {
      e.preventDefault();
      addFromCatalogItem(acResults[acIndex]);
      els.addItemInput.value = '';
      hideAutocomplete();
    }
  });

  els.acDropdown.addEventListener('click', (e) => {
    const row = e.target.closest('[data-ac-idx]');
    if (!row) return;
    const prod = acResults[Number(row.dataset.acIdx)];
    if (prod) {
      addFromCatalogItem(prod);
      els.addItemInput.value = '';
      hideAutocomplete();
      els.addItemInput.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.add-bar-wrap')) hideAutocomplete();
  });

  els.addItemForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = els.addItemInput.value.trim();
    if (!raw) return;
    const parsed = parseNaturalInput(raw);
    if (parsed) {
      const res = store.addItem(parsed);
      vibrate(10);
      if (res.inPantry) {
        showToast(`🏠 ${t('pantryWarnToast')}`);
      }
    }
    els.addItemInput.value = '';
    hideAutocomplete();
  });

  els.btnVoice.addEventListener('click', startVoiceInput);

  // Sort segmented control
  document.querySelectorAll('.seg-btn').forEach(btn => {
    btn.addEventListener('click', () => store.setSortMode(btn.dataset.sort));
  });

  // Frequent suggestions click
  els.suggestionsStrip.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-suggest-id]');
    if (!chip) return;
    const prod = CATALOG.find(p => p.id === chip.dataset.suggestId);
    if (prod) addFromCatalogItem(prod);
  });

  // Active & checked item actions
  const handleItemClick = (e) => {
    const row = e.target.closest('[data-item-id]');
    if (!row) return;
    const itemId = row.dataset.itemId;
    const actionEl = e.target.closest('[data-action]');
    const action = actionEl?.dataset.action || (store.state.shoppingMode ? 'toggle' : 'edit');

    if (action === 'toggle') {
      store.toggleItem(itemId);
      vibrate(14);
    } else if (action === 'delete') {
      store.removeItem(itemId);
      showToast(t('itemRemoved'), { undo: true });
    } else if (action === 'edit') {
      openEditItemModal(itemId);
    }
  };

  els.itemsContainer.addEventListener('click', handleItemClick);
  els.checkedItemsContainer.addEventListener('click', handleItemClick);

  els.btnToggleChecked.addEventListener('click', () => store.toggleCheckedCollapsed());
  els.btnUncheckAll.addEventListener('click', () => {
    store.uncheckAll();
    showToast(t('allUnchecked'));
  });
  els.btnClearChecked.addEventListener('click', () => {
    const count = store.clearChecked();
    if (count > 0) showToast(t('checkedCleared'), { undo: true });
  });

  // Catalog view interactions
  els.catalogSearch.addEventListener('input', (e) => {
    catalogSearchQuery = e.target.value;
    renderCatalog();
  });

  els.catalogCategoryPills.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-cat]');
    if (!pill) return;
    catalogCategoryFilter = pill.dataset.cat;
    renderCatalog();
  });

  els.catalogGrid.addEventListener('click', (e) => {
    const card = e.target.closest('[data-catalog-id]');
    if (!card) return;
    const prod = CATALOG.find(p => p.id === card.dataset.catalogId);
    if (prod) addFromCatalogItem(prod);
  });

  // Pantry view interactions
  els.pantryAddForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = els.pantryAddInput.value.trim();
    if (!raw) return;
    const parsed = parseNaturalInput(raw);
    if (parsed) {
      store.addPantryItem(parsed);
      els.pantryAddInput.value = '';
    }
  });

  els.pantryList.addEventListener('click', (e) => {
    const row = e.target.closest('[data-pantry-id]');
    if (!row) return;
    const pantryId = row.dataset.pantryId;
    const actionBtn = e.target.closest('[data-pantry-action]');
    if (!actionBtn) return;
    const action = actionBtn.dataset.pantryAction;

    if (action === 'cycle') {
      store.cyclePantryStatus(pantryId);
    } else if (action === 'delete') {
      store.removePantryItem(pantryId);
    } else if (action === 'to-list') {
      const entry = store.state.pantry.find(p => p.id === pantryId);
      if (entry) {
        const prod = entry.catalogId ? CATALOG.find(c => c.id === entry.catalogId) : null;
        store.addItem({
          catalogId: entry.catalogId,
          name: entry.name,
          category: entry.category,
          qty: prod ? prod.defaultQty : 1,
          unit: prod ? prod.defaultUnit : 'szt.',
          price: prod ? store.getLearnedPrice(prod.id, prod.pl, prod.estPrice) : 0,
          icon: entry.icon,
        });
        showToast(`${entry.icon} ${entry.name} — ${t('addedToList')}`);
      }
    }
  });
}

function updateAutocompleteSelection() {
  els.acDropdown.querySelectorAll('.ac-item').forEach((el, idx) => {
    el.classList.toggle('selected', idx === acIndex);
  });
}

// === INIT ===
function init() {
  // Check for incoming shared list URL hash
  if (window.location.hash.startsWith('#share=')) {
    const imported = store.importFromShareHash(window.location.hash);
    if (imported) {
      history.replaceState(null, '', window.location.pathname);
      setTimeout(() => showToast(`🔗 ${t('sharedListImported')}: ${imported.name}`), 300);
    }
  }

  bindEvents();
  renderAll();

  // Wire Supabase Cloud Sync
  store.onLocalMutation(() => cloudSync.schedulePush());
  cloudSync.onStatusChange(() => updateSyncIndicator());
  cloudSync.init();

  // Register Service Worker for offline PWA support
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(() => { /* noop */ });
  }
}

init();
