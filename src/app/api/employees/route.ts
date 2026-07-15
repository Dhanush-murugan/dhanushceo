import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const id = searchParams.get('id');
  const role = searchParams.get('role');

  if (id) {
    const user = data.users.find((u) => u.id === id);
    if (!user) {
      return NextResponse.json({ error: 'Employee not found' }, { status: 404 });
    }
    const { password: _pw, ...safeUser } = user;
    void _pw;
    return NextResponse.json(safeUser);
  }

  // Filter by role if provided
  let users = data.users;
  if (role) {
    users = users.filter((u) => u.role === role);
  }

  const safeUsers = users.map(({ password: _pw, ...rest }) => {
    void _pw;
    return rest;
  });

  return NextResponse.json(safeUsers);
}
