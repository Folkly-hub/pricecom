/**
 * PC Price Compare - Single Page Application Engine (SPA) with Thai/EN i18n
 */

const STORAGE_KEYS = {
    FAVORITES: 'pc_compare_favorites',
    COMPARE: 'pc_compare_list'
};

function getStoredFavorites() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
    updateNavCounters();
    if (currentTab === 'favorites') renderFavoritesView();
}

function isFavorite(productId) {
    return getStoredFavorites().includes(Number(productId));
}

function toggleFavorite(productId) {
    const id = Number(productId);
    let favs = getStoredFavorites();
    let isAdded = false;

    if (favs.includes(id)) {
        favs = favs.filter(item => item !== id);
        showToast(currentLang === 'th' ? 'ลบออกจากรายการโปรดแล้ว' : 'Removed from favorites', 'info');
    } else {
        favs.push(id);
        isAdded = true;
        showToast(currentLang === 'th' ? 'บันทึกลงในรายการโปรดแล้ว ❤️' : 'Added to favorites ❤️', 'success');
    }

    saveFavorites(favs);
    updateFavoriteButtons(id, isAdded);
    return isAdded;
}

function getStoredCompare() {
    try {
        const stored = localStorage.getItem(STORAGE_KEYS.COMPARE);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

function saveCompare(compareList) {
    localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareList));
    updateNavCounters();
    updateCompareDock();
    if (currentTab === 'compare') renderCompareView();
}

function isInCompare(productId) {
    return getStoredCompare().includes(Number(productId));
}

function toggleCompare(productId) {
    const id = Number(productId);
    let list = getStoredCompare();
    let isAdded = false;

    if (list.includes(id)) {
        list = list.filter(item => item !== id);
        showToast(currentLang === 'th' ? 'ลบออกจากรายการเปรียบเทียบแล้ว' : 'Removed from comparison', 'info');
    } else {
        if (list.length >= 3) {
            showToast(currentLang === 'th' ? 'เปรียบเทียบได้สูงสุด 3 ชิ้นพร้อมกันครับ' : 'You can compare up to 3 products at a time!', 'warn');
            return false;
        }
        list.push(id);
        isAdded = true;
        showToast(currentLang === 'th' ? `เพิ่มในรายการเปรียบเทียบแล้ว (${list.length}/3)` : `Added to compare (${list.length}/3)`, 'success');
    }

    saveCompare(list);
    updateCompareButtons(id, isAdded);
    return isAdded;
}

function removeFromCompare(productId) {
    const id = Number(productId);
    let list = getStoredCompare();
    list = list.filter(item => item !== id);
    saveCompare(list);
    updateCompareButtons(id, false);
    showToast(currentLang === 'th' ? 'ลบออกจากรายการเปรียบเทียบแล้ว' : 'Removed from comparison', 'info');
}

function clearCompare() {
    saveCompare([]);
    document.querySelectorAll('.btn-compare-card, .quick-btn[data-compare-id]').forEach(btn => {
        btn.classList.remove('active', 'active-compare');
        if (btn.classList.contains('btn-compare-card')) btn.textContent = t('addCompare');
    });
    showToast(currentLang === 'th' ? 'ล้างรายการเปรียบเทียบทั้งหมดแล้ว' : 'Comparison list cleared', 'info');
}

function updateNavCounters() {
    const favs = getStoredFavorites();
    const compareList = getStoredCompare();

    document.querySelectorAll('.favorites-badge-count').forEach(b => {
        b.textContent = favs.length;
        b.style.display = favs.length > 0 ? 'inline-flex' : 'none';
    });

    document.querySelectorAll('.compare-badge-count').forEach(b => {
        b.textContent = compareList.length;
        b.style.display = compareList.length > 0 ? 'inline-flex' : 'none';
    });
}

function updateFavoriteButtons(productId, isFav) {
    document.querySelectorAll(`[data-fav-id="${productId}"]`).forEach(btn => {
        if (isFav) {
            btn.classList.add('active-fav');
            btn.setAttribute('title', currentLang === 'th' ? 'ลบออกจากรายการโปรด' : 'Remove from Favorites');
        } else {
            btn.classList.remove('active-fav');
            btn.setAttribute('title', currentLang === 'th' ? 'บันทึกลงในรายการโปรด' : 'Add to Favorites');
        }
    });
}

