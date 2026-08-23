/**
 * PC Price Compare - Product Details & Comparison Page Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id') || 1;
    const product = window.PC_DATA.getProductById(productId);

    if (!product) {
        renderNotFound();
        return;
    }

    renderProductDetails(product);
    renderPriceTable(product);
    renderPriceHistoryChart(product);
    renderSpecifications(product);
    renderRelatedProducts(product);
});

function renderNotFound() {
    const container = document.getElementById('productDetailContainer');
    if (container) {
        container.innerHTML = `
            <div class="empty-state-view" style="margin: 3rem 0;">
                <div class="empty-state-icon">🔍</div>
                <h2 class="empty-state-title">Product Not Found</h2>
                <p class="empty-state-desc">The hardware component you are looking for does not exist in our catalog.</p>
                <a href="index.html" class="btn-primary-action" style="display: inline-flex; max-width: 200px;">Back to Catalog</a>
            </div>
        `;
    }
}

function renderProductDetails(product) {
    document.title = `${product.name} - Price Comparison | PC Price Compare`;

    // Breadcrumb
    const bcCategory = document.getElementById('bcCategory');
    const bcProduct = document.getElementById('bcProduct');
    if (bcCategory) {
        bcCategory.textContent = product.category;
        bcCategory.href = `index.html?category=${encodeURIComponent(product.category)}`;
    }
    if (bcProduct) bcProduct.textContent = product.name;

    // Image
    const mainImg = document.getElementById('detailMainImg');
    if (mainImg) {
        mainImg.src = product.image;
        mainImg.alt = product.name;
    }

    // Title & Badges
    const badgeEl = document.getElementById('detailBadge');
    if (badgeEl) badgeEl.textContent = product.badge;

    const brandEl = document.getElementById('detailBrand');
    if (brandEl) brandEl.textContent = product.brand;

    const titleEl = document.getElementById('detailTitle');
    if (titleEl) titleEl.textContent = product.name;

    const ratingEl = document.getElementById('detailRating');
    if (ratingEl) ratingEl.textContent = `★ ${product.rating.toFixed(1)} (${product.reviewsCount} reviews)`;

    const yearEl = document.getElementById('detailYear');
    if (yearEl) yearEl.textContent = `Release: ${product.releaseYear}`;

    const descEl = document.getElementById('detailDesc');
    if (descEl) descEl.textContent = product.description;

    // Best Price Hero Banner
    const cheapest = window.PC_DATA.getCheapestStore(product);
    const mostExpensive = window.PC_DATA.getMostExpensiveStore(product);
    const priceDiff = window.PC_DATA.getPriceDifference(product);

    const bpStore = document.getElementById('bestPriceStore');
    if (bpStore) bpStore.textContent = cheapest.storeName;

    const bpPrice = document.getElementById('bestPriceAmount');
    if (bpPrice) bpPrice.textContent = cheapest.formattedPrice;

    const bpSavings = document.getElementById('bestPriceSavings');
    if (bpSavings) {
        if (priceDiff.savings > 0) {
            bpSavings.innerHTML = `
                <span>💰 You Save:</span>
                <span class="savings-pill">${priceDiff.formattedSavings} (${priceDiff.percentSavings}%)</span>
                <span style="color: var(--text-secondary); font-size: 0.85rem;">compared with highest store (${mostExpensive.storeName} ${mostExpensive.formattedPrice})</span>
            `;
        } else {
            bpSavings.innerHTML = `<span style="color: var(--text-secondary);">Same price across all compared stores.</span>`;
        }
    }

    // Action buttons
    const favBtn = document.getElementById('detailFavBtn');
    if (favBtn) {
        favBtn.setAttribute('data-fav-id', product.id);
        if (isFavorite(product.id)) favBtn.classList.add('active-fav');
        favBtn.onclick = () => {
            const isFav = toggleFavorite(product.id);
            favBtn.classList.toggle('active-fav', isFav);
        };
    }

    const compBtn = document.getElementById('detailCompBtn');
    if (compBtn) {
        compBtn.setAttribute('data-compare-id', product.id);
        if (isInCompare(product.id)) compBtn.classList.add('active');
        compBtn.onclick = () => {
            const isComp = toggleCompare(product.id);
            compBtn.classList.toggle('active', isComp);
        };
    }
}

function renderPriceTable(product) {
    const tableBody = document.getElementById('storePriceTableBody');
    if (!tableBody) return;

    const cheapest = window.PC_DATA.getCheapestStore(product);
    const mostExpensive = window.PC_DATA.getMostExpensiveStore(product);

    // Sort stores with cheapest first
    const sortedStores = [...product.stores].sort((a, b) => a.price - b.price);

    tableBody.innerHTML = sortedStores.map(store => {
        const isCheapest = store.price === cheapest.price;
        const isExpensive = store.price === mostExpensive.price && store.price !== cheapest.price;

        let statusBadge = '<span class="store-status-badge status-good">Good Deal</span>';
        if (isCheapest) {
            statusBadge = '<span class="store-status-badge status-cheapest">🏆 Cheapest Price</span>';
        } else if (isExpensive) {
            statusBadge = '<span class="store-status-badge status-expensive">Expensive</span>';
        }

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
                        Buy Demo ↗
                    </a>
                </td>
            </tr>
        `;
    }).join('');
}

// ==================== Interactive Canvas Chart ====================
function renderPriceHistoryChart(product) {
    const canvas = document.getElementById('priceHistoryCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const history = product.priceHistory || [];
    if (history.length === 0) return;

    // Handle high DPI displays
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

    // Draw Grid Lines & Y-Axis Labels
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Inter, sans-serif';
    ctx.textAlign = 'right';

    const ySteps = 4;
    for (let i = 0; i <= ySteps; i++) {
        const p = minPrice + (i / ySteps) * (maxPrice - minPrice);
        const y = getY(p);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(width - padding.right, y);
        ctx.stroke();
        ctx.fillText(window.PC_DATA.formatCurrency(Math.round(p)), padding.left - 10, y + 4);
    }

    // Draw Area Gradient Under Line
    const gradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
    gradient.addColorStop(0, 'rgba(6, 182, 212, 0.25)');
    gradient.addColorStop(1, 'rgba(6, 182, 212, 0.0)');

    ctx.beginPath();
    ctx.moveTo(getX(0), height - padding.bottom);
    history.forEach((pt, i) => {
        ctx.lineTo(getX(i), getY(pt.price));
    });
    ctx.lineTo(getX(history.length - 1), height - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw Line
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

    // Draw Points and X-Axis Labels
    ctx.textAlign = 'center';
    history.forEach((pt, i) => {
        const x = getX(i);
        const y = getY(pt.price);

        // Point outer circle
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4';
        ctx.fill();

        // Point inner center
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();

        // Price label above point
        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 11px Inter, sans-serif';
        ctx.fillText(window.PC_DATA.formatCurrency(pt.price), x, y - 12);

        // Date label below
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Inter, sans-serif';
        ctx.fillText(pt.day, x, height - 12);
    });
}

function renderSpecifications(product) {
    const specsGrid = document.getElementById('specsGrid');
    if (!specsGrid || !product.specs) return;

    specsGrid.innerHTML = Object.entries(product.specs).map(([key, value]) => `
        <div class="spec-item">
            <span class="spec-label">${key}</span>
            <span class="spec-val">${value}</span>
        </div>
    `).join('');
}

function renderRelatedProducts(product) {
    const relatedContainer = document.getElementById('relatedProductsGrid');
    if (!relatedContainer) return;

    const related = window.PC_DATA.getProducts()
        .filter(p => p.category === product.category && p.id !== product.id)
        .slice(0, 3);

    if (related.length === 0) {
        relatedContainer.innerHTML = '<p style="color: var(--text-muted);">No other products in this category.</p>';
        return;
    }

    relatedContainer.innerHTML = related.map(p => renderProductCard(p)).join('');
}