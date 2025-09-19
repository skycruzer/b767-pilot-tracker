const { createClient } = require('@supabase/supabase-js')
const ExcelJS = require('exceljs')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

// Excel date serial to JS Date
function excelDateToJS(serial) {
  if (typeof serial === 'number') {
    const utc_days = Math.floor(serial - 25569)
    const utc_value = utc_days * 86400
    const date_info = new Date(utc_value * 1000)

    const fractional_day = serial - Math.floor(serial) + 0.0000001
    let total_seconds = Math.floor(86400 * fractional_day)
    const seconds = total_seconds % 60
    total_seconds -= seconds
    const hours = Math.floor(total_seconds / (60 * 60))
    const minutes = Math.floor(total_seconds / 60) % 60

    return new Date(date_info.getFullYear(), date_info.getMonth(), date_info.getDate(), hours, minutes, seconds)
  }
  return serial
}

async function updatePilotRoles() {
  console.log('Reading Crew List to get roles...')
  const workbook = new ExcelJS.Workbook()
  await workbook.xlsx.readFile('C:/Users/user/OneDrive/Desktop/Crew List.xltx')
  const worksheet = workbook.getWorksheet(1)

  const data = []
  worksheet.eachRow((row, rowNumber) => {
    data.push(row.values.slice(1)) // Remove the first empty element
  })

  // Skip first empty row and header row
  const dataRows = data.slice(2)

  let captainCount = 0
  let foCount = 0
  let triCount = 0
  let treCount = 0

  for (const row of dataRows) {
    if (row[0] && row[1]) { // Must have first and last name
      const firstName = row[0]
      const lastName = row[1]
      const roleCode = (row[2] || '').toString().toUpperCase()

      // Determine role and qualifications
      const isCaptain = roleCode.includes('CPT') || roleCode.includes('CAPTAIN')
      const role = isCaptain ? 'Captain' : 'First Officer'

      // Check for TRI/TRE qualifications
      // Assuming TRI/TRE would be indicated in the role code
      const isTri = roleCode.includes('TRI')
      const isTre = roleCode.includes('TRE')

      // Find and update the pilot
      const { data: pilots } = await supabase
        .from('pilots')
        .select('*')
        .ilike('first_name', firstName)
        .ilike('last_name', lastName)

      if (pilots && pilots.length > 0) {
        const pilot = pilots[0]

        const updateData = {
          role: role,
          is_tri: isTri,
          is_tre: isTre
        }

        const { error } = await supabase
          .from('pilots')
          .update(updateData)
          .eq('id', pilot.id)

        if (!error) {
          if (isCaptain) captainCount++
          else foCount++
          if (isTri) triCount++
          if (isTre) treCount++

          console.log(`Updated ${firstName} ${lastName}: ${role}${isTri ? ' (TRI)' : ''}${isTre ? ' (TRE)' : ''}`)
        }
      }
    }
  }

  console.log('\n=== UPDATE SUMMARY ===')
  console.log('Captains:', captainCount)
  console.log('First Officers:', foCount)
  console.log('TRIs:', triCount)
  console.log('TREs:', treCount)
}

updatePilotRoles()