function updateCompareButtons(productId, isComp) {
    document.querySelectorAll(`[data-compare-id="${productId}"]`).forEach(btn => {
        if (isComp) {
            btn.classList.add('active', 'active-compare');
            if (btn.classList.contains('btn-compare-card')) btn.textContent = t('inCompare');
        } else {
            btn.classList.remove('active', 'active-compare');
            if (btn.classList.contains('btn-compare-card')) btn.textContent = t('addCompare');
        }
    });
}

function showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    let icon = 'ℹ️';
    if (type === 'success') icon = '✓';
    if (type === 'warn') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 2800);
}

function updateCompareDock() {
    const compareList = getStoredCompare();
    let dock = document.getElementById('floatingCompareDock');

    if (!dock) {
        dock = document.createElement('div');
        dock.id = 'floatingCompareDock';
        dock.className = 'floating-compare-dock';
        document.body.appendChild(dock);
    }

    if (compareList.length === 0) {
        dock.classList.remove('visible');
        return;
    }

    const itemsHtml = compareList.map(id => {
        const product = window.PC_DATA ? window.PC_DATA.getProductById(id) : null;
        if (!product) return '';
        return `
            <div class="dock-thumb-wrap">
                <img src="${product.image}" alt="${product.name}" class="dock-thumb" />
                <span class="dock-thumb-remove" onclick="removeFromCompare(${product.id}); event.stopPropagation();" title="Remove">✕</span>
            </div>
        `;
    }).join('');

    dock.innerHTML = `
        <div class="dock-items">${itemsHtml}</div>
        <span class="dock-text">${t('dockCompareCount')} (${compareList.length}/3)</span>
        <button class="dock-btn" onclick="navigateTo('compare')">${t('dockCompareNow')}</button>
        <span class="dock-clear" onclick="clearCompare()" title="Clear">${t('dockClear')}</span>
    `;

    dock.classList.add('visible');
}
function renderProductCard(product) {
    const cheapest = window.PC_DATA.getCheapestStore(product);
    const priceDiff = window.PC_DATA.getPriceDifference(product);
    const isFav = isFavorite(product.id);
    const isComp = isInCompare(product.id);

    const storesPreview = product.stores.map(store => {
        const isLowest = store.price === cheapest.price;
        return `
            <div class="store-preview-item ${isLowest ? 'is-cheapest' : ''}">
                <span class="store-label">${store.name}</span>
                <span class="store-price-mini">${window.PC_DATA.formatCurrency(store.price)}</span>
            </div>
        `;
    }).join('');

    return `
        <div class="product-card" data-product-id="${product.id}">
            <div class="card-media" onclick="openProductModal(${product.id})" style="cursor: pointer;">
                <img src="${product.image}" alt="${product.name}" class="card-img" loading="lazy" />
                <span class="card-badge">${product.badge}</span>
                <div class="card-actions-quick" onclick="event.stopPropagation();">
                    <button class="quick-btn ${isFav ? 'active-fav' : ''}" data-fav-id="${product.id}" onclick="toggleFavorite(${product.id})" title="Favorite">
                        ❤️
                    </button>
                    <button class="quick-btn ${isComp ? 'active-compare' : ''}" data-compare-id="${product.id}" onclick="toggleCompare(${product.id})" title="Compare">
                        ⇄
                    </button>
                </div>
            </div>
            <div class="card-body">
                <div class="card-meta">
                    <span class="card-category">${product.category}</span>
                    <span class="card-rating">★ ${product.rating.toFixed(1)} (${product.reviewsCount})</span>
                </div>
                <div class="card-title" onclick="openProductModal(${product.id})" style="cursor: pointer;" title="${product.name}">${product.name}</div>
                
                <div class="card-stores-preview">
                    ${storesPreview}
                </div>

                <div class="card-price-section">
                    <div class="price-row">
                        <span class="price-from-label">${t('fromPrice')}</span>
                        <span class="price-amount">${cheapest.formattedPrice}</span>
                    </div>
                    <div class="cheapest-badge-row">
                        <span class="cheapest-store-tag">${t('lowestAt')} ${cheapest.storeName}</span>
                        ${priceDiff.savings > 0 ? `<span class="savings-tag">${t('saveAmount')} ${priceDiff.formattedSavings}</span>` : ''}
                    </div>
                </div>

                <div class="card-footer-actions">
                    <button class="btn-compare-card ${isComp ? 'active' : ''}" data-compare-id="${product.id}" onclick="toggleCompare(${product.id})">
                        ${isComp ? t('inCompare') : t('addCompare')}
                    </button>
                    <button class="btn-details" onclick="openProductModal(${product.id})">
                        ${t('viewDetails')}
                    </button>
                </div>
            </div>
        </div>
    `;
}

