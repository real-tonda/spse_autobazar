class CarDealership {
    constructor() {
        this.cars = [];
    }

    addCar(car) {
        this.cars.push(car);
    }

    deleteCar(index) {
        if (index >= 0 && index < this.cars.length) {
            this.cars.splice(index, 1);
        }
    }

    calculateAveragePrice() {
        if (this.cars.length === 0) {
            return 0;
        }
        const sum = this.cars.reduce((total, car) => total + car.price, 0);
        return Math.round(sum / this.cars.length);
    }

    getCarCount() {
        return this.cars.length;
    }

    toJSON() {
        return JSON.stringify(this.cars);
    }

    fromJSON(jsonString) {
        try {
            const carsData = JSON.parse(jsonString);
            this.cars = carsData.map(carData => {
                return new Car(
                    carData.brand,
                    carData.model,
                    carData.year,
                    carData.price,
                    carData.fuel,
                    carData.mileage
                );
            });
        } catch (e) {
            console.error('Error loading cars from JSON:', e);
            this.cars = [];
        }
    }

    filterByFuel(fuelType) {
        if (!fuelType || fuelType === '') {
            return this.cars;
        }
        return this.cars.filter(car => car.fuel === fuelType);
    }

    sortByPrice(ascending = true) {
        const sorted = [...this.cars];
        sorted.sort((a, b) => {
            return ascending ? a.price - b.price : b.price - a.price;
        });
        return sorted;
    }
}

