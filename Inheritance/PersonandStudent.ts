class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    studentId: number;

    constructor(name: string, age: number, studentId: number) {
        super(name, age);
        this.studentId = studentId;
    }

    display(): void {
        console.log(this.name, this.age, this.studentId);
    }
}

const student = new Student("Shital", 20, 101);
student.display();