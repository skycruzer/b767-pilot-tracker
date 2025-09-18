# Database Migration Instructions

## Apply Role Field Migration to Supabase

To add Captain (CPT) and First Officer (FO) role tracking to your database, you need to apply the migration located at:
`supabase/migrations/003_add_pilot_roles.sql`

### Option 1: Using Supabase Dashboard (Recommended)

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** (in the left sidebar)
3. Click "New query"
4. Copy and paste the entire content from `supabase/migrations/003_add_pilot_roles.sql`
5. Click **Run** to execute the migration

### Option 2: Using Supabase CLI

If you have Supabase CLI installed:
```bash
cd b767-pilot-tracker
npx supabase db push
```

### What This Migration Does

1. **Adds a `role` column** to the pilots table with values:
   - `CPT` for Captains
   - `FO` for First Officers

2. **Updates all existing pilots** with their correct roles based on the Excel data:
   - 18 Captains (CPT)
   - 7 First Officers (FO)

3. **Creates an index** for better query performance

### Verify Migration Success

After running the migration, you can verify it worked by:

1. Running the verification script:
```bash
node scripts/verify-excel-data.js
```

2. Or checking in Supabase Dashboard:
   - Go to Table Editor
   - Select the `pilots` table
   - Check that the `role` column exists and has CPT/FO values

### Current Pilot Breakdown (from Excel)

**Total: 25 Pilots**
- **18 Captains (CPT)**: John RONDEAU, Daniel WANMA, Samiu TAUFA, CRAIG LILLEY, Lawrence Koyama, Pesi SOAKAI, Stewart KADIKO, Guy NORRIS, CRAIG DUFFIELD, Naime AIHI, Esmond YASI, Maurice RONDEAU, Neil SEXTON, David INNES, Paul DAWANINCURA, Alexander PORTER, BRETT DOVEY, PETER KELLY

- **7 First Officers (FO)**: Toea HEHUNI, Fotu To'ofohe, Nathan JOHNSON, Rick NENDEPA, PHILIP JAMES, Ian PEARSON, GUY BESTER

### Requirements

Based on 8 active aircraft with 7 CPT + 7 FO per aircraft:
- **Required**: 56 Captains, 56 First Officers
- **Current**: 18 Captains, 7 First Officers
- **Shortage**: 38 Captains, 49 First Officers needed

TRI/TRE requirements (3 per 11 pilots):
- **Required**: 7 TRI, 7 TRE
- **Current**: Need to be designated from existing Captains