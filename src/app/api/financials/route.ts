import { NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET() {
  return NextResponse.json(data.financials);
}
