require('dotenv').config({ path: '.env.local' })

async function executeSQLMigration() {
  const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
  const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

  console.log('Executing SQL migration to add role column...\n')

  // The SQL to add the role column
  const createColumnSQL = `
    ALTER TABLE pilots
    ADD COLUMN IF NOT EXISTS role VARCHAR(10) DEFAULT 'FO';
  `

  // SQL to update pilot roles based on Excel data
  const updateRolesSQL = `
    -- Update Captains (CPT)
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'John' AND last_name = 'RONDEAU';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Daniel' AND last_name = 'WANMA';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Samiu' AND last_name = 'TAUFA';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'CRAIG' AND last_name = 'LILLEY';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Lawrence' AND last_name = 'Koyama';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Pesi' AND last_name = 'SOAKAI';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Stewart' AND last_name = 'KADIKO';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Guy' AND last_name = 'NORRIS';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'CRAIG' AND last_name = 'DUFFIELD';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Naime' AND last_name = 'AIHI';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Esmond' AND last_name = 'YASI';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Maurice' AND last_name = 'RONDEAU';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Neil' AND last_name = 'SEXTON';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'David' AND last_name = 'INNES';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Paul' AND last_name = 'DAWANINCURA';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'Alexander' AND last_name = 'PORTER';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'BRETT' AND last_name = 'DOVEY';
    UPDATE pilots SET role = 'CPT' WHERE first_name = 'PETER' AND last_name = 'KELLY';

    -- Update First Officers (FO)
    UPDATE pilots SET role = 'FO' WHERE first_name = 'Toea' AND last_name = 'HEHUNI';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'Fotu' AND last_name = 'To''ofohe';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'Nathan' AND last_name = 'JOHNSON';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'Rick' AND last_name = 'NENDEPA';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'PHILIP' AND last_name = 'JAMES';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'Ian' AND last_name = 'PEARSON';
    UPDATE pilots SET role = 'FO' WHERE first_name = 'GUY' AND last_name = 'BESTER';
  `

  console.log('=== IMPORTANT ===')
  console.log('Since Supabase client cannot execute ALTER TABLE directly,')
  console.log('you need to run the following SQL in your Supabase Dashboard:\n')

  console.log('1. Go to your Supabase project at:', SUPABASE_URL)
  console.log('2. Navigate to SQL Editor')
  console.log('3. Create a new query')
  console.log('4. Copy and paste the following SQL:\n')

  console.log('--- COPY FROM HERE ---')
  console.log(createColumnSQL)
  console.log(updateRolesSQL)
  console.log('--- COPY TO HERE ---\n')

  console.log('5. Click "Run" to execute the migration')
  console.log('6. After running, verify by checking the Table Editor > pilots table')
  console.log('7. You should see the "role" column with CPT and FO values')

  console.log('\n=== ALTERNATIVELY ===')
  console.log('You can also add the column manually:')
  console.log('1. Go to Table Editor > pilots')
  console.log('2. Click "Add column"')
  console.log('3. Name: role, Type: text, Default: FO')
  console.log('4. Save, then run the UPDATE statements above in SQL Editor')
}

executeSQLMigration()