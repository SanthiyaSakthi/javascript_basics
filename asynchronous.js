// javascript is asynchronous , it wont wait for timeout before executing the next step

console.log(" 1");
console.log(" 2");
console.log(" 3");
console.log(" 4");
setTimeout(function(){
  console.log("5")
}, 2000)

console.log(" 6");
