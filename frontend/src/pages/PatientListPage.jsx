import { useState, useMemo } from 'react';
import { mockPatients, villages } from '../data/mockData';
import {
    Users,
    Search,
    Filter,
    Download,
    ChevronDown,
    ChevronUp,
    AlertTriangle,
} from 'lucide-react';

/**
 * PatientListPage - Searchable, filterable patient records with CSV export
 */
export default function PatientListPage() {
    const [search, setSearch] = useState('');
    const [filterVillage, setFilterVillage] = useState('');
    const [filterDisease, setFilterDisease] = useState('');
    const [sortField, setSortField] = useState('created_at');
    const [sortDir, setSortDir] = useState('desc');

    const diseases = ['Cholera', 'Typhoid', 'Dysentery', 'Hepatitis A'];

    // Filter & sort patients
    const filteredPatients = useMemo(() => {
        let result = [...mockPatients];

        if (search) {
            const q = search.toLowerCase();
            result = result.filter(
                (p) =>
                    p.patient_name.toLowerCase().includes(q) ||
                    p.village_name.toLowerCase().includes(q) ||
                    p.predicted_disease.toLowerCase().includes(q)
            );
        }

        if (filterVillage) {
            result = result.filter((p) => p.village_name === filterVillage);
        }

        if (filterDisease) {
            result = result.filter((p) => p.predicted_disease === filterDisease);
        }

        result.sort((a, b) => {
            let aVal = a[sortField];
            let bVal = b[sortField];
            if (typeof aVal === 'string') aVal = aVal.toLowerCase();
            if (typeof bVal === 'string') bVal = bVal.toLowerCase();
            if (sortDir === 'asc') return aVal > bVal ? 1 : -1;
            return aVal < bVal ? 1 : -1;
        });

        return result;
    }, [search, filterVillage, filterDisease, sortField, sortDir]);

    // Toggle sort direction
    const toggleSort = (field) => {
        if (sortField === field) {
            setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortDir('asc');
        }
    };

    const SortIcon = ({ field }) => {
        if (sortField !== field) return <ChevronDown size={14} className="text-gray-300" />;
        return sortDir === 'asc' ? (
            <ChevronUp size={14} className="text-primary-500" />
        ) : (
            <ChevronDown size={14} className="text-primary-500" />
        );
    };

    // CSV Export
    const exportCSV = () => {
        const headers = ['Name', 'Age', 'Gender', 'Village', 'District', 'Water Source', 'Disease', 'Risk', 'Date'];
        const rows = filteredPatients.map((p) => [
            p.patient_name,
            p.age,
            p.gender,
            p.village_name,
            p.district,
            p.water_source,
            p.predicted_disease,
            p.risk_level,
            p.created_at,
        ]);

        const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `patient_records_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    };

    const riskBadge = (risk) => {
        if (risk === 'High') return 'bg-red-100 text-red-700 border-red-200';
        if (risk === 'Moderate') return 'bg-yellow-100 text-yellow-700 border-yellow-200';
        return 'bg-green-100 text-green-700 border-green-200';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <Users size={24} className="text-primary-600" />
                        Patient Records
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        {filteredPatients.length} of {mockPatients.length} records
                    </p>
                </div>
                <button
                    id="export-csv"
                    onClick={exportCSV}
                    className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-all text-sm shadow-sm"
                >
                    <Download size={16} />
                    Export CSV
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex-1 min-w-[200px] relative">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            id="search-patients"
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:border-primary-400 focus:ring-2 focus:ring-primary-100 transition-all outline-none"
                            placeholder="Search by name, village, or disease..."
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <Filter size={14} className="text-gray-400" />
                        <select
                            value={filterVillage}
                            onChange={(e) => setFilterVillage(e.target.value)}
                            className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:border-primary-400 outline-none"
                        >
                            <option value="">All Villages</option>
                            {villages.map((v) => (
                                <option key={v} value={v}>{v}</option>
                            ))}
                        </select>
                        <select
                            value={filterDisease}
                            onChange={(e) => setFilterDisease(e.target.value)}
                            className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:border-primary-400 outline-none"
                        >
                            <option value="">All Diseases</option>
                            {diseases.map((d) => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                {[
                                    { field: 'patient_name', label: 'Patient' },
                                    { field: 'age', label: 'Age' },
                                    { field: 'gender', label: 'Gender' },
                                    { field: 'village_name', label: 'Village' },
                                    { field: 'water_source', label: 'Water Source' },
                                    { field: 'predicted_disease', label: 'Disease' },
                                    { field: 'risk_level', label: 'Risk' },
                                    { field: 'created_at', label: 'Date' },
                                ].map(({ field, label }) => (
                                    <th
                                        key={field}
                                        onClick={() => toggleSort(field)}
                                        className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700 transition-colors"
                                    >
                                        <div className="flex items-center gap-1">
                                            {label}
                                            <SortIcon field={field} />
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredPatients.map((patient) => (
                                <tr key={patient.id} className="hover:bg-blue-50/30 transition-colors">
                                    <td className="px-4 py-3">
                                        <p className="text-sm font-medium text-gray-800">{patient.patient_name}</p>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{patient.age}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{patient.gender}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{patient.village_name}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{patient.water_source}</td>
                                    <td className="px-4 py-3">
                                        <span className="text-sm font-medium text-gray-800">{patient.predicted_disease}</span>
                                    </td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full border ${riskBadge(patient.risk_level)}`}
                                        >
                                            {patient.risk_level === 'High' && <AlertTriangle size={10} />}
                                            {patient.risk_level}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-500">{patient.created_at}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredPatients.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-sm">No patients match your filters</p>
                    </div>
                )}
            </div>
        </div>
    );
}
