class BankAccount {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    public deposit(amount: number): void {
        this.balance += amount;
    }

    public withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient balance");
        }
    }

    public displayBalance(): void {
        console.log("Final Balance:", this.balance);
    }
}

const account = new BankAccount(5000);
account.deposit(2000);
account.withdraw(1000);
account.displayBalance();