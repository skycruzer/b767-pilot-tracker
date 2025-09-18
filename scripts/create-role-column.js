const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function createRoleColumn() {
  console.log('Creating role column in pilots table...\n')

  try {
    // Read the SQL migration file
    const migrationPath = path.join(__dirname, '..', 'supabase', 'migrations', '003_add_pilot_roles.sql')
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8')

    // Split into individual SQL statements
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !s.startsWith('--'))

    console.log(`Found ${statements.length} SQL statements to execute\n`)

    // We can't execute ALTER TABLE directly through the client library
    // So we'll use a different approach - we'll add the column data directly

    // First check current schema
    const { data: testPilot, error: testError } = await supabase
      .from('pilots')
      .select('*')
      .limit(1)

    if (testError) {
      console.error('Error checking schema:', testError)
      return
    }

    if (testPilot && testPilot.length > 0) {
      if ('role' in testPilot[0]) {
        console.log('Role column already exists!')
      } else {
        console.log('Role column does not exist.')
        console.log('\n=== MANUAL MIGRATION REQUIRED ===')
        console.log('The role column needs to be added manually through Supabase Dashboard.')
        console.log('\nPlease follow these steps:')
        console.log('1. Go to your Supabase Dashboard')
        console.log('2. Navigate to Table Editor > pilots table')
        console.log('3. Click "Add column"')
        console.log('4. Set the following:')
        console.log('   - Column name: role')
        console.log('   - Type: text or varchar(10)')
        console.log('   - Default value: FO')
        console.log('   - Allow nullable: Yes')
        console.log('5. Save the column')
        console.log('\nAlternatively, go to SQL Editor and run:')
        console.log('ALTER TABLE pilots ADD COLUMN role VARCHAR(10) DEFAULT \'FO\';')
        console.log('\nAfter adding the column, run: node scripts/apply-role-migration.js')
        return
      }
    }

    // If role column exists, update the pilots
    console.log('Updating pilot roles...\n')

    // Role assignments from Excel
    const captains = [
      'John RONDEAU', 'Daniel WANMA', 'Samiu TAUFA', 'CRAIG LILLEY',
      'Lawrence Koyama', 'Pesi SOAKAI', 'Stewart KADIKO', 'Guy NORRIS',
      'CRAIG DUFFIELD', 'Naime AIHI', 'Esmond YASI', 'Maurice RONDEAU',
      'Neil SEXTON', 'David INNES', 'Paul DAWANINCURA', 'Alexander PORTER',
      'BRETT DOVEY', 'PETER KELLY'
    ]

    const firstOfficers = [
      'Toea HEHUNI', 'Fotu To\'ofohe', 'Nathan JOHNSON', 'Rick NENDEPA',
      'PHILIP JAMES', 'Ian PEARSON', 'GUY BESTER'
    ]

    let updateCount = 0

    // Update Captains
    for (const name of captains) {
      const [first, ...lastParts] = name.split(' ')
      const last = lastParts.join(' ')

      const { error } = await supabase
        .from('pilots')
        .update({ role: 'CPT' })
        .ilike('first_name', first)
        .ilike('last_name', last)

      if (!error) {
        console.log(`✓ Updated ${name} to CPT`)
        updateCount++
      }
    }

    // Update First Officers
    for (const name of firstOfficers) {
      const [first, ...lastParts] = name.split(' ')
      const last = lastParts.join(' ')

      const { error } = await supabase
        .from('pilots')
        .update({ role: 'FO' })
        .ilike('first_name', first)
        .ilike('last_name', last)

      if (!error) {
        console.log(`✓ Updated ${name} to FO`)
        updateCount++
      }
    }

    console.log(`\nSuccessfully updated ${updateCount} pilot roles`)

  } catch (error) {
    console.error('Error:', error)
  }
}

createRoleColumn()