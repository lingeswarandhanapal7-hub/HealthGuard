-- ============================================================
-- Smart Community Health Monitoring System - Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS health_monitoring;
USE health_monitoring;

-- Users table (Admin & Health Workers)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'health_worker') NOT NULL DEFAULT 'health_worker',
    email VARCHAR(100),
    phone VARCHAR(15),
    assigned_village VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Patients table
CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender ENUM('Male', 'Female', 'Other') NOT NULL,
    village_name VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    water_source ENUM('River', 'Well', 'Hand Pump', 'Borewell') NOT NULL,
    
    -- Symptoms (stored as booleans)
    symptom_fever BOOLEAN DEFAULT FALSE,
    symptom_diarrhea BOOLEAN DEFAULT FALSE,
    symptom_vomiting BOOLEAN DEFAULT FALSE,
    symptom_headache BOOLEAN DEFAULT FALSE,
    symptom_abdominal_pain BOOLEAN DEFAULT FALSE,
    symptom_bloody_diarrhea BOOLEAN DEFAULT FALSE,
    symptom_jaundice BOOLEAN DEFAULT FALSE,
    
    -- Prediction results
    predicted_disease VARCHAR(50),
    risk_level ENUM('Low', 'Moderate', 'High') DEFAULT 'Low',
    outbreak_risk_score FLOAT DEFAULT 0.0,
    
    -- Metadata
    reported_by INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (reported_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_village (village_name),
    INDEX idx_disease (predicted_disease),
    INDEX idx_created (created_at)
);

-- Water Quality table
CREATE TABLE IF NOT EXISTS water_quality (
    id INT AUTO_INCREMENT PRIMARY KEY,
    village_name VARCHAR(100) NOT NULL,
    water_source ENUM('River', 'Well', 'Hand Pump', 'Borewell') NOT NULL,
    ph_level FLOAT NOT NULL,
    turbidity FLOAT NOT NULL,          -- NTU
    temperature FLOAT NOT NULL,        -- Celsius
    is_safe BOOLEAN DEFAULT TRUE,
    alert_message TEXT,
    recorded_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (recorded_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_village_water (village_name),
    INDEX idx_created_water (created_at)
);

-- Alerts table
CREATE TABLE IF NOT EXISTS alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alert_type ENUM('high_risk_village', 'water_unsafe', 'outbreak_warning') NOT NULL,
    village_name VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    severity ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'warning',
    is_resolved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    
    INDEX idx_alert_type (alert_type),
    INDEX idx_severity (severity)
);

-- ML Model Training Data / Outbreak History
CREATE TABLE IF NOT EXISTS outbreak_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    village_name VARCHAR(100) NOT NULL,
    disease VARCHAR(50) NOT NULL,
    case_count INT NOT NULL,
    month INT NOT NULL,
    year INT NOT NULL,
    water_source VARCHAR(50),
    avg_ph FLOAT,
    avg_turbidity FLOAT,
    risk_level ENUM('Low', 'Moderate', 'High') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
