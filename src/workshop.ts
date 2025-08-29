// Étape 1 : Définir l'interface Vehicle
interface Vehicle {
  make: string;   
  model: string;  
  year: number;   

  start(): void; 
}

// Étape 2 : Créer la classe Car qui implémente Vehicle
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started ");
  }
}

// Étape 3 : Créer une instance de Car et tester
const myCar = new Car("Toyota", "Corolla", 2020);

console.log(myCar);        
console.log(myCar.make);   
console.log(myCar.model);  
console.log(myCar.year);   

myCar.start();            