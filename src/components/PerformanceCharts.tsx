'use client';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  Legend
} from 'recharts';

interface PerformanceData {
  productivity: number;
  quality: number;
  teamwork: number;
  communication: number;
  punctuality: number;
  overall: number;
  monthly: number[];
}

export default function PerformanceCharts({ data }: { data: PerformanceData }) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const monthlyData = data.monthly.map((value, index) => ({
    month: months[index],
    score: value,
  }));

  const radarData = [
    { metric: 'Productivity', value: data.productivity },
    { metric: 'Quality', value: data.quality },
    { metric: 'Teamwork', value: data.teamwork },
    { metric: 'Communication', value: data.communication },
    { metric: 'Punctuality', value: data.punctuality },
  ];

  const barData = [
    { name: 'Productivity', value: data.productivity, fill: '#3b82f6' },
    { name: 'Quality', value: data.quality, fill: '#22c55e' },
    { name: 'Teamwork', value: data.teamwork, fill: '#f59e0b' },
    { name: 'Communication', value: data.communication, fill: '#8b5cf6' },
    { name: 'Punctuality', value: data.punctuality, fill: '#ec4899' },
  ];

  return (
    <div className="space-y-8">
      {/* Overall Score */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-4 border-primary-500 bg-primary-50">
          <span className="text-3xl font-bold text-primary-600">{data.overall}%</span>
        </div>
        <p className="text-sm text-gray-500 mt-2">Overall Performance Score</p>
      </div>

      {/* Monthly Trend */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Monthly Performance Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" fontSize={12} />
            <YAxis domain={[60, 100]} fontSize={12} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
            />
            <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Radar Chart */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Skill Breakdown</h3>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="metric" fontSize={11} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} fontSize={10} />
            <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Bar Chart */}
      <div>
        <h3 className="font-semibold text-gray-800 mb-3">Category Scores</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" fontSize={11} />
            <YAxis domain={[0, 100]} fontSize={12} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
