interface EmployeeDetails {
    id: number;
    name: string;
    salary: number;
}

class Employee implements EmployeeDetails {
    id: number;
    name: string;
    salary: number;

    constructor(id: number, name: string, salary: number) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
}

const emp = new Employee(1, "Ram", 30000);
console.log(emp);