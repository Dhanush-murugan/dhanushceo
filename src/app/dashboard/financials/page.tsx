'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const FinancialCharts = dynamic(() => import('@/components/FinancialCharts'), { ssr: false });

interface FinancialData {
  monthlyRevenue: number[];
  monthlyExpenses: number[];
  monthlyProfit: number[];
  totalRevenue: number;
  totalExpenses: number;
  totalProfit: number;
  months: string[];
  clientCount: number;
  projectsCompleted: number;
  projectsOngoing: number;
}

export default function FinancialsPage() {
  const [data, setData] = useState<FinancialData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/financials')
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading || !data) {
    return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-2xl" /></div>;
  }

  const formatCurrency = (value: number) => `₹${(value / 100000).toFixed(1)}L`;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Financial Overview</h1>
        <p className="text-sm text-gray-500">Company revenue, expenses, and profit analysis</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-5 text-white">
          <p className="text-sm text-green-100">Total Revenue</p>
          <p className="text-2xl sm:text-3xl font-bold mt-1">₹{(data.totalRevenue / 10000000).toFixed(1)} Cr</p>
          <p className="text-xs text-green-200 mt-2">FY 2024-25</p>
        </div>
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-2xl p-5 text-white">
          <p className="text-sm text-red-100">Total Expenses</p>
          <p className="text-2xl sm:text-3xl font-bold mt-1">₹{(data.totalExpenses / 10000000).toFixed(1)} Cr</p>
          <p className="text-xs text-red-200 mt-2">FY 2024-25</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-5 text-white col-span-2 lg:col-span-1">
          <p className="text-sm text-blue-100">Net Profit</p>
          <p className="text-2xl sm:text-3xl font-bold mt-1">₹{(data.totalProfit / 10000000).toFixed(1)} Cr</p>
          <p className="text-xs text-blue-200 mt-2">
            Margin: {((data.totalProfit / data.totalRevenue) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-primary-600">{data.clientCount}</p>
          <p className="text-xs text-gray-500">Active Clients</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{data.projectsCompleted}</p>
          <p className="text-xs text-gray-500">Projects Completed</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-amber-600">{data.projectsOngoing}</p>
          <p className="text-xs text-gray-500">Ongoing Projects</p>
        </div>
      </div>

      {/* Charts */}
      <FinancialCharts data={data} formatCurrency={formatCurrency} />

      {/* Monthly Breakdown Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Monthly Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 pr-4 font-medium">Month</th>
                <th className="pb-3 pr-4 font-medium text-right">Revenue</th>
                <th className="pb-3 pr-4 font-medium text-right">Expenses</th>
                <th className="pb-3 pr-4 font-medium text-right">Profit</th>
                <th className="pb-3 font-medium text-right">Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.months.map((month, i) => (
                <tr key={month} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 pr-4 font-medium text-gray-800">{month} 2024</td>
                  <td className="py-3 pr-4 text-right text-green-600 font-medium">{formatCurrency(data.monthlyRevenue[i])}</td>
                  <td className="py-3 pr-4 text-right text-red-600 font-medium">{formatCurrency(data.monthlyExpenses[i])}</td>
                  <td className="py-3 pr-4 text-right text-blue-600 font-bold">{formatCurrency(data.monthlyProfit[i])}</td>
                  <td className="py-3 text-right text-gray-600">
                    {((data.monthlyProfit[i] / data.monthlyRevenue[i]) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
