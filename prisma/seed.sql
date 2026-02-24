-- CargoPortal Seed Data
-- Run: psql -U postgres -d cargo_portal_next -f prisma/seed.sql

BEGIN;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- AIRPORTS (20 major cargo hubs)
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO airports (id, code, name, city, country, timezone) VALUES
  ('apt_dxb', 'DXB', 'Dubai International', 'Dubai', 'UAE', 'Asia/Dubai'),
  ('apt_lhr', 'LHR', 'London Heathrow', 'London', 'UK', 'Europe/London'),
  ('apt_jfk', 'JFK', 'John F. Kennedy Intl', 'New York', 'USA', 'America/New_York'),
  ('apt_sin', 'SIN', 'Singapore Changi', 'Singapore', 'Singapore', 'Asia/Singapore'),
  ('apt_fra', 'FRA', 'Frankfurt Airport', 'Frankfurt', 'Germany', 'Europe/Berlin'),
  ('apt_hkg', 'HKG', 'Hong Kong Intl', 'Hong Kong', 'China', 'Asia/Hong_Kong'),
  ('apt_bom', 'BOM', 'Chhatrapati Shivaji Intl', 'Mumbai', 'India', 'Asia/Kolkata'),
  ('apt_nrt', 'NRT', 'Narita International', 'Tokyo', 'Japan', 'Asia/Tokyo'),
  ('apt_cdg', 'CDG', 'Charles de Gaulle', 'Paris', 'France', 'Europe/Paris'),
  ('apt_ams', 'AMS', 'Amsterdam Schiphol', 'Amsterdam', 'Netherlands', 'Europe/Amsterdam'),
  ('apt_ord', 'ORD', 'O''Hare International', 'Chicago', 'USA', 'America/Chicago'),
  ('apt_lax', 'LAX', 'Los Angeles Intl', 'Los Angeles', 'USA', 'America/Los_Angeles'),
  ('apt_syd', 'SYD', 'Sydney Kingsford Smith', 'Sydney', 'Australia', 'Australia/Sydney'),
  ('apt_doh', 'DOH', 'Hamad International', 'Doha', 'Qatar', 'Asia/Qatar'),
  ('apt_ist', 'IST', 'Istanbul Airport', 'Istanbul', 'Turkey', 'Europe/Istanbul'),
  ('apt_kul', 'KUL', 'Kuala Lumpur Intl', 'Kuala Lumpur', 'Malaysia', 'Asia/Kuala_Lumpur'),
  ('apt_bkk', 'BKK', 'Suvarnabhumi Airport', 'Bangkok', 'Thailand', 'Asia/Bangkok'),
  ('apt_jnb', 'JNB', 'OR Tambo International', 'Johannesburg', 'South Africa', 'Africa/Johannesburg'),
  ('apt_gru', 'GRU', 'Guarulhos Intl', 'SÃ£o Paulo', 'Brazil', 'America/Sao_Paulo'),
  ('apt_pvg', 'PVG', 'Shanghai Pudong Intl', 'Shanghai', 'China', 'Asia/Shanghai')
