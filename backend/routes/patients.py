"""
HealthGuard NE - Patient Routes
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Patient
from ml_model import predict_disease
import csv
import io

patients_bp = Blueprint('patients', __name__)


@patients_bp.route('', methods=['GET'])
@jwt_required()
def get_patients():
    """Get all patients with optional filters."""
    village = request.args.get('village')
    disease = request.args.get('disease')
    search = request.args.get('search')
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 50, type=int)

    query = Patient.query

    if village:
        query = query.filter_by(village_name=village)
    if disease:
        query = query.filter_by(predicted_disease=disease)
    if search:
        query = query.filter(
            db.or_(
                Patient.patient_name.ilike(f'%{search}%'),
                Patient.village_name.ilike(f'%{search}%'),
            )
        )

    query = query.order_by(Patient.created_at.desc())
    paginated = query.paginate(page=page, per_page=per_page, error_out=False)

    return jsonify({
        'patients': [p.to_dict() for p in paginated.items],
        'total': paginated.total,
        'page': paginated.page,
        'pages': paginated.pages,
    }), 200


@patients_bp.route('', methods=['POST'])
@jwt_required()
def create_patient():
    """Create a new patient record with disease prediction."""
    data = request.get_json()
    user_id = get_jwt_identity()

    # Extract symptoms
    symptoms = data.get('symptoms', {})

    # Run disease prediction
    prediction = predict_disease(symptoms, data.get('water_source', ''))

    patient = Patient(
        patient_name=data['patient_name'],
        age=data['age'],
        gender=data['gender'],
        village_name=data['village_name'],
        district=data['district'],
        water_source=data['water_source'],
        symptom_fever=symptoms.get('fever', False),
        symptom_diarrhea=symptoms.get('diarrhea', False),
        symptom_vomiting=symptoms.get('vomiting', False),
        symptom_headache=symptoms.get('headache', False),
        symptom_abdominal_pain=symptoms.get('abdominal_pain', False),
        symptom_bloody_diarrhea=symptoms.get('bloody_diarrhea', False),
        symptom_jaundice=symptoms.get('jaundice', False),
        predicted_disease=prediction['disease'],
        risk_level=prediction['risk'],
        outbreak_risk_score=prediction['confidence'],
        reported_by=int(user_id),
        notes=data.get('notes'),
    )

    db.session.add(patient)
    db.session.commit()

    return jsonify({
        'patient': patient.to_dict(),
        'prediction': prediction,
    }), 201


@patients_bp.route('/<int:patient_id>', methods=['GET'])
@jwt_required()
def get_patient(patient_id):
    """Get a single patient by ID."""
    patient = Patient.query.get_or_404(patient_id)
    return jsonify({'patient': patient.to_dict()}), 200


@patients_bp.route('/export/csv', methods=['GET'])
@jwt_required()
def export_csv():
    """Export patient records as CSV."""
    patients = Patient.query.order_by(Patient.created_at.desc()).all()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow([
        'ID', 'Name', 'Age', 'Gender', 'Village', 'District',
        'Water Source', 'Disease', 'Risk Level', 'Date'
    ])

    for p in patients:
        writer.writerow([
            p.id, p.patient_name, p.age, p.gender, p.village_name,
            p.district, p.water_source, p.predicted_disease,
            p.risk_level, p.created_at.strftime('%Y-%m-%d') if p.created_at else '',
        ])

    response = jsonify({'csv': output.getvalue()})
    return response, 200
