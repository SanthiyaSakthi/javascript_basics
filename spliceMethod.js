/*
Parameter     	Meaning
startIndex	    where to start
deleteCount    	how many elements to remove
item1...	      elements to add (optional)
*/


//Remove elements - Start at index 1 → remove 2 elements
let arr = [10, 20, 30, 40, 50];

arr.splice(1, 2);

console.log(arr); //[ 10, 40, 50 ]

//Add Elements - Start at index 2, remove 0, add 30, 40

let addElement = [10, 20, 50];

addElement.splice(2, 0, 30, 40);

console.log(addElement + "Added Elements"); //


//Replace Elements - remove 2 elements from index 1 → add new ones

let replaceElements = [10, 20, 30, 40];

replaceElements.splice(1, 2, 99, 100);

console.log(replaceElements + " Replaced - new array");

//return value

let ar1 = [1, 2, 3, 4];

let removed = arr.splice(1, 2);

console.log(removed + "splice returns removed data");


