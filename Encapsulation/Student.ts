class Student {
    private name: string;
    private age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    public displayDetails(): void {
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

const student = new Student("Ram", 20);
student.displayDetails();