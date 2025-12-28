class Car {
    constructor(brand, model, year, price, fuel = null, mileage = null) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.price = price;
        this.fuel = fuel;
        this.mileage = mileage;
    }

    getDescription() {
        let description = `${this.brand} ${this.model} z roku ${this.year} za ${this.getPriceText()}`;
        if (this.fuel) {
            description += `, palivo: ${this.fuel}`;
        }
        if (this.mileage) {
            description += `, nájezd: ${this.mileage.toLocaleString('cs-CZ')} km`;
        }
        return description;
    }

    getPriceText() {
        return `${this.price.toLocaleString('cs-CZ')} Kč`;
    }
}

