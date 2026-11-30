abstract class Payment {
    abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Cash Payment:", amount);
    }
}

class CardPayment extends Payment {
    processPayment(amount: number): void {
        console.log("Card Payment:", amount);
    }
}

const cash = new CashPayment();
cash.processPayment(1000);

const card = new CardPayment();
card.processPayment(2000);