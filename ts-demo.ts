let message = "Hello";
let message2:string = "TypeScript";
console.log(message,message2)
// message = 1; //auto
// message2 = true // erroe -type enforced

// Primitive types
let booleanVar: boolean = true;
let numberVar: number = 42;
let stringVar: string = "TypeScript";
let nullVar: null = null;
let undefinedVar: undefined =undefined;
let symbolVar: symbol = Symbol("unique");

// any and unknown types
let anyVar : any = "10";
anyVar = anyVar + 1;  // no error

let unknownVar: unknown = "10";
// unknownVar = unknownVar + 1; // error
// any type can be used for any operation

// array/tuples
let scores: number[] = [90,80,70];
let userData:[string,number] = ["Alice", 30]; // fixed lenght and types
// userDara[0] = 1; // error

console.log(scores,userData)

//Union
let age: number | string = 25; // can be either
console.log(age)
age ="Thirty"
console.log(age)
// age = false // error

console.log("End of file");

// functions with types
function add (num1: number, num2: number): string{
    let sum: number = num1 + num2;
    return `Sum is ${sum}`;
}
let result: string = add(10, 20);
console.log(result);

const greet = (name: string = "Guest"): void =>{
    console.log(`Hello, ${name}`);
}
greet();
greet("Kim");
// greet(123); // error

// Object types
// 1. Object iterals
let person:{name: string, age:number};
person = {name: "Charlie", age: 20};
console.log(person.name);

// 2. Interfaces
interface Product{
    id: number;
    name: string;
    price: number;
    description?: string; // nullable
}
let product1: Product = {id: 1, name: "Laptop", price:999.99};
console.log(product1);

// 3. Type Aliases
type Student ={
    id:number;
    name: string;
    product? : Product; //optional
}
let student1: Student = {id: 101, name: "David"};
console.log(student1);

// Generics
// Datatype injection at runtime
function identity <T> (arg:T) : T{
    return arg;
}
let output1:string = identity<string>("Hello GEnerics");
let output2:number = identity<number>(12311);
console.log(output1,output2);
// differs from any as it preserves type information

// Enum -named constants
enum Direction{
    ADMIN, // in default - ADMIN = 0
    USER,
    GUEST
}
let userRole : Direction = Direction.USER;
console.log(userRole); // 1
console.log(Direction[userRole]); // USER
// Compare usecase
console.log(userRole === Direction.USER); // exact comparision /single source
let usrRole: string = "USER";
console.log(usrRole === "User"); // inconsistant prone to typo and mistake

interface User{
    id: number;
    name: string;
    role:Direction;
}
let user1: User = {id:1, name:"Eve", role:Direction.ADMIN};
console.log(user1);

let user2: Partial<User> = {id:2}; // All properties optional
console.log(user2);

let user3: Readonly<User> = {id: 3, name: "Frank", role: Direction.GUEST};
// user3.name = "New Name"; // error - readonly
console.log(user3);


// Task
enum CarType{
    Sedan,
    SUV, 
    Truck, 
    Coupe
}
type CarModel = {name: string, description : string}

interface Car{
    make: string | number,
    year: number,
    type: CarType,
    isElectric?: boolean | number | string
}

let cars: Car[] = [{make:"2002", year:2016,type:CarType.Sedan},{make:"Bye",year:2003, type: CarType.SUV}]
// let carFilter = cars.filter()