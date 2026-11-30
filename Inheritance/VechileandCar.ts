class Vehicle {
    brand: string;
    speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }
}

class Car extends Vehicle {
    numberOfDoors: number;

    constructor(brand: string, speed: number, numberOfDoors: number) {
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }

    display(): void {
        console.log(this.brand, this.speed, this.numberOfDoors);
    }
}

const car = new Car("Toyota", 120, 4);
car.display();