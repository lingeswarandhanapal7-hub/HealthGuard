import Sidebar from './Sidebar';
import { mockAlerts } from '../data/mockData';
import { AlertTriangle, X } from 'lucide-react';
import { useState } from 'react';

export default function Layout({ children }) {
    const activeAlerts = mockAlerts.filter((a) => !a.is_resolved && a.severity === 'critical');
    const [dismissedAlerts, setDismissedAlerts] = useState([]);

    const visibleAlerts = activeAlerts.filter((a) => !dismissedAlerts.includes(a.id));

    return (
        <div className="min-h-screen bg-[#F0F4F8]">
            <Sidebar />

            {/* Main content area */}
            <div className="lg:ml-64 min-h-screen">
                {/* Alert Banner */}
                {visibleAlerts.length > 0 && (
                    <div className="bg-gradient-to-r from-red-600 to-red-500 text-white">
                        {visibleAlerts.map((alert) => (
                            <div
                                key={alert.id}
                                className="flex items-center justify-between px-6 py-3 border-b border-red-400/30 last:border-b-0"
                            >
                                <div className="flex items-center gap-3">
                                    <AlertTriangle size={18} className="animate-pulse" />
                                    <span className="text-sm font-medium">
                                        <span className="font-bold">{alert.village_name}:</span>{' '}
                                        {alert.message}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setDismissedAlerts((prev) => [...prev, alert.id])}
                                    className="p-1 hover:bg-red-700/50 rounded transition-colors"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                {/* Page Content */}
                <main className="p-4 md:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}
