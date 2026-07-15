'use client';

import { useEffect, useState } from 'react';

interface LeaveRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: string;
  appliedOn: string;
}

interface LeaveBalance {
  casual: number; sick: number; earned: number;
  casualUsed: number; sickUsed: number; earnedUsed: number;
}

export default function MyLeavesPage() {
  const [leaves, setLeaves] = useState<LeaveRecord[]>([]);
  const [balance, setBalance] = useState<LeaveBalance | null>(null);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState('');
  const [showApply, setShowApply] = useState(false);
  const [newLeave, setNewLeave] = useState({
    type: 'Casual Leave',
    startDate: '',
    endDate: '',
    reason: '',
  });
  const [submitMsg, setSubmitMsg] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      const user = JSON.parse(stored);
      setUserId(user.id);
      Promise.all([
        fetch(`/api/leaves?employeeId=${user.id}`).then((r) => r.json()),
        fetch(`/api/leave-balance?employeeId=${user.id}`).then((r) => r.json()),
      ]).then(([leavesData, balanceData]) => {
        setLeaves(leavesData);
        setBalance(balanceData);
        setLoading(false);
      });
    }
  }, []);

  const handleApply = async () => {
    if (!newLeave.startDate || !newLeave.endDate || !newLeave.reason) {
      setSubmitMsg('Please fill all fields');
      return;
    }
    const start = new Date(newLeave.startDate);
    const end = new Date(newLeave.endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const res = await fetch('/api/leaves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        employeeId: userId,
        type: newLeave.type,
        startDate: newLeave.startDate,
        endDate: newLeave.endDate,
        days,
        reason: newLeave.reason,
      }),
    });

    if (res.ok) {
      const created = await res.json();
      setLeaves([created, ...leaves]);
      setShowApply(false);
      setNewLeave({ type: 'Casual Leave', startDate: '', endDate: '', reason: '' });
      setSubmitMsg('Leave application submitted successfully!');
      setTimeout(() => setSubmitMsg(''), 3000);
    }
  };

  const totalUsed = leaves.filter((l) => l.status === 'approved').reduce((sum, l) => sum + l.days, 0);

  if (loading) {
    return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-2xl" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Leaves</h1>
          <p className="text-sm text-gray-500">View balance and apply for leaves</p>
        </div>
        <button
          onClick={() => setShowApply(!showApply)}
          className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium text-sm transition-colors shadow-lg shadow-primary-500/25"
        >
          {showApply ? 'Cancel' : '+ Apply for Leave'}
        </button>
      </div>

      {submitMsg && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-xl text-sm">
          ✅ {submitMsg}
        </div>
      )}

      {/* Leave Balance */}
      {balance && (
        <div className="grid grid-cols-3 gap-4">
          <BalanceCard type="Casual Leave" total={balance.casual} used={balance.casualUsed} color="blue" />
          <BalanceCard type="Sick Leave" total={balance.sick} used={balance.sickUsed} color="red" />
          <BalanceCard type="Earned Leave" total={balance.earned} used={balance.earnedUsed} color="purple" />
        </div>
      )}

      {/* Apply Form */}
      {showApply && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 animate-fadeIn">
          <h3 className="font-bold text-gray-800 mb-4">Apply for Leave</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
              <select
                value={newLeave.type}
                onChange={(e) => setNewLeave({ ...newLeave, type: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              >
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Earned Leave</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
              <input
                type="text"
                value={newLeave.reason}
                onChange={(e) => setNewLeave({ ...newLeave, reason: e.target.value })}
                placeholder="Enter reason..."
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="date"
                value={newLeave.startDate}
                onChange={(e) => setNewLeave({ ...newLeave, startDate: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input
                type="date"
                value={newLeave.endDate}
                onChange={(e) => setNewLeave({ ...newLeave, endDate: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
          </div>
          <button
            onClick={handleApply}
            className="mt-4 px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-medium text-sm transition-colors"
          >
            Submit Application
          </button>
        </div>
      )}

      {/* Summary */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap items-center gap-6 text-sm">
        <div>
          <span className="text-gray-500">Total Applications:</span>
          <span className="font-bold text-gray-800 ml-1">{leaves.length}</span>
        </div>
        <div>
          <span className="text-gray-500">Total Leave Days Used:</span>
          <span className="font-bold text-gray-800 ml-1">{totalUsed}</span>
        </div>
        <div>
          <span className="text-gray-500">Pending:</span>
          <span className="font-bold text-amber-600 ml-1">{leaves.filter((l) => l.status === 'pending').length}</span>
        </div>
      </div>

      {/* Leave History */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 pb-0">
          <h3 className="font-bold text-gray-800 mb-4">Leave History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="px-6 pb-3 font-medium">Type</th>
                <th className="px-6 pb-3 font-medium">Duration</th>
                <th className="px-6 pb-3 font-medium hidden sm:table-cell">Days</th>
                <th className="px-6 pb-3 font-medium hidden md:table-cell">Reason</th>
                <th className="px-6 pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {leaves.map((leave) => (
                <tr key={leave.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      leave.type === 'Sick Leave' ? 'bg-red-100 text-red-700' :
                      leave.type === 'Casual Leave' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {leave.type}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-gray-600">
                    {new Date(leave.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    {leave.startDate !== leave.endDate && ` - ${new Date(leave.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`}
                  </td>
                  <td className="px-6 py-3 font-medium text-gray-800 hidden sm:table-cell">{leave.days}</td>
                  <td className="px-6 py-3 text-gray-600 hidden md:table-cell max-w-xs truncate">{leave.reason}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      leave.status === 'approved' ? 'bg-green-100 text-green-700' :
                      leave.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {leave.status.charAt(0).toUpperCase() + leave.status.slice(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {leaves.length === 0 && (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">📝</div>
            <p className="text-gray-500">No leave records found</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BalanceCard({ type, total, used, color }: { type: string; total: number; used: number; color: string }) {
  const remaining = total - used;
  const percentage = (used / total) * 100;
  const colors: Record<string, { bg: string; bar: string; text: string }> = {
    blue: { bg: 'bg-blue-50', bar: 'bg-blue-500', text: 'text-blue-700' },
    red: { bg: 'bg-red-50', bar: 'bg-red-500', text: 'text-red-700' },
    purple: { bg: 'bg-purple-50', bar: 'bg-purple-500', text: 'text-purple-700' },
  };
  const c = colors[color] || colors.blue;

  return (
    <div className={`${c.bg} rounded-xl p-4`}>
      <p className="text-xs font-medium text-gray-500 mb-2">{type}</p>
      <p className={`text-2xl font-bold ${c.text}`}>{remaining}</p>
      <p className="text-xs text-gray-400">of {total} remaining</p>
      <div className="w-full bg-white/60 rounded-full h-1.5 mt-2">
        <div className={`h-1.5 rounded-full ${c.bar}`} style={{ width: `${percentage}%` }} />
      </div>
      <p className="text-xs text-gray-400 mt-1">{used} used</p>
    </div>
  );
}
