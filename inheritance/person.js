export default class Person {
  constructor (name, age) {
    this.name = name;
    this.age = age;
  }

  getDetails () {
    // return this.name + this.age;  
    return `Name: ${this.name}, Age:${this.age}`;   // Template String for displaying Nae and Age 
  
  }
}

