import { NextRequest, NextResponse } from 'next/server';
import data from '@/data/employees.json';

export async function POST(request: NextRequest) {
  try {
    const { id, password } = await request.json();
    
    const user = data.users.find(
      (u) => u.id.toLowerCase() === id.toLowerCase() && u.password === password
    );

    if (!user) {
      return NextResponse.json({ error: 'Invalid ID or password' }, { status: 401 });
    }

    const authUser = {
      id: user.id,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
      designation: user.designation,
      department: user.department,
      avatar: user.avatar,
    };

    const response = NextResponse.json({ user: authUser, success: true });
    
    // Set a simple cookie for auth
    response.cookies.set('auth_user', JSON.stringify(authUser), {
      httpOnly: false,
      secure: false,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24, // 24 hours
      path: '/',
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
