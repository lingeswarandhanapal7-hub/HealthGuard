"""
HealthGuard NE - Flask Application Entry Point
Smart Community Health Monitoring System for Waterborne Disease in Rural Northeast India
"""
from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import config
from models import db
from routes import auth_bp, patients_bp, dashboard_bp, water_bp, prediction_bp
from ml_model import outbreak_predictor


def create_app(config_name='default'):
    """Application factory."""
    app = Flask(__name__)
    app.config.from_object(config[config_name])

    # Initialize extensions
    db.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    JWTManager(app)

    # Register blueprints
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(patients_bp, url_prefix='/api/patients')
    app.register_blueprint(dashboard_bp, url_prefix='/api/dashboard')
    app.register_blueprint(water_bp, url_prefix='/api/water-quality')
    app.register_blueprint(prediction_bp, url_prefix='/api/prediction')

    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'service': 'HealthGuard NE API',
            'version': '1.0.0',
        }), 200

    # Create tables and train ML model on startup
    with app.app_context():
        db.create_all()

        # Train the outbreak predictor with existing data or synthetic data
        try:
            from models import OutbreakHistory
            history = OutbreakHistory.query.all()
            training_data = [h.to_dict() for h in history]
            outbreak_predictor.train(training_data)
        except Exception as e:
            print(f"Training with synthetic data due to: {e}")
            outbreak_predictor.train([])

    return app


if __name__ == '__main__':
    app = create_app('development')
    print("\n" + "=" * 60)
    print("  HealthGuard NE - API Server")
    print("  Smart Community Health Monitoring System")
    print("=" * 60)
    print("  Server: http://localhost:5000")
    print("  Health: http://localhost:5000/api/health")
    print("=" * 60 + "\n")
    app.run(host='0.0.0.0', port=5000, debug=True)
