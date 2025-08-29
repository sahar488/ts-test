// Étape 2 : Créer la classe Car qui implémente Vehicle
var Car = /** @class */ (function () {
    // constructeur pour initialiser les propriétés
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // implémentation de la méthode start()
    Car.prototype.start = function () {
        console.log("Car engine started ");
    };
    return Car;
}());
// Étape 3 : Créer une instance de Car et tester
var myCar = new Car("Toyota", "Corolla", 2020);
console.log(myCar);
console.log(myCar.make);
console.log(myCar.model);
console.log(myCar.year);
myCar.start();
