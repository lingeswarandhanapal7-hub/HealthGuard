// ============================================================
// Mock Data for HealthGuard NE - Frontend Demo Mode
// ============================================================

// ---- Users ----
export const mockUsers = [
    { id: 1, username: 'admin', password: 'admin123', full_name: 'Dr. Rajesh Kumar', role: 'admin', email: 'admin@healthguard.in' },
    { id: 2, username: 'worker1', password: 'worker123', full_name: 'Priya Devi', role: 'health_worker', email: 'priya@healthguard.in', assigned_village: 'Mawlynnong' },
    { id: 3, username: 'worker2', password: 'worker123', full_name: 'Bikash Gogoi', role: 'health_worker', email: 'bikash@healthguard.in', assigned_village: 'Majuli' },
];

// ---- Villages ----
export const villages = [
    'Mawlynnong', 'Majuli', 'Haflong', 'Tura', 'Diphu', 'Nongpoh', 'Kokrajhar', 'Tezpur'
];

export const districts = {
    'Mawlynnong': 'East Khasi Hills',
    'Majuli': 'Jorhat',
    'Haflong': 'Dima Hasao',
    'Tura': 'West Garo Hills',
    'Diphu': 'Karbi Anglong',
    'Nongpoh': 'Ri-Bhoi',
    'Kokrajhar': 'Kokrajhar',
    'Tezpur': 'Sonitpur',
};

export const waterSources = ['River', 'Well', 'Hand Pump', 'Borewell'];

export const symptomsList = [
    { key: 'fever', label: 'Fever' },
    { key: 'diarrhea', label: 'Diarrhea' },
    { key: 'vomiting', label: 'Vomiting' },
    { key: 'headache', label: 'Headache' },
    { key: 'abdominal_pain', label: 'Abdominal Pain' },
    { key: 'bloody_diarrhea', label: 'Bloody Diarrhea' },
    { key: 'jaundice', label: 'Jaundice' },
];

// ---- Disease Prediction Engine (Rule-Based) ----
export function predictDisease(symptoms, waterSource) {
    const { fever, diarrhea, vomiting, headache, abdominal_pain, bloody_diarrhea, jaundice } = symptoms;
    const contaminatedWater = waterSource === 'River' || waterSource === 'Well';

    // Rule-based prediction
    if (fever && jaundice) return { disease: 'Hepatitis A', confidence: 92, risk: 'High' };
    if (bloody_diarrhea) return { disease: 'Dysentery', confidence: 88, risk: 'High' };
    if (fever && diarrhea && vomiting) return { disease: 'Cholera', confidence: 95, risk: 'High' };
    if (fever && headache && contaminatedWater) return { disease: 'Typhoid', confidence: 85, risk: 'Moderate' };
    if (fever && diarrhea) return { disease: 'Cholera', confidence: 75, risk: 'Moderate' };
    if (fever && headache) return { disease: 'Typhoid', confidence: 70, risk: 'Moderate' };
    if (diarrhea && abdominal_pain) return { disease: 'Dysentery', confidence: 65, risk: 'Moderate' };
    if (diarrhea) return { disease: 'Cholera', confidence: 50, risk: 'Low' };
    if (fever) return { disease: 'Typhoid', confidence: 40, risk: 'Low' };

    return { disease: 'Unknown', confidence: 0, risk: 'Low' };
}

