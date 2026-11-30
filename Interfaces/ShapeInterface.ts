interface Shape {
    calculateArea(): number;
}

class Rectangle implements Shape {
    length: number;
    width: number;

    constructor(length: number, width: number) {
        this.length = length;
        this.width = width;
    }

    calculateArea(): number {
        return this.length * this.width;
    }
}

const rectangle = new Rectangle(10, 5);
console.log("Area:", rectangle.calculateArea());