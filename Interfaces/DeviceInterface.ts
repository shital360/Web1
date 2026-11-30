interface Device {
    brand: string;
    model: string;
    turnOn(): void;
}

class Laptop implements Device {
    brand: string;
    model: string;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
    }

    turnOn(): void {
        console.log("Laptop is turned on");
    }
}

class Mobile implements Device {
    brand: string;
    model: string;

    constructor(brand: string, model: string) {
        this.brand = brand;
        this.model = model;
    }

    turnOn(): void {
        console.log("Mobile is turned on");
    }
}

const laptop = new Laptop("Dell", "Inspiron");
laptop.turnOn();

const mobile = new Mobile("Samsung", "S25");
mobile.turnOn();