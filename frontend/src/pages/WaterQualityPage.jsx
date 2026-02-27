import { useState } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { mockWaterQuality, checkWaterSafety, villages, waterSources } from '../data/mockData';
import {
    Droplets,
    Plus,
    AlertTriangle,
    CheckCircle,
    Thermometer,
    Waves,
    FlaskConical,
} from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

/**
 * WaterQualityPage - Water quality data entry, monitoring, and visualization
 */
export default function WaterQualityPage() {
    const [waterData, setWaterData] = useState([...mockWaterQuality]);
    const [showForm, setShowForm] = useState(false);
    const [newReading, setNewReading] = useState({
        village_name: '',
        water_source: '',
        ph_level: '',
        turbidity: '',
        temperature: '',
    });
    const [lastResult, setLastResult] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        const ph = parseFloat(newReading.ph_level);
        const turbidity = parseFloat(newReading.turbidity);
        const temperature = parseFloat(newReading.temperature);

        const safety = checkWaterSafety(ph, turbidity, temperature);

        const newEntry = {
            id: waterData.length + 1,
            village_name: newReading.village_name,
            water_source: newReading.water_source,
            ph_level: ph,
            turbidity,
            temperature,
            is_safe: safety.is_safe,
            alert_message: safety.alert_message,
            created_at: new Date().toISOString().slice(0, 10),
        };

        setWaterData((prev) => [newEntry, ...prev]);
        setLastResult(safety);
        setShowForm(false);
        setNewReading({ village_name: '', water_source: '', ph_level: '', turbidity: '', temperature: '' });
    };

    // pH Trend chart data
    const villagePHData = {};
    waterData.forEach((w) => {
        if (!villagePHData[w.village_name]) villagePHData[w.village_name] = [];
        villagePHData[w.village_name].push(w.ph_level);
    });

    const chartColors = [
        'rgba(239, 68, 68, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(139, 92, 246, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(59, 130, 246, 1)',
        'rgba(236, 72, 153, 1)',
        'rgba(251, 146, 60, 1)',
        'rgba(20, 184, 166, 1)',
    ];

    const phChartData = {
        labels: Object.keys(villagePHData),
        datasets: [
            {
                label: 'Latest pH Level',
                data: Object.values(villagePHData).map((arr) => arr[0]),
                backgroundColor: Object.values(villagePHData).map((arr) =>
                    arr[0] < 6.5 || arr[0] > 8.5 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(34, 197, 94, 0.7)'
                ),
                borderColor: Object.values(villagePHData).map((arr) =>
                    arr[0] < 6.5 || arr[0] > 8.5 ? 'rgba(239, 68, 68, 1)' : 'rgba(34, 197, 94, 1)'
                ),
                borderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8,
                showLine: false,
            },
        ],
    };

    const phChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', cornerRadius: 8 },
        },
        scales: {
            y: {
                min: 4,
                max: 10,
                ticks: { font: { family: 'Inter', size: 11 } },
                grid: { color: 'rgba(0,0,0,0.05)' },
            },
            x: {
                ticks: { font: { family: 'Inter', size: 10 }, maxRotation: 45 },
                grid: { display: false },
            },
        },
    };

    const unsafeCount = waterData.filter((w) => !w.is_safe).length;
    const safeCount = waterData.filter((w) => w.is_safe).length;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <Droplets size={24} className="text-primary-600" />
                        Water Quality Monitoring
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Monitor pH, turbidity, and temperature of water sources
                    </p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all text-sm shadow-lg shadow-primary-500/20"
                >
                    <Plus size={16} />
                    New Reading
                </button>
            </div>

            {/* Alert after submission */}
            {lastResult && (
                <div
                    className={`p-4 rounded-xl border ${lastResult.is_safe
                            ? 'bg-green-50 border-green-200 text-green-700'
                            : 'bg-red-50 border-red-200 text-red-700'
                        } flex items-start gap-3`}
                >
                    {lastResult.is_safe ? (
                        <CheckCircle size={20} className="mt-0.5 flex-shrink-0" />
                    ) : (
                        <AlertTriangle size={20} className="mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                        <p className="font-semibold text-sm">
                            {lastResult.is_safe ? 'Water is Safe' : 'Water Quality Alert!'}
                        </p>
                        {lastResult.alerts.length > 0 && (
                            <ul className="mt-1 space-y-0.5 text-sm">
                                {lastResult.alerts.map((alert, i) => (
                                    <li key={i}>• {alert}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            )}

            {/* New Reading Form */}
            {showForm && (
                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up"
                >
                    <h3 className="font-semibold text-gray-800 mb-4">New Water Quality Reading</h3>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1.5">Village</label>
                            <select
                                value={newReading.village_name}
                                onChange={(e) => setNewReading((p) => ({ ...p, village_name: e.target.value }))}
                                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-primary-400"
                                required
                            >
                                <option value="">Select</option>
                                {villages.map((v) => (
                                    <option key={v} value={v}>{v}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1.5">Water Source</label>
                            <select
                                value={newReading.water_source}
                                onChange={(e) => setNewReading((p) => ({ ...p, water_source: e.target.value }))}
                                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white outline-none focus:border-primary-400"
                                required
                            >
                                <option value="">Select</option>
                                {waterSources.map((ws) => (
                                    <option key={ws} value={ws}>{ws}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1.5 flex items-center gap-1">
                                <FlaskConical size={12} /> pH Level
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="14"
                                value={newReading.ph_level}
                                onChange={(e) => setNewReading((p) => ({ ...p, ph_level: e.target.value }))}
                                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400"
                                placeholder="6.5-8.5"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1.5 flex items-center gap-1">
                                <Waves size={12} /> Turbidity (NTU)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                value={newReading.turbidity}
                                onChange={(e) => setNewReading((p) => ({ ...p, turbidity: e.target.value }))}
                                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400"
                                placeholder="<5 safe"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-1.5 flex items-center gap-1">
                                <Thermometer size={12} /> Temp (°C)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                value={newReading.temperature}
                                onChange={(e) => setNewReading((p) => ({ ...p, temperature: e.target.value }))}
                                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-primary-400"
                                placeholder="<30°C"
                                required
                            />
                        </div>
                    </div>
                    <div className="mt-4 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setShowForm(false)}
                            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-primary-500 text-white font-medium rounded-xl hover:bg-primary-600 transition-all text-sm"
                        >
                            Submit Reading
                        </button>
                    </div>
                </form>
            )}

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                        <Droplets size={22} className="text-blue-500" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-gray-900">{waterData.length}</p>
                        <p className="text-xs text-gray-500">Total Readings</p>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                        <CheckCircle size={22} className="text-green-500" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-green-600">{safeCount}</p>
                        <p className="text-xs text-gray-500">Safe Sources</p>
                    </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center">
                        <AlertTriangle size={22} className="text-red-500" />
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-red-600">{unsafeCount}</p>
                        <p className="text-xs text-gray-500">Unsafe Sources</p>
                    </div>
                </div>
            </div>

            {/* pH Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FlaskConical size={18} className="text-primary-600" />
                    pH Levels by Village
                </h3>
                <div className="h-[250px] relative">
                    {/* Safe range indicator */}
                    <div className="absolute top-0 right-0 flex gap-3 text-xs text-gray-400 z-10">
                        <span>Safe range: 6.5-8.5</span>
                    </div>
                    <Line data={phChartData} options={phChartOptions} />
                </div>
            </div>

            {/* Water Quality Records Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-gray-800">Recent Readings</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Village</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Source</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">pH</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Turbidity</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Temp</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Status</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {waterData.slice(0, 15).map((w) => (
                                <tr key={w.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{w.village_name}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{w.water_source}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`text-sm font-medium ${w.ph_level < 6.5 || w.ph_level > 8.5 ? 'text-red-600' : 'text-green-600'
                                                }`}
                                        >
                                            {w.ph_level}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`text-sm font-medium ${w.turbidity > 5 ? 'text-red-600' : 'text-green-600'
                                                }`}
                                        >
                                            {w.turbidity} NTU
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{w.temperature}°C</td>
                                    <td className="px-4 py-3">
                                        {w.is_safe ? (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700 border border-green-200">
                                                <CheckCircle size={10} /> Safe
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-100 text-red-700 border border-red-200">
                                                <AlertTriangle size={10} /> Unsafe
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-500">{w.created_at}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
