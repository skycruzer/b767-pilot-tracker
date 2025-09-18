-- Add validity_period column to check_types table if it doesn't exist
ALTER TABLE check_types
ADD COLUMN IF NOT EXISTS validity_period INTEGER DEFAULT 365;

-- Update validity periods for different check types based on their nature
UPDATE check_types SET validity_period =
  CASE
    -- Permanent/Long-term certifications (set to 9999 days)
    WHEN code IN ('B767_PERF', 'B767_PE_CNS', 'B767_RHS', 'B767_RNP', 'B767_WB',
                  'EDTO_GRND', 'EFB_CBT', 'GIT', 'OPT', 'PBN', 'PX_INDUCTION',
                  'RHS_QUAL') THEN 9999

    -- 10-year documents
    WHEN code = 'PASSPORT' THEN 3650

    -- 2-year certifications
    WHEN code IN ('AVSEC', 'DGA', 'PNG_ASIC', 'PX_ID_CARD', 'SMS1',
                  'VISA_EMPLOY', 'WORK_PERMIT') THEN 730

    -- 1-year certifications
    WHEN code IN ('AUST_VISA', 'B767_REF', 'B767_SEP_PLT', 'CRM',
                  'INSTR_AUTH', 'MEDI', 'RHS_RTC', 'VISA_AUST', 'VISA_CHINA') THEN 365

    -- 6-month certifications
    WHEN code IN ('B767_COMP', 'B767_IRR', 'B767_RTC', 'MEDI_OVER60') THEN 180

    -- Default to 1 year
    ELSE 365
  END
WHERE validity_period IS NULL OR validity_period = 365;