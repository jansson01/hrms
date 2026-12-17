export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  HR_MANAGER: 'HR_MANAGER',
  DEPARTMENT_MANAGER: 'DEPARTMENT_MANAGER',
  EMPLOYEE: 'EMPLOYEE',
  PAYROLL_OFFICER: 'PAYROLL_OFFICER'
}

export const ROLE_META = {
  [ROLES.SUPER_ADMIN]: {
    id: ROLES.SUPER_ADMIN,
    name: 'Super Admin',
    shortName: 'Admin Demo',
    badge: 'SA',
    homePath: '/',
    dashboardTitle: 'Super Admin Dashboard',
    description: 'Highest authority with full system administration, user & role management, payroll, and demo data controls across Sathasivan Pillai HRMS.',
    active: true,
    isSystemHighest: true,
    accessibleModules: [
      'Dashboard',
      'Employees',
      'Departments',
      'Attendance',
      'Leave Management',
      'Shifts',
      'Payroll',
      'Reports',
      'User Management',
      'Role Permissions',
      'Settings'
    ],
    permissionSummary: [
      'Access all dashboards and company-wide metrics',
      'Add, edit, and delete employees across all departments',
      'Create and manage departments, shifts, attendance, and leave approvals',
      'Access all payroll data, reports, and company settings',
      'Create user accounts, assign/change roles, activate/deactivate users, manage role permissions, and reset demo data'
    ]
  },
  [ROLES.HR_MANAGER]: {
    id: ROLES.HR_MANAGER,
    name: 'HR Manager',
    shortName: 'Lakshmi N',
    badge: 'HR',
    homePath: '/',
    dashboardTitle: 'HR Manager Dashboard',
    description: 'Manages human resource operations including employee records, departments, attendance, leave approvals, shifts, birthdays, and HR settings.',
    active: true,
    isSystemHighest: false,
    accessibleModules: [
      'Dashboard',
      'Employees',
      'Departments',
      'Attendance',
      'Leave Management',
      'Shifts',
      'Reports',
      'HR Settings'
    ],
    permissionSummary: [
      'Access HR dashboard, employee records (add/edit/view), departments, shifts, and employee reports',
      'Manage attendance, approve/reject leave requests, and view upcoming employee birthdays',
      'Manage HR-related settings (cannot create/edit/delete/deactivate Super Admin accounts or alter system role permissions)'
    ]
  },
  [ROLES.DEPARTMENT_MANAGER]: {
    id: ROLES.DEPARTMENT_MANAGER,
    name: 'Department Manager',
    shortName: 'Arun Kumar',
    badge: 'DM',
    homePath: '/',
    dashboardTitle: 'Department Manager Dashboard',
    description: 'Oversees employees, attendance, leave approvals, shift schedules, and performance reports strictly within their assigned department (departmentId).',
    active: true,
    isSystemHighest: false,
    accessibleModules: [
      'Dashboard',
      'My Department',
      'Department Employees',
      'Attendance',
      'Leave Requests',
      'Shift Schedule',
      'Department Reports'
    ],
    permissionSummary: [
      'View department dashboard, assigned department info, and department employee roster',
      'View and update department attendance; review and approve/reject department leave requests',
      'View and assign department shifts and view department performance reports (restricted to assigned departmentId)'
    ]
  },
  [ROLES.EMPLOYEE]: {
    id: ROLES.EMPLOYEE,
    name: 'Employee',
    shortName: 'Karthik S',
    badge: 'EM',
    homePath: '/',
    dashboardTitle: 'Employee Self-Service Dashboard',
    description: 'Self-service access restricted to personal profile, attendance history, leave applications/balances, shifts, and personal payslips (employeeId).',
    active: true,
    isSystemHighest: false,
    accessibleModules: [
      'My Dashboard',
      'My Profile',
      'My Attendance',
      'Apply Leave',
      'My Leave History',
      'My Shifts',
      'My Payslips'
    ],
    permissionSummary: [
      'View personal dashboard, profile, attendance history, leave balance, shifts, and demo payslips',
      'Apply for leave, track leave status, and update permitted personal contact details',
      'Restricted from viewing other employees, departments, salary records, approvals, HR settings, or admin reports'
    ]
  },
  [ROLES.PAYROLL_OFFICER]: {
    id: ROLES.PAYROLL_OFFICER,
    name: 'Payroll Officer',
    shortName: 'Payroll Demo',
    badge: 'PO',
    homePath: '/',
    dashboardTitle: 'Payroll Officer Dashboard',
    description: 'Manages basic salary, allowances, deductions, net salary calculations, monthly payroll summaries, payroll reports, and demo payslips.',
    active: true,
    isSystemHighest: false,
    accessibleModules: [
      'Dashboard',
      'Payroll',
      'Salary Management',
      'Allowances',
      'Deductions',
      'Payslips',
      'Payroll Reports'
    ],
    permissionSummary: [
      'View payroll dashboard, employee payroll data, basic salary, allowances, and deductions',
      'Manage salary allowances/deductions, calculate net salary, generate monthly summaries, and view/generate demo payslips',
      'View payroll-related attendance summaries and payroll reports (cannot manage users/roles, approve leave, or edit HR settings)'
    ]
  }
}

export const ROLE_ORDER = [
  ROLES.SUPER_ADMIN,
  ROLES.HR_MANAGER,
  ROLES.DEPARTMENT_MANAGER,
  ROLES.EMPLOYEE,
  ROLES.PAYROLL_OFFICER
]
