abstract class Appliance {
    abstract operate(): void;

    turnOff(): void {
        console.log("Appliance turned off");
    }
}

class Fan extends Appliance {
    operate(): void {
        console.log("Fan is running");
    }
}

class WashingMachine extends Appliance {
    operate(): void {
        console.log("Washing Machine is washing clothes");
    }
}

const fan = new Fan();
fan.operate();
fan.turnOff();

const washing = new WashingMachine();
washing.operate();
washing.turnOff();