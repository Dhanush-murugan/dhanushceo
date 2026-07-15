import { NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET() {
  return NextResponse.json({
    company: data.company,
    holidays: data.holidays,
    totalEmployees: data.users.filter((u) => u.role === 'employee').length,
    totalStaff: data.users.length,
  });
}
