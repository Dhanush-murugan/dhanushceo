'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const PerformanceCharts = dynamic(() => import('@/components/PerformanceCharts'), { ssr: false });

interface PerformanceData {
  productivity: number;
  quality: number;
  teamwork: number;
  communication: number;
  punctuality: number;
  overall: number;
  monthly: number[];
}

export default function MyPerformancePage() {
  const [data, setData] = useState<PerformanceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      const user = JSON.parse(stored);
      setUserName(`${user.firstName} ${user.lastName}`);
      fetch(`/api/performance?employeeId=${user.id}`)
        .then((r) => r.json())
        .then((d) => {
          setData(d);
          setLoading(false);
        });
    }
  }, []);

  if (loading || !data) {
    return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-2xl" /></div>;
  }

  const getGrade = (score: number) => {
    if (score >= 90) return { grade: 'A+', color: 'text-green-600', bg: 'bg-green-100' };
    if (score >= 85) return { grade: 'A', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (score >= 80) return { grade: 'B+', color: 'text-indigo-600', bg: 'bg-indigo-100' };
    if (score >= 75) return { grade: 'B', color: 'text-amber-600', bg: 'bg-amber-100' };
    return { grade: 'C', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const grade = getGrade(data.overall);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Performance</h1>
        <p className="text-sm text-gray-500">{userName} — Performance Dashboard</p>
      </div>

      {/* Overall Score Banner */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="text-center">
            <div className="w-28 h-28 rounded-full border-4 border-primary-500 flex items-center justify-center bg-primary-50">
              <div>
                <p className="text-3xl font-bold text-primary-600">{data.overall}%</p>
                <p className="text-xs text-primary-400">Overall</p>
              </div>
            </div>
          </div>
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
              <h2 className="text-xl font-bold text-gray-800">Performance Grade</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${grade.bg} ${grade.color}`}>
                {grade.grade}
              </span>
            </div>
            <p className="text-gray-500 text-sm">
              {data.overall >= 90 ? 'Outstanding performance! You are one of our top performers.' :
               data.overall >= 85 ? 'Excellent work! Keep up the great performance.' :
               data.overall >= 80 ? 'Good performance. There is room for improvement in some areas.' :
               data.overall >= 75 ? 'Satisfactory performance. Focus on improving weak areas.' :
               'Needs improvement. Please discuss with your manager.'}
            </p>
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: 'Productivity', value: data.productivity, icon: '⚡' },
          { label: 'Quality', value: data.quality, icon: '✨' },
          { label: 'Teamwork', value: data.teamwork, icon: '🤝' },
          { label: 'Communication', value: data.communication, icon: '💬' },
          { label: 'Punctuality', value: data.punctuality, icon: '⏰' },
        ].map((metric) => {
          const g = getGrade(metric.value);
          return (
            <div key={metric.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center">
              <div className="text-2xl mb-1">{metric.icon}</div>
              <p className={`text-xl font-bold ${g.color}`}>{metric.value}%</p>
              <p className="text-xs text-gray-500">{metric.label}</p>
              <div className="w-full bg-gray-100 rounded-full h-1.5 mt-2">
                <div
                  className={`h-1.5 rounded-full ${
                    metric.value >= 90 ? 'bg-green-500' :
                    metric.value >= 80 ? 'bg-blue-500' :
                    metric.value >= 70 ? 'bg-amber-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Detailed Analysis</h3>
        <PerformanceCharts data={data} />
      </div>
    </div>
  );
}
