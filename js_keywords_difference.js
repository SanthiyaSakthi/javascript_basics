
// var is function scoped or globally scoped and can be redeclared nand updated


// Var and let

//until ES 5 there is n let, from ES it is suggested to use only let

// var - global scoped  / function scoped , var can be redeclared, var can be reinitialized. 
// it can be accessed from block level as well. if var is availble its still available in global level

// let global level /block level {} , let cannot be redeclared, let also can be reinitialized

//const - cannot be reinitialzed, all other are same as let


function varexample()
{
  var x = 10;
  if(true){
    var x = 15  // this is available everywhere inside the function itis getting redeclared
    console.log(x); //15
  }
  console.log(x);//15
}
 varexample();

 
/*function letexample()
{
  let x = 10;
  
  if(true){
    let x = 15    // let is block scoped since this is valid only within this block prints 
    let y = 11;
    console.log(x); //15
    console.log(y); // 11
  }

  console.log(x); //10 
  console.log(y); //11 bcoz if nothing mentioned while declaring variable it will consider as var
}
 letexample(); */

 function constExample()
{
  const  x = 10;
  
  if(true){
  const  x = 15    
    
    console.log(x + " : const Example"); //15
    
  }
}
constExample();