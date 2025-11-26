// =======================================
// Données principales
// =======================================

const personnes = [
    { nom: "Rami", age: 33, estMember: true },
    { nom: "Mohamed", age: 24, estMember: false },
    { nom: "Arij", age: 45, estMember: true },
    { nom: "Meriam", age: 37, estMember: false },
];

console.log("===== Méthode map =====");

// map : créer un tableau contenant seulement les noms
const noms = personnes.map(function (pers) {
    return pers.nom;
});
console.log("Noms :", noms);

// =======================================
// Exercice 1 : nums * 3
// =======================================

const nums = [2, 5, 8, 7, 3];
const nouvNums = nums.map(n => n * 3);
console.log("Nums multipliés par 3 :", nouvNums);


console.log("\n===== Méthode filter =====");

// filter : personnes âgées >= 35
const persAges = personnes.filter(function (pers) {
    return pers.age >= 35;
});
console.log("Personnes âgées :", persAges);


// =======================================
// Exercice 2 : noms des membres estMember = true
// =======================================

const nomAges = personnes
    .filter(p => p.estMember === true)
    .map(p => p.nom);

console.log("Noms des membres :", nomAges);


console.log("\n===== Méthode find =====");

// find : première personne ayant >= 45 ans
const pers1 = personnes.find(function (pers) {
    return pers.age >= 45;
});
console.log("Première personne >=45 ans :", pers1);

// find : personne de 50 ans (renvoie undefined)
const persAge50 = personnes.find(p => p.age === 50);
console.log("Personne de 50 ans :", persAge50);


console.log("\n===== Méthode reduce =====");

const clients = [
    { nom: "Rami", montant: 4500 },
    { nom: "Mohamed", montant: 2300 },
    { nom: "Arij", montant: 5500 },
    { nom: "Meriam", montant: 7700 },
];

const totalMontants = clients.reduce(function (total, client) {
    return total + client.montant;
}, 0);

console.log("Total montants :", totalMontants);


console.log("\n===== Destructuring d'un Array =====");

let numbers = [10, 20, 30, 40, 50];
const [a, b, ...rest] = numbers;

console.log("a =", a, "b =", b, "rest =", rest);


console.log("\n===== Copie d'une Array =====");

const numbers2 = [...numbers];
console.log("Copie de numbers :", numbers2);


console.log("\n===== Permutation de variables =====");

let x = 10;
let y = 20;

[x, y] = [y, x];

console.log("x =", x, " y =", y);
