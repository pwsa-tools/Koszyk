// Local-First Persistent State Store (localStorage + URL Share + Backup)
import { CATEGORIES, CATALOG, normalizePolish } from './catalog.js';

const STORAGE_KEY = 'koszyk_shopping_app_v1';

const DEFAULT_AISLE_ORDER = CATEGORIES.map(c => c.id);

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function createInitialState() {
  const starterListId = 'list-' + uid();
  return {
    lang: 'pl',
    theme: window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    activeTab: 'list', // 'list' | 'catalog' | 'pantry'
    activeListId: starterListId,
    sortMode: 'aisle', // 'aisle' | 'alpha' | 'recent'
    shoppingMode: false,
    checkedCollapsed: false,
    aisleOrder: [...DEFAULT_AISLE_ORDER],
    priceMemory: {}, // { catalogId or normalizedName: number }
    frequencyMap: {
      'chleb': 5, 'mleko': 5, 'maslo': 4, 'jajka': 4, 'ser-zolty': 4,
      'pomidory': 3, 'ogorki-swieze': 3, 'ziemniaki': 3, 'banany': 3,
      'piers-z-kurczaka': 2, 'woda-niegazowana': 2, 'papier-toaletowy': 2,
    },
    lists: [
      {
        id: starterListId,
        name: 'Zakupy tygodniowe',
        color: '#16a34a',
        budget: 150,
        createdAt: Date.now(),
        items: [
          makeItemFromCatalog('chleb'),
          makeItemFromCatalog('maslo'),
          makeItemFromCatalog('ser-zolty'),
          makeItemFromCatalog('mleko'),
          makeItemFromCatalog('pomidory'),
          makeItemFromCatalog('jablka'),
        ].filter(Boolean),
      },
    ],
    pantry: [
      { id: 'pan-1', name: 'Sól', catalogId: 'sol', category: 'pantry', icon: '🧂', status: 'in_stock' },
      { id: 'pan-2', name: 'Olej rzepakowy', catalogId: 'olej-rzepakowy', category: 'spices', icon: '🫒', status: 'in_stock' },
      { id: 'pan-3', name: 'Mąka pszenna', catalogId: 'maka-pszenna', category: 'pantry', icon: '🌾', status: 'low' },
    ],
  };
}

export function makeItemFromCatalog(catalogId, overrides = {}) {
  const prod = CATALOG.find(c => c.id === catalogId);
  if (!prod) return null;
  return {
    id: 'item-' + uid(),
    catalogId: prod.id,
    name: prod.pl,
    category: prod.category,
    qty: prod.defaultQty,
    unit: prod.defaultUnit,
    price: prod.estPrice,
    icon: prod.icon,
    note: '',
    urgent: false,
    checked: false,
    createdAt: Date.now(),
    ...overrides,
  };
}

