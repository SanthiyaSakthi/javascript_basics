import Person from "./js_classes.js";

class Pet extends Person{
  get location()
  {
    return "BlueCross"

  }
  
  constructor(firstName,lastName)
  {
    // subclass and superclass constructor should be same
    // first step should be to call parent class constructor 
    // using super key word with all the argumentsin the superclass constructor
    super(firstName, lastName)
  }

}

const subclassObj = new Pet("Sam", "joe");
console.log(subclassObj.getFullName());

//Export the Pet class( means making the class public and available throughout the project)

export default Pet;