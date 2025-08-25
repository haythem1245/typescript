// Définition de l'interface Vehicle
interface Vehicle {
  make: string;     // Marque
  model: string;    // Modèle
  year: number;     // Année
  start(): void;    // Méthode qui ne retourne rien (void)
}

// Implémentation de la classe Car qui implémente Vehicle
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
    console.log("Moteur de voiture démarré");
  }
}

// Création d'une instance de Car
const myCar = new Car("Toyota", "Corolla", 2022);
myCar.start();