function initAutocompleteSearch(inputId, dropdownId) {
    const input = document.getElementById(inputId);
    const dropdown = document.getElementById(dropdownId);
    if (!input || !dropdown) return;

    input.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (!query) {
            dropdown.innerHTML = '';
            dropdown.classList.remove('active');
            return;
        }

        const results = window.PC_DATA.searchProducts(query).slice(0, 6);
        if (results.length === 0) {
            const noMsg = currentLang === 'th' ? `ไม่พบสินค้าสำหรับ "${query}"` : `No products found for "${query}"`;
            dropdown.innerHTML = `<div style="padding: 14px; text-align: center; color: var(--text-muted); font-size: 0.85rem;">${noMsg}</div>`;
            dropdown.classList.add('active');
            return;
        }

        dropdown.innerHTML = results.map(item => {
            const cheapest = window.PC_DATA.getCheapestStore(item);
            return `
                <div class="search-result-item" onclick="openProductModal(${item.id}); document.getElementById('${dropdownId}').classList.remove('active');" style="cursor: pointer;">
                    <img src="${item.image}" alt="${item.name}" class="search-thumb" />
                    <div class="search-info">
                        <div class="search-title">${item.name}</div>
                        <div class="search-meta">
                            <span>${item.category}</span>
                            <span>•</span>
                            <span style="color: var(--accent-cyan);">${cheapest.storeName}</span>
                        </div>
                    </div>
                    <div class="search-price">${cheapest.formattedPrice}</div>
                </div>
            `;
        }).join('');
        dropdown.classList.add('active');
    });

    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('active');
        }
    });

    input.addEventListener('focus', () => {
        if (input.value.trim().length > 0) dropdown.classList.add('active');
    });
}
function openProductModal(productId) {
    const product = window.PC_DATA.getProductById(productId);
    if (!product) return;

    let modal = document.getElementById('productDetailModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'productDetailModal';
        modal.className = 'modal-backdrop';
        modal.onclick = (e) => { if (e.target === modal) closeProductModal(); };
        document.body.appendChild(modal);
    }

    const cheapest = window.PC_DATA.getCheapestStore(product);
    const mostExpensive = window.PC_DATA.getMostExpensiveStore(product);
    const priceDiff = window.PC_DATA.getPriceDifference(product);
    const isFav = isFavorite(product.id);
    const isComp = isInCompare(product.id);

    const sortedStores = [...product.stores].sort((a, b) => a.price - b.price);
    const storeRows = sortedStores.map(store => {
        const isCheapest = store.price === cheapest.price;
        const isExpensive = store.price === mostExpensive.price && store.price !== cheapest.price;

        let statusBadge = `<span class="store-status-badge status-good">${t('statusGood')}</span>`;
        if (isCheapest) statusBadge = `<span class="store-status-badge status-cheapest">${t('statusCheapest')}</span>`;
        else if (isExpensive) statusBadge = `<span class="store-status-badge status-expensive">${t('statusExpensive')}</span>`;

        const storeClass = store.name.toLowerCase().replace(/[^a-z]/g, '');

        return `
            <tr class="${isCheapest ? 'cheapest-row' : ''}">
                <td>
                    <div class="store-brand-cell">
                        <span class="store-logo-dot ${storeClass}"></span>
                        <span>${store.name}</span>
                    </div>
                </td>
                <td>
                    <span class="store-price-cell" style="color: ${isCheapest ? 'var(--accent-emerald)' : 'var(--text-primary)'};">
                        ${window.PC_DATA.formatCurrency(store.price)}
                    </span>
                </td>
                <td>
                    <span style="color: var(--accent-emerald); font-weight: 600; font-size: 0.85rem;">✓ ${store.stockStatus}</span>
                </td>
                <td>${statusBadge}</td>
                <td style="color: var(--text-secondary); font-size: 0.85rem;">${store.warranty}</td>
                <td style="text-align: right;">
                    <a href="${store.storeUrl}" target="_blank" rel="noopener" class="btn-store-visit" title="Simulated Store Link">
                        ${t('buyDemo')}
                    </a>
                </td>
            </tr>
        `;
    }).join('');

    const specsHtml = Object.entries(product.specs || {}).map(([key, val]) => `
        <div class="spec-item">
            <span class="spec-label">${key}</span>
            <span class="spec-val">${val}</span>
        </div>
    `).join('');

    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-header">
                <div class="detail-badge-row" style="margin: 0; display: flex; align-items: center; gap: 8px;">
                    <span class="card-badge" style="position: static;">${product.badge}</span>
                    <span style="font-size: 0.85rem; font-weight: 700; color: var(--accent-cyan);">${product.brand}</span>
                </div>
                <button class="modal-close-btn" onclick="closeProductModal()">✕</button>
            </div>
            
            <div class="modal-body">
                <div class="product-detail-layout" style="margin-bottom: 2rem;">
                    <div class="detail-media-wrap">
                        <div class="detail-main-image-box">
                            <img src="${product.image}" alt="${product.name}" class="detail-main-img" />
                        </div>
                    </div>

                    <div class="detail-info">
                        <h2 class="detail-title" style="font-size: 1.85rem;">${product.name}</h2>
                        
                        <div class="detail-meta-row">
                            <span style="color: #facc15; font-weight: 700;">★ ${product.rating.toFixed(1)} (${product.reviewsCount} reviews)</span>
                            <span>Release: ${product.releaseYear}</span>
                            <span style="color: var(--accent-emerald); font-weight: 600;">✓ ${t('inStockStatus')}</span>
                        </div>

                        <p class="detail-desc">${product.description}</p>

                        <div class="best-price-hero-card">
                            <div class="best-price-top">
                                <div class="best-price-tag">${t('bestPriceFound')}</div>
                                <div class="best-price-store">${currentLang === 'th' ? 'ร้านที่ถูกที่สุด:' : 'Cheapest at:'} <strong style="color: var(--accent-cyan);">${cheapest.storeName}</strong></div>
                            </div>
                            <div class="best-price-num">${cheapest.formattedPrice}</div>
                            <div class="savings-highlight">
                                ${priceDiff.savings > 0 ? `
                                    <span>${t('youSave')}</span>
                                    <span class="savings-pill">${priceDiff.formattedSavings} (${priceDiff.percentSavings}%)</span>
                                    <span style="color: var(--text-secondary); font-size: 0.8rem;">${t('vsHighest')} (${mostExpensive.storeName} ${mostExpensive.formattedPrice})</span>
                                ` : `<span style="color: var(--text-secondary);">${t('samePrice')}</span>`}
                            </div>
                        </div>

                        <div class="detail-cta-bar">
                            <button class="btn-primary-action" onclick="toggleCompare(${product.id}); updateModalCompareBtn(this, ${product.id});">
                                ${isComp ? t('inCompare') : t('addCompare')}
                            </button>
                            <button class="btn-secondary-action ${isFav ? 'active-fav' : ''}" onclick="toggleFavorite(${product.id}); this.classList.toggle('active-fav');">
                                ❤️ ${currentLang === 'th' ? 'บันทึกในรายการโปรด' : 'Save to Favorites'}
                            </button>
                        </div>
                    </div>
                </div>

                <div class="section-title-wrap" style="margin-bottom: 0.75rem;">
                    <span class="section-badge">${currentLang === 'th' ? 'เปรียบเทียบราคา 3 ร้าน' : 'Store Price Comparison'}</span>
                    <h3 style="font-size: 1.3rem;">${t('storeTableHeading')}</h3>
                </div>
                <div class="comparison-table-wrap">
                    <table class="store-table">
                        <thead>
                            <tr>
                                <th>${t('thStore')}</th>
                                <th>${t('thPrice')}</th>
                                <th>${t('thStock')}</th>
                                <th>${t('thStatus')}</th>
                                <th>${t('thWarranty')}</th>
                                <th style="text-align: right;">${t('thAction')}</th>
                            </tr>
                        </thead>
                        <tbody>${storeRows}</tbody>
                    </table>
                </div>

                <section class="chart-card" style="margin-top: 2rem; margin-bottom: 2rem;">
                    <div class="chart-header">
                        <div class="section-title-wrap">
                            <span class="section-badge">${currentLang === 'th' ? 'แนวโน้มราคา' : 'Market Trends'}</span>
                            <h3 style="font-size: 1.3rem;">${t('chartTitle')}</h3>
                        </div>
                        <div class="chart-disclaimer">${t('chartDisclaimer')}</div>
                    </div>
                    <div class="chart-container">
                        <canvas id="modalPriceCanvas"></canvas>
                    </div>
                </section>

                <section class="specs-card" style="margin-bottom: 1rem;">
                    <div class="section-title-wrap" style="margin-bottom: 1rem;">
                        <span class="section-badge">${currentLang === 'th' ? 'สเปกฮาร์ดแวร์' : 'Hardware Specs'}</span>
                        <h3 style="font-size: 1.3rem;">${t('specsHeading')}</h3>
                    </div>
                    <div class="specs-grid">${specsHtml}</div>
                </section>
            </div>
        </div>
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => drawModalChart(product), 50);
}

