import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const employeeId = searchParams.get('employeeId');

  if (!employeeId) {
    return NextResponse.json({ error: 'Employee ID required' }, { status: 400 });
  }

  const attendanceMap = data.attendance as Record<string, Array<{
    date: string;
    status: string;
    loginTime: string;
    logoutTime: string;
    hours: number;
    leaveType?: string;
    note?: string;
  }>>;

  const records = attendanceMap[employeeId];

  if (!records) {
    // Generate default attendance for employees without specific data
    const defaultRecords = generateDefaultAttendance(employeeId);
    return NextResponse.json(defaultRecords);
  }

  return NextResponse.json(records);
}

function generateDefaultAttendance(employeeId: string) {
  const records = [];
  const year = 2025;
  const month = 0; // January

  // Find if employee has leaves
  const leaves = data.leaves.filter((l) => l.employeeId === employeeId);
  const leaveDates = new Set<string>();
  leaves.forEach((leave) => {
    const start = new Date(leave.startDate);
    const end = new Date(leave.endDate);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      leaveDates.add(d.toISOString().split('T')[0]);
    }
  });

  const holidays = new Set(data.holidays.map((h) => h.date));

  for (let day = 1; day <= 31; day++) {
    const date = new Date(year, month, day);
    if (date.getMonth() !== month) break;

    const dateStr = date.toISOString().split('T')[0];
    const dayOfWeek = date.getDay();

    if (dayOfWeek === 0 || dayOfWeek === 6) continue; // Skip weekends

    if (holidays.has(dateStr)) {
      const holiday = data.holidays.find((h) => h.date === dateStr);
      records.push({
        date: dateStr,
        status: 'holiday',
        loginTime: '-',
        logoutTime: '-',
        hours: 0,
        note: holiday?.name || 'Holiday',
      });
    } else if (leaveDates.has(dateStr)) {
      const leave = leaves.find(
        (l) => dateStr >= l.startDate && dateStr <= l.endDate
      );
      records.push({
        date: dateStr,
        status: 'leave',
        loginTime: '-',
        logoutTime: '-',
        hours: 0,
        leaveType: leave?.type || 'Leave',
      });
    } else {
      const loginMinute = Math.floor(Math.random() * 20);
      const logoutMinute = Math.floor(Math.random() * 20);
      records.push({
        date: dateStr,
        status: 'present',
        loginTime: `09:${loginMinute.toString().padStart(2, '0')}`,
        logoutTime: `18:${logoutMinute.toString().padStart(2, '0')}`,
        hours: 9 + (logoutMinute - loginMinute) / 60,
      });
    }
  }

  return records;
}
