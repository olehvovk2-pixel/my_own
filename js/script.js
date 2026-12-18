const filterTrigger = document.querySelector('.filter-trigger');
const filterDrawer = document.querySelector('.filter-drawer');
const filterBackdrop = document.querySelector('.filter-backdrop');
const filterClose = document.querySelector('.filter-close');
const filterReset = document.querySelector('.filter-reset');
const filterApply = document.querySelector('.filter-apply');
const filterCount = document.querySelector('.filter-count');
const resultCount = document.querySelector('.result-count');
const products = [...document.querySelectorAll('.product-card')];
const filterInputs = [...filterDrawer.querySelectorAll('input[type="checkbox"]')];
const newsletterForm = document.querySelector('#newsletter-form');
const newsletterStatus = document.querySelector('#newsletter-status');

function selectedValues(name) {
    return filterInputs
        .filter((input) => input.name === name && input.checked)
        .map((input) => input.value);
}

function productMatchesFilters(product) {
    const categories = selectedValues('category');
    const priceRanges = selectedValues('price');
    const saleOnly = selectedValues('sale').includes('true');
    const price = Number(product.dataset.price);

    const matchesCategory = categories.length === 0 || categories.includes(product.dataset.category);
    const matchesPrice = priceRanges.length === 0 || priceRanges.some((range) => {
        if (range === 'under-10') return price < 10;
        if (range === '10-20') return price >= 10 && price <= 20;
        return price > 20;
    });
    const matchesSale = !saleOnly || product.dataset.sale === 'true';

    return matchesCategory && matchesPrice && matchesSale;
}

function matchingProducts() {
    return products.filter(productMatchesFilters);
}

function updatePreviewCount() {
    resultCount.textContent = matchingProducts().length;
}

function updateActiveFilterCount() {
    const activeCount = filterInputs.filter((input) => input.checked).length;
    filterCount.textContent = activeCount;
    filterCount.setAttribute('aria-label', `${activeCount} active ${activeCount === 1 ? 'filter' : 'filters'}`);
}

function applyFilters() {
    let visibleCount = 0;

    products.forEach((product) => {
        const visible = productMatchesFilters(product);
        product.hidden = !visible;
        if (visible) visibleCount += 1;
    });

    updateActiveFilterCount();
    resultCount.textContent = visibleCount;
    filterApply.setAttribute('aria-label', `Show ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'}`);
}

function openDrawer() {
    document.body.classList.add('filters-open');
    filterTrigger.setAttribute('aria-expanded', 'true');
    filterDrawer.setAttribute('aria-hidden', 'false');
    filterDrawer.inert = false;
    filterClose.focus();
}

function closeDrawer() {
    document.body.classList.remove('filters-open');
    filterTrigger.setAttribute('aria-expanded', 'false');
    filterDrawer.setAttribute('aria-hidden', 'true');
    filterDrawer.inert = true;
    filterTrigger.focus();
}

filterTrigger.addEventListener('click', openDrawer);
filterClose.addEventListener('click', closeDrawer);
filterBackdrop.addEventListener('click', closeDrawer);
filterApply.addEventListener('click', () => {
    applyFilters();
    closeDrawer();
});
filterReset.addEventListener('click', () => {
    filterInputs.forEach((input) => {
        input.checked = false;
    });
    applyFilters();
});
filterInputs.forEach((input) => input.addEventListener('change', updatePreviewCount));
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && document.body.classList.contains('filters-open')) {
        closeDrawer();
    }
});

updatePreviewCount();
updateActiveFilterCount();

newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    newsletterStatus.textContent = "Thanks! This demo doesn't send or store your email.";
    newsletterForm.reset();
});
