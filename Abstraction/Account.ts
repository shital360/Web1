abstract class Account {
    abstract calculateInterest(amount: number): number;
}

class SavingsAccount extends Account {
    calculateInterest(amount: number): number {
        return amount * 0.05;
    }
}

class FixedDepositAccount extends Account {
    calculateInterest(amount: number): number {
        return amount * 0.08;
    }
}

const savings = new SavingsAccount();
console.log("Savings Interest:", savings.calculateInterest(10000));

const fixed = new FixedDepositAccount();
console.log("Fixed Deposit Interest:", fixed.calculateInterest(10000));