// ---- Patients ----
export const mockPatients = [
    { id: 1, patient_name: 'Raju Das', age: 35, gender: 'Male', village_name: 'Mawlynnong', district: 'East Khasi Hills', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-05' },
    { id: 2, patient_name: 'Anita Boro', age: 28, gender: 'Female', village_name: 'Majuli', district: 'Jorhat', water_source: 'Well', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: true, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Typhoid', risk_level: 'Moderate', created_at: '2026-01-06' },
    { id: 3, patient_name: 'Bimal Nath', age: 45, gender: 'Male', village_name: 'Haflong', district: 'Dima Hasao', water_source: 'River', symptoms: { fever: false, diarrhea: true, vomiting: false, headache: false, abdominal_pain: true, bloody_diarrhea: true, jaundice: false }, predicted_disease: 'Dysentery', risk_level: 'High', created_at: '2026-01-07' },
    { id: 4, patient_name: 'Lakshmi Devi', age: 22, gender: 'Female', village_name: 'Mawlynnong', district: 'East Khasi Hills', water_source: 'Hand Pump', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: true }, predicted_disease: 'Hepatitis A', risk_level: 'High', created_at: '2026-01-08' },
    { id: 5, patient_name: 'Kamal Singh', age: 50, gender: 'Male', village_name: 'Tura', district: 'West Garo Hills', water_source: 'Borewell', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-10' },
    { id: 6, patient_name: 'Meera Sharma', age: 30, gender: 'Female', village_name: 'Diphu', district: 'Karbi Anglong', water_source: 'River', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: true, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Typhoid', risk_level: 'Moderate', created_at: '2026-01-12' },
    { id: 7, patient_name: 'Ramesh Kalita', age: 40, gender: 'Male', village_name: 'Nongpoh', district: 'Ri-Bhoi', water_source: 'Well', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-13' },
    { id: 8, patient_name: 'Sunita Bora', age: 25, gender: 'Female', village_name: 'Majuli', district: 'Jorhat', water_source: 'River', symptoms: { fever: false, diarrhea: true, vomiting: false, headache: false, abdominal_pain: false, bloody_diarrhea: true, jaundice: false }, predicted_disease: 'Dysentery', risk_level: 'High', created_at: '2026-01-15' },
    { id: 9, patient_name: 'Deepak Deka', age: 55, gender: 'Male', village_name: 'Haflong', district: 'Dima Hasao', water_source: 'Hand Pump', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: true, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Typhoid', risk_level: 'Moderate', created_at: '2026-01-16' },
    { id: 10, patient_name: 'Priyanka Das', age: 18, gender: 'Female', village_name: 'Mawlynnong', district: 'East Khasi Hills', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-18' },
    { id: 11, patient_name: 'Nirmal Hazarika', age: 60, gender: 'Male', village_name: 'Tura', district: 'West Garo Hills', water_source: 'Well', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: true }, predicted_disease: 'Hepatitis A', risk_level: 'High', created_at: '2026-01-20' },
    { id: 12, patient_name: 'Rina Gogoi', age: 33, gender: 'Female', village_name: 'Diphu', district: 'Karbi Anglong', water_source: 'Borewell', symptoms: { fever: true, diarrhea: true, vomiting: false, headache: true, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Typhoid', risk_level: 'Moderate', created_at: '2026-01-22' },
    { id: 13, patient_name: 'Arun Basumatary', age: 42, gender: 'Male', village_name: 'Kokrajhar', district: 'Kokrajhar', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-23' },
    { id: 14, patient_name: 'Jyoti Choudhury', age: 27, gender: 'Female', village_name: 'Nongpoh', district: 'Ri-Bhoi', water_source: 'Hand Pump', symptoms: { fever: false, diarrhea: true, vomiting: false, headache: false, abdominal_pain: true, bloody_diarrhea: true, jaundice: false }, predicted_disease: 'Dysentery', risk_level: 'High', created_at: '2026-01-25' },
    { id: 15, patient_name: 'Mohan Das', age: 48, gender: 'Male', village_name: 'Mawlynnong', district: 'East Khasi Hills', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-26' },
    { id: 16, patient_name: 'Kavita Narzary', age: 31, gender: 'Female', village_name: 'Kokrajhar', district: 'Kokrajhar', water_source: 'Well', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: true, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Typhoid', risk_level: 'Moderate', created_at: '2026-01-28' },
    { id: 17, patient_name: 'Pranab Sarma', age: 36, gender: 'Male', village_name: 'Tezpur', district: 'Sonitpur', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-01-30' },
    { id: 18, patient_name: 'Mamoni Das', age: 29, gender: 'Female', village_name: 'Majuli', district: 'Jorhat', water_source: 'River', symptoms: { fever: false, diarrhea: true, vomiting: false, headache: false, abdominal_pain: false, bloody_diarrhea: true, jaundice: false }, predicted_disease: 'Dysentery', risk_level: 'Moderate', created_at: '2026-02-01' },
    { id: 19, patient_name: 'Gopal Barman', age: 52, gender: 'Male', village_name: 'Haflong', district: 'Dima Hasao', water_source: 'Well', symptoms: { fever: true, diarrhea: false, vomiting: false, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: true }, predicted_disease: 'Hepatitis A', risk_level: 'High', created_at: '2026-02-02' },
    { id: 20, patient_name: 'Tapan Medhi', age: 38, gender: 'Male', village_name: 'Tezpur', district: 'Sonitpur', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-02-05' },
    { id: 21, patient_name: 'Dimple Kalita', age: 26, gender: 'Female', village_name: 'Kokrajhar', district: 'Kokrajhar', water_source: 'Well', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: false, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-02-10' },
    { id: 22, patient_name: 'Rupam Talukdar', age: 39, gender: 'Male', village_name: 'Mawlynnong', district: 'East Khasi Hills', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: true, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-02-21' },
    { id: 23, patient_name: 'Keshab Nath', age: 37, gender: 'Male', village_name: 'Majuli', district: 'Jorhat', water_source: 'River', symptoms: { fever: true, diarrhea: true, vomiting: false, headache: false, abdominal_pain: true, bloody_diarrhea: false, jaundice: false }, predicted_disease: 'Cholera', risk_level: 'High', created_at: '2026-02-23' },
];

// ---- Water Quality Data ----
export const mockWaterQuality = [
    { id: 1, village_name: 'Mawlynnong', water_source: 'River', ph_level: 6.2, turbidity: 8.5, temperature: 24.0, is_safe: false, alert_message: 'pH below safe range. High turbidity.', created_at: '2026-01-05' },
    { id: 2, village_name: 'Mawlynnong', water_source: 'Hand Pump', ph_level: 7.1, turbidity: 2.0, temperature: 22.5, is_safe: true, alert_message: null, created_at: '2026-01-05' },
    { id: 3, village_name: 'Majuli', water_source: 'River', ph_level: 5.8, turbidity: 12.0, temperature: 26.0, is_safe: false, alert_message: 'pH critically low. Very high turbidity.', created_at: '2026-01-06' },
    { id: 4, village_name: 'Majuli', water_source: 'Well', ph_level: 6.8, turbidity: 3.5, temperature: 23.0, is_safe: true, alert_message: null, created_at: '2026-01-06' },
    { id: 5, village_name: 'Haflong', water_source: 'River', ph_level: 6.0, turbidity: 9.0, temperature: 25.0, is_safe: false, alert_message: 'pH below safe range.', created_at: '2026-01-07' },
    { id: 6, village_name: 'Haflong', water_source: 'Hand Pump', ph_level: 7.3, turbidity: 1.5, temperature: 21.0, is_safe: true, alert_message: null, created_at: '2026-01-07' },
    { id: 7, village_name: 'Tura', water_source: 'Borewell', ph_level: 7.5, turbidity: 1.0, temperature: 22.0, is_safe: true, alert_message: null, created_at: '2026-01-10' },
    { id: 8, village_name: 'Tura', water_source: 'Well', ph_level: 6.4, turbidity: 6.0, temperature: 24.5, is_safe: false, alert_message: 'pH slightly below safe range.', created_at: '2026-01-10' },
    { id: 9, village_name: 'Diphu', water_source: 'River', ph_level: 6.1, turbidity: 10.0, temperature: 27.0, is_safe: false, alert_message: 'pH below safe range. High turbidity.', created_at: '2026-01-12' },
    { id: 10, village_name: 'Diphu', water_source: 'Borewell', ph_level: 7.2, turbidity: 0.8, temperature: 22.0, is_safe: true, alert_message: null, created_at: '2026-01-12' },
    { id: 11, village_name: 'Nongpoh', water_source: 'River', ph_level: 5.9, turbidity: 11.0, temperature: 25.5, is_safe: false, alert_message: 'pH critically low.', created_at: '2026-01-13' },
    { id: 12, village_name: 'Kokrajhar', water_source: 'River', ph_level: 6.3, turbidity: 7.5, temperature: 26.0, is_safe: false, alert_message: 'pH below safe range.', created_at: '2026-01-23' },
    { id: 13, village_name: 'Tezpur', water_source: 'River', ph_level: 5.7, turbidity: 13.0, temperature: 28.0, is_safe: false, alert_message: 'pH critically low. Extremely high turbidity.', created_at: '2026-01-30' },
    { id: 14, village_name: 'Tezpur', water_source: 'Well', ph_level: 7.4, turbidity: 2.5, temperature: 22.0, is_safe: true, alert_message: null, created_at: '2026-01-30' },
];

// ---- Alerts ----
export const mockAlerts = [
    { id: 1, alert_type: 'high_risk_village', village_name: 'Mawlynnong', message: 'High number of Cholera cases detected. 7 cases in last 14 days.', severity: 'critical', is_resolved: false, created_at: '2026-02-21' },
    { id: 2, alert_type: 'water_unsafe', village_name: 'Majuli', message: 'River water pH critically low (5.8). Turbidity at 12.0 NTU.', severity: 'warning', is_resolved: false, created_at: '2026-02-13' },
    { id: 3, alert_type: 'outbreak_warning', village_name: 'Tezpur', message: 'Potential Cholera outbreak. 3 cases in 10 days with contaminated water.', severity: 'critical', is_resolved: false, created_at: '2026-02-14' },
    { id: 4, alert_type: 'water_unsafe', village_name: 'Nongpoh', message: 'River water pH critically low at 5.9. Advise boiling water.', severity: 'warning', is_resolved: true, created_at: '2026-01-13' },
    { id: 5, alert_type: 'high_risk_village', village_name: 'Kokrajhar', message: 'Increasing disease cases. Monitor situation closely.', severity: 'warning', is_resolved: false, created_at: '2026-02-19' },
];

// ---- Dashboard Stats ----
export function getDashboardStats() {
    const totalCases = mockPatients.length;

    // Disease counts
    const diseaseCounts = {};
    mockPatients.forEach(p => {
        diseaseCounts[p.predicted_disease] = (diseaseCounts[p.predicted_disease] || 0) + 1;
    });

    // Village counts
    const villageCounts = {};
    mockPatients.forEach(p => {
        villageCounts[p.village_name] = (villageCounts[p.village_name] || 0) + 1;
    });

    // Risk levels per village
    const villageRisk = {};
    Object.entries(villageCounts).forEach(([village, count]) => {
        if (count >= 5) villageRisk[village] = 'High';
        else if (count >= 3) villageRisk[village] = 'Moderate';
        else villageRisk[village] = 'Low';
    });

    // Monthly trends
    const monthlyTrends = [
        { month: 'Jan 2026', cholera: 5, typhoid: 3, dysentery: 2, hepatitis: 1 },
        { month: 'Feb 2026', cholera: 4, typhoid: 2, dysentery: 3, hepatitis: 1 },
    ];

    const activeAlerts = mockAlerts.filter(a => !a.is_resolved);
    const unsafeWater = mockWaterQuality.filter(w => !w.is_safe).length;

    return {
        totalCases,
        diseaseCounts,
        villageCounts,
        villageRisk,
        monthlyTrends,
        activeAlerts: activeAlerts.length,
        unsafeWaterSources: unsafeWater,
        villagesMonitored: villages.length,
    };
}

// ---- Water Quality Safety Check ----
export function checkWaterSafety(ph, turbidity, temperature) {
    const alerts = [];
    let is_safe = true;

    if (ph < 6.5 || ph > 8.5) {
        alerts.push(`pH ${ph} is outside safe range (6.5-8.5)`);
        is_safe = false;
    }
    if (turbidity > 5) {
        alerts.push(`Turbidity ${turbidity} NTU exceeds safe limit (5 NTU)`);
        is_safe = false;
    }
    if (temperature > 30) {
        alerts.push(`Temperature ${temperature}°C is above recommended limit`);
        is_safe = false;
    }

    return { is_safe, alerts, alert_message: alerts.join('. ') || null };
}
