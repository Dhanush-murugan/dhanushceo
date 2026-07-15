'use client';

import { useEffect, useState } from 'react';

interface AttendanceRecord {
  date: string;
  status: string;
  loginTime: string;
  logoutTime: string;
  hours: number;
  leaveType?: string;
  note?: string;
}

export default function MyAttendancePage() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      const user = JSON.parse(stored);
      setUserId(user.id);
      setUserName(`${user.firstName} ${user.lastName}`);
      fetch(`/api/attendance?employeeId=${user.id}`)
        .then((r) => r.json())
        .then((data) => {
          setAttendance(data);
          setLoading(false);
        });
    }
  }, []);

  const presentDays = attendance.filter((a) => a.status === 'present').length;
  const leaveDays = attendance.filter((a) => a.status === 'leave').length;
  const holidays = attendance.filter((a) => a.status === 'holiday').length;
  const totalHours = attendance.reduce((sum, a) => sum + a.hours, 0);
  const avgHours = presentDays > 0 ? (totalHours / presentDays).toFixed(1) : '0';

  // Today's status
  const today = new Date().toISOString().split('T')[0];
  const todayRecord = attendance.find((a) => a.date === today);

  if (loading) {
    return <div className="animate-pulse space-y-4"><div className="h-12 bg-gray-200 rounded-xl" /><div className="h-96 bg-gray-200 rounded-2xl" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">My Attendance</h1>
        <p className="text-sm text-gray-500">{userName} ({userId}) — January 2025</p>
      </div>

      {/* Today's Status */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-blue-100">Today&apos;s Status</p>
            <p className="text-xl font-bold mt-1">
              {todayRecord
                ? todayRecord.status.charAt(0).toUpperCase() + todayRecord.status.slice(1)
                : 'No Record'}
            </p>
            {todayRecord && todayRecord.loginTime !== '-' && (
              <p className="text-sm text-blue-200 mt-1">
                Login: {todayRecord.loginTime} | Logout: {todayRecord.logoutTime}
              </p>
            )}
          </div>
          <div className="text-4xl">📋</div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <SummaryCard label="Present Days" value={presentDays} color="green" />
        <SummaryCard label="Leave Days" value={leaveDays} color="amber" />
        <SummaryCard label="Holidays" value={holidays} color="blue" />
        <SummaryCard label="Total Hours" value={totalHours.toFixed(0)} color="purple" />
        <SummaryCard label="Avg Hrs/Day" value={avgHours} color="indigo" />
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">January 2025</h3>
          <div className="flex gap-2 text-xs flex-wrap">
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500" /> Present</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-500" /> Leave</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500" /> Holiday</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-300" /> Weekend</span>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="text-center text-xs font-semibold text-gray-400 py-2">{day}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {renderCalendar(attendance)}
        </div>
      </div>

      {/* Attendance Log */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h3 className="font-bold text-gray-800 mb-4">Attendance Log</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-gray-100">
                <th className="pb-3 pr-4 font-medium">Date</th>
                <th className="pb-3 pr-4 font-medium">Day</th>
                <th className="pb-3 pr-4 font-medium">Status</th>
                <th className="pb-3 pr-4 font-medium">Login</th>
                <th className="pb-3 pr-4 font-medium">Logout</th>
                <th className="pb-3 font-medium">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {attendance.map((record) => {
                const date = new Date(record.date);
                const dayName = date.toLocaleDateString('en-IN', { weekday: 'short' });
                return (
                  <tr key={record.date} className="hover:bg-gray-50 transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-gray-800">
                      {date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="py-2.5 pr-4 text-gray-600">{dayName}</td>
                    <td className="py-2.5 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        record.status === 'present' ? 'bg-green-100 text-green-700' :
                        record.status === 'leave' ? 'bg-amber-100 text-amber-700' :
                        record.status === 'holiday' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {record.status === 'leave' ? record.leaveType || 'Leave' :
                         record.status === 'holiday' ? record.note || 'Holiday' :
                         record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-gray-600 font-mono text-xs">{record.loginTime}</td>
                    <td className="py-2.5 pr-4 text-gray-600 font-mono text-xs">{record.logoutTime}</td>
                    <td className="py-2.5 text-gray-600 font-mono text-xs">{record.hours > 0 ? record.hours.toFixed(1) : '-'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  const colors: Record<string, string> = {
    green: 'text-green-600', amber: 'text-amber-600', blue: 'text-blue-600',
    purple: 'text-purple-600', indigo: 'text-indigo-600',
  };
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 text-center">
      <p className={`text-2xl font-bold ${colors[color] || 'text-gray-800'}`}>{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

function renderCalendar(attendance: AttendanceRecord[]) {
  const year = 2025;
  const month = 0;
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const attendanceMap = new Map<number, AttendanceRecord>();
  attendance.forEach((a) => {
    const d = new Date(a.date).getDate();
    attendanceMap.set(d, a);
  });

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="h-10 sm:h-14" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dayOfWeek = date.getDay();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const record = attendanceMap.get(day);

    let bgColor = isWeekend ? 'bg-gray-100 text-gray-400' : 'bg-gray-50 text-gray-700';
    let indicator = '';

    if (record) {
      if (record.status === 'present') {
        bgColor = 'bg-green-50 text-green-700 border border-green-200';
        indicator = '✓';
      } else if (record.status === 'leave') {
        bgColor = 'bg-amber-50 text-amber-700 border border-amber-200';
        indicator = 'L';
      } else if (record.status === 'holiday') {
        bgColor = 'bg-blue-50 text-blue-700 border border-blue-200';
        indicator = 'H';
      }
    } else if (isWeekend) {
      indicator = 'W';
    }

    cells.push(
      <div key={day} className={`h-10 sm:h-14 rounded-lg flex flex-col items-center justify-center text-xs sm:text-sm font-medium ${bgColor}`}>
        <span>{day}</span>
        {indicator && <span className="text-[10px] leading-none mt-0.5">{indicator}</span>}
      </div>
    );
  }

  return cells;
}
