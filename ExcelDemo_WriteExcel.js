/*import ExcelJS from 'exceljs';

async function excelTest()
{
  let output ={row:-1, column:-1};
  const workbook =  new ExcelJS.Workbook();
  await workbook.xlsx.readFile("C:/Santhiya/Automation/download.xlsx");
  const worksheet = workbook.getWorksheet('Sheet1');
  worksheet.eachRow((row,rowNumber) =>
  {
    row.eachCell((cell,colNumber) =>
    {
      if(cell.value === "Banana")
      {
        output.row= rowNumber;
        console.log(rowNumber);

        output.column = colNumber;
        console.log(colNumber);
      }
      
    })
  })

  const cell = worksheet.getCell(output.row,output.column);
  cell.value = "Republic";
  await workbook.xlsx.writeFile("C:/Santhiya/Automation/download.xlsx");

}

excelTest(); */

import ExcelJS from 'exceljs';

async function excelTest()
{
  let output = { row: -1, column: -1 };

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile("C:/Santhiya/Automation/download.xlsx");

  const worksheet = workbook.getWorksheet('Sheet1');

  worksheet.eachRow((row, rowNumber) =>
  {
    row.eachCell((cell, colNumber) =>
    {
      if (cell.value === "Banana")
      {
        output.row = rowNumber;
        output.column = colNumber;
      }
    })
  });

  // ⭐ IMPORTANT VALIDATION
  if (output.row === -1 || output.column === -1)
  {
    console.log("Banana not found in sheet ❗");
    return;
  }

  const cell = worksheet.getCell(output.row, output.column);
  cell.value = "Republic";

  await workbook.xlsx.writeFile("C:/Santhiya/Automation/download.xlsx");

  console.log("Excel updated successfully ✅");
}

excelTest();