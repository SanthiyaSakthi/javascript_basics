import ExcelJS from 'exceljs';

async function writeExcel(searchText,replaceText, filepath)
{
 
  const workbook =  new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filepath);
  const worksheet = workbook.getWorksheet('Sheet1');
  const output = await readExcel(worksheet,searchText);

  // ⭐ VERY IMPORTANT FIX
  if (output.row === -1 || output.column === -1) {
    console.log("❌ Search text NOT found in Excel");
    return;
  }

const cell = worksheet.getCell(output.row,output.column);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filepath);


}

// Reading the excel file

  
async function readExcel(worksheet,searchText)
{
   let output ={row:-1, column:-1};
  worksheet.eachRow((row,rowNumber) =>
  {
    row.eachCell((cell,colNumber) =>
    {
      if(cell.value === searchText)
      {
        output.row= rowNumber;
        console.log(rowNumber);

        output.column = colNumber;
        console.log(colNumber);
      }
      
    })
  })
  return output;
}
writeExcel("Banana","Republic","C:/Santhiya/Automation/download_new.xlsx");