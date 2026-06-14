export default class Person
//module.exports = class Person // to use this syntax filename should be .cjs(common js) if filename is .js 
 // then it will be consider as ES module
{
  age =25

  // the below getter method also consider as the property not an method

  get location(){
    return "canada"
  }

  // constructor is method which executes by default when you create object of the class
  constructor(firstName, lastName)
  {
    this.firstName = firstName // here firstname is valid inside this block only. to access that value throughout the class we create this.firstName variables
    this.lastName = lastName // same as firstname
  }
  // methods
  getFullName()
  {
    //console.log(this.firstName+this.lastName);
    console.log(`${this.firstName} ${this.lastName}`);
  }
}

// let person = new Person("Tom","cruise");

// let person1 = new Person("Tom1","cruise1");
// console.log(person.age)
// console.log(person.location) // getter can be accessed as normal object property
// console.log(person.fullName())
// console.log(person1.fullName())