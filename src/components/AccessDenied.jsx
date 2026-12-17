import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useRole } from '../auth/RoleContext'

export default function AccessDenied({
  title = 'Access Denied',
  message = 'You do not have permission to view this page or perform this action with your current role.',
  requiredRoles = []
}) {
  const navigate = useNavigate()
  const { roleMeta } = useRole()

  return (
    <section className="panel access-denied-panel">
      <div className="access-denied-badge">
        <ShieldAlert size={28} />
      </div>
      <div className="eyebrow">ROLE-BASED ACCESS CONTROL · 403 RESTRICTED</div>
      <h2>{title}</h2>
      <p className="access-denied-copy">{message}</p>
      <div className="access-denied-meta">
        <span><Lock size={14} /> Current Role: <b>{roleMeta?.name}</b></span>
        {requiredRoles.length > 0 && (
          <span>Permitted Roles: <b>{requiredRoles.join(', ')}</b></span>
        )}
      </div>
      <div className="access-denied-actions">
        <button type="button" className="btn btn-primary" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> Return to My Dashboard
        </button>
      </div>
    </section>
  )
}
