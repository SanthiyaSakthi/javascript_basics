// sort method

let fruits =["Banana", "Mango","Gauva","Pome","Kiwi"]; // result: [ 'Banana', 'Gauva', 'Kiwi', 'Mango', 'Pome' ]
console.log(fruits.sort());

var scores1 = [12,3,19,16,14] //9

console.log(scores1.sort()); // result:[ 12, 14, 16, 19, 3 ]

// need to apply custom logic as sort works only with strings, but numbers it wont work 
// take the smallest gap and then perform a-b for 2 elements and push the smallest number in the array

scores1.sort(function(a,b){
  return a-b;
})

//another way of writing above function in shortcut way (lambda syntax)
console.log(scores1.sort((a,b)=> a-b)); // sort in ascending order
console.log(scores1.sort((a,b)=> b-a)); // sort in descending order

console.log(fruits.reverse()); // reverse the sorting (string descedning)

//---------------------

let day ='tuesday';
// String is a collection of characters, similar to Arrays

// length, slice, indexof are works same as arrays
// trim removes the space from the first and last positions

console.log(day.length)
console.log(day[1]);


let subDay = day.slice(0,4)
console.log(subDay);
 //u
//tue day
let splitDay = day.split("s");
console.log(splitDay[1].length);
console.log(splitDay[1].trim().length);

// date methods

// parseint helps to convert string into integer
let date ='23';
let nextDate ='27';
let difference = parseInt(nextDate) -parseInt(date)
console.log(difference);

console.log(difference.toString());

// indexof   

let newString = day+ " is Funday";
console.log(newString);

let value= newString.indexOf("day", 5)
 // in indexof method, (above example)
// second arguement needed only if you want tos pecify from which index the search should start

console.log(value + "new indexof value");



//👉
//indexOf → where first match starts
//lastIndexOf → where last match starts
//includes → match exists or not"

// find the repeated occurance of the string "day" in program
let count= 0;

let newValue= newString.indexOf("day");
while(newValue!== -1)
{
  count++ // 2
  newValue = newString.indexOf("day", newValue+1); //val will retr -1 when there is no match found
}

console.log(count) // prnts 2 as results