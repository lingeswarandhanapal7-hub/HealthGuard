"""
HealthGuard NE - Water Quality Routes
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, WaterQuality, Alert
from ml_model import check_water_safety

water_bp = Blueprint('water_quality', __name__)


@water_bp.route('', methods=['GET'])
@jwt_required()
def get_water_quality():
    """Get all water quality readings."""
    village = request.args.get('village')
    query = WaterQuality.query

    if village:
        query = query.filter_by(village_name=village)

    readings = query.order_by(WaterQuality.created_at.desc()).limit(100).all()

    return jsonify({
        'readings': [r.to_dict() for r in readings],
    }), 200


@water_bp.route('', methods=['POST'])
@jwt_required()
def create_water_reading():
    """Create a new water quality reading with safety check."""
    data = request.get_json()
    user_id = get_jwt_identity()

    ph = float(data['ph_level'])
    turbidity = float(data['turbidity'])
    temperature = float(data['temperature'])

    # Check water safety
    safety = check_water_safety(ph, turbidity, temperature)

    reading = WaterQuality(
        village_name=data['village_name'],
        water_source=data['water_source'],
        ph_level=ph,
        turbidity=turbidity,
        temperature=temperature,
        is_safe=safety['is_safe'],
        alert_message=safety['alert_message'],
        recorded_by=int(user_id),
    )

    db.session.add(reading)

    # Create alert if water is unsafe
    if not safety['is_safe']:
        alert = Alert(
            alert_type='water_unsafe',
            village_name=data['village_name'],
            message=f"Unsafe water detected at {data['water_source']} in {data['village_name']}. {safety['alert_message']}",
            severity='warning',
        )
        db.session.add(alert)

    db.session.commit()

    return jsonify({
        'reading': reading.to_dict(),
        'safety': safety,
    }), 201