function updateModalCompareBtn(btn, productId) {
    const isComp = isInCompare(productId);
    btn.textContent = isComp ? t('inCompare') : t('addCompare');
}

function closeProductModal() {
    const modal = document.getElementById('productDetailModal');
    if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }
}

function drawModalChart(product) {
    const canvas = document.getElementById('modalPriceCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const history = product.priceHistory || [];
    if (history.length === 0) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 30, right: 30, bottom: 40, left: 75 };

    const prices = history.map(h => h.price);
    const minPrice = Math.min(...prices) * 0.96;
    const maxPrice = Math.max(...prices) * 1.04;

    const getX = (index) => padding.left + (index / (history.length - 1)) * (width - padding.left - padding.right);
    const getY = (price) => height - padding.bottom - ((price - minPrice) / (maxPrice - minPrice)) * (height - padding.top - padding.bottom);

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';

    for (let i = 0; i <= 4; i++) {
        const p = minPrice + (i / 4) * (maxPrice - minPrice);
        const y = getY(p);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        ctx.fillText(window.PC_DATA.formatCurrency(Math.round(p)), padding.left - 10, y + 4);
    }

    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 0.25)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

    ctx.beginPath();
    ctx.moveTo(getX(0), height - padding.bottom);
    history.forEach((pt, i) => ctx.lineTo(getX(i), getY(pt.price)));
    ctx.lineTo(getX(history.length - 1), height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    ctx.beginPath();
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 3;
    history.forEach((pt, i) => {
        const x = getX(i);
        const y = getY(pt.price);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    ctx.textAlign = 'center';
    const dayLabelsTh = ['30 วันก่อน', '21 วันก่อน', '14 วันก่อน', '7 วันก่อน', 'วันนี้'];
    history.forEach((pt, i) => {
        const x = getX(i);
        const y = getY(pt.price);

        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(window.PC_DATA.formatCurrency(pt.price), x, y - 10);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Inter, sans-serif';
        const label = currentLang === 'th' ? dayLabelsTh[i] : pt.day;
        ctx.fillText(label, x, height - 12);
    });
}
let currentTab = 'home';
let highlightDifferences = false;

function navigateTo(tabName) {
    currentTab = tabName;

    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.dataset.tab === tabName) link.classList.add('active');
        else link.classList.remove('active');
    });

    const homeView = document.getElementById('homeView');
    const compareView = document.getElementById('compareView');
    const favoritesView = document.getElementById('favoritesView');

    if (homeView) homeView.style.display = (tabName === 'home') ? 'block' : 'none';
    if (compareView) compareView.style.display = (tabName === 'compare') ? 'block' : 'none';
    if (favoritesView) favoritesView.style.display = (tabName === 'favorites') ? 'block' : 'none';

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (tabName === 'compare') renderCompareView();
    if (tabName === 'favorites') renderFavoritesView();

    const drawer = document.getElementById('mobileNavDrawer');
    if (drawer) drawer.classList.remove('open');
}

