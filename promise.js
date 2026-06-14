function fetchData () {
  return new Promise (resolve => {
    //fetch data from server
    setTimeout (() => {
      console.log ('Data fetched from server');
      const data = 'Sample data';
      resolve (data);   // promise is resolved (sucess) and data is available with the promise
    }, 2000);
  });
}

function processData(data)
{
  console.log("Process Data");
}

fetchData().then(processData); // here it should be ProcessDate not ProcessDate(data) . we should add only function reference
// by adding ProcessDate(data) will execute the function now without waiting and leads to error since data is not available yet to process



 const data  = await fetchData()
 console.log ("processing"+ data)