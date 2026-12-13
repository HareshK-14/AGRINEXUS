-- =============================================================================
-- AgriNexus AI - V2__seed_data.sql
-- Seed Data for AgriNexus AI Platform
-- PostgreSQL 14+
-- DEMO DATA: All records marked with this note are illustrative demo records
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. ROLES
-- ---------------------------------------------------------------------------
INSERT INTO roles (name) VALUES
    ('FARMER'),
    ('BUYER'),
    ('SELLER'),
    ('EXPERT'),
    ('ADMIN')
ON CONFLICT (name) DO NOTHING;

-- ---------------------------------------------------------------------------
-- 2. DEMO USERS (Password: 'Demo@1234' with BCrypt hash)
-- Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB
-- ---------------------------------------------------------------------------
INSERT INTO users (username, email, password_hash, full_name, phone, is_active, language_preference) VALUES
    ('admin', 'admin@agrinexus.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB', 'System Administrator', '9800000000', TRUE, 'en'),
    ('farmer1', 'farmer1@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB', 'Rajesh Kumar', '9876543210', TRUE, 'ta'),
    ('buyer1', 'buyer1@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB', 'Kavitha Agro Traders', '9876543211', TRUE, 'en'),
    ('seller1', 'seller1@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB', 'Sri Murugan Agri Inputs', '9876543212', TRUE, 'ta'),
    ('expert1', 'expert1@demo.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL56lArDB', 'Dr. S. Ramanathan (TNAU)', '9876543213', TRUE, 'en')
ON CONFLICT (username) DO NOTHING;

-- Map Users to Roles
INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.username = 'admin' AND r.name = 'ADMIN'
ON CONFLICT DO NOTHING;

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.username = 'farmer1' AND r.name = 'FARMER'
ON CONFLICT DO NOTHING;

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.username = 'buyer1' AND r.name = 'BUYER'
ON CONFLICT DO NOTHING;

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.username = 'seller1' AND r.name = 'SELLER'
ON CONFLICT DO NOTHING;

INSERT INTO user_roles (user_id, role_id)
SELECT u.id, r.id FROM users u, roles r WHERE u.username = 'expert1' AND r.name = 'EXPERT'
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- 3. CROP CATALOG (Tamil Nadu Focus)
-- ---------------------------------------------------------------------------
INSERT INTO crop_catalog (crop_name, local_name_tamil, crop_type, season, min_ph, max_ph, min_rainfall_mm, max_rainfall_mm, water_requirement, typical_duration_days, base_yield_per_acre, yield_unit) VALUES
    ('Paddy (Rice)', 'நெல்', 'CEREAL', 'Kharif', 5.5, 7.5, 900, 1500, 'High', 120, 25.0, 'Quintals'),
    ('Maize', 'மக்காச்சோளம்', 'CEREAL', 'Kharif', 5.8, 7.2, 500, 800, 'Medium', 105, 22.0, 'Quintals'),
    ('Sugarcane', 'கரும்பு', 'CASH_CROP', 'Perennial', 6.0, 7.5, 1200, 2000, 'High', 360, 400.0, 'Quintals'),
    ('Cotton', 'பருத்தி', 'FIBER', 'Kharif', 6.0, 8.0, 600, 1000, 'Medium', 160, 10.0, 'Quintals'),
    ('Groundnut', 'வேர்க்கடலை', 'OILSEED', 'Kharif', 6.0, 7.0, 500, 700, 'Low', 110, 12.0, 'Quintals'),
    ('Banana', 'வாழை', 'HORTICULTURE', 'Perennial', 6.0, 7.5, 1500, 2200, 'High', 330, 180.0, 'Quintals'),
    ('Tomato', 'தக்காளி', 'VEGETABLE', 'Rabi', 6.0, 7.0, 400, 600, 'Medium', 90, 110.0, 'Quintals'),
    ('Onion', 'வெங்காயம்', 'VEGETABLE', 'Rabi', 6.0, 7.2, 350, 550, 'Low', 100, 75.0, 'Quintals'),
    ('Turmeric', 'மஞ்சள்', 'SPICE', 'Kharif', 5.5, 7.5, 1000, 1500, 'Medium', 270, 24.0, 'Quintals'),
    ('Chilli', 'மிளகாய்', 'SPICE', 'Kharif', 6.5, 7.5, 600, 900, 'Medium', 140, 10.0, 'Quintals'),
    ('Blackgram', 'உளுந்து', 'PULSE', 'Rabi', 6.0, 7.5, 300, 500, 'Low', 75, 7.0, 'Quintals'),
    ('Greengram', 'பாசிப்பயறு', 'PULSE', 'Rabi', 6.2, 7.5, 300, 500, 'Low', 70, 6.0, 'Quintals'),
    ('Sunflower', 'சூரியகாந்தி', 'OILSEED', 'Rabi', 6.5, 7.8, 400, 650, 'Medium', 90, 8.0, 'Quintals'),
    ('Sorghum', 'சோளம்', 'MILLET', 'Kharif', 6.0, 7.5, 400, 600, 'Low', 100, 15.0, 'Quintals')
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- 4. MANDI MARKETS (Tamil Nadu Major Agricultural Markets)
-- ---------------------------------------------------------------------------
INSERT INTO mandi_markets (market_name, district, state, latitude, longitude, is_active) VALUES
    ('Koyambedu Wholesale Market', 'Chennai', 'Tamil Nadu', 13.0694, 80.1948, TRUE),
    ('RS Puram Agricultural Market', 'Coimbatore', 'Tamil Nadu', 11.0168, 76.9558, TRUE),
    ('Mattuthavani Regulated Market', 'Madurai', 'Tamil Nadu', 9.9482, 78.1561, TRUE),
    ('Gandhi Market Regulated Market', 'Tiruchirappalli', 'Tamil Nadu', 10.8211, 78.6946, TRUE),
    ('Shevapet Regulated Market', 'Salem', 'Tamil Nadu', 11.6643, 78.1460, TRUE),
    ('Perundurai Regulated Market', 'Erode', 'Tamil Nadu', 11.2784, 77.5831, TRUE),
    ('Katpadi Agricultural Market', 'Vellore', 'Tamil Nadu', 12.9692, 79.1378, TRUE),
    ('Tirunelveli Town Regulated Market', 'Tirunelveli', 'Tamil Nadu', 8.7139, 77.7567, TRUE),
    ('Thanjavur Old Bus Stand Market', 'Thanjavur', 'Tamil Nadu', 10.7870, 79.1378, TRUE)
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- 5. FARMER PROFILE & DEMO FARM
-- ---------------------------------------------------------------------------
INSERT INTO farmer_profiles (user_id, state, district, village, total_land_area, land_unit, experience_years)
SELECT id, 'Tamil Nadu', 'Thanjavur', 'Thiruvaiyaru', 5.0, 'acres', 12
FROM users WHERE username = 'farmer1'
ON CONFLICT DO NOTHING;

