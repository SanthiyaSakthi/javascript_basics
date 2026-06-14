 /* Create an array called expenses that contains at least 5 different expense amounts.

Calculate the total expenses by summing all the elements of the array.

Find the highest and lowest individual expenses within the array. 
 */
 
 let expenses = [25,50,75,120,100];
 
 // sum of all expenses
 let sumofExpenses = expenses.reduce((sum,value)=> sum+value,0)
  console.log(sumofExpenses);


 let sortAscending = expenses.sort(function(a,b){
  return a-b;
})
  
  console.log(sortAscending);
  console.log("highest expense"+sortAscending[sortAscending.length-1]);
  console.log("Lowest expense" + sortAscending[0]);

  // string examples in array

  /* Manipulate an array of strings (add, remove, sort)
Create an array named studentNames with the names of your students.

Add a new student name to the beginning of the array.

Remove the last student name from the array.

Alphabetize the student names within the array. 
  */

  let students = ['venkat', 'kali', 'Arun','Dinesh'];
  console.log(students+ "first array");
  //students.push('Ramya');
   students.unshift('Ramya'); // adds element at the beginning of the array
  console.log(students+ "after name addition");
students.pop();
 console.log(students+ "after removing last name");
 let sortedAraay = students.sort();
 console.log("sorted Array"+sortedAraay);

 //Apply transformations and calculations to array elements, and filter elements based on a condition
 //You have an array called productPrices with various product prices.

//Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.

//Use the filter method to create a new array called affordableProducts containing only products priced below $50

//Calculate the total cost of all items in the affordableProducts array using the reduce method.


let productPrices = [300,658,590,345,100,35,40];
let discountedPrices = productPrices.map(price => price - (price* 0.1));

console.log("discounted Prices : "+ discountedPrices);

let affordableProducts = productPrices.filter( prices => prices < 50);
console.log ("affordableProducts "+ affordableProducts)
let total_cost = affordableProducts.reduce((sum,price) => sum+price,0);
console.log ("total_cost "+ total_cost);


// create an array of objects reresenting students with their names, scores and get the below result with optimized solution
// filter students who passed in the exam with score more than 36
// update passed students names to uppercase
//total score of all passing students

// tips 
/* filter → keep some (filtering values based on conditions)

map → change all (transform data - createcompletely new array by performing action on existing array)

reduce → make one (sum the values of array) */


const students1 = [{name:'sanju', score:35}, {name:'deva', score:56}, {name:'praba',score:75}, {name:'Man', score:24}];

const passedStudents = students1.filter(student => student.score >=36);
console.log(passedStudents);

const nameUpper = passedStudents.map(student => student.name.toUpperCase());
console.log(nameUpper);

// in this context the below code for reduce is not correct why bcoz, 
/* 
sum = number  
value = object (not number)
*This is invalid → JS cannot add number + object


const totalScore = passedStudents.reduce((sum, value) => sum+value,0);

console.log(totalScore); prints 0 */

// corrected code
const totalScore = passedStudents.reduce((sum, student) => sum + student.score, 0);

console.log(totalScore); //prints 131