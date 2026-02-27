import { useState, useMemo } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { mockPatients, getDashboardStats, mockWaterQuality, villages } from '../data/mockData';
import {
    FileText,
    Download,
    Calendar,
    TrendingUp,
    MapPin,
    BarChart3,
    Printer,
} from 'lucide-react';

/**
 * ReportsPage - Generate and download PDF reports with monthly summaries
 */
export default function ReportsPage() {
    const [selectedMonth, setSelectedMonth] = useState('2026-02');
    const stats = useMemo(() => getDashboardStats(), []);

    // Village risk ranking sorted by case count
    const villageRanking = useMemo(() => {
        return Object.entries(stats.villageCounts)
            .map(([village, count]) => ({
                village,
                count,
                risk: stats.villageRisk[village],
                unsafeWater: mockWaterQuality.filter((w) => w.village_name === village && !w.is_safe).length,
            }))
            .sort((a, b) => b.count - a.count);
    }, [stats]);

    // Disease summary
    const diseaseSummary = useMemo(() => {
        return Object.entries(stats.diseaseCounts).map(([disease, count]) => ({
            disease,
            count,
            percentage: ((count / stats.totalCases) * 100).toFixed(1),
        }));
    }, [stats]);

    // Generate PDF
    const generatePDF = () => {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.getWidth();

        // Header
        doc.setFillColor(30, 107, 184);
        doc.rect(0, 0, pageWidth, 35, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('HealthGuard NE', 14, 15);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Community Health Monitoring Report', 14, 22);
        doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`, 14, 29);

        // Summary Stats
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Summary Statistics', 14, 45);

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const summaryData = [
            ['Total Cases', stats.totalCases.toString()],
            ['Active Alerts', stats.activeAlerts.toString()],
            ['Villages Monitored', stats.villagesMonitored.toString()],
            ['Unsafe Water Sources', stats.unsafeWaterSources.toString()],
        ];

        autoTable(doc, {
            startY: 50,
            body: summaryData,
            theme: 'grid',
            styles: { fontSize: 10, cellPadding: 4 },
            columnStyles: {
                0: { fontStyle: 'bold', fillColor: [240, 247, 255] },
                1: { halign: 'center' },
            },
        });

        // Disease Distribution
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Disease Distribution', 14, doc.lastAutoTable.finalY + 15);

        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 20,
            head: [['Disease', 'Cases', 'Percentage']],
            body: diseaseSummary.map((d) => [d.disease, d.count.toString(), `${d.percentage}%`]),
            theme: 'striped',
            headStyles: { fillColor: [30, 107, 184], textColor: 255, fontSize: 10 },
            styles: { fontSize: 10, cellPadding: 4 },
        });

        // Village Risk Ranking
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Village Risk Ranking', 14, doc.lastAutoTable.finalY + 15);

        autoTable(doc, {
            startY: doc.lastAutoTable.finalY + 20,
            head: [['Rank', 'Village', 'Cases', 'Risk Level', 'Unsafe Water']],
            body: villageRanking.map((v, i) => [
                (i + 1).toString(),
                v.village,
                v.count.toString(),
                v.risk,
                v.unsafeWater.toString(),
            ]),
            theme: 'striped',
            headStyles: { fillColor: [30, 107, 184], textColor: 255, fontSize: 10 },
            styles: { fontSize: 10, cellPadding: 4 },
            didParseCell: (data) => {
                if (data.column.index === 3 && data.section === 'body') {
                    if (data.cell.raw === 'High') {
                        data.cell.styles.textColor = [220, 38, 38];
                        data.cell.styles.fontStyle = 'bold';
                    } else if (data.cell.raw === 'Moderate') {
                        data.cell.styles.textColor = [217, 119, 6];
                    }
                }
            },
        });

        // Footer
        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text(
                `HealthGuard NE - Page ${i} of ${pageCount}`,
                pageWidth / 2,
                doc.internal.pageSize.getHeight() - 10,
                { align: 'center' }
            );
        }

        doc.save(`healthguard_report_${selectedMonth}.pdf`);
    };

    // Risk badge color
    const riskColor = (risk) => {
        if (risk === 'High') return 'bg-red-100 text-red-700';
        if (risk === 'Moderate') return 'bg-yellow-100 text-yellow-700';
        return 'bg-green-100 text-green-700';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                        <FileText size={24} className="text-primary-600" />
                        Reports
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Generate monthly summaries and village risk reports
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl">
                        <Calendar size={16} className="text-gray-400" />
                        <input
                            type="month"
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                            className="text-sm outline-none bg-transparent"
                        />
                    </div>
                    <button
                        id="download-pdf"
                        onClick={generatePDF}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all text-sm shadow-lg shadow-primary-500/20"
                    >
                        <Download size={16} />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                            <BarChart3 size={20} className="text-blue-500" />
                        </div>
                        <p className="text-xs text-gray-500 uppercase font-semibold">Total Cases</p>
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalCases}</p>
                </div>
                {diseaseSummary.slice(0, 3).map((d) => (
                    <div key={d.disease} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                                <TrendingUp size={20} className="text-purple-500" />
                            </div>
                            <p className="text-xs text-gray-500 uppercase font-semibold">{d.disease}</p>
                        </div>
                        <p className="text-3xl font-bold text-gray-900">{d.count}</p>
                        <p className="text-xs text-gray-400 mt-1">{d.percentage}% of total</p>
                    </div>
                ))}
            </div>

            {/* Disease Summary Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <TrendingUp size={18} className="text-primary-600" />
                    Disease Summary
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Disease</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Cases</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Percentage</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Distribution</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {diseaseSummary.map((d) => (
                                <tr key={d.disease} className="hover:bg-blue-50/30">
                                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{d.disease}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{d.count}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{d.percentage}%</td>
                                    <td className="px-4 py-3">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-primary-500 rounded-full"
                                                    style={{ width: `${d.percentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Village Risk Ranking */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <MapPin size={18} className="text-primary-600" />
                    Village Risk Ranking
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100">
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Rank</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Village</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Cases</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Risk Level</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">Unsafe Water</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {villageRanking.map((v, i) => (
                                <tr key={v.village} className="hover:bg-blue-50/30">
                                    <td className="px-4 py-3">
                                        <span
                                            className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i < 3 ? 'bg-primary-100 text-primary-700' : 'bg-gray-100 text-gray-500'
                                                }`}
                                        >
                                            {i + 1}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{v.village}</td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{v.count}</td>
                                    <td className="px-4 py-3">
                                        <span
                                            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${riskColor(v.risk)}`}
                                        >
                                            {v.risk}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-sm text-gray-600">{v.unsafeWater} source(s)</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* PDF Preview Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 flex items-start gap-3">
                <Printer size={20} className="text-blue-500 mt-0.5 flex-shrink-0" />
                <div>
                    <p className="text-sm font-medium text-blue-800">PDF Report Generation</p>
                    <p className="text-xs text-blue-600 mt-1">
                        Click "Download PDF" to generate a comprehensive report including all summary statistics,
                        disease distribution, and village risk rankings. The report is formatted for print and
                        includes color-coded risk indicators.
                    </p>
                </div>
            </div>
        </div>
    );
}
