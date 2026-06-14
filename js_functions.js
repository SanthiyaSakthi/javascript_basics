// block of code
const greet = "Evening";
if(true){
  let greet = "Afternoon";
}

function add(a,b)
{
  let greet = "morning";
 return a+b;
 
}

let sum = add(2,3);
console.log(sum);
console.log(greet);

// do not have name ==> Anonymous function -- function expressions

let sumofIntegers = function(c,d)
{
  return c+d
}

// another shortcut

let sumOfNumbers = (c,d)=> c+d ;
console.log(sumOfNumbers(2,3)); // calling function with variables throuugh anonymous funcitons and passing values




