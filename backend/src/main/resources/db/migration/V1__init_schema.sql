-- =============================================================================
-- AgriNexus AI - V1__init_schema.sql
-- Initial database schema for AgriNexus AI Agricultural Platform
-- PostgreSQL 14+
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TRIGGER FUNCTION: update_updated_at
-- Automatically sets updated_at to NOW() on row update
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================================================
-- SECTION 1: USER & ROLE MANAGEMENT
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: roles
-- ---------------------------------------------------------------------------
CREATE TABLE roles (
    id          BIGSERIAL       PRIMARY KEY,
    name        VARCHAR(50)     NOT NULL UNIQUE,
    created_at  TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_roles_updated_at
    BEFORE UPDATE ON roles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: users
-- ---------------------------------------------------------------------------
CREATE TABLE users (
    id                  BIGSERIAL       PRIMARY KEY,
    username            VARCHAR(100)    NOT NULL UNIQUE,
    email               VARCHAR(255)    NOT NULL UNIQUE,
    password_hash       VARCHAR(255)    NOT NULL,
    full_name           VARCHAR(200),
    phone               VARCHAR(20),
    is_active           BOOLEAN         NOT NULL DEFAULT TRUE,
    language_preference VARCHAR(10)     NOT NULL DEFAULT 'en',
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email    ON users (email);
CREATE INDEX idx_users_username ON users (username);
CREATE INDEX idx_users_is_active ON users (is_active);

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: user_roles (join table)
-- ---------------------------------------------------------------------------
CREATE TABLE user_roles (
    user_id     BIGINT  NOT NULL REFERENCES users(id)  ON DELETE CASCADE,
    role_id     BIGINT  NOT NULL REFERENCES roles(id)  ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

CREATE INDEX idx_user_roles_user_id ON user_roles (user_id);
CREATE INDEX idx_user_roles_role_id ON user_roles (role_id);

-- =============================================================================
-- SECTION 2: FARMER & FARM
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: farmer_profiles
-- ---------------------------------------------------------------------------
CREATE TABLE farmer_profiles (
    id                  BIGSERIAL       PRIMARY KEY,
    user_id             BIGINT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    state               VARCHAR(100),
    district            VARCHAR(100),
    village             VARCHAR(100),
    total_land_area     DECIMAL(10,2),
    land_unit           VARCHAR(20)     NOT NULL DEFAULT 'acres',
    experience_years    INT,
    profile_pic_url     TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_farmer_profiles_user_id  ON farmer_profiles (user_id);
CREATE INDEX idx_farmer_profiles_district ON farmer_profiles (district);
CREATE INDEX idx_farmer_profiles_state    ON farmer_profiles (state);

CREATE TRIGGER trg_farmer_profiles_updated_at
    BEFORE UPDATE ON farmer_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: farms
-- ---------------------------------------------------------------------------
CREATE TABLE farms (
    id                  BIGSERIAL       PRIMARY KEY,
    farmer_profile_id   BIGINT          NOT NULL REFERENCES farmer_profiles(id) ON DELETE CASCADE,
    farm_name           VARCHAR(200),
    district            VARCHAR(100),
    village             VARCHAR(100),
    latitude            DECIMAL(9,6),
    longitude           DECIMAL(9,6),
    area                DECIMAL(10,2),
    land_unit           VARCHAR(20),
    soil_type           VARCHAR(50),
    water_source        VARCHAR(100),
    irrigation_type     VARCHAR(100),
    is_active           BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_farms_farmer_profile_id ON farms (farmer_profile_id);
CREATE INDEX idx_farms_district          ON farms (district);
CREATE INDEX idx_farms_is_active         ON farms (is_active);

CREATE TRIGGER trg_farms_updated_at
    BEFORE UPDATE ON farms
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 3: SOIL TESTS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: soil_test_reports
-- ---------------------------------------------------------------------------
CREATE TABLE soil_test_reports (
    id              BIGSERIAL       PRIMARY KEY,
    farm_id         BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    report_date     DATE,
    lab_name        VARCHAR(200),
    report_number   VARCHAR(100),
    file_url        TEXT,
    ocr_raw_text    TEXT,
    is_verified     BOOLEAN         NOT NULL DEFAULT FALSE,
    verified_by     BIGINT          REFERENCES users(id) ON DELETE SET NULL,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_soil_test_reports_farm_id     ON soil_test_reports (farm_id);
CREATE INDEX idx_soil_test_reports_report_date ON soil_test_reports (report_date);
CREATE INDEX idx_soil_test_reports_is_verified ON soil_test_reports (is_verified);
CREATE INDEX idx_soil_test_reports_verified_by ON soil_test_reports (verified_by);

CREATE TRIGGER trg_soil_test_reports_updated_at
    BEFORE UPDATE ON soil_test_reports
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: soil_measurements
-- ---------------------------------------------------------------------------
CREATE TABLE soil_measurements (
    id               BIGSERIAL       PRIMARY KEY,
    soil_report_id   BIGINT          NOT NULL REFERENCES soil_test_reports(id) ON DELETE CASCADE,
    parameter_name   VARCHAR(100)    NOT NULL,
    measured_value   DECIMAL(10,3),
    unit             VARCHAR(30),
    interpretation   VARCHAR(50),
    source           VARCHAR(50)     NOT NULL DEFAULT 'lab_test',
    created_at       TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_soil_measurements_soil_report_id  ON soil_measurements (soil_report_id);
CREATE INDEX idx_soil_measurements_parameter_name  ON soil_measurements (parameter_name);

CREATE TRIGGER trg_soil_measurements_updated_at
    BEFORE UPDATE ON soil_measurements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 4: CROP MANAGEMENT
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: crop_catalog
-- ---------------------------------------------------------------------------
CREATE TABLE crop_catalog (
    id                      BIGSERIAL       PRIMARY KEY,
    crop_name               VARCHAR(100)    NOT NULL,
    local_name_tamil        VARCHAR(100),
    crop_type               VARCHAR(50),
    season                  VARCHAR(50),
    min_ph                  DECIMAL(4,2),
    max_ph                  DECIMAL(4,2),
    min_rainfall_mm         INT,
    max_rainfall_mm         INT,
    water_requirement       VARCHAR(50),
    typical_duration_days   INT,
    base_yield_per_acre     DECIMAL(10,2),
    yield_unit              VARCHAR(30),
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_crop_catalog_crop_name  ON crop_catalog (crop_name);
CREATE INDEX idx_crop_catalog_crop_type  ON crop_catalog (crop_type);
CREATE INDEX idx_crop_catalog_season     ON crop_catalog (season);

CREATE TRIGGER trg_crop_catalog_updated_at
    BEFORE UPDATE ON crop_catalog
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: crop_recommendations
-- ---------------------------------------------------------------------------
CREATE TABLE crop_recommendations (
    id                      BIGSERIAL       PRIMARY KEY,
    farm_id                 BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    soil_report_id          BIGINT          REFERENCES soil_test_reports(id) ON DELETE SET NULL,
    recommended_crop_id     BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    confidence_score        DECIMAL(5,3),
    reason_text             TEXT,
    season                  VARCHAR(50),
    model_version           VARCHAR(20),
    is_ai_generated         BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_crop_recommendations_farm_id              ON crop_recommendations (farm_id);
CREATE INDEX idx_crop_recommendations_soil_report_id       ON crop_recommendations (soil_report_id);
CREATE INDEX idx_crop_recommendations_recommended_crop_id  ON crop_recommendations (recommended_crop_id);
CREATE INDEX idx_crop_recommendations_season               ON crop_recommendations (season);

CREATE TRIGGER trg_crop_recommendations_updated_at
    BEFORE UPDATE ON crop_recommendations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: crop_calendar
-- ---------------------------------------------------------------------------
CREATE TABLE crop_calendar (
    id                      BIGSERIAL       PRIMARY KEY,
    farm_id                 BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    crop_id                 BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    planned_sowing_date     DATE,
    planned_harvest_date    DATE,
    actual_sowing_date      DATE,
    actual_harvest_date     DATE,
    notes                   TEXT,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_crop_calendar_farm_id              ON crop_calendar (farm_id);
CREATE INDEX idx_crop_calendar_crop_id              ON crop_calendar (crop_id);
CREATE INDEX idx_crop_calendar_planned_sowing_date  ON crop_calendar (planned_sowing_date);
CREATE INDEX idx_crop_calendar_planned_harvest_date ON crop_calendar (planned_harvest_date);

CREATE TRIGGER trg_crop_calendar_updated_at
    BEFORE UPDATE ON crop_calendar
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 5: WEATHER & YIELD
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: weather_records
-- ---------------------------------------------------------------------------
CREATE TABLE weather_records (
    id              BIGSERIAL       PRIMARY KEY,
    district        VARCHAR(100),
    record_date     DATE,
    max_temp_c      DECIMAL(5,2),
    min_temp_c      DECIMAL(5,2),
    rainfall_mm     DECIMAL(7,2),
    humidity_pct    DECIMAL(5,2),
    source          VARCHAR(50)     NOT NULL DEFAULT 'historical',
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_weather_records_district    ON weather_records (district);
CREATE INDEX idx_weather_records_record_date ON weather_records (record_date);
CREATE INDEX idx_weather_records_source      ON weather_records (source);
CREATE UNIQUE INDEX idx_weather_records_district_date ON weather_records (district, record_date, source);

CREATE TRIGGER trg_weather_records_updated_at
    BEFORE UPDATE ON weather_records
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: yield_predictions
-- ---------------------------------------------------------------------------
CREATE TABLE yield_predictions (
    id                  BIGSERIAL       PRIMARY KEY,
    farm_id             BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    crop_id             BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    season              VARCHAR(50),
    predicted_year      INT,
    predicted_yield     DECIMAL(10,2),
    yield_unit          VARCHAR(30),
    confidence_low      DECIMAL(10,2),
    confidence_high     DECIMAL(10,2),
    model_version       VARCHAR(20),
    input_features      JSONB,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_yield_predictions_farm_id        ON yield_predictions (farm_id);
CREATE INDEX idx_yield_predictions_crop_id        ON yield_predictions (crop_id);
CREATE INDEX idx_yield_predictions_season         ON yield_predictions (season);
CREATE INDEX idx_yield_predictions_predicted_year ON yield_predictions (predicted_year);

CREATE TRIGGER trg_yield_predictions_updated_at
    BEFORE UPDATE ON yield_predictions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 6: FARM SIMULATIONS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: farm_simulations
-- ---------------------------------------------------------------------------
CREATE TABLE farm_simulations (
    id                  BIGSERIAL       PRIMARY KEY,
    farm_id             BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    simulation_name     VARCHAR(200),
    crop_id             BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    season              VARCHAR(50),
    area                DECIMAL(10,2),
    area_unit           VARCHAR(20),
    description         TEXT,
    is_saved            BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_farm_simulations_farm_id  ON farm_simulations (farm_id);
CREATE INDEX idx_farm_simulations_crop_id  ON farm_simulations (crop_id);
CREATE INDEX idx_farm_simulations_is_saved ON farm_simulations (is_saved);

CREATE TRIGGER trg_farm_simulations_updated_at
    BEFORE UPDATE ON farm_simulations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: simulation_scenarios
-- ---------------------------------------------------------------------------
CREATE TABLE simulation_scenarios (
    id                      BIGSERIAL       PRIMARY KEY,
    simulation_id           BIGINT          NOT NULL REFERENCES farm_simulations(id) ON DELETE CASCADE,
    scenario_name           VARCHAR(100),
    seed_cost               DECIMAL(10,2),
    fertilizer_cost         DECIMAL(10,2),
    labour_cost             DECIMAL(10,2),
    irrigation_cost         DECIMAL(10,2),
    other_cost              DECIMAL(10,2),
    expected_yield          DECIMAL(10,2),
    yield_unit              VARCHAR(30),
    expected_price_per_unit DECIMAL(10,2),
    predicted_revenue       DECIMAL(12,2),
    predicted_profit        DECIMAL(12,2),
    breakeven_price         DECIMAL(10,2),
    breakeven_yield         DECIMAL(10,2),
    weather_assumption      VARCHAR(50)     NOT NULL DEFAULT 'normal',
    assumptions_json        JSONB,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_simulation_scenarios_simulation_id ON simulation_scenarios (simulation_id);

CREATE TRIGGER trg_simulation_scenarios_updated_at
    BEFORE UPDATE ON simulation_scenarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: farm_expenses
-- ---------------------------------------------------------------------------
CREATE TABLE farm_expenses (
    id                  BIGSERIAL       PRIMARY KEY,
    farm_id             BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    expense_category    VARCHAR(100),
    amount              DECIMAL(10,2),
    expense_date        DATE,
    notes               TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_farm_expenses_farm_id          ON farm_expenses (farm_id);
CREATE INDEX idx_farm_expenses_expense_date     ON farm_expenses (expense_date);
CREATE INDEX idx_farm_expenses_expense_category ON farm_expenses (expense_category);

CREATE TRIGGER trg_farm_expenses_updated_at
    BEFORE UPDATE ON farm_expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 7: MARKET & PRICING
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: mandi_markets
-- ---------------------------------------------------------------------------
CREATE TABLE mandi_markets (
    id              BIGSERIAL       PRIMARY KEY,
    market_name     VARCHAR(200)    NOT NULL,
    district        VARCHAR(100),
    state           VARCHAR(100)    NOT NULL DEFAULT 'Tamil Nadu',
    latitude        DECIMAL(9,6),
    longitude       DECIMAL(9,6),
    is_active       BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_mandi_markets_district  ON mandi_markets (district);
CREATE INDEX idx_mandi_markets_state     ON mandi_markets (state);
CREATE INDEX idx_mandi_markets_is_active ON mandi_markets (is_active);

CREATE TRIGGER trg_mandi_markets_updated_at
    BEFORE UPDATE ON mandi_markets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: market_prices
-- ---------------------------------------------------------------------------
CREATE TABLE market_prices (
    id              BIGSERIAL       PRIMARY KEY,
    market_id       BIGINT          NOT NULL REFERENCES mandi_markets(id) ON DELETE CASCADE,
    crop_id         BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    price_date      DATE,
    min_price       DECIMAL(10,2),
    max_price       DECIMAL(10,2),
    modal_price     DECIMAL(10,2),
    unit            VARCHAR(30)     NOT NULL DEFAULT 'quintal',
    source          VARCHAR(100),
    data_note       TEXT,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_market_prices_market_id  ON market_prices (market_id);
CREATE INDEX idx_market_prices_crop_id    ON market_prices (crop_id);
CREATE INDEX idx_market_prices_price_date ON market_prices (price_date);
CREATE INDEX idx_market_prices_source     ON market_prices (source);

CREATE TRIGGER trg_market_prices_updated_at
    BEFORE UPDATE ON market_prices
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 8: HARVEST & BUYER MATCHING
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: harvest_batches
-- ---------------------------------------------------------------------------
CREATE TABLE harvest_batches (
    id                      BIGSERIAL       PRIMARY KEY,
    farm_id                 BIGINT          NOT NULL REFERENCES farms(id) ON DELETE CASCADE,
    crop_id                 BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    batch_code              VARCHAR(50)     NOT NULL UNIQUE,
    planned_harvest_date    DATE,
    actual_harvest_date     DATE,
    planned_quantity        DECIMAL(10,2),
    actual_quantity         DECIMAL(10,2),
    quantity_unit           VARCHAR(30),
    grade                   VARCHAR(20),
    quality_notes           TEXT,
    batch_status            VARCHAR(30)     NOT NULL DEFAULT 'planned',
    qr_code_url             TEXT,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_harvest_batches_farm_id              ON harvest_batches (farm_id);
CREATE INDEX idx_harvest_batches_crop_id              ON harvest_batches (crop_id);
CREATE INDEX idx_harvest_batches_batch_status         ON harvest_batches (batch_status);
CREATE INDEX idx_harvest_batches_planned_harvest_date ON harvest_batches (planned_harvest_date);
CREATE INDEX idx_harvest_batches_actual_harvest_date  ON harvest_batches (actual_harvest_date);

CREATE TRIGGER trg_harvest_batches_updated_at
    BEFORE UPDATE ON harvest_batches
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: buyer_profiles
-- ---------------------------------------------------------------------------
CREATE TABLE buyer_profiles (
    id                  BIGSERIAL       PRIMARY KEY,
    user_id             BIGINT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    business_name       VARCHAR(200),
    business_type       VARCHAR(50),
    district            VARCHAR(100),
    state               VARCHAR(100),
    preferred_crops     TEXT[],
    min_quantity        DECIMAL(10,2),
    max_quantity        DECIMAL(10,2),
    quantity_unit       VARCHAR(30),
    is_verified         BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_buyer_profiles_user_id     ON buyer_profiles (user_id);
CREATE INDEX idx_buyer_profiles_district    ON buyer_profiles (district);
CREATE INDEX idx_buyer_profiles_is_verified ON buyer_profiles (is_verified);

CREATE TRIGGER trg_buyer_profiles_updated_at
    BEFORE UPDATE ON buyer_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: buyer_requirements
-- ---------------------------------------------------------------------------
CREATE TABLE buyer_requirements (
    id                  BIGSERIAL       PRIMARY KEY,
    buyer_id            BIGINT          NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
    crop_id             BIGINT          NOT NULL REFERENCES crop_catalog(id) ON DELETE CASCADE,
    required_quantity   DECIMAL(10,2),
    quantity_unit       VARCHAR(30),
    required_by_date    DATE,
    offered_price       DECIMAL(10,2),
    delivery_location   VARCHAR(200),
    notes               TEXT,
    status              VARCHAR(30)     NOT NULL DEFAULT 'active',
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_buyer_requirements_buyer_id         ON buyer_requirements (buyer_id);
CREATE INDEX idx_buyer_requirements_crop_id          ON buyer_requirements (crop_id);
CREATE INDEX idx_buyer_requirements_status           ON buyer_requirements (status);
CREATE INDEX idx_buyer_requirements_required_by_date ON buyer_requirements (required_by_date);

CREATE TRIGGER trg_buyer_requirements_updated_at
    BEFORE UPDATE ON buyer_requirements
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: buyer_offers
-- ---------------------------------------------------------------------------
CREATE TABLE buyer_offers (
    id                  BIGSERIAL       PRIMARY KEY,
    harvest_batch_id    BIGINT          NOT NULL REFERENCES harvest_batches(id) ON DELETE CASCADE,
    buyer_id            BIGINT          NOT NULL REFERENCES buyer_profiles(id) ON DELETE CASCADE,
    offered_price       DECIMAL(10,2),
    quantity            DECIMAL(10,2),
    quantity_unit       VARCHAR(30),
    delivery_date       DATE,
    offer_status        VARCHAR(30)     NOT NULL DEFAULT 'pending',
    notes               TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_buyer_offers_harvest_batch_id ON buyer_offers (harvest_batch_id);
CREATE INDEX idx_buyer_offers_buyer_id         ON buyer_offers (buyer_id);
CREATE INDEX idx_buyer_offers_offer_status     ON buyer_offers (offer_status);
CREATE INDEX idx_buyer_offers_delivery_date    ON buyer_offers (delivery_date);

CREATE TRIGGER trg_buyer_offers_updated_at
    BEFORE UPDATE ON buyer_offers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: allocations
-- ---------------------------------------------------------------------------
CREATE TABLE allocations (
    id                          BIGSERIAL       PRIMARY KEY,
    harvest_batch_id            BIGINT          NOT NULL REFERENCES harvest_batches(id) ON DELETE CASCADE,
    buyer_offer_id              BIGINT          NOT NULL REFERENCES buyer_offers(id) ON DELETE CASCADE,
    allocated_quantity          DECIMAL(10,2),
    allocated_price             DECIMAL(10,2),
    expected_revenue            DECIMAL(12,2),
    transport_cost_estimate     DECIMAL(10,2),
    net_revenue_estimate        DECIMAL(12,2),
    allocation_status           VARCHAR(30)     NOT NULL DEFAULT 'proposed',
    allocation_reason           TEXT,
    is_farmer_override          BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_allocations_harvest_batch_id ON allocations (harvest_batch_id);
CREATE INDEX idx_allocations_buyer_offer_id   ON allocations (buyer_offer_id);
CREATE INDEX idx_allocations_allocation_status ON allocations (allocation_status);

CREATE TRIGGER trg_allocations_updated_at
    BEFORE UPDATE ON allocations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 9: STORAGE & TRANSPORT
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: storage_options
-- ---------------------------------------------------------------------------
CREATE TABLE storage_options (
    id                          BIGSERIAL       PRIMARY KEY,
    storage_name                VARCHAR(200),
    district                    VARCHAR(100),
    capacity_tonnes             DECIMAL(10,2),
    cost_per_day_per_tonne      DECIMAL(8,2),
    contact_info                TEXT,
    is_active                   BOOLEAN         NOT NULL DEFAULT TRUE,
    created_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_storage_options_district  ON storage_options (district);
CREATE INDEX idx_storage_options_is_active ON storage_options (is_active);

CREATE TRIGGER trg_storage_options_updated_at
    BEFORE UPDATE ON storage_options
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: transport_estimates
-- ---------------------------------------------------------------------------
CREATE TABLE transport_estimates (
    id                      BIGSERIAL       PRIMARY KEY,
    from_district           VARCHAR(100),
    to_district             VARCHAR(100),
    crop_id                 BIGINT          REFERENCES crop_catalog(id) ON DELETE SET NULL,
    quantity                DECIMAL(10,2),
    quantity_unit           VARCHAR(30),
    estimated_cost          DECIMAL(10,2),
    distance_km             DECIMAL(8,2),
    estimation_method       VARCHAR(50)     NOT NULL DEFAULT 'rule_based',
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_transport_estimates_from_district ON transport_estimates (from_district);
CREATE INDEX idx_transport_estimates_to_district   ON transport_estimates (to_district);
CREATE INDEX idx_transport_estimates_crop_id       ON transport_estimates (crop_id);

CREATE TRIGGER trg_transport_estimates_updated_at
    BEFORE UPDATE ON transport_estimates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 10: SELLER & MARKETPLACE
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: agricultural_sellers
-- ---------------------------------------------------------------------------
CREATE TABLE agricultural_sellers (
    id                      BIGSERIAL       PRIMARY KEY,
    user_id                 BIGINT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    business_name           VARCHAR(200)    NOT NULL,
    business_type           VARCHAR(50),
    district                VARCHAR(100),
    address                 TEXT,
    gstin                   VARCHAR(20),
    is_verified             BOOLEAN         NOT NULL DEFAULT FALSE,
    verification_status     VARCHAR(30)     NOT NULL DEFAULT 'pending',
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_agricultural_sellers_user_id             ON agricultural_sellers (user_id);
CREATE INDEX idx_agricultural_sellers_district            ON agricultural_sellers (district);
CREATE INDEX idx_agricultural_sellers_is_verified         ON agricultural_sellers (is_verified);
CREATE INDEX idx_agricultural_sellers_verification_status ON agricultural_sellers (verification_status);

CREATE TRIGGER trg_agricultural_sellers_updated_at
    BEFORE UPDATE ON agricultural_sellers
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: seller_verification
-- ---------------------------------------------------------------------------
CREATE TABLE seller_verification (
    id              BIGSERIAL       PRIMARY KEY,
    seller_id       BIGINT          NOT NULL REFERENCES agricultural_sellers(id) ON DELETE CASCADE,
    document_type   VARCHAR(50),
    document_url    TEXT,
    submitted_at    TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    reviewed_by     BIGINT          REFERENCES users(id) ON DELETE SET NULL,
    review_notes    TEXT,
    status          VARCHAR(30)     NOT NULL DEFAULT 'pending',
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_seller_verification_seller_id   ON seller_verification (seller_id);
CREATE INDEX idx_seller_verification_reviewed_by ON seller_verification (reviewed_by);
CREATE INDEX idx_seller_verification_status      ON seller_verification (status);

CREATE TRIGGER trg_seller_verification_updated_at
    BEFORE UPDATE ON seller_verification
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ---------------------------------------------------------------------------
-- TABLE: product_listings
-- ---------------------------------------------------------------------------
CREATE TABLE product_listings (
    id                  BIGSERIAL       PRIMARY KEY,
    seller_id           BIGINT          NOT NULL REFERENCES agricultural_sellers(id) ON DELETE CASCADE,
    product_name        VARCHAR(200),
    product_type        VARCHAR(50),
    crop_id             BIGINT          REFERENCES crop_catalog(id) ON DELETE SET NULL,
    description         TEXT,
    unit                VARCHAR(30),
    indicative_price    DECIMAL(10,2),
    available_quantity  DECIMAL(10,2),
    is_available        BOOLEAN         NOT NULL DEFAULT TRUE,
    images_json         JSONB,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_product_listings_seller_id    ON product_listings (seller_id);
CREATE INDEX idx_product_listings_crop_id      ON product_listings (crop_id);
CREATE INDEX idx_product_listings_product_type ON product_listings (product_type);
CREATE INDEX idx_product_listings_is_available ON product_listings (is_available);

CREATE TRIGGER trg_product_listings_updated_at
    BEFORE UPDATE ON product_listings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 11: ORDERS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: orders
-- ---------------------------------------------------------------------------
CREATE TABLE orders (
    id                  BIGSERIAL       PRIMARY KEY,
    buyer_id            BIGINT          NOT NULL REFERENCES buyer_profiles(id) ON DELETE RESTRICT,
    seller_id           BIGINT          REFERENCES agricultural_sellers(id) ON DELETE SET NULL,
    harvest_batch_id    BIGINT          REFERENCES harvest_batches(id) ON DELETE SET NULL,
    product_listing_id  BIGINT          REFERENCES product_listings(id) ON DELETE SET NULL,
    quantity            DECIMAL(10,2),
    quantity_unit       VARCHAR(30),
    agreed_price        DECIMAL(10,2),
    total_amount        DECIMAL(12,2),
    order_status        VARCHAR(30)     NOT NULL DEFAULT 'created',
    delivery_date       DATE,
    notes               TEXT,
    created_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_orders_buyer_id            ON orders (buyer_id);
CREATE INDEX idx_orders_seller_id           ON orders (seller_id);
CREATE INDEX idx_orders_harvest_batch_id    ON orders (harvest_batch_id);
CREATE INDEX idx_orders_product_listing_id  ON orders (product_listing_id);
CREATE INDEX idx_orders_order_status        ON orders (order_status);
CREATE INDEX idx_orders_delivery_date       ON orders (delivery_date);

CREATE TRIGGER trg_orders_updated_at
    BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 12: TRACEABILITY
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: traceability_events
-- ---------------------------------------------------------------------------
CREATE TABLE traceability_events (
    id                      BIGSERIAL       PRIMARY KEY,
    harvest_batch_id        BIGINT          NOT NULL REFERENCES harvest_batches(id) ON DELETE CASCADE,
    event_type              VARCHAR(50),
    event_timestamp         TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    performed_by            BIGINT          NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
    event_data              JSONB,
    is_public               BOOLEAN         NOT NULL DEFAULT FALSE,
    verification_status     VARCHAR(30)     NOT NULL DEFAULT 'user_submitted',
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_traceability_events_harvest_batch_id    ON traceability_events (harvest_batch_id);
CREATE INDEX idx_traceability_events_event_type          ON traceability_events (event_type);
CREATE INDEX idx_traceability_events_event_timestamp     ON traceability_events (event_timestamp);
CREATE INDEX idx_traceability_events_performed_by        ON traceability_events (performed_by);
CREATE INDEX idx_traceability_events_verification_status ON traceability_events (verification_status);

CREATE TRIGGER trg_traceability_events_updated_at
    BEFORE UPDATE ON traceability_events
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 13: NOTIFICATIONS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: notifications
-- ---------------------------------------------------------------------------
CREATE TABLE notifications (
    id                      BIGSERIAL       PRIMARY KEY,
    user_id                 BIGINT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title                   VARCHAR(200),
    message                 TEXT,
    notification_type       VARCHAR(50),
    related_entity_type     VARCHAR(50),
    related_entity_id       BIGINT,
    is_read                 BOOLEAN         NOT NULL DEFAULT FALSE,
    created_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at              TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user_id           ON notifications (user_id);
CREATE INDEX idx_notifications_is_read           ON notifications (is_read);
CREATE INDEX idx_notifications_notification_type ON notifications (notification_type);
CREATE INDEX idx_notifications_created_at        ON notifications (created_at);

CREATE TRIGGER trg_notifications_updated_at
    BEFORE UPDATE ON notifications
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 14: AI ASSISTANT
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: assistant_conversations
-- ---------------------------------------------------------------------------
CREATE TABLE assistant_conversations (
    id              BIGSERIAL       PRIMARY KEY,
    user_id         BIGINT          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    session_id      VARCHAR(100),
    message_role    VARCHAR(20),
    message_text    TEXT,
    language        VARCHAR(10)     NOT NULL DEFAULT 'en',
    context_json    JSONB,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_assistant_conversations_user_id    ON assistant_conversations (user_id);
CREATE INDEX idx_assistant_conversations_session_id ON assistant_conversations (session_id);
CREATE INDEX idx_assistant_conversations_created_at ON assistant_conversations (created_at);

CREATE TRIGGER trg_assistant_conversations_updated_at
    BEFORE UPDATE ON assistant_conversations
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- SECTION 15: AUDIT LOGS
-- =============================================================================

-- ---------------------------------------------------------------------------
-- TABLE: audit_logs
-- ---------------------------------------------------------------------------
CREATE TABLE audit_logs (
    id              BIGSERIAL       PRIMARY KEY,
    user_id         BIGINT          REFERENCES users(id) ON DELETE SET NULL,
    action          VARCHAR(100),
    entity_type     VARCHAR(50),
    entity_id       BIGINT,
    old_values      JSONB,
    new_values      JSONB,
    ip_address      VARCHAR(45),
    user_agent      TEXT,
    created_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_audit_logs_user_id     ON audit_logs (user_id);
CREATE INDEX idx_audit_logs_action      ON audit_logs (action);
CREATE INDEX idx_audit_logs_entity_type ON audit_logs (entity_type);
CREATE INDEX idx_audit_logs_entity_id   ON audit_logs (entity_id);
CREATE INDEX idx_audit_logs_created_at  ON audit_logs (created_at);

CREATE TRIGGER trg_audit_logs_updated_at
    BEFORE UPDATE ON audit_logs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- END OF V1__init_schema.sql
-- =============================================================================
