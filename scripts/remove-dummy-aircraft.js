const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function removeDummyAircraft() {
  console.log('=== REMOVING DUMMY AIRCRAFT DATA ===\n')

  try {
    // 1. Delete all pilot-aircraft assignments
    const { error: assignError } = await supabase
      .from('pilot_aircraft_assignments')
      .delete()
      .gte('id', 0) // Delete all records

    if (assignError) {
      console.error('Error deleting assignments:', assignError)
    } else {
      console.log('✓ Deleted all pilot-aircraft assignments')
    }

    // 2. Delete all fleet aircraft
    const { error: fleetError } = await supabase
      .from('fleet')
      .delete()
      .gte('id', 0) // Delete all records

    if (fleetError) {
      console.error('Error deleting fleet:', fleetError)
    } else {
      console.log('✓ Deleted all fleet aircraft')
    }

    console.log('\n=== CLEANUP COMPLETE ===')
    console.log('All dummy aircraft have been removed.')
    console.log('You can now add real aircraft through the application settings.')

  } catch (error) {
    console.error('Error:', error)
  }
}

removeDummyAircraft()