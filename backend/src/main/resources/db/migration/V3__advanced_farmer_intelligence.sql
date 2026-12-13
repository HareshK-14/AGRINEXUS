-- =============================================================================
-- AgriNexus AI - V3__advanced_farmer_intelligence.sql
-- Advanced Farmer Intelligence Extensions:
-- 1. Farm Input Plans & Line Items
-- 2. Crop Growth Monitoring Records (Repeated Photos & Timeline)
-- 3. Crop Health & Pest/Disease Screenings
-- 4. Personalised Farm Action Tasks & Calendar
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: farm_input_plans
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS farm_input_plans (
    id                  BIGSERIAL       PRIMARY KEY,
    farmer_id           BIGINT          REFERENCES users(id) ON DELETE CASCADE,
    crop_name           VARCHAR(100)    NOT NULL,
    variety             VARCHAR(100),
    district            VARCHAR(100),
    land_area_acres     DECIMAL(10,2)   NOT NULL DEFAULT 1.0,
    season              VARCHAR(50),
    total_inputs_cost   DECIMAL(12,2)   NOT NULL DEFAULT 0.0,
    farmer_budget       DECIMAL(12,2)   NOT NULL DEFAULT 0.0,
    status              VARCHAR(50)     NOT NULL DEFAULT 'ACTIVE',
    notes               TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_farm_input_plans_farmer_id ON farm_input_plans (farmer_id);
CREATE INDEX IF NOT EXISTS idx_farm_input_plans_crop_name ON farm_input_plans (crop_name);

-- ---------------------------------------------------------------------------
-- TABLE: farm_input_plan_items
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS farm_input_plan_items (
    id                  BIGSERIAL       PRIMARY KEY,
    plan_id             BIGINT          NOT NULL REFERENCES farm_input_plans(id) ON DELETE CASCADE,
    product_id          VARCHAR(100),
    product_name        VARCHAR(200)    NOT NULL,
    tamil_name          VARCHAR(200),
    category            VARCHAR(50),
    seller_name         VARCHAR(200),
    pack_size           VARCHAR(50),
    unit_price          DECIMAL(10,2)   NOT NULL DEFAULT 0.0,
    quantity_needed     DECIMAL(10,2)   NOT NULL DEFAULT 1.0,
    line_total_rs       DECIMAL(12,2)   NOT NULL DEFAULT 0.0,
    is_mandatory        BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_farm_input_plan_items_plan_id ON farm_input_plan_items (plan_id);

-- ---------------------------------------------------------------------------
-- TABLE: crop_monitoring_records
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS crop_monitoring_records (
    id                          BIGSERIAL       PRIMARY KEY,
    farmer_id                   BIGINT          REFERENCES users(id) ON DELETE CASCADE,
    crop_name                   VARCHAR(100)    NOT NULL,
    farm_location               VARCHAR(200),
    sowing_date                 DATE,
    observation_date            DATE            NOT NULL,
    days_after_sowing           INT,
    stage_name                  VARCHAR(100),
    image_url                   TEXT,
    vegetation_coverage_pct     DECIMAL(5,2),
    canopy_health_proxy         VARCHAR(50),
    yellowing_detected          BOOLEAN         DEFAULT FALSE,
    expert_review_needed        BOOLEAN         DEFAULT FALSE,
    farmer_notes                TEXT,
    cv_observations_json        JSONB,
    created_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crop_monitoring_farmer_id ON crop_monitoring_records (farmer_id);
CREATE INDEX IF NOT EXISTS idx_crop_monitoring_crop_name ON crop_monitoring_records (crop_name);
CREATE INDEX IF NOT EXISTS idx_crop_monitoring_obs_date  ON crop_monitoring_records (observation_date);

-- ---------------------------------------------------------------------------
-- TABLE: crop_health_assessments
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS crop_health_assessments (
    id                      BIGSERIAL       PRIMARY KEY,
    farmer_id               BIGINT          REFERENCES users(id) ON DELETE CASCADE,
    crop_name               VARCHAR(100)    NOT NULL,
    image_url               TEXT,
    predicted_condition     VARCHAR(200)    NOT NULL,
    tamil_condition         VARCHAR(200),
    screening_type          VARCHAR(50)     NOT NULL DEFAULT 'MODEL_SCREENING',
    confidence_score        DECIMAL(5,2),
    visible_symptoms        TEXT,
    safe_next_steps         TEXT,
    is_confirmed_diagnosis  BOOLEAN         NOT NULL DEFAULT FALSE,
    expert_reviewer_notes   TEXT,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_crop_health_farmer_id ON crop_health_assessments (farmer_id);
CREATE INDEX IF NOT EXISTS idx_crop_health_crop_name ON crop_health_assessments (crop_name);

-- ---------------------------------------------------------------------------
-- TABLE: farm_tasks
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS farm_tasks (
    id                  BIGSERIAL       PRIMARY KEY,
    farmer_id           BIGINT          REFERENCES users(id) ON DELETE CASCADE,
    crop_name           VARCHAR(100)    NOT NULL,
    task_title          VARCHAR(250)    NOT NULL,
    tamil_title         VARCHAR(250),
    category            VARCHAR(50)     NOT NULL, -- Field Prep, Sowing, Irrigation, Nutrition, Pest Scouting, Harvest
    planned_date        DATE            NOT NULL,
    end_date            DATE,
    days_after_sowing   INT,
    reason              TEXT,
    status              VARCHAR(30)     NOT NULL DEFAULT 'PENDING', -- PENDING, COMPLETED, SKIPPED
    farmer_notes        TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_farm_tasks_farmer_id    ON farm_tasks (farmer_id);
CREATE INDEX IF NOT EXISTS idx_farm_tasks_crop_name    ON farm_tasks (crop_name);
CREATE INDEX IF NOT EXISTS idx_farm_tasks_planned_date ON farm_tasks (planned_date);
CREATE INDEX IF NOT EXISTS idx_farm_tasks_status       ON farm_tasks (status);
