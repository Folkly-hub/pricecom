/**
 * PC Price Compare - Favorites & Build Optimizer Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    renderFavoritesView();
    initFavoritesControls();
});

function initFavoritesControls() {
    const clearBtn = document.getElementById('clearFavoritesBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            saveFavorites([]);
            showToast('Favorites list cleared', 'info');
            renderFavoritesView();
        });
    }
}

function renderFavoritesView() {
    const favIds = getStoredFavorites();
    const products = favIds.map(id => window.PC_DATA.getProductById(id)).filter(Boolean);

    const emptyContainer = document.getElementById('favoritesEmptyState');
    const contentContainer = document.getElementById('favoritesContent');
    const gridContainer = document.getElementById('favoritesGrid');
    const favCountBadge = document.getElementById('favoritesCountBadge');

    if (favCountBadge) {
        favCountBadge.textContent = `${products.length} Saved Items`;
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

// ==================== PC Build Total Optimizer ====================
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
            savingsNoteEl.innerHTML = `
                🎉 You can save <strong>${window.PC_DATA.formatCurrency(maxSavings)}</strong> by buying each hardware part from its cheapest store!
            `;
        } else {
            savingsNoteEl.textContent = 'All store combinations cost approximately the same.';
        }
    }
}