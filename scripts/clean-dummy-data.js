const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function cleanDummyData() {
  console.log('=== CLEANING DUMMY DATA ===\n')

  try {
    // 1. Check current fleet data
    const { data: fleet, error: fleetError } = await supabase
      .from('fleet')
      .select('*')
      .order('aircraft_registration')

    if (fleetError) {
      console.error('Error fetching fleet:', fleetError)
      return
    }

    console.log('Current fleet aircraft:')
    fleet.forEach(aircraft => {
      console.log(`- ${aircraft.aircraft_registration} (${aircraft.aircraft_type}) - Status: ${aircraft.status}`)
    })

    // 2. Delete all dummy aircraft (keeping this commented out for safety)
    console.log('\nTo remove all aircraft, run the following SQL in Supabase:')
    console.log('DELETE FROM fleet;')

    // 3. Check pilot_aircraft_assignments
    const { data: assignments, error: assignError } = await supabase
      .from('pilot_aircraft_assignments')
      .select('*')

    if (!assignError && assignments) {
      console.log(`\nFound ${assignments.length} pilot-aircraft assignments`)
      if (assignments.length > 0) {
        console.log('To remove all assignments, run:')
        console.log('DELETE FROM pilot_aircraft_assignments;')
      }
    }

    // 4. Check for any other dummy data
    const { data: checkTypes } = await supabase
      .from('check_types')
      .select('*')

    console.log(`\nFound ${checkTypes?.length || 0} check types (these should be kept)`)

    // 5. Show SQL to clean everything
    console.log('\n=== SQL TO CLEAN ALL DUMMY DATA ===')
    console.log('Run this in Supabase SQL Editor:\n')
    console.log(`-- Delete all aircraft and related data
DELETE FROM pilot_aircraft_assignments;
DELETE FROM fleet;

-- Optionally, insert real aircraft data
-- INSERT INTO fleet (aircraft_registration, aircraft_type, status) VALUES
-- ('P2-ANB', 'B767-300', 'active'),
-- ('P2-ANC', 'B767-300', 'active'),
-- etc...
`)

  } catch (error) {
    console.error('Error:', error)
  }
}

cleanDummyData()