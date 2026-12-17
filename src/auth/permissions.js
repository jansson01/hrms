import { ROLES } from './roles'

export const PERMISSION_ACTIONS = ['view', 'add', 'edit', 'delete', 'approve']

export const MODULES = {
  DASHBOARD: 'dashboard',
  EMPLOYEES: 'employees',
  DEPARTMENTS: 'departments',
  ATTENDANCE: 'attendance',
  LEAVES: 'leaves',
  SHIFTS: 'shifts',
  PAYROLL: 'payroll',
  REPORTS: 'reports',
  USER_MANAGEMENT: 'userManagement',
  ROLE_PERMISSIONS: 'rolePermissions',
  SETTINGS: 'settings'
}

export const DEFAULT_ROLE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: {
    [MODULES.DASHBOARD]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.EMPLOYEES]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.DEPARTMENTS]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.ATTENDANCE]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.LEAVES]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.SHIFTS]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.PAYROLL]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.REPORTS]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.USER_MANAGEMENT]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.ROLE_PERMISSIONS]: { view: true, add: true, edit: true, delete: true, approve: true },
    [MODULES.SETTINGS]: { view: true, add: true, edit: true, delete: true, approve: true }
  },
  [ROLES.HR_MANAGER]: {
    [MODULES.DASHBOARD]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.EMPLOYEES]: { view: true, add: true, edit: true, delete: false, approve: false },
    [MODULES.DEPARTMENTS]: { view: true, add: true, edit: true, delete: false, approve: false },
    [MODULES.ATTENDANCE]: { view: true, add: true, edit: true, delete: false, approve: true },
    [MODULES.LEAVES]: { view: true, add: false, edit: true, delete: false, approve: true },
    [MODULES.SHIFTS]: { view: true, add: true, edit: true, delete: false, approve: false },
    [MODULES.PAYROLL]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.REPORTS]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.USER_MANAGEMENT]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ROLE_PERMISSIONS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.SETTINGS]: { view: true, add: false, edit: true, delete: false, approve: false }
  },
  [ROLES.DEPARTMENT_MANAGER]: {
    [MODULES.DASHBOARD]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.EMPLOYEES]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.DEPARTMENTS]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.ATTENDANCE]: { view: true, add: false, edit: true, delete: false, approve: false },
    [MODULES.LEAVES]: { view: true, add: false, edit: false, delete: false, approve: true },
    [MODULES.SHIFTS]: { view: true, add: false, edit: true, delete: false, approve: false },
    [MODULES.PAYROLL]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.REPORTS]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.USER_MANAGEMENT]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ROLE_PERMISSIONS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.SETTINGS]: { view: false, add: false, edit: false, delete: false, approve: false }
  },
  [ROLES.EMPLOYEE]: {
    [MODULES.DASHBOARD]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.EMPLOYEES]: { view: true, add: false, edit: true, delete: false, approve: false },
    [MODULES.DEPARTMENTS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ATTENDANCE]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.LEAVES]: { view: true, add: true, edit: false, delete: false, approve: false },
    [MODULES.SHIFTS]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.PAYROLL]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.REPORTS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.USER_MANAGEMENT]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ROLE_PERMISSIONS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.SETTINGS]: { view: false, add: false, edit: false, delete: false, approve: false }
  },
  [ROLES.PAYROLL_OFFICER]: {
    [MODULES.DASHBOARD]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.EMPLOYEES]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.DEPARTMENTS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ATTENDANCE]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.LEAVES]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.SHIFTS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.PAYROLL]: { view: true, add: true, edit: true, delete: false, approve: true },
    [MODULES.REPORTS]: { view: true, add: false, edit: false, delete: false, approve: false },
    [MODULES.USER_MANAGEMENT]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.ROLE_PERMISSIONS]: { view: false, add: false, edit: false, delete: false, approve: false },
    [MODULES.SETTINGS]: { view: false, add: false, edit: false, delete: false, approve: false }
  }
}

export function canPerformAction(rolePermissions, role, moduleKey, action = 'view') {
  if (!role || !moduleKey) return false
  const matrix = rolePermissions?.[role] || DEFAULT_ROLE_PERMISSIONS[role]
  if (!matrix || !matrix[moduleKey]) return false
  return Boolean(matrix[moduleKey][action])
}
