class Mobile {
    private price: number = 0;

    public setPrice(price: number): void {
        this.price = price;
    }

    public getPrice(): number {
        return this.price;
    }
}

const mobile = new Mobile();
mobile.setPrice(25000);
console.log("Mobile Price:", mobile.getPrice());