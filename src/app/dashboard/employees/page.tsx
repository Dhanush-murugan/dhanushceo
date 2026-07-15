'use client';

import { useEffect, useState } from 'react';

interface Employee {
  id: string;
  role: string;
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

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    fetch('/api/employees')
      .then((r) => r.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      });
  }, []);

  const departments = ['all', ...Array.from(new Set(employees.map((e) => e.department)))];

  const filtered = employees.filter((e) => {
    const matchSearch =
      `${e.firstName} ${e.lastName} ${e.id} ${e.designation}`.toLowerCase().includes(search.toLowerCase());
    const matchDept = selectedDept === 'all' || e.department === selectedDept;
    return matchSearch && matchDept;
  });

  const roleColor = (role: string) => {
    switch (role) {
      case 'ceo': return 'bg-amber-100 text-amber-700';
      case 'manager': return 'bg-purple-100 text-purple-700';
      default: return 'bg-blue-100 text-blue-700';
    }
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-12 bg-gray-200 rounded-xl w-1/3" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Employees Directory</h1>
          <p className="text-sm text-gray-500">{employees.length} total team members</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search by name, ID, or designation..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-sm"
          />
        </div>
        <select
          value={selectedDept}
          onChange={(e) => setSelectedDept(e.target.value)}
          className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-sm"
        >
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept === 'all' ? 'All Departments' : dept}
            </option>
          ))}
        </select>
      </div>

      {/* Employee Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map((emp) => (
          <div
            key={emp.id}
            onClick={() => setSelectedEmployee(emp)}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 hover:shadow-md hover:border-primary-200 transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm group-hover:bg-primary-500 group-hover:text-white transition-colors">
                {emp.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-800 truncate">{emp.firstName} {emp.lastName}</h3>
                <p className="text-xs text-gray-500 truncate">{emp.designation}</p>
              </div>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500">
              <div className="flex items-center gap-2">
                <span className="text-gray-400">ID:</span>
                <span className="font-medium text-gray-700">{emp.id}</span>
                <span className={`ml-auto px-2 py-0.5 rounded-full text-xs font-medium ${roleColor(emp.role)}`}>
                  {emp.role.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">Dept:</span>
                <span className="text-gray-600">{emp.department}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-gray-400">📞</span>
                <span className="text-gray-600">{emp.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-1">No employees found</h3>
          <p className="text-gray-500 text-sm">Try adjusting your search or filter criteria</p>
        </div>
      )}

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedEmployee(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="gradient-bg p-6 rounded-t-2xl relative">
              <button onClick={() => setSelectedEmployee(null)} className="absolute top-4 right-4 text-white/80 hover:text-white">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white font-bold text-xl">
                  {selectedEmployee.avatar}
                </div>
                <div className="text-white">
                  <h2 className="text-xl font-bold">{selectedEmployee.firstName} {selectedEmployee.lastName}</h2>
                  <p className="text-blue-100">{selectedEmployee.designation}</p>
                  <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                    selectedEmployee.role === 'ceo' ? 'bg-amber-400/20 text-amber-200' :
                    selectedEmployee.role === 'manager' ? 'bg-purple-400/20 text-purple-200' :
                    'bg-blue-400/20 text-blue-200'
                  }`}>
                    {selectedEmployee.role.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Personal Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <DetailItem label="Employee ID" value={selectedEmployee.id} />
                  <DetailItem label="Email" value={selectedEmployee.email} />
                  <DetailItem label="Phone" value={selectedEmployee.phone} />
                  <DetailItem label="Date of Birth" value={new Date(selectedEmployee.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
                  <DetailItem label="Aadhaar Number" value={selectedEmployee.aadhaar.replace(/(\d{4})/g, '$1 ').trim()} />
                  <DetailItem label="Status" value={selectedEmployee.status.charAt(0).toUpperCase() + selectedEmployee.status.slice(1)} />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Work Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <DetailItem label="Department" value={selectedEmployee.department} />
                  <DetailItem label="Designation" value={selectedEmployee.designation} />
                  <DetailItem label="Joining Date" value={new Date(selectedEmployee.joiningDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
                  <DetailItem label="Salary" value={`₹${selectedEmployee.salary.toLocaleString('en-IN')}/month`} />
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Address</h3>
                <p className="text-sm text-gray-700">{selectedEmployee.address}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400 text-xs mb-0.5">{label}</p>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  );
}