function renderCompareView() {
    const compareList = getStoredCompare();
    const products = compareList.map(id => window.PC_DATA.getProductById(id)).filter(Boolean);

    const emptyContainer = document.getElementById('compareEmptyState');
    const tableContainer = document.getElementById('compareMatrixWrap');
    const countBadge = document.getElementById('compareCountBadge');

    if (countBadge) {
        countBadge.textContent = currentLang === 'th' 
            ? `${products.length} จาก 3 รายการ` 
            : `${products.length} of 3 Products`;
    }

    if (products.length === 0) {
        if (emptyContainer) emptyContainer.style.display = 'block';
        if (tableContainer) tableContainer.style.display = 'none';
        return;
    }

    if (emptyContainer) emptyContainer.style.display = 'none';
    if (tableContainer) tableContainer.style.display = 'block';

    renderMatrixHeader(products);
    renderMatrixBody(products);
}

function renderMatrixHeader(products) {
    const headerRow = document.getElementById('compareHeaderRow');
    if (!headerRow) return;

    let html = `<th class="spec-header-cell">${t('overviewHeader')}</th>`;

    for (let i = 0; i < 3; i++) {
        if (i < products.length) {
            const p = products[i];
            const cheapest = window.PC_DATA.getCheapestStore(p);
            html += `
                <th style="width: 28%; min-width: 220px;">
                    <div class="compare-product-slot">
                        <button class="compare-remove-btn" onclick="removeFromCompare(${p.id});" title="Remove">✕</button>
                        <img src="${p.image}" alt="${p.name}" class="compare-slot-thumb" />
                        <div class="compare-slot-title">${p.name}</div>
                        <div class="compare-slot-price">${cheapest.formattedPrice}</div>
                        <span class="store-status-badge status-cheapest" style="margin-top: 4px;">🏆 ${cheapest.storeName}</span>
                        <div style="margin-top: 10px;">
                            <button class="btn-details" onclick="openProductModal(${p.id})" style="display: inline-block; padding: 6px 14px; font-size: 0.8rem;">
                                ${t('viewDetails')}
                            </button>
                        </div>
                    </div>
                </th>
            `;
        } else {
            html += `
                <th style="width: 28%; min-width: 220px;">
                    <div class="empty-compare-slot" onclick="openAddProductModal()">
                        <span class="empty-icon">+</span>
                        <span style="font-weight: 600; font-size: 0.9rem;">${t('addComponentSlot')}</span>
                        <span style="font-size: 0.75rem;">${t('slotAvailable')} ${i + 1}</span>
                    </div>
                </th>
            `;
        }
    }

    headerRow.innerHTML = html;
}

