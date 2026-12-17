import { useAuth } from '../auth/AuthContext'
import { useRole } from '../auth/RoleContext'
import { ROLE_META } from '../auth/roles'
import AccessDenied from './AccessDenied'

export default function RoleGuard({
  allowedRoles = [],
  moduleKey = null,
  action = 'view',
  children
}) {
  const { isAuthenticated } = useAuth()
  const { role, hasPermission } = useRole()

  if (!isAuthenticated) {
    return (
      <AccessDenied
        title="Authentication Required"
        message="Please sign in with a valid demo account to access this module."
      />
    )
  }

  const roleAllowed = allowedRoles.length === 0 || allowedRoles.includes(role)
  const permissionAllowed = !moduleKey || hasPermission(moduleKey, action)

  if (!roleAllowed || !permissionAllowed) {
    const readableRoles = allowedRoles.map(r => ROLE_META[r]?.name || r)
    return (
      <AccessDenied
        title="Access Denied"
        message={`Your role (${ROLE_META[role]?.name || role}) does not have ${action} access to this restricted resource.`}
        requiredRoles={readableRoles}
      />
    )
  }

  return children
}
