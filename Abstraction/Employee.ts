abstract class Employee {
    abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
    calculateSalary(): number {
        return 50000;
    }
}

class PartTimeEmployee extends Employee {
    calculateSalary(): number {
        return 20000;
    }
}

const fullTime = new FullTimeEmployee();
console.log(fullTime.calculateSalary());

const partTime = new PartTimeEmployee();
console.log(partTime.calculateSalary());