function renderMatrixBody(products) {
    const tbody = document.getElementById('compareTableBody');
    if (!tbody) return;

    let rows = `<tr><td colspan="4" class="section-row-header">${t('pricingBreakdown')}</td></tr>`;

    rows += generateComparisonRow(t('advicePrice'), products, p => {
        const store = p.stores.find(s => s.name === 'Advice');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    });

    rows += generateComparisonRow(t('jibPrice'), products, p => {
        const store = p.stores.find(s => s.name === 'JIB');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    });

    rows += generateComparisonRow(t('ihavePrice'), products, p => {
        const store = p.stores.find(s => s.name === 'iHAVECPU');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    });

    rows += generateComparisonRow(t('bestStoreLabel'), products, p => {
        const cheapest = window.PC_DATA.getCheapestStore(p);
        return `🏆 ${cheapest.storeName} (${cheapest.formattedPrice})`;
    });

    rows += generateComparisonRow(t('potentialSavings'), products, p => {
        const diff = window.PC_DATA.getPriceDifference(p);
        if (diff.savings > 0) {
            return currentLang === 'th' 
                ? `ประหยัด ${diff.formattedSavings} (${diff.percentSavings}%)`
                : `Save ${diff.formattedSavings} (${diff.percentSavings}%)`;
        }
        return currentLang === 'th' ? '฿0 (ราคาเท่ากัน)' : '฿0 (Equal)';
    });

    rows += `<tr><td colspan="4" class="section-row-header">${t('hardwareSpecsHeader')}</td></tr>`;
    rows += generateComparisonRow(currentLang === 'th' ? 'หมวดหมู่' : 'Category', products, p => p.category);
    rows += generateComparisonRow(currentLang === 'th' ? 'แบรนด์' : 'Brand', products, p => p.brand);
    rows += generateComparisonRow(currentLang === 'th' ? 'ปีที่เปิดตัว' : 'Release Year', products, p => p.releaseYear);
    rows += generateComparisonRow(currentLang === 'th' ? 'คะแนนรีวิว' : 'User Rating', products, p => `★ ${p.rating.toFixed(1)} (${p.reviewsCount})`);

    const allSpecKeys = new Set();
    products.forEach(p => {
        if (p.specs) Object.keys(p.specs).forEach(k => allSpecKeys.add(k));
    });

    allSpecKeys.forEach(specKey => {
        rows += generateComparisonRow(specKey, products, p => (p.specs && p.specs[specKey]) ? p.specs[specKey] : '—');
    });

    tbody.innerHTML = rows;
}

