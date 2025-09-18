-- Add role column to pilots table
ALTER TABLE pilots
ADD COLUMN IF NOT EXISTS role VARCHAR(10) DEFAULT 'FO';

-- Update existing pilots based on Excel data
-- Captains (CPT)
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

-- First Officers (FO)
UPDATE pilots SET role = 'FO' WHERE first_name = 'Toea' AND last_name = 'HEHUNI';
UPDATE pilots SET role = 'FO' WHERE first_name = 'Fotu' AND last_name = 'To''ofohe';
UPDATE pilots SET role = 'FO' WHERE first_name = 'Nathan' AND last_name = 'JOHNSON';
UPDATE pilots SET role = 'FO' WHERE first_name = 'Rick' AND last_name = 'NENDEPA';
UPDATE pilots SET role = 'FO' WHERE first_name = 'PHILIP' AND last_name = 'JAMES';
UPDATE pilots SET role = 'FO' WHERE first_name = 'Ian' AND last_name = 'PEARSON';
UPDATE pilots SET role = 'FO' WHERE first_name = 'GUY' AND last_name = 'BESTER';

-- Create an index for better query performance
CREATE INDEX IF NOT EXISTS idx_pilots_role ON pilots(role);