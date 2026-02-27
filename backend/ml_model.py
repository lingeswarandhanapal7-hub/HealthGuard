"""
HealthGuard NE - Disease Prediction Engine & ML Model
Uses rule-based prediction and Decision Tree for outbreak risk assessment.
"""
import numpy as np
from sklearn.tree import DecisionTreeClassifier
from sklearn.preprocessing import LabelEncoder
import warnings

warnings.filterwarnings('ignore')


# ============================================================
# Rule-Based Disease Prediction
# ============================================================
def predict_disease(symptoms, water_source):
    """
    Rule-based disease prediction from symptoms.
    
    Returns:
        dict: { disease, confidence, risk }
    """
    fever = symptoms.get('fever', False)
    diarrhea = symptoms.get('diarrhea', False)
    vomiting = symptoms.get('vomiting', False)
    headache = symptoms.get('headache', False)
    abdominal_pain = symptoms.get('abdominal_pain', False)
    bloody_diarrhea = symptoms.get('bloody_diarrhea', False)
    jaundice = symptoms.get('jaundice', False)

    contaminated_water = water_source in ('River', 'Well')

    # Priority-based rules
    if fever and jaundice:
        return {'disease': 'Hepatitis A', 'confidence': 92, 'risk': 'High'}
    if bloody_diarrhea:
        return {'disease': 'Dysentery', 'confidence': 88, 'risk': 'High'}
    if fever and diarrhea and vomiting:
        return {'disease': 'Cholera', 'confidence': 95, 'risk': 'High'}
    if fever and headache and contaminated_water:
        return {'disease': 'Typhoid', 'confidence': 85, 'risk': 'Moderate'}
    if fever and diarrhea:
        return {'disease': 'Cholera', 'confidence': 75, 'risk': 'Moderate'}
    if fever and headache:
        return {'disease': 'Typhoid', 'confidence': 70, 'risk': 'Moderate'}
    if diarrhea and abdominal_pain:
        return {'disease': 'Dysentery', 'confidence': 65, 'risk': 'Moderate'}
    if diarrhea:
        return {'disease': 'Cholera', 'confidence': 50, 'risk': 'Low'}
    if fever:
        return {'disease': 'Typhoid', 'confidence': 40, 'risk': 'Low'}

    return {'disease': 'Unknown', 'confidence': 0, 'risk': 'Low'}


# ============================================================
# Water Quality Safety Check
# ============================================================
def check_water_safety(ph, turbidity, temperature):
    """
    Check if water quality parameters are within safe ranges.
    
    Safe ranges:
        - pH: 6.5 - 8.5
        - Turbidity: < 5 NTU
        - Temperature: < 30°C
    """
    alerts = []
    is_safe = True

    if ph < 6.5 or ph > 8.5:
        alerts.append(f'pH {ph} is outside safe range (6.5-8.5)')
        is_safe = False
    if turbidity > 5:
        alerts.append(f'Turbidity {turbidity} NTU exceeds safe limit (5 NTU)')
        is_safe = False
    if temperature > 30:
        alerts.append(f'Temperature {temperature}°C above recommended limit')
        is_safe = False

    return {
        'is_safe': is_safe,
        'alerts': alerts,
        'alert_message': '. '.join(alerts) if alerts else None,
    }


