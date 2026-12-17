import { useState } from 'react'
import { RotateCcw, Shield, Check } from 'lucide-react'
import { ROLE_META, ROLE_ORDER, ROLES } from '../auth/roles'
import { DEFAULT_ROLE_PERMISSIONS, MODULES, PERMISSION_ACTIONS } from '../auth/permissions'
import { useRole } from '../auth/RoleContext'
import RoleGuard from '../components/RoleGuard'

const MODULE_LABELS = [
  [MODULES.DASHBOARD, 'Dashboard'],
  [MODULES.EMPLOYEES, 'Employees / Profile'],
  [MODULES.DEPARTMENTS, 'Departments'],
  [MODULES.ATTENDANCE, 'Attendance'],
  [MODULES.LEAVES, 'Leave Management'],
  [MODULES.SHIFTS, 'Shifts'],
  [MODULES.PAYROLL, 'Payroll & Payslips'],
  [MODULES.REPORTS, 'Reports'],
  [MODULES.USER_MANAGEMENT, 'User Management'],
  [MODULES.ROLE_PERMISSIONS, 'Role Permissions'],
  [MODULES.SETTINGS, 'Settings']
]

export default function RolePermissions({ data, setData }) {
  const { MODULES: M } = useRole()
  const [selectedRole, setSelectedRole] = useState(ROLES.HR_MANAGER)
  const [savedNote, setSavedNote] = useState('')

  const matrixByRole = data.rolePermissions || DEFAULT_ROLE_PERMISSIONS
  const activeRoleMeta = ROLE_META[selectedRole]
  const activeMatrix = matrixByRole[selectedRole] || DEFAULT_ROLE_PERMISSIONS[selectedRole]

  const togglePerm = (moduleKey, action) => {
    setSavedNote('')
    setData(d => {
      const currentAll = d.rolePermissions || DEFAULT_ROLE_PERMISSIONS
      const currentRoleMatrix = currentAll[selectedRole] || DEFAULT_ROLE_PERMISSIONS[selectedRole]
      const currentMod = currentRoleMatrix[moduleKey] || {
        view: false,
        add: false,
        edit: false,
        delete: false,
        approve: false
      }
      const nextValue = !currentMod[action]
      const updatedMod = {
        ...currentMod,
        [action]: nextValue,
        // Enabling write/edit/delete/approve implicitly enables view unless explicitly turned off
        ...(action !== 'view' && nextValue ? { view: true } : {})
      }
      const updatedAll = {
        ...currentAll,
        [selectedRole]: {
          ...currentRoleMatrix,
          [moduleKey]: updatedMod
        }
      }
      return { ...d, rolePermissions: updatedAll }
    })
    setSavedNote(`Permission updated for ${activeRoleMeta.name} (${moduleKey} · ${action}).`)
  }

  const restoreRoleDefaults = () => {
    setData(d => ({
      ...d,
      rolePermissions: {
        ...(d.rolePermissions || DEFAULT_ROLE_PERMISSIONS),
        [selectedRole]: DEFAULT_ROLE_PERMISSIONS[selectedRole]
      }
    }))
    setSavedNote(`Restored default permission matrix for ${activeRoleMeta.name}.`)
  }

  return (
    <RoleGuard allowedRoles={[ROLES.SUPER_ADMIN]} moduleKey={M.ROLE_PERMISSIONS} action="view">
      <div className="page-title">
        <div>
          <div className="eyebrow">SUPER ADMIN · PERMISSION MATRIX</div>
          <h1>Role Permissions</h1>
          <p>Inspect role descriptions, accessible modules, active status, and View/Add/Edit/Delete/Approve capabilities.</p>
        </div>
        <button type="button" className="btn btn-light" onClick={restoreRoleDefaults}>
          <RotateCcw size={16} /> Reset role defaults
        </button>
      </div>

      {savedNote && (
        <div className="demo-banner" role="status">
          <Check size={16} />
          <span>{savedNote}</span>
        </div>
      )}

      <div className="role-tabs">
        {ROLE_ORDER.map(r => (
          <button
            key={r}
            type="button"
            className={`role-tab ${selectedRole === r ? 'role-tab-active' : ''}`}
            onClick={() => {
              setSelectedRole(r)
              setSavedNote('')
            }}
          >
            <span>{ROLE_META[r].name}</span>
            <small>{ROLE_META[r].active ? 'Active' : 'Inactive'}</small>
          </button>
        ))}
      </div>

      <section className="panel role-overview-card">
        <div className="role-overview-head">
          <div>
            <div className="eyebrow">ROLE PROFILE</div>
            <h2>
              {activeRoleMeta.name}{' '}
              <span className="status status-green">{activeRoleMeta.active ? 'Active' : 'Inactive'}</span>
            </h2>
            <p>{activeRoleMeta.description}</p>
          </div>
          <div className="role-badge-chip">
            <Shield size={18} />
            <span>{activeRoleMeta.accessibleModules.length} Modules</span>
          </div>
        </div>
        <div className="module-chips">
          {activeRoleMeta.accessibleModules.map(mod => (
            <span className="module-chip" key={mod}>
              {mod}
            </span>
          ))}
        </div>
      </section>

      <section className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>Permission Matrix · {activeRoleMeta.name}</h3>
            <p>Toggle View, Add, Edit, Delete, and Approve permissions (persisted in LocalStorage)</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>MODULE</th>
                {PERMISSION_ACTIONS.map(act => (
                  <th key={act}>{act.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MODULE_LABELS.map(([modKey, modLabel]) => {
                const perms = activeMatrix[modKey] || {}
                return (
                  <tr key={modKey}>
                    <td>
                      <b>{modLabel}</b>
                    </td>
                    {PERMISSION_ACTIONS.map(act => {
                      const checked = Boolean(perms[act])
                      return (
                        <td key={act}>
                          <label className="perm-check">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => togglePerm(modKey, act)}
                              aria-label={`${activeRoleMeta.name} ${modLabel} ${act}`}
                            />
                            <span className={`perm-pill ${checked ? 'perm-on' : 'perm-off'}`}>
                              {checked ? 'Allowed' : 'Denied'}
                            </span>
                          </label>
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </RoleGuard>
  )
}
