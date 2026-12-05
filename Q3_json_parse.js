// Q3: Convert a JSON string into a JavaScript object using JSON.parse()
let student = '{"name":"Ravi","age":24}';

let obj = JSON.parse(student);   // string -> object
console.log("Type after parse:", typeof obj);
console.log("Student Name: " + obj.name);
