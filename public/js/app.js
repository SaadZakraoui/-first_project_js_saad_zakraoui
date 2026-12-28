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


while (true) {

    console.log("==============================");
    console.log("===== MENU PRINCIPAL =====");
    console.log("1 - S'inscrire");
    console.log("2 - Dkhol l compte");
    console.log("3 - Bdel mot de passe");
    console.log("4 - Exit");


    let option = prompt("Chno bghiti tdir?");
    if (option === "1") {
        console.log("===== INSCRIPTION =====");
        let name;
        while (true) {
            name = prompt("Dakhel smitek kamla:");
            let words = name.split(" ");
            if (
                name === name.trim() && name.replaceAll(" ", "").length >= 5 && words.length >= 2 && words.every(word => /^[A-Z][a-z]*$/.test(word))
            ) {
                console.log("Smitek s7i7a!");
                break;

            } else {
                alert("Smitek machi s7i7a, 3awed dkhel!");
            }
        }
        console.log("Name:", name);

    } else if (option === "2") {
        console.log("Khtariti login");
    } else if (option === "3") {
        console.log("Khtariti tbdel mot de passe");
    } else if (option === "4") {
        console.log("Khrjti mn programme");
        break;
    } else {
        alert("Dakhel option s7i7!");
    }
}