//import the parent class
import Person from "./person.js";

//Define the childe class (Student) that inherits from Parent class (Person)
// exporting the Student class for using it publically
export default class Student extends Person{
  constructor(name,age,grade)
  {
    // call the parent class constructor using super. 
    // this should be the firstline of constructor when calling super class constructor
    super(name, age)
    this.grade= grade;

  }

//method to get teh Student Details
  getStudentDetails()
  {
    // reusing parent class method by calling it for getting name and Age details
      const personDetails = super.getDetails();
      return `Person Details:${personDetails}, Grade:${this.grade}`
  }
}

