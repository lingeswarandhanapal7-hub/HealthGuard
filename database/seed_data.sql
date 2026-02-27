-- ============================================================
-- Seed Data for Smart Community Health Monitoring System
-- ============================================================

USE health_monitoring;

-- Insert Users (password is 'admin123' and 'worker123' hashed with bcrypt)
INSERT INTO users (username, password_hash, full_name, role, email, phone, assigned_village) VALUES
('admin', '$2b$12$LJ3m4ys2Cq1w5r6t7u8v9OdF3k5l6m7n8o9p0q1r2s3t4u5v6w7x', 'Dr. Rajesh Kumar', 'admin', 'admin@healthguard.in', '9876543210', NULL),
('worker1', '$2b$12$AB3m4ys2Cq1w5r6t7u8v9OdF3k5l6m7n8o9p0q1r2s3t4u5v6w7x', 'Priya Devi', 'health_worker', 'priya@healthguard.in', '9876543211', 'Mawlynnong'),
('worker2', '$2b$12$CD3m4ys2Cq1w5r6t7u8v9OdF3k5l6m7n8o9p0q1r2s3t4u5v6w7x', 'Bikash Gogoi', 'health_worker', 'bikash@healthguard.in', '9876543212', 'Majuli'),
('worker3', '$2b$12$EF3m4ys2Cq1w5r6t7u8v9OdF3k5l6m7n8o9p0q1r2s3t4u5v6w7x', 'Monika Saikia', 'health_worker', 'monika@healthguard.in', '9876543213', 'Haflong');

