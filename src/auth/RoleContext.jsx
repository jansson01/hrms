import { createContext, useContext } from 'react'
import { ROLES, ROLE_META } from './roles'
import { DEFAULT_ROLE_PERMISSIONS, MODULES, canPerformAction } from './permissions'
import { useAuth } from './AuthContext'

const RoleContext = createContext(null)

export function RoleProvider({ rolePermissions, children }) {
  const { user } = useAuth()
  const activeRole = user?.role || ROLES.EMPLOYEE
  const meta = ROLE_META[activeRole] || ROLE_META[ROLES.EMPLOYEE]
  const matrix = rolePermissions?.[activeRole] || DEFAULT_ROLE_PERMISSIONS[activeRole]

  const hasPermission = (moduleKey, action = 'view') => {
    return canPerformAction(rolePermissions, activeRole, moduleKey, action)
  }

  const isSuperAdmin = activeRole === ROLES.SUPER_ADMIN
  const isHRManager = activeRole === ROLES.HR_MANAGER
  const isDepartmentManager = activeRole === ROLES.DEPARTMENT_MANAGER
  const isEmployee = activeRole === ROLES.EMPLOYEE
  const isPayrollOfficer = activeRole === ROLES.PAYROLL_OFFICER

  return (
    <RoleContext.Provider
      value={{
        role: activeRole,
        roleMeta: meta,
        permissionsMatrix: matrix,
        allRolePermissions: rolePermissions || DEFAULT_ROLE_PERMISSIONS,
        hasPermission,
        isSuperAdmin,
        isHRManager,
        isDepartmentManager,
        isEmployee,
        isPayrollOfficer,
        departmentId: user?.departmentId ?? null,
        employeeId: user?.employeeId ?? null,
        MODULES
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error('useRole must be used inside RoleProvider')
  return ctx
}
