class Shape {
    display(): void {
        console.log("This is a shape");
    }
}

class Circle extends Shape {
}

class Square extends Shape {
}

const circle = new Circle();
circle.display();

const square = new Square();
square.display();