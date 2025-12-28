let dealership = new CarDealership();
let currentFilter = '';
let currentSort = 'none';

function validateInput(brand, model, yearText, priceText) {
    if (!brand || brand.trim() === '') {
        return { valid: false, error: 'Značka nesmí být prázdná.' };
    }

    if (!model || model.trim() === '') {
        return { valid: false, error: 'Model nesmí být prázdný.' };
    }

    const year = parseInt(yearText);
    const currentYear = new Date().getFullYear();
    if (isNaN(year) || year < 1980 || year > currentYear) {
        return { valid: false, error: `Rok výroby musí být číslo mezi 1980 a ${currentYear}.` };
    }

    const price = parseFloat(priceText);
    if (isNaN(price) || price <= 0) {
        return { valid: false, error: 'Cena musí být kladné číslo.' };
    }

    return { valid: true, error: '' };
}

function showError(message) {
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    const errorDiv = document.getElementById('error-message');
    errorDiv.style.display = 'none';
}

function addCar() {
    const brand = document.getElementById('brand').value.trim();
    const model = document.getElementById('model').value.trim();
    const year = document.getElementById('year').value.trim();
    const price = document.getElementById('price').value.trim();
    const fuel = document.getElementById('fuel').value.trim() || null;
    const mileage = document.getElementById('mileage').value.trim();
    const mileageNumber = mileage ? parseInt(mileage) : null;

    const validation = validateInput(brand, model, year, price);
    if (!validation.valid) {
        showError(validation.error);
        return;
    }

    hideError();

    const car = new Car(
        brand,
        model,
        parseInt(year),
        parseFloat(price),
        fuel,
        mileageNumber
    );

    dealership.addCar(car);
    saveToLocalStorage();

    document.getElementById('car-form').reset();

    displayCarList();
    updateSummary();
}

function deleteCar(index) {
    dealership.deleteCar(index);
    saveToLocalStorage();
    displayCarList();
    updateSummary();
}

function displayCarList() {
    const listDiv = document.getElementById('car-list');
    listDiv.innerHTML = '';

    let carsToDisplay = [...dealership.cars];

    if (currentFilter) {
        carsToDisplay = dealership.filterByFuel(currentFilter);
    }

    if (currentSort === 'price-asc') {
        carsToDisplay.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
        carsToDisplay.sort((a, b) => b.price - a.price);
    }

    if (carsToDisplay.length === 0) {
        listDiv.innerHTML = '<p class="empty-message">Zatím není přidáno žádné auto.</p>';
        return;
    }

    carsToDisplay.forEach((car) => {
        const originalIndex = dealership.cars.findIndex(c => 
            c.brand === car.brand && 
            c.model === car.model && 
            c.year === car.year && 
            c.price === car.price &&
            c.fuel === car.fuel &&
            c.mileage === car.mileage
        );
        const carDiv = document.createElement('div');
        carDiv.className = 'auto-item';

        const infoDiv = document.createElement('div');
        infoDiv.className = 'auto-info';
        infoDiv.innerHTML = `
            <strong>${car.brand} ${car.model}</strong> (${car.year})<br>
            <span class="cena">${car.getPriceText()}</span>
            ${car.fuel ? `<br><span class="detail">Palivo: ${car.fuel}</span>` : ''}
            ${car.mileage ? `<span class="detail"> | Nájezd: ${car.mileage.toLocaleString('cs-CZ')} km</span>` : ''}
        `;

        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Smazat';
        deleteButton.className = 'delete-btn';
        deleteButton.onclick = () => deleteCar(originalIndex);

        carDiv.appendChild(infoDiv);
        carDiv.appendChild(deleteButton);
        listDiv.appendChild(carDiv);
    });
}

function updateSummary() {
    const summaryDiv = document.getElementById('summary');
    const count = dealership.getCarCount();
    const averagePrice = dealership.calculateAveragePrice();
    summaryDiv.textContent = `Počet aut: ${count} | Průměrná cena: ${averagePrice.toLocaleString('cs-CZ')} Kč`;
}

function saveToLocalStorage() {
    try {
        localStorage.setItem('carDealership', dealership.toJSON());
    } catch (e) {
        console.error('Error saving to localStorage:', e);
    }
}

function loadFromLocalStorage() {
    try {
        const saved = localStorage.getItem('carDealership');
        if (saved) {
            dealership.fromJSON(saved);
        }
    } catch (e) {
        console.error('Error loading from localStorage:', e);
    }
}

function applyFilter() {
    const filterSelect = document.getElementById('fuel-filter');
    currentFilter = filterSelect.value;
    displayCarList();
}

function applySort() {
    const sortSelect = document.getElementById('sort-by');
    currentSort = sortSelect.value;
    displayCarList();
}

document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();

    const form = document.getElementById('car-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addCar();
    });

    const filterSelect = document.getElementById('fuel-filter');
    if (filterSelect) {
        filterSelect.addEventListener('change', applyFilter);
    }

    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', applySort);
    }

    displayCarList();
    updateSummary();
});
