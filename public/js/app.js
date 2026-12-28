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


        let email;

        while (true) {

            email = prompt("Dakhel email dyalek:");
            email = email.trim().toLowerCase();

            let atPosition = email.indexOf("@");
            let lastAtPosition = email.lastIndexOf("@");
            let emailExists = users.some(user => user.email === email);

            if (
                email.length >= 10 && !email.includes(" ") && atPosition > 0 && atPosition === lastAtPosition && atPosition < email.length - 1 && !emailExists
            ) {
                console.log("Email s7i7!");
                break;
            } else {
                alert("Email machi s7i7, 3awed dkhel!");
            }
        }

        console.log("Email:", email);

        // Stage 6: Age Validation
        let age;

        while (true) {

            age = prompt("Dakhel 3omrek:");

            if (
                age !== "" && !age.includes(" ") && /^[0-9]+$/.test(age) && age.length < 3
            ) {
                age = Number(age);
                console.log("Age s7i7!");
                break;
            } else {
                alert("Age machi s7i7, 3awed dkhel!");
            }
        }

        console.log("Age:", age);

        // Stage 7: Password Validation
        let password;

        while (true) {

            password = prompt("Dakhel password dyalek:");

            let specialCharacters = ["@", "#", "-", "+", "*", "/"];

            let hasSpecialCharacter = specialCharacters.some(char =>
                password.includes(char)
            );

            if (
                password === password.trim() && !password.includes(" ") && password.length >= 7 && hasSpecialCharacter
            ) {
                console.log("Password s7i7!");
                break;
            } else {
                alert("Password machi s7i7, 3awed dkhel!");
            }
        }

        console.log("Password:", password);

        // Stage 8: Confirm Password
        let confirmPassword;

        while (true) {

            confirmPassword = prompt("3awed dkhel password dyalek:");

            if (confirmPassword === password) {
                console.log("Password confirmé!");
                break;
            } else {
                alert("Password machi s7i7, 3awed!");
            }
        }

        // Stage 9: Create Bank Account
        let newAccount = new BankAccount(name, email, age, password);

        users.push(newAccount);

        console.log("==============================");
        console.log("Compte créé avec succès!");
        console.log("Name:", newAccount.name);
        console.log("Email:", newAccount.email);
        console.log("Age:", newAccount.age);
        console.log("Balance:", newAccount.balance);
        console.log("==============================");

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