
console.log("===== MARHBA BIK =====");

let users = [];
let currentUser = null;

class BankAccount {
    constructor(name, email, age, password) {
        this.name = name;
        this.email = email;
        this.age = age;
        this.password = password;
        this.balance = 0;
        this.loan = 0;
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
                name === name.trim() &&
                name.replaceAll(" ", "").length >= 5 &&
                words.length >= 2 &&
                words.every(word => /^[A-Z][a-z]*$/.test(word))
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

            let emailExists = users.some(user =>
                user.email === email
            );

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

        let password;

        while (true) {

            password = prompt("Dakhel password dyalek:");

            let specialCharacters = ["@", "#", "-", "+", "*", "/"];

            let hasSpecialCharacter = specialCharacters.some(char =>
                password.includes(char)
            );

            if (
                password === password.trim() &&
                !password.includes(" ") &&
                password.length >= 7 &&
                hasSpecialCharacter
            ) {
                console.log("Password s7i7!");
                break;
            } else {
                alert("Password machi s7i7, 3awed dkhel!");
            }
        }

        console.log("Password:", password);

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

        console.log("===== LOGIN =====");

        let loginEmail = prompt("Dakhel email dyalek:");
        loginEmail = loginEmail.trim().toLowerCase();

        let loginPassword = prompt("Dakhel password dyalek:");

        let foundUser = users.find(user =>
            user.email === loginEmail
        );

        if (foundUser === undefined) {

            alert("Ma kayn 7ta compte b had email.");

        } else if (foundUser.password !== loginPassword) {

            alert("Password ghalta.");

        } else {

            currentUser = foundUser;

            console.log("==============================");
            console.log("Mar7ba bik, " + currentUser.name + "!");
            console.log("==============================");

            while (true) {

                console.log("===== ACCOUNT MENU =====");
                console.log("1 - Check Balance");
                console.log("2 - Deposit");
                console.log("3 - Withdraw");
                console.log("4 - Take a Loan");
                console.log("5 - Logout");
                console.log("6 - History");

                let accountOption = prompt("Chno bghiti tdir?");

                if (accountOption === "1") {

                    console.log("==============================");
                    console.log("Your Balance:", currentUser.balance, "DH");
                    console.log("==============================");

                } else if (accountOption === "2") {

                    console.log("===== DEPOSIT =====");

                    let amount = prompt("Ch7al bghiti tzid l compte?");

                    if (
                        amount !== "" && amount.trim() !== "" && !isNaN(amount) && Number(amount) > 0 && Number(amount) <= 1000
                    ) {
                        amount = Number(amount);
                        currentUser.balance += amount;

                        currentUser.history.push({
                            type: "Deposit",
                            amount: amount
                        });

                        console.log("==============================");
                        console.log("Deposit successful!");
                        console.log("Amount:", amount, "DH");
                        console.log("New Balance:", currentUser.balance, "DH");
                        console.log("==============================");

                    } else {
                        alert("Amount machi s7i7! Khass montant ykoun bin 1 w 1000 DH.");
                    }

                } else if (accountOption === "3") {

                    console.log("===== WITHDRAW =====");

                    let amount = prompt("Ch7al bghiti ts7eb men compte?");

                    if (
                        amount !== "" && amount.trim() !== "" && !isNaN(amount) && Number(amount) > 0
                    ) {
                        amount = Number(amount);

                        if (amount <= currentUser.balance) {

                            currentUser.balance -= amount;

                            currentUser.history.push({
                                type: "Withdraw",
                                amount: amount
                            });

                            console.log("==============================");
                            console.log("Withdraw successful!");
                            console.log("Amount:", amount, "DH");
                            console.log("New Balance:", currentUser.balance, "DH");
                            console.log("==============================");

                        } else {

                            alert("Solde insuffisant!");
                        }

                    } else {

                        alert("Amount machi s7i7! Dakhel montant positif.");
                    }

                } else if (accountOption === "4") {

                    console.log("===== TAKE A LOAN =====");

                    let loanAmount = prompt("Ch7al bghiti t9terd?");

                    if (
                        loanAmount !== "" && loanAmount.trim() !== "" && !isNaN(loanAmount) && Number(loanAmount) > 0 && Number(loanAmount) <= 5000
                    ) {

                        loanAmount = Number(loanAmount);
                        currentUser.loan += loanAmount;
                        currentUser.balance += loanAmount;

                        currentUser.history.push({
                            type: "Loan",
                            amount: loanAmount
                        });

                        console.log("==============================");
                        console.log("Loan approved successfully!");
                        console.log("Loan Amount:", loanAmount, "DH");
                        console.log("Total Loan:", currentUser.loan, "DH");
                        console.log("New Balance:", currentUser.balance, "DH");
                        console.log("==============================");

                    } else {

                        alert("Loan refused! Amount khasso ykoun bin 1 w 5000 DH.");
                    }

                } else if (accountOption === "6") {

                    console.log("===== TRANSACTION HISTORY =====");

                    if (currentUser.history.length === 0) {

                        console.log("Ma kayn 7ta transaction!");

                    } else {

                        currentUser.history.forEach((transaction, index) => {

                            console.log("==============================");
                            console.log("Transaction:", index + 1);
                            console.log("Type:", transaction.type);
                            console.log("Amount:", transaction.amount, "DH");
                            console.log("==============================");

                        });
                    }

                } else if (accountOption === "5") {

                    console.log("Logout successful!");

                    currentUser = null;

                    break;

                } else {

                    alert("Dakhel option s7i7!");
                }
            }
        }

    } else if (option === "3") {

        let changeEmail = prompt("Dakhel email dyalek:");
        changeEmail = changeEmail.trim().toLowerCase();

        let userToChange = users.find(user =>
            user.email === changeEmail
        );

        if (userToChange === undefined) {

            alert("Ma kayn 7ta compte b had email!");

        } else {

            let oldPassword = prompt("Dakhel password l9dima dyalek:");

            if (oldPassword !== userToChange.password) {

                alert("Password l9dima ghalta!");

            } else {

                let newPassword;

                while (true) {

                    newPassword = prompt("Dakhel password jdida:");

                    let specialCharacters = ["@", "#", "-", "+", "*", "/"];

                    let hasSpecialCharacter = specialCharacters.some(char =>
                        newPassword.includes(char)
                    );

                    if (
                        newPassword !== null && newPassword === newPassword.trim() && !newPassword.includes(" ") && newPassword.length >= 7 && hasSpecialCharacter
                    ) {
                        console.log("Password jdida s7i7a!");
                        break;
                    } else {
                        alert("Password machi s7i7a, 3awed dkhel!");
                    }
                }

                let confirmNewPassword;

                while (true) {

                    confirmNewPassword = prompt("3awed dkhel password jdida:");

                    if (confirmNewPassword === newPassword) {
                        console.log("Password confirmée!");
                        break;
                    } else {
                        alert("Password machi s7i7a, 3awed!");
                    }
                }

                userToChange.password = newPassword;

                console.log("==============================");
                console.log("Password tbeddel b naja7!");
                console.log("==============================");
            }
        }

    } else if (option === "4") {

        console.log("Khrjti mn programme");
        break;

    } else {

        alert("Dakhel option s7i7!");
    }

}
