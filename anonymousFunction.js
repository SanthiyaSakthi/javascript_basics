
  // javascript function can be a property of object
  
  const person = {
  name : 'John',
  age:30,
  greet : function(){
    console.log("hello, I am  "+ this.name, this.age)
  }
}
 person.name
 person.greet(); //Hello, I am John

// normal function with name
 function sayHello(){
  return "Hello";
 }

 const helloMessage = sayHello();
 console.log(helloMessage);

 //anonymous function - function that doesn't have the name is called anyonymous function
 //It can be directly assigned to variable instead of calling it.

 const greet = function(name)
 {
return "hello, I am "+name;

 }
console.log(greet);

