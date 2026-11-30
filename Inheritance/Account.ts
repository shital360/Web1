class Account {
    accountHolder: string;

    constructor(accountHolder: string) {
        this.accountHolder = accountHolder;
    }
}

class SavingsAccount extends Account {
    interestRate: number;

    constructor(accountHolder: string, interestRate: number) {
        super(accountHolder);
        this.interestRate = interestRate;
    }
}

class CurrentAccount extends Account {
    overdraftLimit: number;

    constructor(accountHolder: string, overdraftLimit: number) {
        super(accountHolder);
        this.overdraftLimit = overdraftLimit;
    }
}

const savings = new SavingsAccount("Ram", 5);
console.log(savings.accountHolder, savings.interestRate);

const current = new CurrentAccount("Hari", 10000);
console.log(current.accountHolder, current.overdraftLimit);