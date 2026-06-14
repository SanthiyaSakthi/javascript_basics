// callback functions in javanscript - it is a function that is passed as an argument to another function and is executtes
//after some operation has been completed. callbacks are often used for asynchronous operations

function fetchData (callback) {
  //fetch data from server
  setTimeout (() => {
    console.log ('Data fetched from server');
    const data = 'Sample data';
    // Call the callback after data is available
     callback (data);
  }, 2000);
 
}

function processData (data) {
  console.log ('Processing:', data);
}

function ModifiedData (data) {
  console.log ('Modified:', data);
}

fetchData (processData);
fetchData (ModifiedData);
