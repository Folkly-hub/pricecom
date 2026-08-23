/**
 * PC Price Compare - Compare Matrix Page Logic
 */

let highlightDifferences = false;

document.addEventListener('DOMContentLoaded', () => {
    renderCompareView();
    initCompareControls();
});

function initCompareControls() {
    const toggle = document.getElementById('toggleDiffCheckbox');
    if (toggle) {
        toggle.addEventListener('change', (e) => {
            highlightDifferences = e.target.checked;
            renderCompareView();
        });
    }

    const clearBtn = document.getElementById('clearCompareBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            clearCompare();
            renderCompareView();
        });
    }
}

function renderCompareView() {
    const compareList = getStoredCompare();
    const products = compareList.map(id => window.PC_DATA.getProductById(id)).filter(Boolean);

    const emptyContainer = document.getElementById('compareEmptyState');
    const tableContainer = document.getElementById('compareMatrixWrap');
    const compareCountBadge = document.getElementById('compareCountBadge');

    if (compareCountBadge) {
        compareCountBadge.textContent = `${products.length} of 3 Products`;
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

    let html = '<th class="spec-header-cell">Component & Overview</th>';

    for (let i = 0; i < 3; i++) {
        if (i < products.length) {
            const p = products[i];
            const cheapest = window.PC_DATA.getCheapestStore(p);
            html += `
                <th style="width: 28%; min-width: 220px;">
                    <div class="compare-product-slot">
                        <button class="compare-remove-btn" onclick="removeCompareItem(${p.id})" title="Remove">✕</button>
                        <img src="${p.image}" alt="${p.name}" class="compare-slot-thumb" />
                        <div class="compare-slot-title">${p.name}</div>
                        <div class="compare-slot-price">${cheapest.formattedPrice}</div>
                        <span class="store-status-badge status-cheapest" style="margin-top: 4px;">🏆 ${cheapest.storeName}</span>
                        <div style="margin-top: 10px;">
                            <a href="product.html?id=${p.id}" class="btn-details" style="display: inline-block; padding: 6px 14px; font-size: 0.8rem;">
                                View Details →
                            </a>
                        </div>
                    </div>
                </th>
            `;
        } else {
            html += `
                <th style="width: 28%; min-width: 220px;">
                    <div class="empty-compare-slot" onclick="openAddProductModal()">
                        <span class="empty-icon">+</span>
                        <span style="font-weight: 600; font-size: 0.9rem;">Add Component</span>
                        <span style="font-size: 0.75rem;">Slot ${i + 1} Available</span>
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

    let rows = '';

    // ==================== 1. PRICE COMPARISON SECTION ====================
    rows += `<tr><td colspan="4" class="section-row-header">💰 Store Pricing Breakdown</td></tr>`;

    // Advice Row
    rows += generateComparisonRow('Advice Price', products, p => {
        const store = p.stores.find(s => s.name === 'Advice');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    }, true);

    // JIB Row
    rows += generateComparisonRow('JIB Price', products, p => {
        const store = p.stores.find(s => s.name === 'JIB');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    }, true);

    // iHAVECPU Row
    rows += generateComparisonRow('iHAVECPU Price', products, p => {
        const store = p.stores.find(s => s.name === 'iHAVECPU');
        return store ? window.PC_DATA.formatCurrency(store.price) : 'N/A';
    }, true);

    // Cheapest Store & Potential Savings
    rows += generateComparisonRow('Best Price Store', products, p => {
        const cheapest = window.PC_DATA.getCheapestStore(p);
        return `🏆 ${cheapest.storeName} (${cheapest.formattedPrice})`;
    });

    rows += generateComparisonRow('Potential Savings', products, p => {
        const diff = window.PC_DATA.getPriceDifference(p);
        return diff.savings > 0 ? `Save ${diff.formattedSavings} (${diff.percentSavings}%)` : '฿0 (Equal)';
    });

    // ==================== 2. HARDWARE SPECIFICATIONS ====================
    rows += `<tr><td colspan="4" class="section-row-header">⚙️ Hardware Specifications</td></tr>`;

    rows += generateComparisonRow('Category', products, p => p.category);
    rows += generateComparisonRow('Brand', products, p => p.brand);
    rows += generateComparisonRow('Release Year', products, p => p.releaseYear);
    rows += generateComparisonRow('User Rating', products, p => `★ ${p.rating.toFixed(1)} / 5.0 (${p.reviewsCount})`);

    // Collect all unique spec keys across compared products
    const allSpecKeys = new Set();
    products.forEach(p => {
        if (p.specs) {
            Object.keys(p.specs).forEach(k => allSpecKeys.add(k));
        }
    });

    allSpecKeys.forEach(specKey => {
        rows += generateComparisonRow(specKey, products, p => {
            return (p.specs && p.specs[specKey]) ? p.specs[specKey] : '—';
        });
    });

    tbody.innerHTML = rows;
}

function generateComparisonRow(label, products, valueExtractor, isPrice = false) {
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

function removeCompareItem(productId) {
    removeFromCompare(productId);
    renderCompareView();
}

// ==================== Quick Add Modal ====================
function openAddProductModal() {
    let modal = document.getElementById('addProductModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'addProductModal';
        modal.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.75); backdrop-filter: blur(8px); z-index: 3000; display: flex; align-items: center; justify-content: center; padding: 1.5rem;" onclick="closeAddProductModal(event)">
                <div style="background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); width: 100%; max-width: 600px; max-height: 80vh; display: flex; flex-direction: column; overflow: hidden; box-shadow: var(--shadow-lg);" onclick="event.stopPropagation()">
                    <div style="padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between;">
                        <h3 style="font-size: 1.2rem;">Add Product to Comparison</h3>
                        <button onclick="closeAddProductModal()" style="font-size: 1.2rem; color: var(--text-muted); padding: 4px;">✕</button>
                    </div>
                    <div style="padding: 1rem 1.5rem; border-bottom: 1px solid var(--border-subtle);">
                        <input type="text" id="modalSearchInput" placeholder="Search CPU, GPU, RAM, SSD..." class="search-input" style="width: 100%; padding-left: 16px;" oninput="filterModalProducts()" />
                    </div>
                    <div id="modalProductsList" style="overflow-y: auto; padding: 1rem 1.5rem; display: flex; flex-direction: column; gap: 8px;">
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }

    modal.style.display = 'block';
    renderModalProducts();
    const input = document.getElementById('modalSearchInput');
    if (input) {
        input.value = '';
        input.focus();
    }
}

function closeAddProductModal(e) {
    const modal = document.getElementById('addProductModal');
    if (modal) modal.style.display = 'none';
}

function renderModalProducts(query = '') {
    const list = document.getElementById('modalProductsList');
    if (!list) return;

    const compareList = getStoredCompare();
    const available = window.PC_DATA.searchProducts(query).filter(p => !compareList.includes(p.id));

    if (available.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: var(--text-muted); padding: 2rem 0;">No matching available products.</p>';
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
                        <div style="font-size: 0.75rem; color: var(--text-muted);">${p.category} • Lowest at ${cheapest.storeName}</div>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 12px; flex-shrink: 0;">
                    <span style="font-weight: 800; color: var(--accent-emerald); font-size: 0.95rem;">${cheapest.formattedPrice}</span>
                    <button class="btn-primary-action" style="padding: 6px 14px; font-size: 0.8rem;" onclick="selectProductForCompare(${p.id})">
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

function selectProductForCompare(productId) {
    toggleCompare(productId);
    closeAddProductModal();
    renderCompareView();
}