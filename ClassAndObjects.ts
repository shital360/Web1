class StudentStatus {
    public name : string;
    private pin: number;
    constructor(name: string, pin: number){
        this.name = name;
        this.pin = pin;
    }

    checkPin(pinNumber: number): boolean{
        return this.pin === pinNumber;
    }
}

const studentName = new StudentStatus("John Doe", 1234);
if(studentName.checkPin(1234)){
console.log("You have entered the wrong pin number");
}






class BankAccount {
    constructor(private accountBalance: number) {
        this.accountBalance = accountBalance;
        console.log(`Account opend success. Your New Balance is ${this.accountBalance}`);
    }

public withdraw(amount: number): void {
    if (amount>0 && this.accountBalance >=amount){
        this.accountBalance -= amount;
        console.log(`Amount withdraw success`)
    }
    else{
        console.log(`Amount must be greater than 0 or equals to ACcount Balance`)
    }
}
    
    public deposit( amount: number): void {
    if (amount > 0) {
        this.accountBalance += amount;
        console.log(`Amount deposit success`);
        } else {
        console.log(`Amount must be greater than 0`);
        }

    }
    public checkAccountBalance(): void {
        console.log(`Your Account Balance is ${this.accountBalance}`);
    }
}

const acc = new BankAccount(1000)
acc.deposit(100)
acc.withdraw(200)
acc.checkAccountBalance()


class Person{
    constructor(public name: string, public age: number){}

    greet(): void{
        console.log(`Hello, namaste My name is ${this.name} and my age is ${this.age} `);
    }
}

class Student extends Person{
    constructor(name: string, age: number, public studentId: number){
        super(name,age)
    }
    greet(): void{
        console.log(`Hello, namaste My name is ${this.name} and my age is ${this.age} and I ma a student  ${this.studentId}`);
    }
    learning(): void{
        console.log(`${this.name} as a student with id ${this.studentId} is learning TypeScript`);
    }
}

const ramesh = new Student("Ramesh", 20, 12345)
const sandeep = new Person("Sandeep", 22)
ramesh.greet()
ramesh.learning()
sandeep.greet()



class Calculate{
    calculate():number{
        return 0
    }
    showOutPut(): void{
        console.log(`The output is `)
}
}

class AreaOfSquare extends Calculate{
    constructor(public length: number){
        super()
        this.length = length
    }
    calculate(): number{
        return this.length * this.length
    }
    showOutPut(): void{
        console.log(`The area of square is ${this.calculate()}`)

}
}





 abstract class Vehicle{
    constructor(public brand:string){
        this.brand = brand
    }
    abstract startEngine():void
 
    vehicleBrand():void{
        console.log(`Brand : ${this.brand}`)
    }
}
 
class Bike extends Vehicle{
    constructor(brand: string){
        super(brand)
    }
    startEngine(): void {
        console.log(`Brand:${this.brand}, Start Check: OK`)
    }
}



// interface Students{
//    readonly id: String;
//     name: String;
//     address?: String;
//     helloMessage(): void;
// }

// const StudentDetails: Students = {
//     id: "12345",
//     name: "Ram Bahadur",
//     helloMessage(): void {
//         console.log(`Hello, My name is ${this.name} `)
//     },
// }
// console.log(StudentDetails)




interface Person {
    readonly personId: number;
    name: string;
    address?: string;
    age: number;
}

interface Students extends Person {
    studentId: number;
    faculty: string;
    hellofunction(): void;
    greet(): void;
}

// Creating object
const stw: Students = {
    personId: 102,
    name: "Sita",
    age: 20,
    studentId: 23001,
    faculty: "Computing",

    hellofunction() {
        console.log("Hello world");
    },

    greet() {
        console.log("Good morning!");
    }
};

console.log(stw);
stw.hellofunction();
stw.greet();

// Creating class
class Ram implements Students {
    constructor(
        public readonly personId: number,
        public name: string,
        public address: string,
        public age: number,
        public studentId: number,
        public faculty: string
    ) {}

    hellofunction(): void {
        console.log("Hello World");
    }

    greet(): void {
        console.log("Hello, I am Ram");
    }
}

// Creating object from class
const ram = new Ram(
    101,
    "Ram",
    "Kathmandu",
    21,
    2356,
    "Computing"
);

console.log(ram);
ram.hellofunction();
ram.greet();
