abstract class Vehicle {
    abstract start(): void;

    stop(): void {
        console.log("Vehicle stopped");
    }
}

class Car extends Vehicle {
    start(): void {
        console.log("Car started");
    }
}

const car = new Car();

car.start();
car.stop();

export {};