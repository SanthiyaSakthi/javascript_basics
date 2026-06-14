var marks = Array(6);
var marks = new Array(20,40,35,12,37,100);
var marks = [20,40,35,12,37,100]

var subMarks = marks.slice(2,5);
console.log("sliced array"+ subMarks);

console.log(marks[2]);  //35
marks[3] = 14; // inserts 14 on 3rd index (index starts from 0)
console.log(marks) // prints the new array

console.log(marks.length) // prints the array length 6

// adding the element at the end of the array

marks.push(65);
console.log(marks)  //[20,  40, 35, 14,37, 100, 65]


// deleting  the element at the end of the array
marks.pop();
console.log(marks) //[20,  40, 35, 14,37, 100]

//adding element at the beginning of the array (unshift), shift removes the first element fro the array

marks.unshift(12);
console.log(marks)

// retrive the index of the element

console.log(marks.indexOf(37));

// element is present in the array or not (imp in automation)
console.log(marks.includes(120));
 let sum = 0;

//iterating the elements in the array
for (let i=0;i<marks.length; i++)
{
  console.log(marks[i]);
 sum = sum + marks[i]; 

}

console.log ("sum of array is " + sum);

// reduce filter and map methods

// reduce used to perform elements of array - use whenever you have actions to 
// perform on array like sum   with the elements of array use reduce

let total = marks.reduce((sum,mark) => sum+mark,0)
console.log(total);

// create new array with only the even numbers
var scores = [12,13,14,16]
var evenScoreArray = [];
for(let i=0; i<scores.length; i++)
{
   if (scores[i]%2 == 0){

    evenScoreArray.push(scores[i]);
   }
}
console.log(evenScoreArray);

// filter method -- use whenever you have condition to manipulate array use filter

let newFilterEvenScores = scores.filter(score => score %2 ==0);
console.log("Even score array using filter method "  + newFilterEvenScores);

// map function -- it will modify each and element of array to new value
//example: create a new array by multiple by 3 in the each elements of newFilterEvenScores array 

let mappedArray = newFilterEvenScores.map(score => score*3);
console.log(mappedArray);
// create a new array by multiple by 3 in the each elements of newFilterEvenScores array and then sum all the elements

let finalSummedArray = mappedArray.reduce((sum,value) => sum+value,0)
console.log(finalSummedArray);

// chaining all these 3 methods 

let newArrayusingChainedMethds = scores.filter(score => score%2 == 0).map(score =>score*3).reduce((sum,value)=> sum+value,0);
console.log(newArrayusingChainedMethds);

//verify if the element is present in the array or not
console.log("Elements is available in the list "+ scores.includes('120'));

// splice method removes the element by index

let veggies = ['carrot','eggPlant','Ladies','pmpkin'] ;
const index = veggies.indexOf('eggPlant');

//console.log(veggies.splice(index));
console.log(veggies);

// splice method we can use it to remove, replace or insert elements in the specific index

// iterate arrays using for each

veggies.forEach((veggie,index) =>{

  console.log(`${index}: ${veggie}`);

});

// javascript is asynchronous , it wont wait for timeout before executing the next step

console.log(" 1");
console.log(" 2");
console.log(" 3");
console.log(" 4");
setTimeout(function(){
  console.log("5")
}, 2000)

console.log(" 6");

// callback functions in javanscript - it is a function that is passed as an argument to another function and is executtes
//after some operation has been completed. callbacks are often used for asynchronous operations

function fetchData(callback)
{
  return DataTransfer;
}

function processData(data){
  console.log("Processing:" , data);
}
data = fetchData();
processData(data);
fetchData(processData);

// == and === difference between these 2 operators

console.log(5=='5') //true 
//doesn't care about the type of 
// the value its comparing, its just check if value is equal or not

console.log(5==='5') //false 
// it compares both value and also type. 

//though its dependends on scenario what to use, preferrred is === to maintain consistency

// difference between null and undefined
let a = null;
console.log(a) //null
console.log(typeof a);

let b;
console.log(b) //undefined
console.log(typeof b);