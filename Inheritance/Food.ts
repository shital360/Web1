class Food {
    name: string;
    price: number;

    constructor(name: string, price: number) {
        this.name = name;
        this.price = price;
    }
}

class Pizza extends Food {
    size: string;

    constructor(name: string, price: number, size: string) {
        super(name, price);
        this.size = size;
    }

    display(): void {
        console.log(this.name, this.price, this.size);
    }
}

const pizza = new Pizza("Cheese Pizza", 500, "Large");
pizza.display();