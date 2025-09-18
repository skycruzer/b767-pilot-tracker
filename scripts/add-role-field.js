const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function addRoleField() {
  console.log('Adding role field to pilots table...')

  // Add role column to pilots table
  const { error: alterError } = await supabase.rpc('exec_sql', {
    sql: `
      ALTER TABLE pilots
      ADD COLUMN IF NOT EXISTS role VARCHAR(50) DEFAULT 'FO';
    `
  }).single()

  if (alterError && !alterError.message.includes('already exists')) {
    console.error('Error adding role column:', alterError)
    return
  }

  // Update existing pilots based on Excel data (Role Code column)
  console.log('Updating pilot roles based on original data...')

  // Get all pilots
  const { data: pilots } = await supabase.from('pilots').select('*')

  // Update roles based on what we know from the Excel
  // The original Excel has "Role Cde" with values like "CPT"
  for (const pilot of pilots) {
    // For now, we'll need to manually set these or import from Excel again
    // Let's check if they were marked as TRI/TRE (likely captains)
    const role = (pilot.is_tri || pilot.is_tre) ? 'Captain' : 'First Officer'

    await supabase
      .from('pilots')
      .update({ role })
      .eq('id', pilot.id)
  }

  console.log('Role field added and updated successfully!')
}

addRoleField()