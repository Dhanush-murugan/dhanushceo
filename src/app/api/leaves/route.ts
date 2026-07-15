import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const employeeId = searchParams.get('employeeId');
  const status = searchParams.get('status');

  let leaves = data.leaves;

  if (employeeId) {
    leaves = leaves.filter((l) => l.employeeId === employeeId);
  }

  if (status) {
    leaves = leaves.filter((l) => l.status === status);
  }

  // Enrich with employee names
  const enrichedLeaves = leaves.map((leave) => {
    const emp = data.users.find((u) => u.id === leave.employeeId);
    return {
      ...leave,
      employeeName: emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown',
      designation: emp?.designation || '',
      department: emp?.department || '',
    };
  });

  return NextResponse.json(enrichedLeaves);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newLeave = {
      id: `LV${String(data.leaves.length + 1).padStart(3, '0')}`,
      ...body,
      status: 'pending',
      appliedOn: new Date().toISOString().split('T')[0],
    };
    return NextResponse.json(newLeave);
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
