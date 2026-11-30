class Employee {
    private name: string;
    private salary: number;

    constructor(name: string, salary: number) {
        this.name = name;
        this.salary = salary;
    }

    public setSalary(salary: number): void {
        this.salary = salary;
    }

    public getSalary(): number {
        return this.salary;
    }
}

const emp = new Employee("Ram", 30000);
emp.setSalary(40000);
console.log("Salary:", emp.getSalary());