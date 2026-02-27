"""
HealthGuard NE - Dashboard Routes
"""
from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from sqlalchemy import func
from datetime import datetime, timedelta
from models import db, Patient, Alert, WaterQuality

dashboard_bp = Blueprint('dashboard', __name__)


@dashboard_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Get dashboard summary statistics."""
    total_cases = Patient.query.count()
    active_alerts = Alert.query.filter_by(is_resolved=False).count()
    unsafe_water = WaterQuality.query.filter_by(is_safe=False).count()

    # Village count
    villages = db.session.query(
        Patient.village_name,
        func.count(Patient.id).label('count')
    ).group_by(Patient.village_name).all()

    village_counts = {v.village_name: v.count for v in villages}

    # Disease distribution
    diseases = db.session.query(
        Patient.predicted_disease,
        func.count(Patient.id).label('count')
    ).group_by(Patient.predicted_disease).all()

    disease_counts = {d.predicted_disease: d.count for d in diseases}

    # Village risk levels
    village_risk = {}
    for village, count in village_counts.items():
        if count >= 5:
            village_risk[village] = 'High'
        elif count >= 3:
            village_risk[village] = 'Moderate'
        else:
            village_risk[village] = 'Low'

    return jsonify({
        'total_cases': total_cases,
        'active_alerts': active_alerts,
        'unsafe_water_sources': unsafe_water,
        'villages_monitored': len(village_counts),
        'village_counts': village_counts,
        'disease_counts': disease_counts,
        'village_risk': village_risk,
    }), 200


@dashboard_bp.route('/trends', methods=['GET'])
@jwt_required()
def get_trends():
    """Get monthly disease trends for charts."""
    # Get last 6 months of data
    six_months_ago = datetime.utcnow() - timedelta(days=180)

    trends = db.session.query(
        func.date_format(Patient.created_at, '%Y-%m').label('month'),
        Patient.predicted_disease,
        func.count(Patient.id).label('count')
    ).filter(
        Patient.created_at >= six_months_ago
    ).group_by(
        'month', Patient.predicted_disease
    ).order_by('month').all()

    # Format for chart
    monthly_data = {}
    for t in trends:
        if t.month not in monthly_data:
            monthly_data[t.month] = {}
        monthly_data[t.month][t.predicted_disease] = t.count

    return jsonify({'trends': monthly_data}), 200


@dashboard_bp.route('/alerts', methods=['GET'])
@jwt_required()
def get_alerts():
    """Get active alerts."""
    alerts = Alert.query.filter_by(
        is_resolved=False
    ).order_by(Alert.created_at.desc()).all()

    return jsonify({
        'alerts': [a.to_dict() for a in alerts],
    }), 200


@dashboard_bp.route('/high-risk', methods=['GET'])
@jwt_required()
def get_high_risk_villages():
    """Get villages with >10 cases in last 7 days (high-risk detection)."""
    seven_days_ago = datetime.utcnow() - timedelta(days=7)

    high_risk = db.session.query(
        Patient.village_name,
        func.count(Patient.id).label('case_count')
    ).filter(
        Patient.created_at >= seven_days_ago
    ).group_by(
        Patient.village_name
    ).having(
        func.count(Patient.id) > 10
    ).all()

    return jsonify({
        'high_risk_villages': [
            {'village': v.village_name, 'cases': v.case_count}
            for v in high_risk
        ],
    }), 200