export class Store {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
    this.mutationListeners = new Set();
    this.lastUndo = null;
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      const base = createInitialState();
      const merged = { ...base, ...parsed };
      if (!Array.isArray(merged.lists) || merged.lists.length === 0) {
        merged.lists = base.lists;
        merged.activeListId = base.lists[0].id;
      }
      if (!merged.lists.some(l => l.id === merged.activeListId)) {
        merged.activeListId = merged.lists[0].id;
      }
      // Ensure aisleOrder contains all categories
      const existing = new Set(merged.aisleOrder || []);
      for (const id of DEFAULT_AISLE_ORDER) {
        if (!existing.has(id)) merged.aisleOrder.push(id);
      }
      return merged;
    } catch {
      return createInitialState();
    }
  }

  save({ remote = false } = {}) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors
    }
    for (const fn of this.listeners) fn(this.state);
    if (!remote) {
      for (const fn of this.mutationListeners) fn(this.state);
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onLocalMutation(fn) {
    this.mutationListeners.add(fn);
    return () => this.mutationListeners.delete(fn);
  }

  getSyncablePayload() {
    return {
      lists: this.state.lists,
      pantry: this.state.pantry,
      aisleOrder: this.state.aisleOrder,
      priceMemory: this.state.priceMemory,
      frequencyMap: this.state.frequencyMap,
      activeListId: this.state.activeListId,
      sortMode: this.state.sortMode,
    };
  }

  applyRemoteState(remoteState) {
    if (!remoteState || !Array.isArray(remoteState.lists) || remoteState.lists.length === 0) return;
    this.state.lists = remoteState.lists;
    if (Array.isArray(remoteState.pantry)) this.state.pantry = remoteState.pantry;
    if (Array.isArray(remoteState.aisleOrder)) this.state.aisleOrder = remoteState.aisleOrder;
    if (remoteState.priceMemory) this.state.priceMemory = remoteState.priceMemory;
    if (remoteState.frequencyMap) this.state.frequencyMap = remoteState.frequencyMap;
    if (remoteState.sortMode) this.state.sortMode = remoteState.sortMode;
    if (!this.state.lists.some(l => l.id === this.state.activeListId)) {
      this.state.activeListId = remoteState.activeListId && this.state.lists.some(l => l.id === remoteState.activeListId)
        ? remoteState.activeListId
        : this.state.lists[0].id;
    }
    this.save({ remote: true });
  }

  getActiveList() {
    return this.state.lists.find(l => l.id === this.state.activeListId) || this.state.lists[0];
  }

  setLang(lang) {
    this.state.lang = lang;
    this.save();
  }

  setTheme(theme) {
    this.state.theme = theme;
    this.save();
  }

  setTab(tab) {
    this.state.activeTab = tab;
    this.save();
  }

  setSortMode(mode) {
    this.state.sortMode = mode;
    this.save();
  }

  toggleShoppingMode() {
    this.state.shoppingMode = !this.state.shoppingMode;
    this.save();
  }

  toggleCheckedCollapsed() {
    this.state.checkedCollapsed = !this.state.checkedCollapsed;
    this.save();
  }

  // === LIST MANAGEMENT ===
  selectList(listId) {
    if (this.state.lists.some(l => l.id === listId)) {
      this.state.activeListId = listId;
      this.state.activeTab = 'list';
      this.save();
    }
  }

  createList(name, budget = 0, color = '#16a34a') {
    const list = {
      id: 'list-' + uid(),
      name: name.trim() || 'Nowa lista',
      color,
      budget: Number(budget) || 0,
      createdAt: Date.now(),
      items: [],
    };
    this.state.lists.unshift(list);
    this.state.activeListId = list.id;
    this.state.activeTab = 'list';
    this.save();
    return list;
  }

  updateList(listId, updates) {
    const list = this.state.lists.find(l => l.id === listId);
    if (!list) return;
    Object.assign(list, updates);
    this.save();
  }

  duplicateList(listId) {
    const orig = this.state.lists.find(l => l.id === listId);
    if (!orig) return;
    const copy = {
      ...orig,
      id: 'list-' + uid(),
      name: `${orig.name} (kopia)`,
      createdAt: Date.now(),
      items: orig.items.map(it => ({ ...it, id: 'item-' + uid(), checked: false })),
    };
    this.state.lists.unshift(copy);
    this.state.activeListId = copy.id;
    this.save();
    return copy;
  }

  deleteList(listId) {
    if (this.state.lists.length <= 1) {
      // Clear items if it's the last list
      this.state.lists[0].items = [];
      this.save();
      return;
    }
    this.state.lists = this.state.lists.filter(l => l.id !== listId);
    if (this.state.activeListId === listId) {
      this.state.activeListId = this.state.lists[0].id;
    }
    this.save();
  }

  // === ITEM MANAGEMENT ===
  getLearnedPrice(catalogId, name, fallbackPrice) {
    if (catalogId && this.state.priceMemory[catalogId] != null) {
      return this.state.priceMemory[catalogId];
    }
    const key = normalizePolish(name);
    if (this.state.priceMemory[key] != null) {
      return this.state.priceMemory[key];
    }
    return fallbackPrice || 0;
  }

  isInPantry(catalogId, name) {
    const norm = normalizePolish(name);
    return this.state.pantry.some(p =>
      p.status === 'in_stock' &&
      ((catalogId && p.catalogId === catalogId) || normalizePolish(p.name) === norm)
    );
  }

  addItem(itemData) {
    const list = this.getActiveList();
    if (!list) return { status: 'error' };

    const normName = normalizePolish(itemData.name);
    // Check if an unchecked item with same catalogId or name already exists
    const existing = list.items.find(it =>
      !it.checked && (
        (itemData.catalogId && it.catalogId === itemData.catalogId) ||
        normalizePolish(it.name) === normName
      )
    );

    // Track frequency
    const freqKey = itemData.catalogId || normName;
    this.state.frequencyMap[freqKey] = (this.state.frequencyMap[freqKey] || 0) + 1;

    const inPantry = this.isInPantry(itemData.catalogId, itemData.name);

    if (existing) {
      existing.qty = roundQty((Number(existing.qty) || 1) + (Number(itemData.qty) || 1));
      if (itemData.note && !existing.note) existing.note = itemData.note;
      this.save();
      return { status: 'incremented', item: existing, inPantry };
    }

    const price = itemData.price > 0
      ? itemData.price
      : this.getLearnedPrice(itemData.catalogId, itemData.name, itemData.price);

    const newItem = {
      id: 'item-' + uid(),
      catalogId: itemData.catalogId || null,
      name: itemData.name.trim(),
      category: itemData.category || 'other',
      qty: Number(itemData.qty) || 1,
      unit: itemData.unit || 'szt.',
      price: Number(price) || 0,
      icon: itemData.icon || '📦',
      note: itemData.note || '',
      urgent: Boolean(itemData.urgent),
      checked: false,
      createdAt: Date.now(),
    };

    list.items.unshift(newItem);
    this.save();
    return { status: 'added', item: newItem, inPantry };
  }

  toggleItem(itemId) {
    const list = this.getActiveList();
    if (!list) return;
    const item = list.items.find(i => i.id === itemId);
    if (!item) return;
    item.checked = !item.checked;
    item.checkedAt = item.checked ? Date.now() : null;
    this.save();
    return item;
  }

  updateItem(itemId, updates) {
    const list = this.getActiveList();
    if (!list) return;
    const item = list.items.find(i => i.id === itemId);
    if (!item) return;
    Object.assign(item, updates);

    // Remember user's custom price for future additions!
    if (updates.price !== undefined && Number(updates.price) >= 0) {
      const key = item.catalogId || normalizePolish(item.name);
      this.state.priceMemory[key] = Number(updates.price);
    }
    this.save();
  }

  removeItem(itemId) {
    const list = this.getActiveList();
    if (!list) return null;
    const idx = list.items.findIndex(i => i.id === itemId);
    if (idx === -1) return null;
    const [removed] = list.items.splice(idx, 1);
    this.lastUndo = { type: 'removeItem', listId: list.id, item: removed, index: idx };
    this.save();
    return removed;
  }

  undoLast() {
    if (!this.lastUndo) return false;
    const action = this.lastUndo;
    this.lastUndo = null;
    if (action.type === 'removeItem') {
      const list = this.state.lists.find(l => l.id === action.listId);
      if (list) {
        list.items.splice(action.index, 0, action.item);
        this.save();
        return true;
      }
    } else if (action.type === 'clearChecked') {
      const list = this.state.lists.find(l => l.id === action.listId);
      if (list) {
        list.items.push(...action.items);
        this.save();
        return true;
      }
    }
    return false;
  }

  uncheckAll() {
    const list = this.getActiveList();
    if (!list) return;
    for (const item of list.items) item.checked = false;
    this.save();
  }

  clearChecked() {
    const list = this.getActiveList();
    if (!list) return 0;
    const checked = list.items.filter(i => i.checked);
    if (checked.length === 0) return 0;
    this.lastUndo = { type: 'clearChecked', listId: list.id, items: checked };
    list.items = list.items.filter(i => !i.checked);
    this.save();
    return checked.length;
  }

  // === PANTRY ===
  addPantryItem(itemData) {
    const norm = normalizePolish(itemData.name);
    const existing = this.state.pantry.find(p => normalizePolish(p.name) === norm);
    if (existing) {
      existing.status = 'in_stock';
      this.save();
      return existing;
    }
    const entry = {
      id: 'pan-' + uid(),
      name: itemData.name.trim(),
      catalogId: itemData.catalogId || null,
      category: itemData.category || 'other',
      icon: itemData.icon || '📦',
      status: 'in_stock', // 'in_stock' | 'low' | 'out'
    };
    this.state.pantry.unshift(entry);
    this.save();
    return entry;
  }

  cyclePantryStatus(pantryId) {
    const entry = this.state.pantry.find(p => p.id === pantryId);
    if (!entry) return;
    const next = { in_stock: 'low', low: 'out', out: 'in_stock' };
    entry.status = next[entry.status] || 'in_stock';
    this.save();
  }

  removePantryItem(pantryId) {
    this.state.pantry = this.state.pantry.filter(p => p.id !== pantryId);
    this.save();
  }

  // === AISLE ORDER ===
  moveAisle(catId, direction) {
    const idx = this.state.aisleOrder.indexOf(catId);
    if (idx === -1) return;
    const newIdx = idx + direction;
    if (newIdx < 0 || newIdx >= this.state.aisleOrder.length) return;
    const arr = [...this.state.aisleOrder];
    [arr[idx], arr[newIdx]] = [arr[newIdx], arr[idx]];
    this.state.aisleOrder = arr;
    this.save();
  }

  resetAisleOrder() {
    this.state.aisleOrder = [...DEFAULT_AISLE_ORDER];
    this.save();
  }

  // === SHARE & BACKUP ===
  encodeActiveListToShareHash() {
    const list = this.getActiveList();
    if (!list) return '';
    const payload = {
      n: list.name,
      b: list.budget || 0,
      i: list.items.map(it => [it.name, it.qty, it.unit, it.category, it.price || 0, it.note || '', it.checked ? 1 : 0, it.icon || '📦', it.catalogId || '']),
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => { bin += String.fromCharCode(b); });
    return '#share=' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  importFromShareHash(hash) {
    if (!hash || !hash.startsWith('#share=')) return null;
    try {
      let b64 = hash.slice(7).replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, ch => ch.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      const list = {
        id: 'list-' + uid(),
        name: payload.n || 'Udostępniona lista',
        color: '#2563eb',
        budget: Number(payload.b) || 0,
        createdAt: Date.now(),
        items: (payload.i || []).map(([name, qty, unit, category, price, note, checked, icon, catalogId]) => ({
          id: 'item-' + uid(),
          name,
          qty: Number(qty) || 1,
          unit: unit || 'szt.',
          category: category || 'other',
          price: Number(price) || 0,
          note: note || '',
          checked: Boolean(checked),
          icon: icon || '📦',
          catalogId: catalogId || null,
          urgent: false,
          createdAt: Date.now(),
        })),
      };
      this.state.lists.unshift(list);
      this.state.activeListId = list.id;
      this.state.activeTab = 'list';
      this.save();
      return list;
    } catch {
      return null;
    }
  }

  exportBackupJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importBackupJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed || !Array.isArray(parsed.lists)) return false;
      this.state = { ...createInitialState(), ...parsed };
      if (!this.state.lists.some(l => l.id === this.state.activeListId)) {
        this.state.activeListId = this.state.lists[0]?.id;
      }
      this.save();
      return true;
    } catch {
      return false;
    }
  }
}

function roundQty(n) {
  return Math.round(n * 100) / 100;
}
