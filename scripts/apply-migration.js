const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
require('dotenv').config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function applyMigration() {
  try {
    console.log('Applying migration: 003_add_pilot_roles.sql')

    // Read the migration file
    const migrationPath = path.join(__dirname, '..', 'supabase', 'migrations', '003_add_pilot_roles.sql')
    const migrationSQL = fs.readFileSync(migrationPath, 'utf8')

    // Split the SQL into individual statements
    const statements = migrationSQL
      .split(';')
      .map(s => s.trim())
      .filter(s => s.length > 0)

    // Execute each statement
    for (const statement of statements) {
      console.log('Executing:', statement.substring(0, 50) + '...')

      // We'll need to run this directly via Supabase dashboard or CLI
      // For now, let's document what needs to be done
      console.log('Statement to run in Supabase SQL Editor:')
      console.log(statement + ';')
      console.log('---')
    }

    console.log('\n=== MIGRATION INSTRUCTIONS ===')
    console.log('Please run the following SQL in your Supabase Dashboard:')
    console.log('1. Go to your Supabase project dashboard')
    console.log('2. Navigate to SQL Editor')
    console.log('3. Copy and paste the content from: supabase/migrations/003_add_pilot_roles.sql')
    console.log('4. Execute the SQL')
    console.log('\nAlternatively, you can use Supabase CLI if installed:')
    console.log('npx supabase db push')

  } catch (error) {
    console.error('Error:', error)
  }
}

applyMigration()