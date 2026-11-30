class Product {
    private stock: number;

    constructor(stock: number) {
        this.stock = stock;
    }

    public addStock(quantity: number): void {
        this.stock += quantity;
    }

    public sellProduct(quantity: number): void {
        if (quantity <= this.stock) {
            this.stock -= quantity;
        } else {
            console.log("Not enough stock");
        }
    }

    public displayStock(): void {
        console.log("Available Stock:", this.stock);
    }
}

const product = new Product(50);
product.addStock(20);
product.sellProduct(10);
product.displayStock();