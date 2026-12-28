console.log("===== MARHBA BIK =====");
let users = [];
class BankAccount {
    constructor(name, email, age, password) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = 0;
        this.history = [];
    }
}
let option;

while (true) {

    console.log("===== L Menu Principal =====");
    console.log("1 - S'inscrire");
    console.log("2 - Dkhol l compte");
    console.log("3 - Bdel mot de passe");
    console.log("4 - Exit");

    option = prompt("Chno bghiti tdir?");

    if (option === "1") {
        console.log("Khtariti inscription");
        break;

    } else if (option === "2") {
        console.log("Khtariti login");
        break;

    } else if (option === "3") {
        console.log("Khtariti tbdel mot de passe");
        break;

    } else if (option === "4") {
        console.log("Khrjti mn programme");
        break;

    } else {
        alert("Dakhel option s7i7");
    }
}