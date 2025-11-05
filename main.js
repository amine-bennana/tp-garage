import { CARS } from "./data/cars.js";
import { addCar, removeCar } from "./services/carService.js";

let cars = [...CARS];
const args = process.argv.slice(2);

const afficher = (list) => {
  list.forEach((v) => {
    console.log(
      `Id: ${v.id} | Marque: ${v.marque} | Modèle: ${v.modele} | Année: ${v.annee} | Prix: ${v.prix} MAD`
    );
  });
};

if (args.length === 0) {
  console.log("=== Liste des voitures ===");
  afficher(cars);
} else {
  const cmd = args[0];

  if (cmd === "add") {
    const [marque, modele, annee, prix] = args.slice(1);
    if (!marque || !modele || !annee || !prix) {
      console.log("Utilisation : npm start -- add <marque> <modele> <annee> <prix>");
      process.exit(1);
    }

    cars = await addCar(cars, {
      marque,
      modele,
      annee: Number(annee),
      prix: Number(prix),
    });

    console.log(" Voiture ajoutée !");
    afficher(cars);
  }

  else if (cmd === "remove") {
    const id = Number(args[1]);
    if (!id) {
      console.log("Utilisation : npm start -- remove <id>");
      process.exit(1);
    }

    cars = await removeCar(cars, id);
    console.log(" Voiture supprimée !");
    afficher(cars);
  }

  else {
    console.log("Commande inconnue : utilise add ou remove");
  }
}
