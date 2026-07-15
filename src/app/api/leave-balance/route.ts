import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const employeeId = searchParams.get('employeeId');

  if (!employeeId) {
    return NextResponse.json({ error: 'Employee ID required' }, { status: 400 });
  }

  const balanceMap = data.leaveBalance as Record<string, {
    casual: number; sick: number; earned: number;
    casualUsed: number; sickUsed: number; earnedUsed: number;
  }>;
  
  const balance = balanceMap[employeeId];

  if (!balance) {
    return NextResponse.json({
      casual: 10, sick: 7, earned: 15,
      casualUsed: 0, sickUsed: 0, earnedUsed: 0,
    });
  }

  return NextResponse.json(balance);
}
