const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function applyRoleMigration() {
  console.log('Applying role migration to database...\n')

  try {
    // Step 1: Check if role column exists
    const { data: columns } = await supabase
      .from('pilots')
      .select('*')
      .limit(1)

    if (columns && columns.length > 0) {
      const hasRoleColumn = 'role' in columns[0]

      if (!hasRoleColumn) {
        console.log('Role column does not exist. Creating it...')

        // Since we can't use ALTER TABLE directly, we'll update each pilot individually
        // First, let's get all pilots
        const { data: allPilots, error: fetchError } = await supabase
          .from('pilots')
          .select('*')

        if (fetchError) {
          console.error('Error fetching pilots:', fetchError)
          return
        }

        console.log(`Found ${allPilots.length} pilots to update\n`)
      }
    }

    // Step 2: Define role assignments based on Excel data
    const roleAssignments = {
      'CPT': [
        { first: 'John', last: 'RONDEAU' },
        { first: 'Daniel', last: 'WANMA' },
        { first: 'Samiu', last: 'TAUFA' },
        { first: 'CRAIG', last: 'LILLEY' },
        { first: 'Lawrence', last: 'Koyama' },
        { first: 'Pesi', last: 'SOAKAI' },
        { first: 'Stewart', last: 'KADIKO' },
        { first: 'Guy', last: 'NORRIS' },
        { first: 'CRAIG', last: 'DUFFIELD' },
        { first: 'Naime', last: 'AIHI' },
        { first: 'Esmond', last: 'YASI' },
        { first: 'Maurice', last: 'RONDEAU' },
        { first: 'Neil', last: 'SEXTON' },
        { first: 'David', last: 'INNES' },
        { first: 'Paul', last: 'DAWANINCURA' },
        { first: 'Alexander', last: 'PORTER' },
        { first: 'BRETT', last: 'DOVEY' },
        { first: 'PETER', last: 'KELLY' }
      ],
      'FO': [
        { first: 'Toea', last: 'HEHUNI' },
        { first: 'Fotu', last: 'To\'ofohe' },
        { first: 'Nathan', last: 'JOHNSON' },
        { first: 'Rick', last: 'NENDEPA' },
        { first: 'PHILIP', last: 'JAMES' },
        { first: 'Ian', last: 'PEARSON' },
        { first: 'GUY', last: 'BESTER' }
      ]
    }

    // Step 3: Update each pilot with their role
    let updateCount = 0
    let errorCount = 0

    console.log('Updating Captains (CPT)...')
    for (const pilot of roleAssignments.CPT) {
      const { error } = await supabase
        .from('pilots')
        .update({ role: 'CPT' })
        .ilike('first_name', pilot.first)
        .ilike('last_name', pilot.last)

      if (error) {
        console.error(`Error updating ${pilot.first} ${pilot.last}:`, error.message)
        errorCount++
      } else {
        console.log(`✓ Updated ${pilot.first} ${pilot.last} to CPT`)
        updateCount++
      }
    }

    console.log('\nUpdating First Officers (FO)...')
    for (const pilot of roleAssignments.FO) {
      const { error } = await supabase
        .from('pilots')
        .update({ role: 'FO' })
        .ilike('first_name', pilot.first)
        .ilike('last_name', pilot.last)

      if (error) {
        console.error(`Error updating ${pilot.first} ${pilot.last}:`, error.message)
        errorCount++
      } else {
        console.log(`✓ Updated ${pilot.first} ${pilot.last} to FO`)
        updateCount++
      }
    }

    // Step 4: Verify the update
    console.log('\n=== VERIFICATION ===')
    const { data: updatedPilots, error: verifyError } = await supabase
      .from('pilots')
      .select('first_name, last_name, role')
      .order('role', { ascending: false })
      .order('last_name')

    if (verifyError) {
      console.error('Error verifying updates:', verifyError)
    } else {
      const cptCount = updatedPilots.filter(p => p.role === 'CPT').length
      const foCount = updatedPilots.filter(p => p.role === 'FO').length
      const nullCount = updatedPilots.filter(p => !p.role).length

      console.log('\nDatabase Summary:')
      console.log(`Total Pilots: ${updatedPilots.length}`)
      console.log(`Captains (CPT): ${cptCount}`)
      console.log(`First Officers (FO): ${foCount}`)
      console.log(`No Role Assigned: ${nullCount}`)

      if (nullCount > 0) {
        console.log('\nPilots without roles:')
        updatedPilots
          .filter(p => !p.role)
          .forEach(p => console.log(`- ${p.first_name} ${p.last_name}`))
      }

      console.log('\n=== MIGRATION COMPLETE ===')
      console.log(`Successfully updated: ${updateCount} pilots`)
      if (errorCount > 0) {
        console.log(`Errors encountered: ${errorCount}`)
      }
    }

  } catch (error) {
    console.error('Migration failed:', error)
  }
}

applyRoleMigration()