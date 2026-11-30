class Payment {
    pay(): void {
        console.log("Payment is processing");
    }
}

class CashPayment extends Payment {
    pay(): void {
        console.log("Payment made using Cash");
    }
}

class CardPayment extends Payment {
    pay(): void {
        console.log("Payment made using Card");
    }
}

class OnlinePayment extends Payment {
    pay(): void {
        console.log("Payment made Online");
    }
}

const cash = new CashPayment();
cash.pay();

const card = new CardPayment();
card.pay();

const online = new OnlinePayment();
online.pay();