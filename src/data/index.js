import { ROLES } from '../auth/roles'
import { DEFAULT_ROLE_PERMISSIONS } from '../auth/permissions'

export const departmentsSeed = [
  { id: 1, name: "Men's Clothing", lead: 'Arun Kumar', floor: 'Ground Floor · East Wing', budget: 185000 },
  { id: 2, name: "Women's Clothing", lead: 'Meena Devi', floor: 'First Floor · Main Hall', budget: 240000 },
  { id: 3, name: "Kids' Wear", lead: 'Karthik S', floor: 'Second Floor · West Wing', budget: 145000 },
  { id: 4, name: 'Billing and Cash Counter', lead: 'Priya R', floor: 'Ground Floor · Front Desk', budget: 160000 },
  { id: 5, name: 'Sales and Marketing', lead: 'Vijay M', floor: 'Mezzanine · Campaign Hub', budget: 195000 },
  { id: 6, name: 'Inventory and Stock', lead: 'Suresh K', floor: 'Basement · Stockroom A', budget: 150000 },
  { id: 7, name: 'Warehouse', lead: 'Bala P', floor: 'Logistics Bay · North Dock', budget: 170000 },
  { id: 8, name: 'Administration', lead: 'Lakshmi N', floor: 'Third Floor · Admin Suite', budget: 210000 },
  { id: 9, name: 'Security and Maintenance', lead: 'Ramesh T', floor: 'All Premises · Patrol & Facilities', budget: 135000 }
]

export const employeesSeed = [
  { id: 'SP001', name: 'Arun Kumar', role: 'Store Supervisor', departmentId: 1, department: "Men's Clothing", email: 'arun@example.test', phone: '90000 10001', joined: '2023-04-12', status: 'Active', salary: 28000, shift: 'Morning Shift', leaveBalance: 14, birthday: '14 January' },
  { id: 'SP002', name: 'Meena Devi', role: 'Senior Sales Associate', departmentId: 2, department: "Women's Clothing", email: 'meena@example.test', phone: '90000 10002', joined: '2022-08-05', status: 'Active', salary: 24500, shift: 'General Shift', leaveBalance: 16, birthday: '19 December' },
  { id: 'SP003', name: 'Karthik S', role: 'Sales Associate', departmentId: 3, department: "Kids' Wear", email: 'karthik@example.test', phone: '90000 10003', joined: '2024-01-18', status: 'Active', salary: 19000, shift: 'General Shift', leaveBalance: 12, birthday: '07 February' },
  { id: 'SP004', name: 'Priya R', role: 'Cashier', departmentId: 4, department: 'Billing and Cash Counter', email: 'priya@example.test', phone: '90000 10004', joined: '2023-11-02', status: 'On Leave', salary: 21000, shift: 'Evening Shift', leaveBalance: 10, birthday: '11 March' },
  { id: 'SP005', name: 'Vijay M', role: 'Marketing Executive', departmentId: 5, department: 'Sales and Marketing', email: 'vijay@example.test', phone: '90000 10005', joined: '2021-06-21', status: 'Active', salary: 26000, shift: 'General Shift', leaveBalance: 15, birthday: '23 December' },
  { id: 'SP006', name: 'Suresh K', role: 'Stock Coordinator', departmentId: 6, department: 'Inventory and Stock', email: 'suresh@example.test', phone: '90000 10006', joined: '2024-03-11', status: 'Inactive', salary: 22000, shift: 'Morning Shift', leaveBalance: 8, birthday: '03 May' },
  { id: 'SP007', name: 'Bala P', role: 'Warehouse Assistant', departmentId: 7, department: 'Warehouse', email: 'bala@example.test', phone: '90000 10007', joined: '2022-12-01', status: 'Active', salary: 18500, shift: 'Evening Shift', leaveBalance: 13, birthday: '28 December' },
  { id: 'SP008', name: 'Lakshmi N', role: 'HR Administrator', departmentId: 8, department: 'Administration', email: 'lakshmi@example.test', phone: '90000 10008', joined: '2020-09-14', status: 'Active', salary: 32000, shift: 'Morning Shift', leaveBalance: 18, birthday: '29 July' }
]

export const leavesSeed = [
  { id: 1, employeeId: 'SP004', employee: 'Priya R', departmentId: 4, department: 'Billing and Cash Counter', type: 'Casual Leave', from: '2026-12-18', to: '2026-12-19', days: 2, reason: 'Personal work', status: 'Pending' },
  { id: 2, employeeId: 'SP003', employee: 'Karthik S', departmentId: 3, department: "Kids' Wear", type: 'Sick Leave', from: '2026-12-12', to: '2026-12-12', days: 1, reason: 'Not feeling well', status: 'Approved' },
  { id: 3, employeeId: 'SP007', employee: 'Bala P', departmentId: 7, department: 'Warehouse', type: 'Annual Leave', from: '2026-12-22', to: '2026-12-24', days: 3, reason: 'Family visit', status: 'Pending' },
  { id: 4, employeeId: 'SP001', employee: 'Arun Kumar', departmentId: 1, department: "Men's Clothing", type: 'Casual Leave', from: '2026-12-26', to: '2026-12-26', days: 1, reason: 'Errand appointment', status: 'Pending' }
]

