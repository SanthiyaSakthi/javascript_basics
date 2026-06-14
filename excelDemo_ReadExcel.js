import ExcelJS from 'exceljs';

// Method 1
const workbook = new ExcelJS.Workbook();


workbook.xlsx.readFile("C:/Santhiya/Automation/download.xlsx").then(function(){

const worksheet = workbook.getWorksheet('Sheet1');
worksheet.eachRow((row, rowNumber) =>
{

  row.eachCell( (cell,colNumber) =>
  {
     console.log(cell.value);
  })
})
});


// Method 2
async function excelTest()
{
  const workbook =  new ExcelJS.workbook();
  await workbook.xlsx.readFile("C:/Santhiya/Automation/download.xlsx");
  const worksheet = workbook.getWorksheet('Sheet1');
  worksheet.eachRow((row,rowNumber) =>
  {
    row.eachCell((cell,colNumber) =>
    {
      console.log(cell.value);
    })
  })
}

excelTest();



