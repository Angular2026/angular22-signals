ALTER TABLE facility_characteristics DROP COLUMN IF EXISTS override_country_of_risk_code;
ALTER TABLE facility_characteristics DROP COLUMN IF EXISTS override_country_of_risk_id;
DELETE FROM flyway_schema_history WHERE script LIKE '%AER_07272NEXT-3005%';


ALTER TABLE facility_characteristics ADD COLUMN IF NOT EXISTS bnpp_position VARCHAR(10) NULL;
ALTER TABLE facility_characteristics ADD COLUMN IF NOT EXISTS bnpp_position_comment TEXT NULL;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.columns
        WHERE table_name = 'facility_characteristics'
          AND column_name = 'country_of_risk_override_id'
    ) THEN
        EXECUTE 'ALTER TABLE facility_characteristics ADD COLUMN country_of_risk_override_id bigint;';
    END IF;
END $$;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM information_schema.table_constraints
        WHERE constraint_name = 'fk_facility_country_of_risk_override'
    ) THEN
        EXECUTE 'ALTER TABLE facility_characteristics ADD CONSTRAINT fk_facility_country_of_risk_override FOREIGN KEY (country_of_risk_override_id) REFERENCES country(id);';
    END IF;
END $$;