export const attendanceSeed = [
  { id: 'SP001', employeeId: 'SP001', name: 'Arun Kumar', departmentId: 1, department: "Men's Clothing", status: 'Present', time: '09:02 AM', date: '2026-12-16' },
  { id: 'SP002', employeeId: 'SP002', name: 'Meena Devi', departmentId: 2, department: "Women's Clothing", status: 'Present', time: '09:08 AM', date: '2026-12-16' },
  { id: 'SP003', employeeId: 'SP003', name: 'Karthik S', departmentId: 3, department: "Kids' Wear", status: 'Late', time: '09:42 AM', date: '2026-12-16' },
  { id: 'SP004', employeeId: 'SP004', name: 'Priya R', departmentId: 4, department: 'Billing and Cash Counter', status: 'On Leave', time: '—', date: '2026-12-16' },
  { id: 'SP005', employeeId: 'SP005', name: 'Vijay M', departmentId: 5, department: 'Sales and Marketing', status: 'Present', time: '08:56 AM', date: '2026-12-16' },
  { id: 'SP006', employeeId: 'SP006', name: 'Suresh K', departmentId: 6, department: 'Inventory and Stock', status: 'Absent', time: '—', date: '2026-12-16' },
  { id: 'SP007', employeeId: 'SP007', name: 'Bala P', departmentId: 7, department: 'Warehouse', status: 'Present', time: '01:04 PM', date: '2026-12-16' },
  { id: 'SP008', employeeId: 'SP008', name: 'Lakshmi N', departmentId: 8, department: 'Administration', status: 'Present', time: '08:50 AM', date: '2026-12-16' }
]

export const attendanceHistorySeed = [
  { recordId: 'AH-101', employeeId: 'SP001', date: '2026-12-14', time: '08:58 AM', status: 'Present', shift: 'Morning Shift' },
  { recordId: 'AH-102', employeeId: 'SP001', date: '2026-12-15', time: '09:04 AM', status: 'Present', shift: 'Morning Shift' },
  { recordId: 'AH-103', employeeId: 'SP001', date: '2026-12-16', time: '09:02 AM', status: 'Present', shift: 'Morning Shift' },
  { recordId: 'AH-104', employeeId: 'SP003', date: '2026-12-14', time: '09:01 AM', status: 'Present', shift: 'General Shift' },
  { recordId: 'AH-105', employeeId: 'SP003', date: '2026-12-15', time: '09:06 AM', status: 'Present', shift: 'General Shift' },
  { recordId: 'AH-106', employeeId: 'SP003', date: '2026-12-16', time: '09:42 AM', status: 'Late', shift: 'General Shift' },
  { recordId: 'AH-107', employeeId: 'SP002', date: '2026-12-15', time: '09:00 AM', status: 'Present', shift: 'General Shift' },
  { recordId: 'AH-108', employeeId: 'SP002', date: '2026-12-16', time: '09:08 AM', status: 'Present', shift: 'General Shift' }
]

export const shiftsSeed = [
  { id: 'SH-1', name: 'Morning Shift', time: '08:00 AM – 04:00 PM', assigned: 12, color: 'purple', departmentId: 1, department: "Men's Clothing" },
  { id: 'SH-2', name: 'General Shift', time: '09:00 AM – 06:00 PM', assigned: 18, color: 'blue', departmentId: 3, department: "Kids' Wear" },
  { id: 'SH-3', name: 'Evening Shift', time: '01:00 PM – 09:00 PM', assigned: 9, color: 'orange', departmentId: 4, department: 'Billing and Cash Counter' }
]

export const payrollSettingsSeed = {
  allowanceRate: 0.08,
  deductionRate: 0.05,
  payCycle: 'Monthly (Demo Preview)',
  currency: 'INR'
}

export const demoUsersSeed = [
  {
    id: 'USR-001',
    name: 'Admin Demo',
    email: 'admin@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.SUPER_ADMIN,
    departmentId: null,
    employeeId: null,
    active: true
  },
  {
    id: 'USR-002',
    name: 'Lakshmi N',
    email: 'hr@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.HR_MANAGER,
    departmentId: 8,
    employeeId: 'SP008',
    active: true
  },
  {
    id: 'USR-003',
    name: 'Arun Kumar',
    email: 'manager@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.DEPARTMENT_MANAGER,
    departmentId: 1,
    employeeId: 'SP001',
    active: true
  },
  {
    id: 'USR-004',
    name: 'Karthik S',
    email: 'employee@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.EMPLOYEE,
    departmentId: 3,
    employeeId: 'SP003',
    active: true
  },
  {
    id: 'USR-005',
    name: 'Payroll Demo',
    email: 'payroll@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.PAYROLL_OFFICER,
    departmentId: 8,
    employeeId: null,
    active: true
  },
  {
    id: 'USR-006',
    name: 'Meena Devi',
    email: 'meena.demo@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.EMPLOYEE,
    departmentId: 2,
    employeeId: 'SP002',
    active: true
  },
  {
    id: 'USR-007',
    name: 'Priya R',
    email: 'priya.demo@sathasivanpillai.demo',
    password: 'demo123',
    role: ROLES.EMPLOYEE,
    departmentId: 4,
    employeeId: 'SP004',
    active: false
  }
]

export const seed = {
  employees: employeesSeed,
  departments: departmentsSeed,
  leaves: leavesSeed,
  attendance: attendanceSeed,
  attendanceHistory: attendanceHistorySeed,
  shifts: shiftsSeed,
  payrollSettings: payrollSettingsSeed,
  users: demoUsersSeed,
  rolePermissions: DEFAULT_ROLE_PERMISSIONS,
  companySettings: {
    companyName: 'Sathasivan Pillai',
    appName: 'Human Resource Management System',
    category: "Men's & Women's Textile Retail",
    hrPolicyNote: 'Standard shift grace window: 15 minutes · Annual leave quota: 15 days'
  }
}
