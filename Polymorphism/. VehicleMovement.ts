class Vehicle {
    move(): void {
        console.log("Vehicle is moving");
    }
}

class Car extends Vehicle {
    move(): void {
        console.log("Car is driving");
    }
}

class Bike extends Vehicle {
    move(): void {
        console.log("Bike is riding");
    }
}

class Airplane extends Vehicle {
    move(): void {
        console.log("Airplane is flying");
    }
}

const car = new Car();
car.move();

const bike = new Bike();
bike.move();

const airplane = new Airplane();
airplane.move();