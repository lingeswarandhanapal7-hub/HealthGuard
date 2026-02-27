"""
HealthGuard NE - SQLAlchemy Database Models
"""
from datetime import datetime
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class User(db.Model):
    """User model for admin and health workers"""
    __tablename__ = 'users'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    role = db.Column(db.Enum('admin', 'health_worker'), nullable=False, default='health_worker')
    email = db.Column(db.String(100))
    phone = db.Column(db.String(15))
    assigned_village = db.Column(db.String(100))
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    patients = db.relationship('Patient', backref='reporter', lazy=True,
                                foreign_keys='Patient.reported_by')

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'full_name': self.full_name,
            'role': self.role,
            'email': self.email,
            'phone': self.phone,
            'assigned_village': self.assigned_village,
            'is_active': self.is_active,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }


class Patient(db.Model):
    """Patient record with symptoms and disease prediction"""
    __tablename__ = 'patients'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    patient_name = db.Column(db.String(100), nullable=False)
    age = db.Column(db.Integer, nullable=False)
    gender = db.Column(db.Enum('Male', 'Female', 'Other'), nullable=False)
    village_name = db.Column(db.String(100), nullable=False)
    district = db.Column(db.String(100), nullable=False)
    water_source = db.Column(db.Enum('River', 'Well', 'Hand Pump', 'Borewell'), nullable=False)

    # Symptoms
    symptom_fever = db.Column(db.Boolean, default=False)
    symptom_diarrhea = db.Column(db.Boolean, default=False)
    symptom_vomiting = db.Column(db.Boolean, default=False)
    symptom_headache = db.Column(db.Boolean, default=False)
    symptom_abdominal_pain = db.Column(db.Boolean, default=False)
    symptom_bloody_diarrhea = db.Column(db.Boolean, default=False)
    symptom_jaundice = db.Column(db.Boolean, default=False)

    # Prediction
    predicted_disease = db.Column(db.String(50))
    risk_level = db.Column(db.Enum('Low', 'Moderate', 'High'), default='Low')
    outbreak_risk_score = db.Column(db.Float, default=0.0)

    # Metadata
    reported_by = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'patient_name': self.patient_name,
            'age': self.age,
            'gender': self.gender,
            'village_name': self.village_name,
            'district': self.district,
            'water_source': self.water_source,
            'symptoms': {
                'fever': self.symptom_fever,
                'diarrhea': self.symptom_diarrhea,
                'vomiting': self.symptom_vomiting,
                'headache': self.symptom_headache,
                'abdominal_pain': self.symptom_abdominal_pain,
                'bloody_diarrhea': self.symptom_bloody_diarrhea,
                'jaundice': self.symptom_jaundice,
            },
            'predicted_disease': self.predicted_disease,
            'risk_level': self.risk_level,
            'outbreak_risk_score': self.outbreak_risk_score,
            'reported_by': self.reported_by,
            'notes': self.notes,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }


class WaterQuality(db.Model):
    """Water quality reading"""
    __tablename__ = 'water_quality'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    village_name = db.Column(db.String(100), nullable=False)
    water_source = db.Column(db.Enum('River', 'Well', 'Hand Pump', 'Borewell'), nullable=False)
    ph_level = db.Column(db.Float, nullable=False)
    turbidity = db.Column(db.Float, nullable=False)
    temperature = db.Column(db.Float, nullable=False)
    is_safe = db.Column(db.Boolean, default=True)
    alert_message = db.Column(db.Text)
    recorded_by = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'village_name': self.village_name,
            'water_source': self.water_source,
            'ph_level': self.ph_level,
            'turbidity': self.turbidity,
            'temperature': self.temperature,
            'is_safe': self.is_safe,
            'alert_message': self.alert_message,
            'created_at': self.created_at.isoformat() if self.created_at else None,
        }


class Alert(db.Model):
    """System alerts for high-risk situations"""
    __tablename__ = 'alerts'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    alert_type = db.Column(db.Enum('high_risk_village', 'water_unsafe', 'outbreak_warning'),
                           nullable=False)
    village_name = db.Column(db.String(100), nullable=False)
    message = db.Column(db.Text, nullable=False)
    severity = db.Column(db.Enum('info', 'warning', 'critical'), nullable=False, default='warning')
    is_resolved = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    resolved_at = db.Column(db.DateTime, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'alert_type': self.alert_type,
            'village_name': self.village_name,
            'message': self.message,
            'severity': self.severity,
            'is_resolved': self.is_resolved,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'resolved_at': self.resolved_at.isoformat() if self.resolved_at else None,
        }


class OutbreakHistory(db.Model):
    """Historical outbreak data for ML model training"""
    __tablename__ = 'outbreak_history'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    village_name = db.Column(db.String(100), nullable=False)
    disease = db.Column(db.String(50), nullable=False)
    case_count = db.Column(db.Integer, nullable=False)
    month = db.Column(db.Integer, nullable=False)
    year = db.Column(db.Integer, nullable=False)
    water_source = db.Column(db.String(50))
    avg_ph = db.Column(db.Float)
    avg_turbidity = db.Column(db.Float)
    risk_level = db.Column(db.Enum('Low', 'Moderate', 'High'), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'village_name': self.village_name,
            'disease': self.disease,
            'case_count': self.case_count,
            'month': self.month,
            'year': self.year,
            'water_source': self.water_source,
            'avg_ph': self.avg_ph,
            'avg_turbidity': self.avg_turbidity,
            'risk_level': self.risk_level,
        }
