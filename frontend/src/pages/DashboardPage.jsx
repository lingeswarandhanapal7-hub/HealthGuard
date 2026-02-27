import { useMemo } from 'react';
import {
    Chart as ChartJS,
    ArcElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Pie, Line, Bar } from 'react-chartjs-2';
import { StatBentoCard, StatBentoGrid } from '../components/MagicBento/MagicBento';
import {
    Users,
    Activity,
    AlertTriangle,
    Droplets,
    MapPin,
    TrendingUp,
    ShieldAlert,
    Heart,
} from 'lucide-react';
import { getDashboardStats, mockPatients, mockAlerts, villages } from '../data/mockData';

// Register Chart.js modules
ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

/**
 * DashboardPage - Admin Panel with charts, stats, risk indicators, and alerts
 */
export default function DashboardPage() {
    const stats = useMemo(() => getDashboardStats(), []);

    // ---- Disease Distribution Pie Chart ----
    const pieData = {
        labels: Object.keys(stats.diseaseCounts),
        datasets: [
            {
                data: Object.values(stats.diseaseCounts),
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)',   // Cholera - Red
                    'rgba(245, 158, 11, 0.8)',  // Typhoid - Amber
                    'rgba(139, 92, 246, 0.8)',  // Dysentery - Purple
                    'rgba(16, 185, 129, 0.8)', // Hepatitis A - Green
                ],
                borderColor: [
                    'rgba(239, 68, 68, 1)',
                    'rgba(245, 158, 11, 1)',
                    'rgba(139, 92, 246, 1)',
                    'rgba(16, 185, 129, 1)',
                ],
                borderWidth: 2,
            },
        ],
    };

    const pieOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { padding: 15, usePointStyle: true, pointStyleWidth: 10, font: { size: 12, family: 'Inter' } },
            },
            tooltip: {
                backgroundColor: 'rgba(0,0,0,0.8)',
                titleFont: { family: 'Inter' },
                bodyFont: { family: 'Inter' },
                padding: 12,
                cornerRadius: 8,
            },
        },
    };

    // ---- Monthly Trend Line Chart ----
    const months = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];
    const lineData = {
        labels: months,
        datasets: [
            {
                label: 'Cholera',
                data: [3, 5, 4, 6, 5, 4],
                borderColor: 'rgba(239, 68, 68, 1)',
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                tension: 0.4,
                fill: true,
            },
            {
                label: 'Typhoid',
                data: [2, 3, 2, 4, 3, 2],
                borderColor: 'rgba(245, 158, 11, 1)',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                tension: 0.4,
                fill: true,
            },
            {
                label: 'Dysentery',
                data: [1, 2, 3, 2, 2, 3],
                borderColor: 'rgba(139, 92, 246, 1)',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                tension: 0.4,
                fill: true,
            },
            {
                label: 'Hepatitis A',
                data: [0, 1, 1, 0, 1, 1],
                borderColor: 'rgba(16, 185, 129, 1)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
            },
        ],
    };

    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: { usePointStyle: true, pointStyleWidth: 10, font: { size: 11, family: 'Inter' } },
            },
            tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', cornerRadius: 8 },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                ticks: { font: { family: 'Inter', size: 11 } },
            },
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 11 } },
            },
        },
    };

    // ---- Village-wise Cases Bar Chart ----
    const barData = {
        labels: Object.keys(stats.villageCounts),
        datasets: [
            {
                label: 'Reported Cases',
                data: Object.values(stats.villageCounts),
                backgroundColor: Object.keys(stats.villageCounts).map((v) => {
                    const risk = stats.villageRisk[v];
                    if (risk === 'High') return 'rgba(239, 68, 68, 0.7)';
                    if (risk === 'Moderate') return 'rgba(245, 158, 11, 0.7)';
                    return 'rgba(34, 197, 94, 0.7)';
                }),
                borderColor: Object.keys(stats.villageCounts).map((v) => {
                    const risk = stats.villageRisk[v];
                    if (risk === 'High') return 'rgba(239, 68, 68, 1)';
                    if (risk === 'Moderate') return 'rgba(245, 158, 11, 1)';
                    return 'rgba(34, 197, 94, 1)';
                }),
                borderWidth: 1,
                borderRadius: 6,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: { backgroundColor: 'rgba(0,0,0,0.8)', cornerRadius: 8 },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: { color: 'rgba(0,0,0,0.05)' },
                ticks: { stepSize: 1, font: { family: 'Inter', size: 11 } },
            },
            x: {
                grid: { display: false },
                ticks: { font: { family: 'Inter', size: 10 }, maxRotation: 45 },
            },
        },
    };

    // Risk color helper
    const riskColor = (risk) => {
        if (risk === 'High') return 'bg-red-100 text-red-700 border-red-200';
        if (risk === 'Moderate') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        return 'bg-green-100 text-green-700 border-green-200';
    };

    const riskDot = (risk) => {
        if (risk === 'High') return 'bg-red-500';
        if (risk === 'Moderate') return 'bg-yellow-500';
        return 'bg-green-500';
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500 mt-1">
                    Overview of waterborne disease monitoring across rural Northeast India
                </p>
            </div>

            {/* Bento Stats Grid */}
            <StatBentoGrid>
                <StatBentoCard
                    icon={<Users size={20} className="text-blue-400" />}
                    label="Total Cases"
                    value={stats.totalCases}
                    description="Reported patients"
                />
                <StatBentoCard
                    icon={<AlertTriangle size={20} className="text-red-400" />}
                    label="Active Alerts"
                    value={stats.activeAlerts}
                    description="Unresolved alerts"
                    glowColor="239, 68, 68"
                />
                <StatBentoCard
                    icon={<MapPin size={20} className="text-emerald-400" />}
                    label="Villages"
                    value={stats.villagesMonitored}
                    description="Monitored areas"
                    glowColor="16, 185, 129"
                />
                <StatBentoCard
                    icon={<Droplets size={20} className="text-amber-400" />}
                    label="Unsafe Water"
                    value={stats.unsafeWaterSources}
                    description="Sources flagged"
                    glowColor="245, 158, 11"
                />
            </StatBentoGrid>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Disease Pie Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up stagger-1">
                    <div className="flex items-center gap-2 mb-4">
                        <Activity size={18} className="text-primary-600" />
                        <h3 className="font-semibold text-gray-800">Disease Distribution</h3>
                    </div>
                    <div className="h-[280px]">
                        <Pie data={pieData} options={pieOptions} />
                    </div>
                </div>

                {/* Monthly Trend Line Chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up stagger-2">
                    <div className="flex items-center gap-2 mb-4">
                        <TrendingUp size={18} className="text-primary-600" />
                        <h3 className="font-semibold text-gray-800">Monthly Disease Trends</h3>
                    </div>
                    <div className="h-[280px]">
                        <Line data={lineData} options={lineOptions} />
                    </div>
                </div>
            </div>

            {/* Second Row: Bar Chart + Village Risk */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Village Cases Bar Chart */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up stagger-3">
                    <div className="flex items-center gap-2 mb-4">
                        <MapPin size={18} className="text-primary-600" />
                        <h3 className="font-semibold text-gray-800">Village-wise Cases</h3>
                    </div>
                    <div className="h-[280px]">
                        <Bar data={barData} options={barOptions} />
                    </div>
                </div>

                {/* Village Risk Indicator */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fade-in-up stagger-4">
                    <div className="flex items-center gap-2 mb-4">
                        <ShieldAlert size={18} className="text-primary-600" />
                        <h3 className="font-semibold text-gray-800">Village Risk Levels</h3>
                    </div>
                    <div className="space-y-3 max-h-[280px] overflow-y-auto pr-2">
                        {Object.entries(stats.villageRisk)
                            .sort((a, b) => {
                                const order = { High: 0, Moderate: 1, Low: 2 };
                                return order[a[1]] - order[b[1]];
                            })
                            .map(([village, risk]) => (
                                <div
                                    key={village}
                                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100 hover:shadow-md transition-all"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-3 h-3 rounded-full ${riskDot(risk)} ${risk === 'High' ? 'animate-pulse' : ''}`} />
                                        <div>
                                            <p className="text-sm font-medium text-gray-800">{village}</p>
                                            <p className="text-xs text-gray-500">
                                                {stats.villageCounts[village]} case{stats.villageCounts[village] > 1 ? 's' : ''}
                                            </p>
                                        </div>
                                    </div>
                                    <span
                                        className={`text-xs font-semibold px-3 py-1 rounded-full border ${riskColor(risk)}`}
                                    >
                                        {risk}
                                    </span>
                                </div>
                            ))}

                        {/* Legend */}
                        <div className="flex items-center gap-4 pt-3 border-t border-gray-100 mt-3">
                            <div className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                                <span className="text-[10px] text-gray-500">Low (&lt;3)</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                                <span className="text-[10px] text-gray-500">Moderate (3-4)</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                                <span className="text-[10px] text-gray-500">High (≥5)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Alerts */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center gap-2 mb-4">
                    <Heart size={18} className="text-red-500" />
                    <h3 className="font-semibold text-gray-800">Recent Alerts</h3>
                </div>
                <div className="space-y-3">
                    {mockAlerts
                        .filter((a) => !a.is_resolved)
                        .map((alert) => (
                            <div
                                key={alert.id}
                                className={`p-4 rounded-xl border-l-4 ${alert.severity === 'critical'
                                        ? 'border-l-red-500 bg-red-50'
                                        : 'border-l-yellow-500 bg-yellow-50'
                                    }`}
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span
                                                className={`text-xs font-bold uppercase tracking-wider ${alert.severity === 'critical' ? 'text-red-600' : 'text-yellow-600'
                                                    }`}
                                            >
                                                {alert.alert_type.replace(/_/g, ' ')}
                                            </span>
                                            <span className="text-xs text-gray-400">— {alert.village_name}</span>
                                        </div>
                                        <p className="text-sm text-gray-700">{alert.message}</p>
                                    </div>
                                    <span className="text-xs text-gray-400 whitespace-nowrap ml-4">
                                        {alert.created_at}
                                    </span>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}
