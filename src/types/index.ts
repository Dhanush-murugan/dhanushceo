export type Role = 'ceo' | 'manager' | 'employee';

export interface User {
  id: string;
  password: string;
  role: Role;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  dateOfBirth: string;
  joiningDate: string;
  address: string;
  aadhaar: string;
  salary: number;
  avatar: string;
  status: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'present' | 'leave' | 'holiday' | 'absent' | 'weekend';
  loginTime: string;
  logoutTime: string;
  hours: number;
  leaveType?: string;
  note?: string;
}

export interface LeaveRecord {
  id: string;
  employeeId: string;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'approved' | 'pending' | 'rejected';
  appliedOn: string;
}

export interface LeaveBalance {
  casual: number;
  sick: number;
  earned: number;
  casualUsed: number;
  sickUsed: number;
  earnedUsed: number;
}

export interface PerformanceData {
  productivity: number;
  quality: number;
  teamwork: number;
  communication: number;
  punctuality: number;
  overall: number;
  monthly: number[];
}

export interface FinancialData {
  monthlyRevenue: number[];
  monthlyExpenses: number[];
  monthlyProfit: number[];
  totalRevenue: number;
  totalExpenses: number;
  totalProfit: number;
  months: string[];
  clientCount: number;
  projectsCompleted: number;
  projectsOngoing: number;
}

export interface Holiday {
  date: string;
  name: string;
}

export interface Company {
  name: string;
  shortName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  founded: string;
  gstin: string;
}

export interface AuthUser {
  id: string;
  role: Role;
  firstName: string;
  lastName: string;
  designation: string;
  department: string;
  avatar: string;
}