# ============================================================
# Decision Tree ML Model for Outbreak Risk Prediction
# ============================================================
class OutbreakRiskPredictor:
    """
    Decision Tree classifier to predict outbreak risk level
    based on historical data features.
    
    Features:
        - case_count: Number of cases
        - month: Month (1-12, captures seasonality)
        - avg_ph: Average pH level
        - avg_turbidity: Average turbidity
        - water_source_encoded: Encoded water source
        - disease_encoded: Encoded disease type
    
    Target: risk_level (Low, Moderate, High)
    """

    def __init__(self):
        self.model = DecisionTreeClassifier(
            max_depth=5,
            min_samples_split=3,
            min_samples_leaf=2,
            random_state=42,
        )
        self.water_source_encoder = LabelEncoder()
        self.disease_encoder = LabelEncoder()
        self.risk_encoder = LabelEncoder()
        self.is_trained = False

    def _prepare_features(self, data):
        """Convert raw data to feature matrix."""
        features = np.array([
            [
                d['case_count'],
                d['month'],
                d.get('avg_ph', 7.0),
                d.get('avg_turbidity', 3.0),
                self.water_source_encoder.transform([d.get('water_source', 'River')])[0],
                self.disease_encoder.transform([d['disease']])[0],
            ]
            for d in data
        ])
        return features

    def train(self, training_data):
        """
        Train the Decision Tree model.
        
        Args:
            training_data: List of dicts with keys:
                case_count, month, avg_ph, avg_turbidity,
                water_source, disease, risk_level
        """
        if not training_data or len(training_data) < 3:
            print("Insufficient training data. Using synthetic data.")
            training_data = self._generate_synthetic_data()

        # Fit encoders
        water_sources = [d.get('water_source', 'River') for d in training_data]
        diseases = [d['disease'] for d in training_data]
        risks = [d['risk_level'] for d in training_data]

        self.water_source_encoder.fit(list(set(water_sources) | {'River', 'Well', 'Hand Pump', 'Borewell'}))
        self.disease_encoder.fit(list(set(diseases) | {'Cholera', 'Typhoid', 'Dysentery', 'Hepatitis A'}))
        self.risk_encoder.fit(['Low', 'Moderate', 'High'])

        # Prepare features and labels
        X = self._prepare_features(training_data)
        y = self.risk_encoder.transform(risks)

        # Train model
        self.model.fit(X, y)
        self.is_trained = True

        # Calculate training accuracy
        train_accuracy = self.model.score(X, y)
        print(f"Decision Tree trained. Accuracy: {train_accuracy:.2%}")
        print(f"Feature importances: {dict(zip(['case_count', 'month', 'avg_ph', 'avg_turbidity', 'water_source', 'disease'], self.model.feature_importances_.round(3)))}")

        return train_accuracy

    def predict(self, case_count, month, avg_ph, avg_turbidity, water_source, disease):
        """
        Predict outbreak risk level for given parameters.
        
        Returns:
            dict: { risk_level, confidence, feature_importances }
        """
        if not self.is_trained:
            self.train(self._generate_synthetic_data())

        try:
            ws_encoded = self.water_source_encoder.transform([water_source])[0]
        except ValueError:
            ws_encoded = 0

        try:
            disease_encoded = self.disease_encoder.transform([disease])[0]
        except ValueError:
            disease_encoded = 0

        features = np.array([[case_count, month, avg_ph, avg_turbidity, ws_encoded, disease_encoded]])

        prediction = self.model.predict(features)[0]
        probabilities = self.model.predict_proba(features)[0]
        confidence = float(max(probabilities) * 100)

        risk_level = self.risk_encoder.inverse_transform([prediction])[0]

        return {
            'risk_level': risk_level,
            'confidence': round(confidence, 1),
            'probabilities': {
                'Low': round(float(probabilities[self.risk_encoder.transform(['Low'])[0]]) * 100, 1),
                'Moderate': round(float(probabilities[self.risk_encoder.transform(['Moderate'])[0]]) * 100, 1),
                'High': round(float(probabilities[self.risk_encoder.transform(['High'])[0]]) * 100, 1),
            },
        }

    def _generate_synthetic_data(self):
        """Generate synthetic training data for the Decision Tree."""
        np.random.seed(42)
        data = []

        villages = ['Mawlynnong', 'Majuli', 'Haflong', 'Tura', 'Diphu', 'Nongpoh', 'Kokrajhar', 'Tezpur']
        diseases = ['Cholera', 'Typhoid', 'Dysentery', 'Hepatitis A']
        sources = ['River', 'Well', 'Hand Pump', 'Borewell']

        for _ in range(100):
            disease = np.random.choice(diseases)
            source = np.random.choice(sources)
            month = np.random.randint(1, 13)

            # High risk conditions
            if source in ('River', 'Well') and month in (6, 7, 8, 9):  # Monsoon
                case_count = np.random.randint(8, 20)
                avg_ph = np.random.uniform(4.5, 6.5)
                avg_turbidity = np.random.uniform(8, 18)
                risk = 'High'
            elif source in ('River',) and month in (5, 10):
                case_count = np.random.randint(4, 10)
                avg_ph = np.random.uniform(6.0, 7.5)
                avg_turbidity = np.random.uniform(5, 12)
                risk = 'Moderate'
            else:
                case_count = np.random.randint(1, 5)
                avg_ph = np.random.uniform(6.5, 8.5)
                avg_turbidity = np.random.uniform(0.5, 5)
                risk = 'Low'

            data.append({
                'village_name': np.random.choice(villages),
                'disease': disease,
                'case_count': case_count,
                'month': month,
                'water_source': source,
                'avg_ph': round(avg_ph, 1),
                'avg_turbidity': round(avg_turbidity, 1),
                'risk_level': risk,
            })

        return data


# Global model instance
outbreak_predictor = OutbreakRiskPredictor()
