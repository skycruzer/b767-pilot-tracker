const ExcelJS = require('exceljs')
const path = require('path')

// Create sample pilot data
const pilotData = [
  {
    'Employee ID': 'EMP001',
    'First Name': 'John',
    'Last Name': 'Smith',
    'Email': 'john.smith@airline.com',
    'Phone': '+971501234567',
    'Status': 'Active',
    'TRI': 'Y',
    'TRE': 'N',
    'Passport Number': 'A12345678',
    'Passport Expiry': '2025-12-31',
    'Nationality': 'USA',
    'License Number': 'ATP123456',
    'License Expiry': '2024-12-31'
  },
  // Add more pilot rows as needed
]

// Create sample checks data
const checksData = [
  {
    'Employee ID': 'EMP001',
    'Name': 'John Smith',
    'LICENSE': '2024-12-31',
    'MEDICAL': '2024-06-30',
    'PASSPORT': '2025-12-31',
    'VISA_UAE': '2024-08-15',
    'ELP': '2026-01-15',
    'DG': '2024-03-20',
    'CRM': '2024-05-10',
    'SMS': '2024-07-22',
    'LINE_CHECK': '2024-04-15',
    'SIM_CHECK': '2024-10-20',
    'ROUTE_CHECK': '2024-09-30',
  },
  // Add more check rows as needed
]

// Create sample fleet data
const fleetData = [
  { 'Registration': 'A6-ECA', 'Type': 'B767-300', 'Status': 'Active', 'Date Acquired': '2020-01-15' },
  { 'Registration': 'A6-ECB', 'Type': 'B767-300', 'Status': 'Active', 'Date Acquired': '2020-03-20' },
  { 'Registration': 'A6-ECC', 'Type': 'B767-300', 'Status': 'Active', 'Date Acquired': '2021-06-10' },
  { 'Registration': 'A6-ECD', 'Type': 'B767-300', 'Status': 'Maintenance', 'Date Acquired': '2021-09-15' },
  { 'Registration': 'A6-ECE', 'Type': 'B767-300', 'Status': 'Active', 'Date Acquired': '2022-02-28' },
]

// Create workbooks and write files
async function createSampleFiles() {
  const outputDir = path.join(__dirname, '..', 'sample-data')
  const fs = require('fs')

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  // Create pilot workbook
  const pilotWorkbook = new ExcelJS.Workbook()
  const pilotWorksheet = pilotWorkbook.addWorksheet('Pilots')

  // Add headers
  const pilotHeaders = Object.keys(pilotData[0])
  pilotWorksheet.addRow(pilotHeaders)

  // Add data
  pilotData.forEach(row => {
    pilotWorksheet.addRow(Object.values(row))
  })

  await pilotWorkbook.xlsx.writeFile(path.join(outputDir, 'pilots-sample.xlsx'))

  // Create checks workbook
  const checksWorkbook = new ExcelJS.Workbook()
  const checksWorksheet = checksWorkbook.addWorksheet('Checks')

  const checksHeaders = Object.keys(checksData[0])
  checksWorksheet.addRow(checksHeaders)

  checksData.forEach(row => {
    checksWorksheet.addRow(Object.values(row))
  })

  await checksWorkbook.xlsx.writeFile(path.join(outputDir, 'checks-sample.xlsx'))

  // Create fleet workbook
  const fleetWorkbook = new ExcelJS.Workbook()
  const fleetWorksheet = fleetWorkbook.addWorksheet('Fleet')

  const fleetHeaders = Object.keys(fleetData[0])
  fleetWorksheet.addRow(fleetHeaders)

  fleetData.forEach(row => {
    fleetWorksheet.addRow(Object.values(row))
  })

  await fleetWorkbook.xlsx.writeFile(path.join(outputDir, 'fleet-sample.xlsx'))

  console.log('Sample Excel files created in:', outputDir)
  console.log('- pilots-sample.xlsx')
  console.log('- checks-sample.xlsx')
  console.log('- fleet-sample.xlsx')
  console.log('\nYou can use these as templates for your actual data.')
}

// Run the function
createSampleFiles().catch(console.error)