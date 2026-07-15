import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const employeeId = searchParams.get('employeeId');

  const perfMap = data.performance as Record<string, {
    productivity: number; quality: number; teamwork: number;
    communication: number; punctuality: number; overall: number;
    monthly: number[];
  }>;

  if (employeeId) {
    const perf = perfMap[employeeId];
    if (!perf) {
      return NextResponse.json({
        productivity: 80, quality: 80, teamwork: 80,
        communication: 80, punctuality: 80, overall: 80,
        monthly: [75, 76, 78, 80, 79, 81, 80, 82, 81, 80, 82, 80],
      });
    }
    return NextResponse.json(perf);
  }

  // Return all performance data with employee names
  const allPerf = Object.entries(perfMap).map(([id, perf]) => {
    const emp = data.users.find((u) => u.id === id);
    return {
      employeeId: id,
      employeeName: emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown',
      designation: emp?.designation || '',
      department: emp?.department || '',
      ...perf,
    };
  });

  return NextResponse.json(allPerf);
}
