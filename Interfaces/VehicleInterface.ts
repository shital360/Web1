interface Vehicle {
    brand: string;
    speed: number;
    start(): void;
}

class Car implements Vehicle {
    brand: string;
    speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }

    start(): void {
        console.log("Car started");
    }
}

const car = new Car("Toyota", 120);
console.log(car.brand, car.speed);
car.start();