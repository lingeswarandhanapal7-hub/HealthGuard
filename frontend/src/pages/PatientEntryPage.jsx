import { useState } from 'react';
import {
    predictDisease,
    villages,
    districts,
    waterSources,
    symptomsList,
    mockPatients,
} from '../data/mockData';
import {
    UserPlus,
    Check,
    AlertTriangle,
    Stethoscope,
    ChevronRight,
} from 'lucide-react';

/**
 * PatientEntryPage - Patient data entry form with disease prediction
 */
export default function PatientEntryPage() {
    const [formData, setFormData] = useState({
        patient_name: '',
        age: '',
        gender: '',
        village_name: '',
        district: '',
        water_source: '',
        symptoms: {
            fever: false,
            diarrhea: false,
            vomiting: false,
            headache: false,
            abdominal_pain: false,
            bloody_diarrhea: false,
            jaundice: false,
        },
    });

    const [prediction, setPrediction] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    const handleVillageChange = (village) => {
        setFormData((prev) => ({
            ...prev,
            village_name: village,
            district: districts[village] || '',
        }));
    };

    const handleSymptomToggle = (symptom) => {
        setFormData((prev) => ({
            ...prev,
            symptoms: {
                ...prev.symptoms,
                [symptom]: !prev.symptoms[symptom],
            },
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Run disease prediction
        const result = predictDisease(formData.symptoms, formData.water_source);
        setPrediction(result);
        setSubmitted(true);

        // In production, this would POST to /api/patients
        console.log('Patient data submitted:', {
            ...formData,
            predicted_disease: result.disease,
            risk_level: result.risk,
            created_at: new Date().toISOString(),
        });
    };

    const resetForm = () => {
        setFormData({
            patient_name: '',
            age: '',
            gender: '',
            village_name: '',
            district: '',
            water_source: '',
            symptoms: {
                fever: false,
                diarrhea: false,
                vomiting: false,
                headache: false,
                abdominal_pain: false,
                bloody_diarrhea: false,
                jaundice: false,
            },
        });
        setPrediction(null);
        setSubmitted(false);
    };

    const selectedSymptomCount = Object.values(formData.symptoms).filter(Boolean).length;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                    <UserPlus size={24} className="text-primary-600" />
                    Patient Data Entry
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Record new patient symptoms for waterborne disease monitoring
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form */}
                <div className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
                        {/* Patient Info Section */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">1</div>
                                Patient Information
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1.5">Patient Name *</label>
                                    <input
                                        id="patient-name"
                                        type="text"
                                        value={formData.patient_name}
                                        onChange={(e) => setFormData((p) => ({ ...p, patient_name: e.target.value }))}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                        placeholder="Enter full name"
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1.5">Age *</label>
                                        <input
                                            id="patient-age"
                                            type="number"
                                            value={formData.age}
                                            onChange={(e) => setFormData((p) => ({ ...p, age: e.target.value }))}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                                            placeholder="Age"
                                            min="0"
                                            max="120"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-600 mb-1.5">Gender *</label>
                                        <select
                                            id="patient-gender"
                                            value={formData.gender}
                                            onChange={(e) => setFormData((p) => ({ ...p, gender: e.target.value }))}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none bg-white"
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Location Section */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">2</div>
                                Location & Water Source
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1.5">Village *</label>
                                    <select
                                        id="patient-village"
                                        value={formData.village_name}
                                        onChange={(e) => handleVillageChange(e.target.value)}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none bg-white"
                                        required
                                    >
                                        <option value="">Select village</option>
                                        {villages.map((v) => (
                                            <option key={v} value={v}>{v}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1.5">District</label>
                                    <input
                                        type="text"
                                        value={formData.district}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-gray-50 text-gray-500 outline-none"
                                        readOnly
                                        placeholder="Auto-filled"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-600 mb-1.5">Water Source *</label>
                                    <select
                                        id="patient-water-source"
                                        value={formData.water_source}
                                        onChange={(e) => setFormData((p) => ({ ...p, water_source: e.target.value }))}
                                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none bg-white"
                                        required
                                    >
                                        <option value="">Select source</option>
                                        {waterSources.map((ws) => (
                                            <option key={ws} value={ws}>{ws}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Symptoms Section */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-4 flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs font-bold">3</div>
                                Symptoms
                                {selectedSymptomCount > 0 && (
                                    <span className="ml-2 text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded-full">
                                        {selectedSymptomCount} selected
                                    </span>
                                )}
                            </h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                {symptomsList.map(({ key, label }) => (
                                    <label
                                        key={key}
                                        className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${formData.symptoms[key]
                                                ? 'bg-primary-50 border-primary-300 text-primary-700'
                                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={formData.symptoms[key]}
                                            onChange={() => handleSymptomToggle(key)}
                                            className="sr-only"
                                        />
                                        <div
                                            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${formData.symptoms[key]
                                                    ? 'bg-primary-500 border-primary-500'
                                                    : 'border-gray-300'
                                                }`}
                                        >
                                            {formData.symptoms[key] && <Check size={12} className="text-white" />}
                                        </div>
                                        <span className="text-sm font-medium">{label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Date */}
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                            <div className="text-sm text-gray-500">
                                <span className="font-medium">Date:</span>{' '}
                                {new Date().toLocaleDateString('en-IN', {
                                    day: '2-digit',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </div>
                            <button
                                id="submit-patient"
                                type="submit"
                                className="px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/20 flex items-center gap-2 transform hover:scale-[1.02] active:scale-[0.98]"
                            >
                                Submit & Predict
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Panel - Prediction Result */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Stethoscope size={18} className="text-primary-600" />
                            <h3 className="font-semibold text-gray-800">Disease Prediction</h3>
                        </div>

                        {!submitted ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                                    <Stethoscope size={28} className="text-gray-300" />
                                </div>
                                <p className="text-sm text-gray-400">
                                    Fill the patient form and submit to see disease prediction
                                </p>
                            </div>
                        ) : prediction ? (
                            <div className="space-y-4">
                                {/* Disease Name */}
                                <div
                                    className={`p-4 rounded-xl text-center ${prediction.risk === 'High'
                                            ? 'bg-red-50 border border-red-200'
                                            : prediction.risk === 'Moderate'
                                                ? 'bg-yellow-50 border border-yellow-200'
                                                : 'bg-green-50 border border-green-200'
                                        }`}
                                >
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Predicted Disease</p>
                                    <p className="text-2xl font-bold text-gray-900">{prediction.disease}</p>
                                </div>

                                {/* Confidence */}
                                <div className="p-4 bg-gray-50 rounded-xl">
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Confidence</p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full rounded-full transition-all duration-1000 ${prediction.confidence >= 80
                                                        ? 'bg-green-500'
                                                        : prediction.confidence >= 60
                                                            ? 'bg-yellow-500'
                                                            : 'bg-red-500'
                                                    }`}
                                                style={{ width: `${prediction.confidence}%` }}
                                            />
                                        </div>
                                        <span className="text-sm font-bold text-gray-700">{prediction.confidence}%</span>
                                    </div>
                                </div>

                                {/* Risk Level */}
                                <div
                                    className={`p-4 rounded-xl text-center ${prediction.risk === 'High'
                                            ? 'bg-red-500 text-white'
                                            : prediction.risk === 'Moderate'
                                                ? 'bg-yellow-500 text-white'
                                                : 'bg-green-500 text-white'
                                        }`}
                                >
                                    <p className="text-xs uppercase tracking-wider opacity-80 mb-1">Risk Level</p>
                                    <p className="text-xl font-bold flex items-center justify-center gap-2">
                                        {prediction.risk === 'High' && <AlertTriangle size={20} />}
                                        {prediction.risk}
                                    </p>
                                </div>

                                {/* Actions */}
                                <button
                                    onClick={resetForm}
                                    className="w-full py-2.5 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-all text-sm"
                                >
                                    Add Another Patient
                                </button>
                            </div>
                        ) : null}
                    </div>
                </div>
            </div>
        </div>
    );
}
