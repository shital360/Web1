let names: string ="Nikesh"
let isPresent : boolean = true
let rank : null| number = null
let student : undefined |String =undefined 
let studentId: any = "stw00172"
let staffId2: unknown = "njsjdj"


let fruits: string[] = ["Apple", "Banana", "Mango"]

let listOfNumbers: number[] = [10, 20, 30, 40, 50]
console.log(listOfNumbers.filter((number) => { return number > 50;}));
console.log(fruits.includes("Mango"))
console.log(fruits.indexOf("Apple"))

let studentDetails: [ studentId: number, studentName: string, studentContact: number, studentAddress: string ] = [301," Hari sharma", 123456789, "Kathmandu"]

// for(let num in fruits){
//     console.log(fruits [num])
// }

fruits.push("Mango")
fruits.pop()
fruits.map((fruit) => {
    console.log(fruit)
})

staffId2 = 1234456

console.log(studentId)
console.log("Student: " , student)
student="Ram Bahadur"
rank=1
console.log("Student: " , student)
console.log("Student Rank: " , rank)
console.log("Student Present: " , isPresent)
console.log("Hello my name is " + names)

function helloNepal(message: string): void {
    console.log(`Hello Nepal! ${message}`);
}

function stopWithError(message: string): never {
    throw new Error("Error message" + message);

}
//  helloNepal(" Hello and Namaste Everyone . I ma TypeScript")

//  stopWithError(" Device Storage is Full")

type Status = " pending" | "Confirm" | "Error"

let checkStatus: Status = "Confirm"

enum StatusCode {
    Error404 = 404,
   InternalServerError = "500",
   Created=  "201",
   Success = "200"
}

let checkStatusCode: StatusCode = StatusCode.Created
console.log( checkStatusCode)

let customerDetails: { 
    Id: number, 
    Name: string,
    Address: string ,
    contact: number,
}=
{
Id: 101,
Name: "Ram Bahadur",
Address: "Kathmandu",
contact: 123456789
}

customerDetails.Id = 102
console.log(customerDetails)


type Person = {
    name: string,
}

type Contact = {
    contactNo: number,
} 
 type Staff = Person & Contact 
 let teacher: Staff = {
  name: "Nikesh",
  contactNo: 123456789
 }