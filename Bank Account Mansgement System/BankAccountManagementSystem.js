const readline = require('readline');

class BankAccount {
    constructor(accountHolderName, accountNumber, balance) {
        this.accountHolderName = accountHolderName;
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        console.log("Amount Deposited Successfully!");
        console.log("Updated Balance: " + this.balance);
    }

    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Insufficient Balance");
        } else {
            this.balance -= amount;
            console.log("Amount Withdrawn Successfully!");
            console.log("Updated Balance: " + this.balance);
        }
    }

    checkBalance() {
        console.log("Current Balance: " + this.balance);
    }

    displayDetails() {
        console.log("Account Holder Name: " + this.accountHolderName);
        console.log("Account Number: " + this.accountNumber);
        console.log("Balance: " + this.balance);
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Account Holder Name: ", (name) => {
    rl.question("Enter Account Number: ", (accNo) => {
        rl.question("Enter Initial Balance: ", (balance) => {

            let account = new BankAccount(name, accNo, parseFloat(balance));

            function menu() {
                console.log("\n1. Deposit");
                console.log("2. Withdraw");
                console.log("3. Check Balance");
                console.log("4. Display Details");
                console.log("5. Exit");

                rl.question("Enter your choice: ", (choice) => {

                    switch (choice) {
                        case "1":
                            rl.question("Enter deposit amount: ", (amt) => {
                                account.deposit(parseFloat(amt));
                                menu();
                            });
                            break;

                        case "2":
                            rl.question("Enter withdraw amount: ", (amt) => {
                                account.withdraw(parseFloat(amt));
                                menu();
                            });
                            break;

                        case "3":
                            account.checkBalance();
                            menu();
                            break;

                        case "4":
                            account.displayDetails();
                            menu();
                            break;

                        case "5":
                            console.log("Thank You for Using Bank System!");
                            rl.close();
                            break;

                        default:
                            console.log("Invalid Choice");
                            menu();
                    }
                });
            }

            menu();
        });
    });
});