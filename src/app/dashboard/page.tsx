'use client';

import { useEffect, useState } from 'react';
import type { AuthUser } from '@/types';

interface DashboardStats {
  totalEmployees: number;
  presentToday: number;
  onLeave: number;
  pendingLeaves: number;
}

export default function DashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [stats, setStats] = useState<DashboardStats>({ totalEmployees: 20, presentToday: 17, onLeave: 3, pendingLeaves: 2 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      const u = JSON.parse(stored) as AuthUser;
      setUser(u);
    }
    // Simulated stats
    setStats({ totalEmployees: 20, presentToday: 17, onLeave: 3, pendingLeaves: 2 });
    setLoading(false);
  }, []);

  if (loading || !user) {
    return <LoadingSkeleton />;
  }

  if (user.role === 'employee') {
    return <EmployeeDashboard user={user} />;
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="gradient-bg rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute right-20 bottom-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Welcome back, {user.firstName}! 👋
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-lg">
            Here&apos;s what&apos;s happening at Dhanush Software Solutions today. 
            {user.role === 'ceo' ? ' Your company is performing well.' : ' Your team is on track.'}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Employees"
          value={stats.totalEmployees}
          icon="users"
          color="blue"
          change="+2 this month"
        />
        <StatCard
          title="Present Today"
          value={stats.presentToday}
          icon="check"
          color="green"
          change={`${Math.round((stats.presentToday / stats.totalEmployees) * 100)}% attendance`}
        />
        <StatCard
          title="On Leave"
          value={stats.onLeave}
          icon="calendar"
          color="amber"
          change="Today"
        />
        <StatCard
          title="Pending Requests"
          value={stats.pendingLeaves}
          icon="clock"
          color="purple"
          change="Needs approval"
        />
      </div>

      {/* Quick Actions & Recent */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Department Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Department Overview</h3>
          <div className="space-y-3">
            {[
              { dept: 'Development', count: 8, color: 'bg-blue-500' },
              { dept: 'Infrastructure', count: 3, color: 'bg-green-500' },
              { dept: 'Quality Assurance', count: 1, color: 'bg-amber-500' },
              { dept: 'Design', count: 1, color: 'bg-purple-500' },
              { dept: 'Project Management', count: 2, color: 'bg-pink-500' },
              { dept: 'Human Resources', count: 1, color: 'bg-indigo-500' },
              { dept: 'Others', count: 4, color: 'bg-gray-500' },
            ].map((d) => (
              <div key={d.dept} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${d.color}`} />
                <span className="text-sm text-gray-600 flex-1">{d.dept}</span>
                <span className="text-sm font-semibold text-gray-800">{d.count}</span>
                <div className="w-32 bg-gray-100 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${d.color}`}
                    style={{ width: `${(d.count / 20) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {[
              { label: 'View All Employees', href: '/dashboard/employees', icon: '👥' },
              { label: 'Check Attendance', href: '/dashboard/attendance', icon: '📋' },
              { label: 'Leave Requests', href: '/dashboard/leaves', icon: '📝' },
              { label: 'Performance Reports', href: '/dashboard/performance', icon: '📊' },
              ...(user.role === 'ceo' ? [{ label: 'Financial Reports', href: '/dashboard/financials', icon: '💰' }] : []),
            ].map((action) => (
              <a
                key={action.href}
                href={action.href}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
              >
                <span className="text-xl">{action.icon}</span>
                <span className="text-sm font-medium text-gray-700 group-hover:text-primary-600 transition-colors">
                  {action.label}
                </span>
                <svg className="w-4 h-4 text-gray-400 ml-auto group-hover:text-primary-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}
          </div>

          {/* Company Info */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-3">Company Info</h4>
            <div className="space-y-2 text-xs text-gray-500">
              <p>📍 Tidel Park, Chennai</p>
              <p>📞 +91 44 2254 0001</p>
              <p>🌐 www.dhanush.in</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Leaves */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Recent Leave Applications</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 pr-4 font-medium">Employee</th>
                <th className="pb-3 pr-4 font-medium">Type</th>
                <th className="pb-3 pr-4 font-medium hidden sm:table-cell">Duration</th>
                <th className="pb-3 pr-4 font-medium hidden md:table-cell">Reason</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { name: 'Karthik S.', type: 'Sick Leave', duration: 'Jan 30', reason: 'Eye checkup', status: 'pending' },
                { name: 'Swetha I.', type: 'Earned Leave', duration: 'Feb 3-7', reason: 'Hometown visit', status: 'pending' },
                { name: 'Sowmya G.', type: 'Casual Leave', duration: 'Jan 27-28', reason: 'Temple visit', status: 'approved' },
                { name: 'Dinesh K.', type: 'Casual Leave', duration: 'Jan 17', reason: 'Apartment work', status: 'approved' },
                { name: 'Ganesh B.', type: 'Sick Leave', duration: 'Jan 30-31', reason: 'Viral fever', status: 'approved' },
              ].map((leave, i) => (
                <tr key={i} className="hover:bg-gray-50 transition-colors">
                  <td className="py-3 pr-4 font-medium text-gray-800">{leave.name}</td>
                  <td className="py-3 pr-4 text-gray-600">{leave.type}</td>
                  <td className="py-3 pr-4 text-gray-600 hidden sm:table-cell">{leave.duration}</td>
                  <td className="py-3 pr-4 text-gray-600 hidden md:table-cell">{leave.reason}</td>
                  <td className="py-3">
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
      </div>
    </div>
  );
}

function EmployeeDashboard({ user }: { user: AuthUser }) {
  const [profile, setProfile] = useState<Record<string, string | number> | null>(null);
  const [perf, setPerf] = useState<{ overall: number; productivity: number; quality: number } | null>(null);

  useEffect(() => {
    fetch(`/api/employees?id=${user.id}`).then(r => r.json()).then(setProfile);
    fetch(`/api/performance?employeeId=${user.id}`).then(r => r.json()).then(setPerf);
  }, [user.id]);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="gradient-bg rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">
            Good {getGreeting()}, {user.firstName}! 👋
          </h1>
          <p className="text-blue-100 text-sm">
            {user.designation} • {user.department} • ID: {user.id}
          </p>
        </div>
      </div>

      {/* Employee Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Performance" value={perf?.overall ?? '...'} icon="chart" color="blue" change="Overall Score" />
        <StatCard title="Productivity" value={perf?.productivity ?? '...'} icon="check" color="green" change="Current" />
        <StatCard title="Quality" value={perf?.quality ?? '...'} icon="users" color="purple" change="Score" />
        <StatCard title="Joining" value={profile?.joiningDate ? new Date(profile.joiningDate as string).getFullYear().toString() : '...'} icon="calendar" color="amber" change={profile?.designation as string || ''} />
      </div>

      {/* Quick Links */}
      <div className="grid sm:grid-cols-3 gap-4">
        <a href="/dashboard/my-attendance" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">
          <div className="text-3xl mb-3">📋</div>
          <h3 className="font-bold text-gray-800 group-hover:text-primary-600">My Attendance</h3>
          <p className="text-sm text-gray-500 mt-1">View your monthly attendance records</p>
        </a>
        <a href="/dashboard/my-leaves" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">
          <div className="text-3xl mb-3">📝</div>
          <h3 className="font-bold text-gray-800 group-hover:text-primary-600">My Leaves</h3>
          <p className="text-sm text-gray-500 mt-1">Check leave balance & apply for leaves</p>
        </a>
        <a href="/dashboard/my-performance" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">
          <div className="text-3xl mb-3">📊</div>
          <h3 className="font-bold text-gray-800 group-hover:text-primary-600">My Performance</h3>
          <p className="text-sm text-gray-500 mt-1">View your performance metrics & graphs</p>
        </a>
      </div>

      {/* Profile Card */}
      {profile && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-800 mb-4">Quick Profile</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <InfoItem label="Email" value={profile.email as string} />
            <InfoItem label="Phone" value={profile.phone as string} />
            <InfoItem label="Department" value={profile.department as string} />
            <InfoItem label="Status" value={(profile.status as string).charAt(0).toUpperCase() + (profile.status as string).slice(1)} />
          </div>
        </div>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400 text-xs mb-0.5">{label}</p>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Morning';
  if (h < 17) return 'Afternoon';
  return 'Evening';
}

function StatCard({ title, value, icon, color, change }: { title: string; value: string | number; icon: string; color: string; change: string }) {
  const colors: Record<string, { bg: string; icon: string; text: string }> = {
    blue: { bg: 'bg-blue-50', icon: 'text-blue-500', text: 'text-blue-600' },
    green: { bg: 'bg-green-50', icon: 'text-green-500', text: 'text-green-600' },
    amber: { bg: 'bg-amber-50', icon: 'text-amber-500', text: 'text-amber-600' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-500', text: 'text-purple-600' },
  };
  const c = colors[color] || colors.blue;

  const icons: Record<string, string> = {
    users: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
    check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    calendar: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    clock: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    chart: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
      <div className="flex items-start justify-between mb-3">
        <div className={`p-2 rounded-xl ${c.bg}`}>
          <svg className={`w-5 h-5 ${c.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icons[icon] || icons.users} />
          </svg>
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{title}</p>
      <p className={`text-xs mt-1 ${c.text} font-medium`}>{change}</p>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-40 bg-gray-200 rounded-2xl" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-2xl" />
        ))}
      </div>
      <div className="h-64 bg-gray-200 rounded-2xl" />
    </div>
  );
}