ON CONFLICT (code) DO NOTHING;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- RATES (~80 rates across 32 routes)
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO rates (id, origin_id, destination_id, carrier, rate_per_kg, min_weight, fuel_surcharge, security_surcharge, handling_fee, valid_from, valid_to, service_type, transit_hours, updated_at) VALUES
  -- DXB â†’ LHR
  ('rate_001', 'apt_dxb', 'apt_lhr', 'Emirates SkyCargo', 3.25, 0, 120, 45, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_002', 'apt_dxb', 'apt_lhr', 'British Airways World Cargo', 2.85, 45, 100, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 36, NOW()),
  ('rate_003', 'apt_dxb', 'apt_lhr', 'Lufthansa Cargo', 2.10, 100, 80, 35, 45, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'economy', 48, NOW()),
  -- DXB â†’ JFK
  ('rate_004', 'apt_dxb', 'apt_jfk', 'Emirates SkyCargo', 4.50, 0, 180, 55, 75, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_005', 'apt_dxb', 'apt_jfk', 'Qatar Airways Cargo', 3.90, 45, 160, 50, 70, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  ('rate_006', 'apt_dxb', 'apt_jfk', 'Turkish Cargo', 3.20, 100, 130, 45, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'economy', 42, NOW()),
  -- DXB â†’ SIN
  ('rate_007', 'apt_dxb', 'apt_sin', 'Emirates SkyCargo', 2.95, 0, 110, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 10, NOW()),
  ('rate_008', 'apt_dxb', 'apt_sin', 'Singapore Airlines Cargo', 2.60, 45, 95, 38, 50, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 24, NOW()),
  -- DXB â†’ FRA
  ('rate_009', 'apt_dxb', 'apt_fra', 'Emirates SkyCargo', 3.10, 0, 115, 42, 58, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_010', 'apt_dxb', 'apt_fra', 'Lufthansa Cargo', 2.75, 45, 100, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 30, NOW()),
  -- LHR â†’ JFK
  ('rate_011', 'apt_lhr', 'apt_jfk', 'British Airways World Cargo', 3.80, 0, 140, 48, 65, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 10, NOW()),
  ('rate_012', 'apt_lhr', 'apt_jfk', 'Air France Cargo', 3.20, 45, 120, 42, 58, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 24, NOW()),
  -- LHR â†’ DXB
  ('rate_013', 'apt_lhr', 'apt_dxb', 'Emirates SkyCargo', 3.15, 0, 118, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_014', 'apt_lhr', 'apt_dxb', 'British Airways World Cargo', 2.70, 45, 98, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  -- LHR â†’ HKG
  ('rate_015', 'apt_lhr', 'apt_hkg', 'Cathay Pacific Cargo', 4.20, 0, 165, 52, 72, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 16, NOW()),
  ('rate_016', 'apt_lhr', 'apt_hkg', 'British Airways World Cargo', 3.60, 100, 140, 46, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 32, NOW()),
  -- LHR â†’ SIN
  ('rate_017', 'apt_lhr', 'apt_sin', 'Singapore Airlines Cargo', 3.95, 0, 155, 50, 68, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_018', 'apt_lhr', 'apt_sin', 'British Airways World Cargo', 3.30, 45, 130, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 34, NOW()),
  -- JFK â†’ LHR
  ('rate_019', 'apt_jfk', 'apt_lhr', 'British Airways World Cargo', 3.70, 0, 138, 48, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 10, NOW()),
  ('rate_020', 'apt_jfk', 'apt_lhr', 'Air France Cargo', 3.15, 45, 115, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 26, NOW()),
  -- JFK â†’ FRA
  ('rate_021', 'apt_jfk', 'apt_fra', 'Lufthansa Cargo', 3.45, 0, 130, 45, 62, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_022', 'apt_jfk', 'apt_fra', 'Air France Cargo', 2.90, 45, 108, 40, 54, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  -- JFK â†’ NRT
  ('rate_023', 'apt_jfk', 'apt_nrt', 'Cathay Pacific Cargo', 4.80, 0, 190, 58, 78, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 20, NOW()),
  ('rate_024', 'apt_jfk', 'apt_nrt', 'Air France Cargo', 4.10, 100, 160, 50, 68, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 38, NOW()),
  -- SIN â†’ LHR
  ('rate_025', 'apt_sin', 'apt_lhr', 'Singapore Airlines Cargo', 3.85, 0, 150, 50, 66, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_026', 'apt_sin', 'apt_lhr', 'British Airways World Cargo', 3.25, 45, 125, 42, 58, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 34, NOW()),
  -- SIN â†’ HKG
  ('rate_027', 'apt_sin', 'apt_hkg', 'Singapore Airlines Cargo', 2.40, 0, 85, 35, 48, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 6, NOW()),
  ('rate_028', 'apt_sin', 'apt_hkg', 'Cathay Pacific Cargo', 2.10, 45, 72, 30, 42, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 16, NOW()),
  -- SIN â†’ SYD
  ('rate_029', 'apt_sin', 'apt_syd', 'Singapore Airlines Cargo', 3.50, 0, 135, 46, 62, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_030', 'apt_sin', 'apt_syd', 'Cathay Pacific Cargo', 2.95, 45, 112, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 26, NOW()),
  -- FRA â†’ JFK
  ('rate_031', 'apt_fra', 'apt_jfk', 'Lufthansa Cargo', 3.55, 0, 135, 46, 63, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_032', 'apt_fra', 'apt_jfk', 'Air France Cargo', 3.00, 45, 112, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 30, NOW()),
  -- FRA â†’ HKG
  ('rate_033', 'apt_fra', 'apt_hkg', 'Lufthansa Cargo', 4.10, 0, 162, 52, 70, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 16, NOW()),
  ('rate_034', 'apt_fra', 'apt_hkg', 'Cathay Pacific Cargo', 3.50, 100, 138, 46, 62, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 32, NOW()),
  -- FRA â†’ BOM
  ('rate_035', 'apt_fra', 'apt_bom', 'Lufthansa Cargo', 3.30, 0, 128, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_036', 'apt_fra', 'apt_bom', 'Turkish Cargo', 2.80, 45, 105, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  -- HKG â†’ LHR
  ('rate_037', 'apt_hkg', 'apt_lhr', 'Cathay Pacific Cargo', 4.15, 0, 162, 52, 70, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 16, NOW()),
  ('rate_038', 'apt_hkg', 'apt_lhr', 'British Airways World Cargo', 3.55, 45, 138, 46, 62, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 34, NOW()),
  -- HKG â†’ SIN
  ('rate_039', 'apt_hkg', 'apt_sin', 'Cathay Pacific Cargo', 2.35, 0, 82, 34, 46, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 6, NOW()),
  ('rate_040', 'apt_hkg', 'apt_sin', 'Singapore Airlines Cargo', 2.00, 45, 70, 30, 40, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 14, NOW()),
  -- HKG â†’ NRT
  ('rate_041', 'apt_hkg', 'apt_nrt', 'Cathay Pacific Cargo', 2.80, 0, 102, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 8, NOW()),
  ('rate_042', 'apt_hkg', 'apt_nrt', 'Air France Cargo', 2.40, 45, 88, 34, 46, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 18, NOW()),
  -- DOH â†’ LHR
  ('rate_043', 'apt_doh', 'apt_lhr', 'Qatar Airways Cargo', 3.30, 0, 125, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_044', 'apt_doh', 'apt_lhr', 'British Airways World Cargo', 2.80, 45, 105, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  -- DOH â†’ JFK
  ('rate_045', 'apt_doh', 'apt_jfk', 'Qatar Airways Cargo', 4.40, 0, 175, 54, 74, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_046', 'apt_doh', 'apt_jfk', 'Turkish Cargo', 3.80, 100, 148, 48, 66, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 32, NOW()),
  -- DOH â†’ BOM
  ('rate_047', 'apt_doh', 'apt_bom', 'Qatar Airways Cargo', 2.50, 0, 90, 36, 50, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 8, NOW()),
  ('rate_048', 'apt_doh', 'apt_bom', 'Emirates SkyCargo', 2.15, 45, 78, 32, 44, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 18, NOW()),
  -- IST â†’ DXB
  ('rate_049', 'apt_ist', 'apt_dxb', 'Turkish Cargo', 2.90, 0, 108, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 8, NOW()),
  ('rate_050', 'apt_ist', 'apt_dxb', 'Emirates SkyCargo', 2.55, 45, 92, 36, 48, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 20, NOW()),
  -- IST â†’ LHR
  ('rate_051', 'apt_ist', 'apt_lhr', 'Turkish Cargo', 3.00, 0, 112, 42, 56, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 8, NOW()),
  ('rate_052', 'apt_ist', 'apt_lhr', 'British Airways World Cargo', 2.60, 45, 95, 36, 50, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 22, NOW()),
  -- IST â†’ FRA
  ('rate_053', 'apt_ist', 'apt_fra', 'Turkish Cargo', 2.70, 0, 98, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 6, NOW()),
  ('rate_054', 'apt_ist', 'apt_fra', 'Lufthansa Cargo', 2.30, 45, 82, 34, 46, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 16, NOW()),
  -- CDG â†’ HKG
  ('rate_055', 'apt_cdg', 'apt_hkg', 'Air France Cargo', 4.30, 0, 170, 54, 72, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_056', 'apt_cdg', 'apt_hkg', 'Cathay Pacific Cargo', 3.70, 45, 145, 48, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 34, NOW()),
  -- CDG â†’ JFK
  ('rate_057', 'apt_cdg', 'apt_jfk', 'Air France Cargo', 3.60, 0, 138, 46, 63, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_058', 'apt_cdg', 'apt_jfk', 'British Airways World Cargo', 3.05, 45, 115, 40, 55, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 26, NOW()),
  -- CDG â†’ NRT
  ('rate_059', 'apt_cdg', 'apt_nrt', 'Air France Cargo', 4.60, 0, 185, 56, 76, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_060', 'apt_cdg', 'apt_nrt', 'Cathay Pacific Cargo', 3.95, 100, 155, 50, 68, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 36, NOW()),
  -- AMS â†’ JFK
  ('rate_061', 'apt_ams', 'apt_jfk', 'Air France Cargo', 3.50, 0, 132, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_062', 'apt_ams', 'apt_jfk', 'Lufthansa Cargo', 2.95, 45, 110, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 26, NOW()),
  -- AMS â†’ HKG
  ('rate_063', 'apt_ams', 'apt_hkg', 'Cathay Pacific Cargo', 4.25, 0, 168, 54, 72, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_064', 'apt_ams', 'apt_hkg', 'Lufthansa Cargo', 3.65, 100, 142, 46, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 34, NOW()),
  -- BOM â†’ LHR
  ('rate_065', 'apt_bom', 'apt_lhr', 'British Airways World Cargo', 3.40, 0, 130, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_066', 'apt_bom', 'apt_lhr', 'Emirates SkyCargo', 2.90, 45, 108, 38, 52, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 28, NOW()),
  -- Extra routes for variety
  ('rate_067', 'apt_pvg', 'apt_lhr', 'Cathay Pacific Cargo', 4.00, 0, 158, 50, 68, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_068', 'apt_pvg', 'apt_fra', 'Lufthansa Cargo', 3.45, 45, 132, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 30, NOW()),
  ('rate_069', 'apt_bkk', 'apt_lhr', 'Singapore Airlines Cargo', 3.80, 0, 148, 48, 66, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 18, NOW()),
  ('rate_070', 'apt_bkk', 'apt_nrt', 'Cathay Pacific Cargo', 2.60, 45, 95, 36, 50, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 12, NOW()),
  ('rate_071', 'apt_kul', 'apt_dxb', 'Emirates SkyCargo', 3.00, 0, 112, 40, 56, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_072', 'apt_kul', 'apt_sin', 'Singapore Airlines Cargo', 1.80, 0, 65, 28, 38, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 4, NOW()),
  ('rate_073', 'apt_jnb', 'apt_lhr', 'British Airways World Cargo', 4.10, 0, 160, 52, 70, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 16, NOW()),
  ('rate_074', 'apt_jnb', 'apt_dxb', 'Emirates SkyCargo', 3.60, 0, 140, 46, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 14, NOW()),
  ('rate_075', 'apt_gru', 'apt_jfk', 'Air France Cargo', 3.90, 0, 152, 50, 68, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_076', 'apt_gru', 'apt_fra', 'Lufthansa Cargo', 4.20, 0, 165, 54, 72, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 18, NOW()),
  ('rate_077', 'apt_syd', 'apt_sin', 'Singapore Airlines Cargo', 3.20, 0, 122, 42, 58, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_078', 'apt_syd', 'apt_hkg', 'Cathay Pacific Cargo', 3.50, 0, 135, 46, 62, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 14, NOW()),
  ('rate_079', 'apt_lax', 'apt_nrt', 'Cathay Pacific Cargo', 4.40, 0, 172, 54, 74, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 14, NOW()),
  ('rate_080', 'apt_lax', 'apt_hkg', 'Singapore Airlines Cargo', 4.60, 0, 180, 56, 76, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 20, NOW()),
  ('rate_081', 'apt_ord', 'apt_lhr', 'British Airways World Cargo', 3.65, 0, 140, 46, 64, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'express', 12, NOW()),
  ('rate_082', 'apt_ord', 'apt_fra', 'Lufthansa Cargo', 3.40, 0, 130, 44, 60, '2026-01-01 00:00:00', '2026-12-31 23:59:59', 'standard', 16, NOW())
ON CONFLICT DO NOTHING;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- COMPANY
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO companies (id, name, company_type, iata_code, country, credit_limit, credit_balance, updated_at) VALUES
  ('comp_gfs', 'Global Freight Solutions', 'freight_forwarder', 'GFS', 'UAE', 50000, 35000, NOW())
ON CONFLICT DO NOTHING;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- DEMO USER (password: Demo@12345678)
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO users (id, email, password_hash, full_name, phone, designation, role, company_id, email_verified, updated_at) VALUES
  ('user_demo', 'demo@cargoportal.com', '$2b$12$tTRk41JUMNqJJpxLbsng6egKI9C.hfzCKN7/T9Jf55XOHImb9R6rq', 'John Demo', '+971 50 123 4567', 'Operations Manager', 'admin', 'comp_gfs', NOW(), NOW())
ON CONFLICT (email) DO NOTHING;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- FLIGHTS (50 flights across major cargo routes)
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO flights (id, flight_number, carrier, origin_id, destination_id, departure_time, arrival_time, days_of_week, aircraft_type, capacity_kg, status, updated_at) VALUES
  -- DXB routes
  ('flt_001', 'EK 801', 'Emirates SkyCargo', 'apt_dxb', 'apt_lhr', '08:30', '12:45', '{1,2,3,4,5,6,7}', 'B777-F', 100000, 'active', NOW()),
  ('flt_002', 'EK 803', 'Emirates SkyCargo', 'apt_dxb', 'apt_lhr', '22:15', '02:30', '{1,3,5,7}', 'B777-200F', 95000, 'active', NOW()),
  ('flt_003', 'BA 108', 'British Airways World Cargo', 'apt_dxb', 'apt_lhr', '14:00', '18:20', '{2,4,6}', 'B787-9', 45000, 'active', NOW()),
  ('flt_004', 'EK 201', 'Emirates SkyCargo', 'apt_dxb', 'apt_jfk', '09:15', '14:30', '{1,2,3,4,5,6,7}', 'A380', 80000, 'active', NOW()),
  ('flt_005', 'QR 701', 'Qatar Airways Cargo', 'apt_dxb', 'apt_jfk', '02:00', '08:45', '{1,3,5}', 'B777-F', 90000, 'active', NOW()),
  ('flt_006', 'TK 758', 'Turkish Cargo', 'apt_dxb', 'apt_jfk', '16:30', '22:00', '{2,4,6,7}', 'A330-200F', 65000, 'active', NOW()),
  ('flt_007', 'EK 500', 'Emirates SkyCargo', 'apt_dxb', 'apt_sin', '03:45', '14:30', '{1,2,3,4,5,6,7}', 'B777-300ER', 50000, 'active', NOW()),
  ('flt_008', 'SQ 495', 'Singapore Airlines Cargo', 'apt_dxb', 'apt_sin', '21:00', '08:15', '{1,3,5,7}', 'B747-400F', 110000, 'active', NOW()),
  ('flt_009', 'EK 045', 'Emirates SkyCargo', 'apt_dxb', 'apt_fra', '10:00', '14:15', '{1,2,3,4,5,6}', 'B777-F', 100000, 'active', NOW()),
  ('flt_010', 'LH 631', 'Lufthansa Cargo', 'apt_dxb', 'apt_fra', '19:45', '23:55', '{2,4,6}', 'A321F', 28000, 'active', NOW()),
  ('flt_011', 'EK 384', 'Emirates SkyCargo', 'apt_dxb', 'apt_hkg', '04:00', '15:15', '{1,2,3,4,5,6,7}', 'B777-300ER', 55000, 'active', NOW()),
  ('flt_012', 'EK 420', 'Emirates SkyCargo', 'apt_dxb', 'apt_bom', '03:05', '07:50', '{1,2,3,4,5,6,7}', 'B777-300ER', 48000, 'active', NOW()),
  ('flt_013', 'EK 318', 'Emirates SkyCargo', 'apt_dxb', 'apt_nrt', '22:30', '12:40', '{1,3,5,7}', 'A380', 75000, 'active', NOW()),
  ('flt_014', 'EK 077', 'Emirates SkyCargo', 'apt_dxb', 'apt_cdg', '07:35', '12:00', '{1,2,3,4,5}', 'B777-200LR', 45000, 'active', NOW()),
  ('flt_015', 'EK 148', 'Emirates SkyCargo', 'apt_dxb', 'apt_ams', '08:10', '12:40', '{1,2,3,4,5,6}', 'B777-300ER', 50000, 'active', NOW()),
  ('flt_016', 'QR 916', 'Qatar Airways Cargo', 'apt_dxb', 'apt_doh', '06:00', '06:45', '{1,2,3,4,5,6,7}', 'A320', 15000, 'active', NOW()),
  -- LHR routes
  ('flt_017', 'BA 117', 'British Airways World Cargo', 'apt_lhr', 'apt_jfk', '08:00', '11:00', '{1,2,3,4,5,6,7}', 'A380', 45000, 'active', NOW()),
  ('flt_018', 'VS 003', 'Virgin Atlantic Cargo', 'apt_lhr', 'apt_jfk', '12:30', '15:25', '{1,2,3,4,5,6}', 'A350-1000', 40000, 'active', NOW()),
  ('flt_019', 'BA 015', 'British Airways World Cargo', 'apt_lhr', 'apt_sin', '21:45', '17:30', '{1,3,5}', 'B787-9', 42000, 'active', NOW()),
  ('flt_020', 'EK 002', 'Emirates SkyCargo', 'apt_lhr', 'apt_dxb', '21:20', '07:10', '{1,2,3,4,5,6,7}', 'A380', 80000, 'active', NOW()),
  ('flt_021', 'LH 925', 'Lufthansa Cargo', 'apt_lhr', 'apt_fra', '06:30', '09:10', '{1,2,3,4,5}', 'A321neo', 25000, 'active', NOW()),
  -- JFK routes
  ('flt_022', 'EK 202', 'Emirates SkyCargo', 'apt_jfk', 'apt_dxb', '22:30', '18:50', '{1,2,3,4,5,6,7}', 'A380', 80000, 'active', NOW()),
  ('flt_023', 'BA 178', 'British Airways World Cargo', 'apt_jfk', 'apt_lhr', '19:00', '07:15', '{1,2,3,4,5,6,7}', 'B787-10', 44000, 'active', NOW()),
  ('flt_024', 'AA 100', 'American Airlines Cargo', 'apt_jfk', 'apt_lhr', '22:00', '10:10', '{1,2,3,4,5}', 'B777-300ER', 50000, 'active', NOW()),
  ('flt_025', 'LH 8401', 'Lufthansa Cargo', 'apt_jfk', 'apt_fra', '17:00', '06:30', '{2,4,6}', 'B777-F', 110000, 'active', NOW()),
  -- SIN routes
  ('flt_026', 'SQ 322', 'Singapore Airlines Cargo', 'apt_sin', 'apt_lhr', '23:30', '05:30', '{1,2,3,4,5,6,7}', 'A350-900', 60000, 'active', NOW()),
  ('flt_027', 'SQ 026', 'Singapore Airlines Cargo', 'apt_sin', 'apt_fra', '01:30', '07:20', '{1,3,5,7}', 'A350-900ULR', 55000, 'active', NOW()),
  ('flt_028', 'CX 714', 'Cathay Pacific Cargo', 'apt_sin', 'apt_hkg', '08:00', '11:55', '{1,2,3,4,5,6,7}', 'A350-900', 48000, 'active', NOW()),
  ('flt_029', 'SQ 001', 'Singapore Airlines Cargo', 'apt_sin', 'apt_nrt', '09:00', '17:10', '{1,2,3,4,5,6}', 'B787-10', 42000, 'active', NOW()),
  -- FRA routes
  ('flt_030', 'LH 400', 'Lufthansa Cargo', 'apt_fra', 'apt_jfk', '10:00', '12:45', '{1,2,3,4,5,6,7}', 'B777-F', 110000, 'active', NOW()),
  ('flt_031', 'LH 630', 'Lufthansa Cargo', 'apt_fra', 'apt_dxb', '22:10', '06:15', '{1,3,5}', 'A321F', 28000, 'active', NOW()),
  ('flt_032', 'LH 710', 'Lufthansa Cargo', 'apt_fra', 'apt_nrt', '13:35', '08:05', '{2,4,6}', 'B777-F', 110000, 'active', NOW()),
  ('flt_033', 'LH 796', 'Lufthansa Cargo', 'apt_fra', 'apt_pvg', '17:20', '10:05', '{1,3,5,7}', 'B777-F', 110000, 'active', NOW()),
  -- HKG routes
  ('flt_034', 'CX 270', 'Cathay Pacific Cargo', 'apt_hkg', 'apt_lhr', '00:05', '05:45', '{1,2,3,4,5,6,7}', 'B747-8F', 120000, 'active', NOW()),
  ('flt_035', 'CX 880', 'Cathay Pacific Cargo', 'apt_hkg', 'apt_lax', '18:30', '14:55', '{1,3,5}', 'B747-8F', 120000, 'active', NOW()),
  ('flt_036', 'CX 636', 'Cathay Pacific Cargo', 'apt_hkg', 'apt_bom', '11:00', '14:30', '{2,4,6}', 'A350-900', 48000, 'active', NOW()),
  -- DOH routes
  ('flt_037', 'QR 001', 'Qatar Airways Cargo', 'apt_doh', 'apt_lhr', '07:00', '11:30', '{1,2,3,4,5,6,7}', 'B777-F', 90000, 'active', NOW()),
  ('flt_038', 'QR 702', 'Qatar Airways Cargo', 'apt_doh', 'apt_jfk', '08:30', '14:55', '{1,2,3,5,7}', 'B777-300ER', 55000, 'active', NOW()),
  ('flt_039', 'QR 844', 'Qatar Airways Cargo', 'apt_doh', 'apt_hkg', '02:15', '15:45', '{1,3,5,7}', 'B777-F', 90000, 'active', NOW()),
  -- IST routes
  ('flt_040', 'TK 1590', 'Turkish Cargo', 'apt_ist', 'apt_dxb', '14:00', '19:30', '{1,2,3,4,5,6,7}', 'A330-200F', 70000, 'active', NOW()),
  ('flt_041', 'TK 1', 'Turkish Cargo', 'apt_ist', 'apt_jfk', '19:30', '23:15', '{1,2,3,4,5}', 'B777-300ER', 55000, 'active', NOW()),
  ('flt_042', 'TK 6100', 'Turkish Cargo', 'apt_ist', 'apt_fra', '07:00', '09:20', '{1,2,3,4,5,6}', 'A321F', 28000, 'active', NOW()),
  -- CDG routes
  ('flt_043', 'AF 6742', 'Air France Cargo', 'apt_cdg', 'apt_hkg', '22:00', '16:30', '{1,3,5}', 'B777-F', 100000, 'active', NOW()),
  ('flt_044', 'AF 006', 'Air France Cargo', 'apt_cdg', 'apt_jfk', '10:25', '12:40', '{1,2,3,4,5,6}', 'A350-900', 48000, 'active', NOW()),
  -- BOM routes
  ('flt_045', 'AI 130', 'Air India Cargo', 'apt_bom', 'apt_lhr', '02:15', '07:00', '{1,2,3,4,5,6,7}', 'B787-9', 44000, 'active', NOW()),
  ('flt_046', 'EK 501', 'Emirates SkyCargo', 'apt_bom', 'apt_dxb', '04:30', '06:30', '{1,2,3,4,5,6,7}', 'B777-300ER', 50000, 'active', NOW()),
  -- ORD routes
  ('flt_047', 'AA 80', 'American Airlines Cargo', 'apt_ord', 'apt_lhr', '17:30', '07:15', '{1,2,3,4,5}', 'B787-9', 44000, 'active', NOW()),
  ('flt_048', 'LH 431', 'Lufthansa Cargo', 'apt_ord', 'apt_fra', '20:15', '11:50', '{1,3,5}', 'A340-300', 40000, 'active', NOW()),
  -- LAX routes
  ('flt_049', 'SQ 037', 'Singapore Airlines Cargo', 'apt_lax', 'apt_sin', '23:30', '06:30', '{2,4,6}', 'A350-900ULR', 55000, 'active', NOW()),
  ('flt_050', 'EK 216', 'Emirates SkyCargo', 'apt_lax', 'apt_dxb', '16:25', '19:15', '{1,3,5,7}', 'A380', 80000, 'active', NOW())
ON CONFLICT DO NOTHING;

-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
-- SAMPLE BOOKINGS (3 bookings in different statuses)
-- â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
INSERT INTO bookings (id, booking_ref, awb_number, user_id, company_id, origin_id, destination_id, shipment_type, service_type, commodity_description, shipper_name, shipper_email, consignee_name, consignee_email, total_pieces, total_gross_weight, chargeable_weight, rate_per_kg, freight_charge, fuel_surcharge, security_surcharge, handling_fee, total_amount, status, payment_status, payment_method, requested_date, updated_at) VALUES
  ('bk_001', 'CP-260224-00142', '176-48291053', 'user_demo', 'comp_gfs', 'apt_dxb', 'apt_lhr', 'general', 'express', 'Electronics - Mobile Phones', 'TechCo Electronics LLC', 'ops@techcoelec.com', 'UK Electronics Ltd', 'imports@ukelectronics.co.uk', 15, 750, 750, 3.25, 2437.50, 120, 45, 60, 2662.50, 'confirmed', 'paid', 'credit_card', NOW(), NOW()),
  ('bk_002', 'CP-260224-00287', '607-73519284', 'user_demo', 'comp_gfs', 'apt_dxb', 'apt_jfk', 'perishable', 'express', 'Fresh Flowers - Roses & Lilies', 'Desert Bloom Exports', 'export@desertbloom.ae', 'NYC Florals Inc', 'receiving@nycflorals.com', 40, 1200, 1200, 4.50, 5400.00, 180, 55, 75, 5710.00, 'in_transit', 'paid', 'credit_card', NOW() - INTERVAL '2 days', NOW()),
  ('bk_003', 'CP-260224-00431', '618-20547198', 'user_demo', 'comp_gfs', 'apt_sin', 'apt_lhr', 'general', 'standard', 'Textile Materials - Cotton Fabric', 'Asia Textiles Pte Ltd', 'logistics@asiatextiles.sg', 'British Fabric Co', 'warehouse@britfabric.co.uk', 8, 450, 450, 2.80, 1260.00, 125, 42, 58, 1485.00, 'delivered', 'paid', 'bank_transfer', NOW() - INTERVAL '7 days', NOW())
ON CONFLICT DO NOTHING;

COMMIT;

-- Summary
DO $$
BEGIN
  RAISE NOTICE '';
  RAISE NOTICE 'âœ… CargoPortal Seeding Complete!';
  RAISE NOTICE '';
  RAISE NOTICE '  Airports: 20';
  RAISE NOTICE '  Rates:    82';
  RAISE NOTICE '  Company:  1 (Global Freight Solutions)';
  RAISE NOTICE '  User:     1 (demo@cargoportal.com)';
  RAISE NOTICE '  Bookings: 3';
  RAISE NOTICE '';
  RAISE NOTICE '  Demo Login:';
  RAISE NOTICE '    Email:    demo@cargoportal.com';
  RAISE NOTICE '    Password: Demo@12345678';
  RAISE NOTICE '';
END $$;

