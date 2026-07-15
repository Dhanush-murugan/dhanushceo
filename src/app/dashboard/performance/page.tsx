'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const PerformanceCharts = dynamic(() => import('@/components/PerformanceCharts'), { ssr: false });

interface PerformanceRecord {
  employeeId: string;
  employeeName: string;
  designation: string;
  department: string;
  productivity: number;
  quality: number;
  teamwork: number;
  communication: number;
  punctuality: number;
  overall: number;
  monthly: number[];
}

export default function PerformancePage() {
  const [data, setData] = useState<PerformanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEmp, setSelectedEmp] = useState<PerformanceRecord | null>(null);
  const [sortBy, setSortBy] = useState<'overall' | 'productivity' | 'quality'>('overall');

  useEffect(() => {
    fetch('/api/performance')
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      });
  }, []);

  const sorted = [...data].sort((a, b) => b[sortBy] - a[sortBy]);
  const avgPerf = data.length > 0 ? Math.round(data.reduce((s, d) => s + d.overall, 0) / data.length) : 0;
  const topPerformer = sorted[0];

  if (loading) {
    return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-2xl" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Team Performance</h1>
        <p className="text-sm text-gray-500">Monitor and analyze employee performance metrics</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-2xl font-bold text-primary-600">{avgPerf}%</p>
          <p className="text-xs text-gray-500">Avg Performance</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-2xl font-bold text-green-600">{data.filter((d) => d.overall >= 85).length}</p>
          <p className="text-xs text-gray-500">High Performers</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <p className="text-2xl font-bold text-amber-600">{data.filter((d) => d.overall >= 70 && d.overall < 85).length}</p>
          <p className="text-xs text-gray-500">Average Performers</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4">
          <div className="text-sm font-semibold text-gray-800">{topPerformer?.employeeName}</div>
          <p className="text-xs text-gray-500">Top Performer ({topPerformer?.overall}%)</p>
        </div>
      </div>

      {/* Sort */}
      <div className="flex gap-2 flex-wrap">
        <span className="text-sm text-gray-500 py-2">Sort by:</span>
        {(['overall', 'productivity', 'quality'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSortBy(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              sortBy === s ? 'bg-primary-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Performance Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-500">
                <th className="px-6 py-3 font-medium">#</th>
                <th className="px-6 py-3 font-medium">Employee</th>
                <th className="px-6 py-3 font-medium hidden sm:table-cell">Productivity</th>
                <th className="px-6 py-3 font-medium hidden sm:table-cell">Quality</th>
                <th className="px-6 py-3 font-medium hidden md:table-cell">Teamwork</th>
                <th className="px-6 py-3 font-medium hidden lg:table-cell">Communication</th>
                <th className="px-6 py-3 font-medium hidden lg:table-cell">Punctuality</th>
                <th className="px-6 py-3 font-medium">Overall</th>
                <th className="px-6 py-3 font-medium">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sorted.map((emp, idx) => (
                <tr key={emp.employeeId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 font-medium text-gray-400">{idx + 1}</td>
                  <td className="px-6 py-3">
                    <div>
                      <p className="font-medium text-gray-800">{emp.employeeName}</p>
                      <p className="text-xs text-gray-400">{emp.designation}</p>
                    </div>
                  </td>
                  <td className="px-6 py-3 hidden sm:table-cell">
                    <ProgressBar value={emp.productivity} />
                  </td>
                  <td className="px-6 py-3 hidden sm:table-cell">
                    <ProgressBar value={emp.quality} />
                  </td>
                  <td className="px-6 py-3 hidden md:table-cell">
                    <ProgressBar value={emp.teamwork} />
                  </td>
                  <td className="px-6 py-3 hidden lg:table-cell">
                    <ProgressBar value={emp.communication} />
                  </td>
                  <td className="px-6 py-3 hidden lg:table-cell">
                    <ProgressBar value={emp.punctuality} />
                  </td>
                  <td className="px-6 py-3">
                    <span className={`text-lg font-bold ${
                      emp.overall >= 90 ? 'text-green-600' :
                      emp.overall >= 80 ? 'text-blue-600' :
                      emp.overall >= 70 ? 'text-amber-600' :
                      'text-red-600'
                    }`}>
                      {emp.overall}%
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <button
                      onClick={() => setSelectedEmp(emp)}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      View →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedEmp && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedEmp(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-800">{selectedEmp.employeeName}</h2>
                <p className="text-sm text-gray-500">{selectedEmp.designation} • {selectedEmp.department}</p>
              </div>
              <button onClick={() => setSelectedEmp(null)} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              <PerformanceCharts data={selectedEmp} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProgressBar({ value }: { value: number }) {
  const color = value >= 90 ? 'bg-green-500' : value >= 80 ? 'bg-blue-500' : value >= 70 ? 'bg-amber-500' : 'bg-red-500';
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 bg-gray-100 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${color}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-xs font-medium text-gray-600">{value}</span>
    </div>
  );
}
