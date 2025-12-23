var message = "Hello";
var message2 = "TypeScript";
console.log(message, message2);
// message = 1; //auto
// message2 = true // erroe -type enforced
// Primitive types
var booleanVar = true;
var numberVar = 42;
var stringVar = "TypeScript";
var nullVar = null;
var undefinedVar = undefined;
var symbolVar = Symbol("unique");
// any and unknown types
var anyVar = "10";
anyVar = anyVar + 1; // no error
var unknownVar = "10";
// unknownVar = unknownVar + 1; // error
// any type can be used for any operation
// array/tuples
var scores = [90, 80, 70];
var userData = ["Alice", 30]; // fixed lenght and types
// userDara[0] = 1; // error
console.log(scores, userData);
//Union
var age = 25; // can be either
console.log(age);
age = "Thirty";
console.log(age);
// age = false // error 
console.log("End of file");
