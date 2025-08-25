"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implémentation de la classe Car qui implémente Vehicle
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Moteur de voiture démarré");
    }
}
// Création d'une instance de Car
const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
//# sourceMappingURL=car.js.map