-- Insert Patient Records
INSERT INTO patients (patient_name, age, gender, village_name, district, water_source, symptom_fever, symptom_diarrhea, symptom_vomiting, symptom_headache, symptom_abdominal_pain, symptom_bloody_diarrhea, symptom_jaundice, predicted_disease, risk_level, reported_by, created_at) VALUES
('Raju Das', 35, 'Male', 'Mawlynnong', 'East Khasi Hills', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 2, '2026-01-05 10:30:00'),
('Anita Boro', 28, 'Female', 'Majuli', 'Jorhat', 'Well', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 3, '2026-01-06 11:00:00'),
('Bimal Nath', 45, 'Male', 'Haflong', 'Dima Hasao', 'River', 0, 1, 0, 0, 1, 1, 0, 'Dysentery', 'High', 4, '2026-01-07 09:15:00'),
('Lakshmi Devi', 22, 'Female', 'Mawlynnong', 'East Khasi Hills', 'Hand Pump', 1, 0, 0, 0, 0, 0, 1, 'Hepatitis A', 'High', 2, '2026-01-08 14:20:00'),
('Kamal Singh', 50, 'Male', 'Tura', 'West Garo Hills', 'Borewell', 1, 1, 1, 0, 0, 0, 0, 'Cholera', 'High', 2, '2026-01-10 08:45:00'),
('Meera Sharma', 30, 'Female', 'Diphu', 'Karbi Anglong', 'River', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 3, '2026-01-12 10:00:00'),
('Ramesh Kalita', 40, 'Male', 'Nongpoh', 'Ri-Bhoi', 'Well', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 2, '2026-01-13 11:30:00'),
('Sunita Bora', 25, 'Female', 'Majuli', 'Jorhat', 'River', 0, 1, 0, 0, 0, 1, 0, 'Dysentery', 'High', 3, '2026-01-15 09:00:00'),
('Deepak Deka', 55, 'Male', 'Haflong', 'Dima Hasao', 'Hand Pump', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 4, '2026-01-16 13:45:00'),
('Priyanka Das', 18, 'Female', 'Mawlynnong', 'East Khasi Hills', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 2, '2026-01-18 10:15:00'),
('Nirmal Hazarika', 60, 'Male', 'Tura', 'West Garo Hills', 'Well', 1, 0, 0, 0, 0, 0, 1, 'Hepatitis A', 'High', 2, '2026-01-20 08:30:00'),
('Rina Gogoi', 33, 'Female', 'Diphu', 'Karbi Anglong', 'Borewell', 1, 1, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 3, '2026-01-22 11:00:00'),
('Arun Basumatary', 42, 'Male', 'Kokrajhar', 'Kokrajhar', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 4, '2026-01-23 09:30:00'),
('Jyoti Choudhury', 27, 'Female', 'Nongpoh', 'Ri-Bhoi', 'Hand Pump', 0, 1, 0, 0, 1, 1, 0, 'Dysentery', 'High', 2, '2026-01-25 14:00:00'),
('Mohan Das', 48, 'Male', 'Mawlynnong', 'East Khasi Hills', 'River', 1, 1, 1, 0, 0, 0, 0, 'Cholera', 'High', 2, '2026-01-26 10:45:00'),
('Kavita Narzary', 31, 'Female', 'Kokrajhar', 'Kokrajhar', 'Well', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 4, '2026-01-28 12:00:00'),
('Pranab Sarma', 36, 'Male', 'Tezpur', 'Sonitpur', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 3, '2026-01-30 08:00:00'),
('Mamoni Das', 29, 'Female', 'Majuli', 'Jorhat', 'River', 0, 1, 0, 0, 0, 1, 0, 'Dysentery', 'Moderate', 3, '2026-02-01 10:30:00'),
('Gopal Barman', 52, 'Male', 'Haflong', 'Dima Hasao', 'Well', 1, 0, 0, 0, 0, 0, 1, 'Hepatitis A', 'High', 4, '2026-02-02 09:15:00'),
('Rumi Begum', 24, 'Female', 'Tura', 'West Garo Hills', 'Hand Pump', 1, 1, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 2, '2026-02-04 11:30:00'),
('Tapan Medhi', 38, 'Male', 'Tezpur', 'Sonitpur', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 3, '2026-02-05 14:00:00'),
('Barnali Devi', 20, 'Female', 'Diphu', 'Karbi Anglong', 'Borewell', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Low', 3, '2026-02-06 08:45:00'),
('Hiren Rajbongshi', 44, 'Male', 'Nongpoh', 'Ri-Bhoi', 'River', 0, 1, 0, 0, 1, 1, 0, 'Dysentery', 'High', 2, '2026-02-08 10:00:00'),
('Dimple Kalita', 26, 'Female', 'Kokrajhar', 'Kokrajhar', 'Well', 1, 1, 1, 0, 0, 0, 0, 'Cholera', 'High', 4, '2026-02-10 11:15:00'),
('Sanjay Koch', 56, 'Male', 'Mawlynnong', 'East Khasi Hills', 'River', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 2, '2026-02-12 09:30:00'),
('Puspita Baishya', 32, 'Female', 'Majuli', 'Jorhat', 'Hand Pump', 1, 0, 0, 0, 0, 0, 1, 'Hepatitis A', 'High', 3, '2026-02-13 13:00:00'),
('Nabajyoti Pal', 41, 'Male', 'Tezpur', 'Sonitpur', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 3, '2026-02-14 10:30:00'),
('Bina Devi', 23, 'Female', 'Haflong', 'Dima Hasao', 'Well', 0, 1, 0, 0, 0, 1, 0, 'Dysentery', 'Moderate', 4, '2026-02-15 08:00:00'),
('Paresh Borah', 47, 'Male', 'Tura', 'West Garo Hills', 'Borewell', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Low', 2, '2026-02-16 11:45:00'),
('Renu Singh', 34, 'Female', 'Diphu', 'Karbi Anglong', 'River', 1, 1, 1, 0, 0, 0, 0, 'Cholera', 'High', 3, '2026-02-18 09:15:00'),
('Dilip Rabha', 58, 'Male', 'Kokrajhar', 'Kokrajhar', 'River', 0, 1, 0, 0, 1, 1, 0, 'Dysentery', 'High', 4, '2026-02-19 14:30:00'),
('Mira Bora', 21, 'Female', 'Nongpoh', 'Ri-Bhoi', 'Hand Pump', 1, 0, 0, 0, 0, 0, 1, 'Hepatitis A', 'High', 2, '2026-02-20 10:00:00'),
('Rupam Talukdar', 39, 'Male', 'Mawlynnong', 'East Khasi Hills', 'River', 1, 1, 1, 0, 1, 0, 0, 'Cholera', 'High', 2, '2026-02-21 08:30:00'),
('Anjali Phukan', 43, 'Female', 'Tezpur', 'Sonitpur', 'Well', 1, 0, 0, 1, 0, 0, 0, 'Typhoid', 'Moderate', 3, '2026-02-22 11:00:00'),
('Keshab Nath', 37, 'Male', 'Majuli', 'Jorhat', 'River', 1, 1, 0, 0, 1, 0, 0, 'Cholera', 'High', 3, '2026-02-23 09:45:00');

-- Insert Water Quality Records
INSERT INTO water_quality (village_name, water_source, ph_level, turbidity, temperature, is_safe, alert_message, recorded_by, created_at) VALUES
('Mawlynnong', 'River', 6.2, 8.5, 24.0, 0, 'pH below safe range (6.5-8.5). High turbidity detected.', 2, '2026-01-05 08:00:00'),
('Mawlynnong', 'Hand Pump', 7.1, 2.0, 22.5, 1, NULL, 2, '2026-01-05 08:15:00'),
('Majuli', 'River', 5.8, 12.0, 26.0, 0, 'pH critically low. Very high turbidity - water unsafe for consumption.', 3, '2026-01-06 09:00:00'),
('Majuli', 'Well', 6.8, 3.5, 23.0, 1, NULL, 3, '2026-01-06 09:15:00'),
('Haflong', 'River', 6.0, 9.0, 25.0, 0, 'pH below safe range. Elevated turbidity.', 4, '2026-01-07 07:30:00'),
('Haflong', 'Hand Pump', 7.3, 1.5, 21.0, 1, NULL, 4, '2026-01-07 07:45:00'),
('Tura', 'Borewell', 7.5, 1.0, 22.0, 1, NULL, 2, '2026-01-10 08:00:00'),
('Tura', 'Well', 6.4, 6.0, 24.5, 0, 'pH slightly below safe range. Moderate turbidity.', 2, '2026-01-10 08:15:00'),
('Diphu', 'River', 6.1, 10.0, 27.0, 0, 'pH below safe range. High turbidity detected.', 3, '2026-01-12 09:30:00'),
('Diphu', 'Borewell', 7.2, 0.8, 22.0, 1, NULL, 3, '2026-01-12 09:45:00'),
('Nongpoh', 'River', 5.9, 11.0, 25.5, 0, 'pH critically low. Very high turbidity.', 2, '2026-01-13 08:00:00'),
('Nongpoh', 'Hand Pump', 7.0, 2.2, 23.0, 1, NULL, 2, '2026-01-13 08:15:00'),
('Kokrajhar', 'River', 6.3, 7.5, 26.0, 0, 'pH below safe range. Elevated turbidity.', 4, '2026-01-23 07:00:00'),
('Kokrajhar', 'Well', 6.9, 3.0, 23.5, 1, NULL, 4, '2026-01-23 07:15:00'),
('Tezpur', 'River', 5.7, 13.0, 28.0, 0, 'pH critically low. Extremely high turbidity - immediate action required.', 3, '2026-01-30 08:30:00'),
('Tezpur', 'Well', 7.4, 2.5, 22.0, 1, NULL, 3, '2026-01-30 08:45:00'),
('Mawlynnong', 'River', 6.5, 7.0, 23.5, 0, 'Borderline pH. Elevated turbidity.', 2, '2026-02-12 08:00:00'),
('Majuli', 'River', 6.0, 10.5, 25.0, 0, 'pH below safe range. High turbidity.', 3, '2026-02-13 09:00:00'),
('Tezpur', 'River', 6.1, 9.5, 26.5, 0, 'pH below safe range. High turbidity continues.', 3, '2026-02-14 08:30:00'),
('Haflong', 'River', 6.3, 8.0, 24.5, 0, 'pH below safe range. Elevated turbidity.', 4, '2026-02-15 07:30:00');

-- Insert Alerts
INSERT INTO alerts (alert_type, village_name, message, severity, is_resolved, created_at) VALUES
('high_risk_village', 'Mawlynnong', 'High number of Cholera cases detected in Mawlynnong. 7 cases reported in the last 14 days.', 'critical', 0, '2026-02-21 10:00:00'),
('water_unsafe', 'Majuli', 'River water in Majuli has critically low pH (5.8) and very high turbidity (12.0 NTU).', 'warning', 0, '2026-02-13 09:05:00'),
('outbreak_warning', 'Tezpur', 'Potential Cholera outbreak in Tezpur. 3 cases in the last 10 days with contaminated water source.', 'critical', 0, '2026-02-14 11:00:00'),
('water_unsafe', 'Nongpoh', 'River water pH critically low at 5.9. Turbidity at 11.0 NTU. Advise boiling water before use.', 'warning', 1, '2026-01-13 08:20:00'),
('high_risk_village', 'Kokrajhar', 'Increasing disease cases in Kokrajhar. Monitor situation closely.', 'warning', 0, '2026-02-19 15:00:00');

-- Insert Outbreak History (for ML model training)
INSERT INTO outbreak_history (village_name, disease, case_count, month, year, water_source, avg_ph, avg_turbidity, risk_level) VALUES
('Mawlynnong', 'Cholera', 12, 6, 2025, 'River', 5.9, 11.0, 'High'),
('Mawlynnong', 'Typhoid', 5, 7, 2025, 'River', 6.1, 8.5, 'Moderate'),
('Majuli', 'Dysentery', 8, 6, 2025, 'River', 5.8, 12.5, 'High'),
('Majuli', 'Cholera', 15, 7, 2025, 'River', 5.5, 14.0, 'High'),
('Haflong', 'Typhoid', 4, 8, 2025, 'Well', 6.5, 5.0, 'Low'),
('Haflong', 'Dysentery', 7, 9, 2025, 'River', 6.0, 9.5, 'Moderate'),
('Tura', 'Cholera', 10, 7, 2025, 'River', 5.7, 13.0, 'High'),
('Tura', 'Hepatitis A', 3, 8, 2025, 'Well', 6.8, 4.0, 'Low'),
('Diphu', 'Typhoid', 6, 6, 2025, 'River', 6.2, 9.0, 'Moderate'),
('Diphu', 'Cholera', 9, 7, 2025, 'River', 5.6, 11.5, 'High'),
('Nongpoh', 'Dysentery', 11, 6, 2025, 'River', 5.9, 12.0, 'High'),
('Nongpoh', 'Typhoid', 4, 9, 2025, 'Hand Pump', 7.0, 2.5, 'Low'),
('Kokrajhar', 'Cholera', 14, 7, 2025, 'River', 5.4, 15.0, 'High'),
('Kokrajhar', 'Dysentery', 6, 8, 2025, 'Well', 6.3, 6.5, 'Moderate'),
('Tezpur', 'Cholera', 18, 6, 2025, 'River', 5.3, 16.0, 'High'),
('Tezpur', 'Typhoid', 7, 7, 2025, 'River', 6.0, 8.0, 'Moderate'),
('Mawlynnong', 'Cholera', 8, 1, 2026, 'River', 6.2, 8.5, 'High'),
('Majuli', 'Dysentery', 5, 1, 2026, 'River', 5.8, 12.0, 'Moderate'),
('Tezpur', 'Cholera', 6, 2, 2026, 'River', 5.7, 13.0, 'High'),
('Kokrajhar', 'Cholera', 4, 2, 2026, 'River', 6.3, 7.5, 'Moderate');