function generateComparisonRow(label, products, valueExtractor) {
    const values = products.map(valueExtractor);
    const isDifferent = new Set(values).size > 1;

    let cellsHtml = `<td class="spec-header-cell">${label}</td>`;
    for (let i = 0; i < 3; i++) {
        if (i < products.length) {
            const val = values[i];
            const diffClass = (highlightDifferences && isDifferent) ? 'highlight-diff' : '';
            cellsHtml += `<td class="${diffClass}" style="font-weight: 500;">${val}</td>`;
        } else {
            cellsHtml += `<td style="color: var(--text-muted); text-align: center;">—</td>`;
        }
    }
    return `<tr>${cellsHtml}</tr>`;
}

function openAddProductModal() {
    let modal = document.getElementById('addProductModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'addProductModal';
        modal.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.75); backdrop-filter: blur(8px); z-index: 3000; display: flex; align-items: center; justify-content: center; padding: 1.5rem;" onclick="closeAddProductModal()">
                <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); width: 100%; max-width: 600px; max-height: 80vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: var(--shadow-lg);" onclick="event.stopPropagation()">
                    <div style="padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between;">
                        <h3 style="font-size: 1.2rem;">${t('addComponentSlot')}</h3>
                        <button onclick="closeAddProductModal()" style="font-size: 1.2rem; color: var(--text-muted); padding: 4px;">✕</button>
                    </div>
                    <div style="padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-subtle);">
                        <input type="text" id="modalSearchInput" placeholder="${t('searchPlaceholder')}" class="search-input" style="width: 100%; padding-left: 16px;" oninput="filterModalProducts()" />
                    </div>
                    <div id="modalProductsList" style="overflow-y: auto; padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: 8px;"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    modal.style.display = 'block';
    renderModalProducts();
    const input = document.getElementById('modalSearchInput');
    if (input) { input.value = ''; input.focus(); }
}

function closeAddProductModal() {
    const modal = document.getElementById('addProductModal');
    if (modal) modal.style.display = 'none';
}