INSERT INTO farms (farmer_profile_id, farm_name, district, village, latitude, longitude, area, land_unit, soil_type, water_source, irrigation_type, is_active)
SELECT fp.id, 'Cauvery Delta Farm', 'Thanjavur', 'Thiruvaiyaru', 10.8800, 79.1000, 5.0, 'acres', 'Alluvial', 'Canal and Borewell', 'Drip / Furrow', TRUE
FROM farmer_profiles fp
JOIN users u ON fp.user_id = u.id
WHERE u.username = 'farmer1'
ON CONFLICT DO NOTHING;

-- ---------------------------------------------------------------------------
-- 6. DEMO MARKET PRICES (Historical / Sample Data)
-- ---------------------------------------------------------------------------
INSERT INTO market_prices (market_id, crop_id, price_date, min_price, max_price, modal_price, unit, source, data_note)
SELECT m.id, c.id, CURRENT_DATE - INTERVAL '1 day', 2150.00, 2350.00, 2250.00, 'Quintal', 'Agmarknet / TN Agri Dept', 'Demo market price for testing'
FROM mandi_markets m, crop_catalog c
WHERE m.district = 'Thanjavur' AND c.crop_name = 'Paddy (Rice)'
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO market_prices (market_id, crop_id, price_date, min_price, max_price, modal_price, unit, source, data_note)
SELECT m.id, c.id, CURRENT_DATE - INTERVAL '1 day', 1800.00, 2100.00, 1950.00, 'Quintal', 'Agmarknet / TN Agri Dept', 'Demo market price for testing'
FROM mandi_markets m, crop_catalog c
WHERE m.district = 'Salem' AND c.crop_name = 'Maize'
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO market_prices (market_id, crop_id, price_date, min_price, max_price, modal_price, unit, source, data_note)
SELECT m.id, c.id, CURRENT_DATE - INTERVAL '1 day', 6200.00, 6800.00, 6500.00, 'Quintal', 'Agmarknet / TN Agri Dept', 'Demo market price for testing'
FROM mandi_markets m, crop_catalog c
WHERE m.district = 'Erode' AND c.crop_name = 'Turmeric'
LIMIT 1
ON CONFLICT DO NOTHING;

INSERT INTO market_prices (market_id, crop_id, price_date, min_price, max_price, modal_price, unit, source, data_note)
SELECT m.id, c.id, CURRENT_DATE - INTERVAL '1 day', 2200.00, 2800.00, 2500.00, 'Quintal', 'Agmarknet / TN Agri Dept', 'Demo market price for testing'
FROM mandi_markets m, crop_catalog c
WHERE m.district = 'Chennai' AND c.crop_name = 'Tomato'
LIMIT 1
ON CONFLICT DO NOTHING;
