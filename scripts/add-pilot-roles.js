const { createClient } = require('@supabase/supabase-js')
const ExcelJS = require('exceljs')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function addPilotRoles() {
  try {
    console.log('Adding role field to pilots table...')

    // First, add the role column if it doesn't exist
    const { error: alterError } = await supabase.rpc('exec_sql', {
      sql: `
        ALTER TABLE pilots
        ADD COLUMN IF NOT EXISTS role VARCHAR(10) DEFAULT 'FO';
      `
    }).single()

    if (alterError && !alterError.message?.includes('already exists')) {
      console.error('Error adding role column:', alterError)
      // Try direct update without RPC
      console.log('Attempting to update pilots directly...')
    }

    // Read the Excel file to get pilot roles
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
    let updatedCount = 0
    let notFoundCount = 0

    for (const row of dataRows) {
      if (row[0] && row[1]) { // Must have first and last name
        const firstName = row[0]?.toString().trim()
        const lastName = row[1]?.toString().trim()
        const roleCode = (row[2] || '').toString().toUpperCase().trim()

        // Determine role based on Role Code column
        let role = 'FO' // Default
        if (roleCode === 'CPT') {
          role = 'CPT'
          captainCount++
        } else if (roleCode === 'FO') {
          role = 'FO'
          foCount++
        } else {
          // Default to FO if no role specified
          role = 'FO'
          foCount++
        }

        // Find and update the pilot
        const { data: pilots, error: searchError } = await supabase
          .from('pilots')
          .select('*')
          .ilike('first_name', firstName)
          .ilike('last_name', lastName)

        if (searchError) {
          console.error(`Error searching for ${firstName} ${lastName}:`, searchError)
          continue
        }

        if (pilots && pilots.length > 0) {
          const pilot = pilots[0]

          // Update the pilot's role
          const { error: updateError } = await supabase
            .from('pilots')
            .update({
              role: role,
              // Also ensure TRI/TRE flags are set properly for captains
              is_tri: pilot.is_tri || false,
              is_tre: pilot.is_tre || false
            })
            .eq('id', pilot.id)

          if (updateError) {
            console.error(`Error updating ${firstName} ${lastName}:`, updateError)
          } else {
            updatedCount++
            console.log(`Updated ${firstName} ${lastName}: ${role}`)
          }
        } else {
          notFoundCount++
          console.log(`Pilot not found: ${firstName} ${lastName}`)
        }
      }
    }

    console.log('\n=== UPDATE SUMMARY ===')
    console.log(`Total Captains: ${captainCount}`)
    console.log(`Total First Officers: ${foCount}`)
    console.log(`Pilots Updated: ${updatedCount}`)
    console.log(`Pilots Not Found: ${notFoundCount}`)

    // Verify the update
    const { data: allPilots, error: verifyError } = await supabase
      .from('pilots')
      .select('id, first_name, last_name, role, is_tri, is_tre')
      .order('last_name')

    if (!verifyError && allPilots) {
      console.log('\n=== CURRENT PILOT ROLES ===')
      const captains = allPilots.filter(p => p.role === 'CPT')
      const fos = allPilots.filter(p => p.role === 'FO')
      const tris = allPilots.filter(p => p.is_tri)
      const tres = allPilots.filter(p => p.is_tre)

      console.log(`Database Captains: ${captains.length}`)
      console.log(`Database First Officers: ${fos.length}`)
      console.log(`Database TRIs: ${tris.length}`)
      console.log(`Database TREs: ${tres.length}`)

      // Calculate if we meet requirements
      const totalPilots = allPilots.length
      const requiredTri = Math.ceil(totalPilots * 3 / 11)
      const requiredTre = Math.ceil(totalPilots * 3 / 11)

      console.log('\n=== REQUIREMENTS CHECK ===')
      console.log(`Required TRI (3 per 11 pilots): ${requiredTri} - Current: ${tris.length} ${tris.length >= requiredTri ? '✓' : '✗'}`)
      console.log(`Required TRE (3 per 11 pilots): ${requiredTre} - Current: ${tres.length} ${tres.length >= requiredTre ? '✓' : '✗'}`)
    }

  } catch (error) {
    console.error('Script error:', error)
  }
}

addPilotRoles()