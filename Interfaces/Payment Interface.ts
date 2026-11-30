interface Payment {
    pay(amount: number): void;
}

class CashPayment implements Payment {
    pay(amount: number): void {
        console.log("Cash Payment:", amount);
    }
}

class CardPayment implements Payment {
    pay(amount: number): void {
        console.log("Card Payment:", amount);
    }
}

const cash = new CashPayment();
cash.pay(1000);

const card = new CardPayment();
card.pay(2000);