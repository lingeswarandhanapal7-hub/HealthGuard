"""
HealthGuard NE - Prediction Routes (ML Model & Rule-Based)
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from ml_model import predict_disease, outbreak_predictor
from models import db, OutbreakHistory

prediction_bp = Blueprint('prediction', __name__)


@prediction_bp.route('/disease', methods=['POST'])
@jwt_required()
def predict():
    """Predict disease from symptoms using rule-based engine."""
    data = request.get_json()
    symptoms = data.get('symptoms', {})
    water_source = data.get('water_source', '')

    result = predict_disease(symptoms, water_source)
    return jsonify({'prediction': result}), 200


@prediction_bp.route('/outbreak-risk', methods=['POST'])
@jwt_required()
def predict_outbreak():
    """Predict outbreak risk using Decision Tree ML model."""
    data = request.get_json()

    result = outbreak_predictor.predict(
        case_count=data.get('case_count', 1),
        month=data.get('month', 1),
        avg_ph=data.get('avg_ph', 7.0),
        avg_turbidity=data.get('avg_turbidity', 3.0),
        water_source=data.get('water_source', 'River'),
        disease=data.get('disease', 'Cholera'),
    )

    return jsonify({'prediction': result}), 200


@prediction_bp.route('/train', methods=['POST'])
@jwt_required()
def train_model():
    """Re-train the Decision Tree model with current database data."""
    # Fetch training data from outbreak_history table
    history = OutbreakHistory.query.all()

    training_data = [h.to_dict() for h in history]

    accuracy = outbreak_predictor.train(training_data)

    return jsonify({
        'message': 'Model retrained successfully',
        'accuracy': accuracy,
        'training_samples': len(training_data),
    }), 200
