'use client';

import { useEffect, useState } from 'react';

interface UserProfile {
  id: string;
  role: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  dateOfBirth: string;
  joiningDate: string;
  address: string;
  aadhaar: string;
  salary: number;
  avatar: string;
  status: string;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [leaveBalance, setLeaveBalance] = useState<{
    casual: number; sick: number; earned: number;
    casualUsed: number; sickUsed: number; earnedUsed: number;
  } | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      const user = JSON.parse(stored);
      Promise.all([
        fetch(`/api/employees?id=${user.id}`).then((r) => r.json()),
        fetch(`/api/leave-balance?employeeId=${user.id}`).then((r) => r.json()),
      ]).then(([profileData, balanceData]) => {
        setProfile(profileData);
        setLeaveBalance(balanceData);
        setLoading(false);
      });
    }
  }, []);

  if (loading || !profile) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-48 bg-gray-200 rounded-2xl" />
        <div className="h-96 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  const yearsOfExp = Math.floor(
    (new Date().getTime() - new Date(profile.joiningDate).getTime()) / (365.25 * 24 * 60 * 60 * 1000)
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="gradient-bg h-32 sm:h-40 relative">
          <div className="absolute -bottom-12 sm:-bottom-14 left-6 sm:left-8">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl sm:text-3xl font-bold text-primary-600 border-4 border-white">
              {profile.avatar}
            </div>
          </div>
        </div>
        <div className="pt-16 sm:pt-18 px-6 sm:px-8 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="text-gray-500">{profile.designation}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  profile.role === 'ceo' ? 'bg-amber-100 text-amber-700' :
                  profile.role === 'manager' ? 'bg-purple-100 text-purple-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {profile.role.toUpperCase()}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  {profile.status.charAt(0).toUpperCase() + profile.status.slice(1)}
                </span>
                <span className="text-sm text-gray-400">ID: {profile.id}</span>
              </div>
            </div>
            <div className="text-sm text-gray-500">
              <p>{yearsOfExp}+ years at Dhanush</p>
            </div>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid sm:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-lg">👤</span> Personal Information
          </h3>
          <div className="space-y-4">
            <InfoRow label="Full Name" value={`${profile.firstName} ${profile.lastName}`} />
            <InfoRow label="Date of Birth" value={new Date(profile.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
            <InfoRow label="Email" value={profile.email} />
            <InfoRow label="Phone" value={profile.phone} />
            <InfoRow label="Address" value={profile.address} />
            <InfoRow label="Aadhaar Number" value={profile.aadhaar.replace(/(\d{4})/g, '$1 ').trim()} />
          </div>
        </div>

        {/* Work Info */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-lg">💼</span> Work Information
          </h3>
          <div className="space-y-4">
            <InfoRow label="Employee ID" value={profile.id} />
            <InfoRow label="Designation" value={profile.designation} />
            <InfoRow label="Department" value={profile.department} />
            <InfoRow label="Joining Date" value={new Date(profile.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
            <InfoRow label="Salary" value={`₹${profile.salary.toLocaleString('en-IN')}/month`} />
            <InfoRow label="Status" value={profile.status.charAt(0).toUpperCase() + profile.status.slice(1)} />
          </div>
        </div>
      </div>

      {/* Leave Balance */}
      {leaveBalance && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-lg">📅</span> Leave Balance
          </h3>
          <div className="grid grid-cols-3 gap-4">
            <LeaveCard
              type="Casual Leave"
              total={leaveBalance.casual}
              used={leaveBalance.casualUsed}
              color="blue"
            />
            <LeaveCard
              type="Sick Leave"
              total={leaveBalance.sick}
              used={leaveBalance.sickUsed}
              color="red"
            />
            <LeaveCard
              type="Earned Leave"
              total={leaveBalance.earned}
              used={leaveBalance.earnedUsed}
              color="purple"
            />
          </div>
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-2 border-b border-gray-50 last:border-0">
      <span className="text-xs font-medium text-gray-400 sm:w-36 shrink-0">{label}</span>
      <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
  );
}

function LeaveCard({ type, total, used, color }: { type: string; total: number; used: number; color: string }) {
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
