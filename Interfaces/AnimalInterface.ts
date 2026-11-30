interface Animal {
    makeSound(): void;
}

class Dog implements Animal {
    makeSound(): void {
        console.log("Dog barks");
    }
}

class Cat implements Animal {
    makeSound(): void {
        console.log("Cat meows");
    }
}

const dog = new Dog();
dog.makeSound();

const cat = new Cat();
cat.makeSound();