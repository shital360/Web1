class Employee {
    calculateSalary(): number {
        return 0;
    }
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
console.log("Full Time Salary:", fullTime.calculateSalary());

const partTime = new PartTimeEmployee();
console.log("Part Time Salary:", partTime.calculateSalary());