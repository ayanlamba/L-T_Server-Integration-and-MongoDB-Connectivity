// Q4: Convert a JavaScript object into a JSON string using JSON.stringify()
let person = {
  name: "Meena",
  age: 21,
  city: "Chennai"
};

let jsonString = JSON.stringify(person);   // object -> string
console.log("Type after stringify:", typeof jsonString);
console.log(jsonString);