function renderModalProducts(query = '') {
    const list = document.getElementById('modalProductsList');
    if (!list) return;

    const compareList = getStoredCompare();
    const available = window.PC_DATA.searchProducts(query).filter(p => !compareList.includes(p.id));

    if (available.length === 0) {
        list.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 2rem 0;">${t('noProductsFound')}</p>`;
        return;
    }

    list.innerHTML = available.map(p => {
        const cheapest = window.PC_DATA.getCheapestStore(p);
        return `
            <div style="display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); gap: 12px;">
                <div style="display: flex; align-items: center; gap: 12px; min-width: 0;">
                    <img src="${p.image}" alt="${p.name}" style="width: 44px; height: 44px; border-radius: var(--radius-sm); object-fit: cover;" />
                    <div style="min-width: 0;">
                        <div style="font-weight: 700; font-size: 0.9rem; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.name}</div>
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${p.category} • ${t('lowestAt')} ${cheapest.storeName}</div>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0;">
                    <span style="font-weight: 800; color: var(--accent-emerald); font-size: 0.95rem;">${cheapest.formattedPrice}</span>
                    <button class="btn-primary-action" style="padding: 6px 14px; font-size: 0.8rem;" onclick="toggleCompare(${p.id}); closeAddProductModal();">
                        + Add
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function filterModalProducts() {
    const input = document.getElementById('modalSearchInput');
    renderModalProducts(input ? input.value : '');
}

function renderFavoritesView() {
    const favIds = getStoredFavorites();
    const products = favIds.map(id => window.PC_DATA.getProductById(id)).filter(Boolean);

    const emptyContainer = document.getElementById('favoritesEmptyState');
    const contentContainer = document.getElementById('favoritesContent');
    const gridContainer = document.getElementById('favoritesGrid');
    const countBadge = document.getElementById('favoritesCountBadge');

    if (countBadge) {
        countBadge.textContent = currentLang === 'th' 
            ? `${products.length} รายการที่บันทึก` 
            : `${products.length} Saved Items`;
    }

    if (products.length === 0) {
        if (emptyContainer) emptyContainer.style.display = 'block';
        if (contentContainer) contentContainer.style.display = 'none';
        return;
    }

    if (emptyContainer) emptyContainer.style.display = 'none';
    if (contentContainer) contentContainer.style.display = 'block';

    renderBuildOptimizer(products);

    if (gridContainer) {
        gridContainer.innerHTML = products.map(p => renderProductCard(p)).join('');
    }
}

function renderBuildOptimizer(products) {
    let totalAdvice = 0;
    let totalJIB = 0;
    let totalIhave = 0;
    let totalOptimal = 0;

    products.forEach(p => {
        const adv = p.stores.find(s => s.name === 'Advice');
        const jib = p.stores.find(s => s.name === 'JIB');
        const ihave = p.stores.find(s => s.name === 'iHAVECPU');
        const cheapest = window.PC_DATA.getCheapestStore(p);

        totalAdvice += adv ? adv.price : 0;
        totalJIB += jib ? jib.price : 0;
        totalIhave += ihave ? ihave.price : 0;
        totalOptimal += cheapest.price;
    });

    const highestStoreTotal = Math.max(totalAdvice, totalJIB, totalIhave);
    const maxSavings = highestStoreTotal - totalOptimal;

    const optPriceEl = document.getElementById('optimalTotalAmount');
    if (optPriceEl) optPriceEl.textContent = window.PC_DATA.formatCurrency(totalOptimal);

    const advPriceEl = document.getElementById('adviceTotalAmount');
    if (advPriceEl) advPriceEl.textContent = window.PC_DATA.formatCurrency(totalAdvice);

    const jibPriceEl = document.getElementById('jibTotalAmount');
    if (jibPriceEl) jibPriceEl.textContent = window.PC_DATA.formatCurrency(totalJIB);

    const ihavePriceEl = document.getElementById('ihaveTotalAmount');
    if (ihavePriceEl) ihavePriceEl.textContent = window.PC_DATA.formatCurrency(totalIhave);

    const savingsNoteEl = document.getElementById('optimizerSavingsNote');
    if (savingsNoteEl) {
        if (maxSavings > 0) {
            savingsNoteEl.innerHTML = currentLang === 'th'
                ? `🎉 คุณสามารถประหยัดได้ถึง <strong>${window.PC_DATA.formatCurrency(maxSavings)}</strong> เมื่อเลือกซื้อแต่ละชิ้นจากร้านที่ถูกที่สุด!`
                : `🎉 You can save <strong>${window.PC_DATA.formatCurrency(maxSavings)}</strong> by buying each hardware part from its cheapest store!`;
        } else {
            savingsNoteEl.textContent = currentLang === 'th' ? 'ราคารวมทุกร้านเท่ากัน' : 'All store combinations cost approximately the same.';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    applyLanguage();
    updateNavCounters();
    updateCompareDock();
    initAutocompleteSearch('headerSearchInput', 'headerSearchDropdown');
    
    const toggleDiff = document.getElementById('toggleDiffCheckbox');
    if (toggleDiff) {
        toggleDiff.addEventListener('change', (e) => {
            highlightDifferences = e.target.checked;
            renderCompareView();
        });
    }

    const clearCompBtn = document.getElementById('clearCompareBtn');
    if (clearCompBtn) clearCompBtn.addEventListener('click', clearCompare);

    const clearFavBtn = document.getElementById('clearFavoritesBtn');
    if (clearFavBtn) clearFavBtn.addEventListener('click', () => {
        saveFavorites([]);
        showToast(currentLang === 'th' ? 'ล้างรายการโปรดทั้งหมดแล้ว' : 'Wishlist cleared', 'info');
    });

    const mobBtn = document.getElementById('mobileMenuBtn');
    const mobDrawer = document.getElementById('mobileNavDrawer');
    if (mobBtn && mobDrawer) {
        mobBtn.addEventListener('click', () => mobDrawer.classList.toggle('open'));
    }
});