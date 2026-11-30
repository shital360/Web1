class Car{
    brand: string
    color: string

    constructor(brand: string, color: string){
        this.color = color
        this.brand = brand
    }
    
    start(): void{
        console.log(`${this.brand} ${this.color} car is started`)
    }
    stop(): void{
        console.log(`${this.brand} ${this.color} car is stopped`)
    }
}

const honda = new Car("Honda", "Red")
honda.start()
honda.stop()


const bmw = new Car("BMW", "Black")
bmw.start()
bmw.stop()

class Greet{
    message: string
    constructor(message: string){
        this.message = message
    }
    namaste(): void{
        console.log(`Namaste! ${this.message}`)
    }
}

const greet = new Greet("Hello Everyone")
greet.namaste()