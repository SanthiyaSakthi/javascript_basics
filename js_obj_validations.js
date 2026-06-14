import Person from './js_classes.js';
//const Person = require('./js_classes'); // to use this syntax filename should be .cjs(common js) if filename is .js 
 // then it will be consider as ES module

// object is a collection of properties
// it can be defined in key value pair
let person = {
  firstName:'Tim',
  lastName: 'Joe',
  age:24,
  fullName : function()
  {
    console.log("1. "+ (this.firstName + this.lastName)) // this represents the current object, to accessobjects own properties use this
  }

}
//console.log (person.fullName()); // javascript functions to be accessed 
// with person object , make sure you give function paranthesis
//way of accessing object's properties
console.log("2: "+ person.lastName)
console.log("3: "+person['lastName']);

// operations can be performed on run time
//updating obj property

person.firstName = 'John michel';

console.log("4: "+ person.firstName);

//adding new property
person.gender = 'female';

// prints whole object after adding new property

console.log("5:"+ person);

// deleting property on run time
delete person.gender
 //printing the whole obj after deleting an property
console.log(person);

console.log(" 6: function call "+ person.fullName());

// check if the properties exist in the Object

console.log("7: check if property present in obj " +'gender' in person);

// iterating object properties
//print all the values of Javascript objects

for(let key in person)
{
  
  console.log("8:"+ person[key])
}

let person_Public = new Person("publicClassExampleName1","publicClassExampleName2")
console.log(person_Public.fullName());