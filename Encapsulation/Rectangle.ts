class Rectangle {
    private length: number = 0;
    private width: number = 0;

    public setDimensions(length: number, width: number): void {
        this.length = length;
        this.width = width;
    }

    public calculateArea(): number {
        return this.length * this.width;
    }
}

const rectangle = new Rectangle();
rectangle.setDimensions(10, 5);
console.log("Area:", rectangle.calculateArea());