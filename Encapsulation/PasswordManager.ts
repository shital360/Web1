class PasswordManager {
    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    public checkPassword(input: string): boolean {
        return this.password === input;
    }
}

const manager = new PasswordManager("12345");
console.log(manager.checkPassword("12345"));