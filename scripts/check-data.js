const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function checkData() {
  // Get all pilots
  const { data: pilots } = await supabase.from('pilots').select('*')

  // Get fleet
  const { data: fleet } = await supabase.from('fleet').select('*')

  // Analyze from original Excel data
  const captains = []
  const firstOfficers = []

  // Check the Excel data structure - look at first_name + last_name
  pilots.forEach(pilot => {
    // Check if they're captain based on various indicators
    const fullName = `${pilot.first_name} ${pilot.last_name}`.toUpperCase()
    if (pilot.is_tri || pilot.is_tre) {
      captains.push(pilot)
    } else {
      firstOfficers.push(pilot)
    }
  })

  console.log('=== CURRENT DATA STATISTICS ===')
  console.log('Total Pilots:', pilots.length)
  console.log('Likely Captains (TRI/TRE):', captains.length)
  console.log('Likely First Officers:', firstOfficers.length)
  console.log('TRIs:', pilots.filter(p => p.is_tri).length)
  console.log('TREs:', pilots.filter(p => p.is_tre).length)
  console.log('\n=== FLEET ===')
  console.log('Total Aircraft:', fleet.length)
  console.log('Active Aircraft:', fleet.filter(a => a.status === 'active').length)

  console.log('\n=== REQUIREMENTS ===')
  console.log('Required per aircraft: 7 Captains + 7 First Officers = 14 pilots')
  console.log('Total pilots needed for', fleet.length, 'aircraft:', fleet.length * 14)
  console.log('TRI requirement: 3 per 11 pilots =', Math.ceil(pilots.length * 3 / 11))
  console.log('TRE requirement: 3 per 11 pilots =', Math.ceil(pilots.length * 3 / 11))
}

checkData()