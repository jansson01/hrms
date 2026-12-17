import { useMemo, useState } from 'react'
import { UserPlus, Search, Pencil, ShieldCheck, UserCheck, UserX, Users } from 'lucide-react'
import { ROLE_META, ROLE_ORDER, ROLES } from '../auth/roles'
import { useRole } from '../auth/RoleContext'
import RoleGuard from '../components/RoleGuard'

const emptyForm = {
  id: '',
  name: '',
  email: '',
  password: 'demo123',
  role: ROLES.EMPLOYEE,
  departmentId: '',
  employeeId: '',
  active: true
}

export default function UserManagement({ data, setData }) {
  const { MODULES } = useRole()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [modalUser, setModalUser] = useState(null)
  const [feedback, setFeedback] = useState('')

  const users = data.users || []
  const departments = data.departments || []
  const employees = data.employees || []

  const activeSuperAdminCount = useMemo(
    () => users.filter(u => u.role === ROLES.SUPER_ADMIN && u.active).length,
    [users]
  )

  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchesRole = roleFilter === 'ALL' || u.role === roleFilter
      const q = search.trim().toLowerCase()
      const matchesQuery =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (ROLE_META[u.role]?.name || '').toLowerCase().includes(q) ||
        (u.employeeId || '').toLowerCase().includes(q)
      return matchesRole && matchesQuery
    })
  }, [users, search, roleFilter])

  const openCreate = () => {
    setFeedback('')
    setModalUser({
      ...emptyForm,
      departmentId: departments[0]?.id ?? '',
      employeeId: employees[0]?.id ?? '',
      _isEdit: false
    })
  }

  const openEdit = user => {
    setFeedback('')
    setModalUser({
      ...user,
      password: user.password || 'demo123',
      departmentId: user.departmentId ?? '',
      employeeId: user.employeeId ?? '',
      _isEdit: true
    })
  }

  const handleSave = e => {
    e.preventDefault()
    if (!modalUser) return

    const normalizedDeptId =
      modalUser.departmentId === '' || modalUser.departmentId === null
        ? null
        : Number(modalUser.departmentId)
    const normalizedEmpId =
      modalUser.employeeId === '' || modalUser.employeeId === null
        ? null
        : String(modalUser.employeeId)

    const record = {
      id: modalUser.id || `USR-${String(Date.now()).slice(-4)}`,
      name: modalUser.name.trim(),
      email: modalUser.email.trim().toLowerCase(),
      password: modalUser.password || 'demo123',
      role: modalUser.role,
      departmentId: normalizedDeptId,
      employeeId: normalizedEmpId,
      active: Boolean(modalUser.active)
    }

    if (modalUser._isEdit) {
      const prev = users.find(u => u.id === record.id)
      const wasActiveSuperAdmin = prev?.role === ROLES.SUPER_ADMIN && prev?.active
      const staysActiveSuperAdmin = record.role === ROLES.SUPER_ADMIN && record.active
      if (wasActiveSuperAdmin && !staysActiveSuperAdmin && activeSuperAdminCount <= 1) {
        setFeedback('At least one active Super Admin account must remain enabled in the demo workspace.')
        return
      }
      setData(d => ({
        ...d,
        users: (d.users || []).map(u => (u.id === record.id ? record : u))
      }))
      setFeedback(`Updated demo account for ${record.name}.`)
    } else {
      const duplicate = users.some(u => u.email.toLowerCase() === record.email)
      if (duplicate) {
        setFeedback('A demo user with this email already exists.')
        return
      }
      setData(d => ({
        ...d,
        users: [record, ...(d.users || [])]
      }))
      setFeedback(`Created demo account for ${record.name} (${ROLE_META[record.role]?.name}).`)
    }
    setModalUser(null)
  }

  const toggleActive = user => {
    setFeedback('')
    if (user.role === ROLES.SUPER_ADMIN && user.active && activeSuperAdminCount <= 1) {
      setFeedback('Cannot deactivate the last active Super Admin account.')
      return
    }
    setData(d => ({
      ...d,
      users: (d.users || []).map(u => (u.id === user.id ? { ...u, active: !u.active } : u))
    }))
    setFeedback(
      `${!user.active ? 'Activated' : 'Deactivated'} demo account for ${user.name}.`
    )
  }

  const quickRoleChange = (user, nextRole) => {
    setFeedback('')
    if (user.role === ROLES.SUPER_ADMIN && user.active && nextRole !== ROLES.SUPER_ADMIN && activeSuperAdminCount <= 1) {
      setFeedback('At least one active Super Admin must remain assigned.')
      return
    }
    setData(d => ({
      ...d,
      users: (d.users || []).map(u => (u.id === user.id ? { ...u, role: nextRole } : u))
    }))
    setFeedback(`Assigned role "${ROLE_META[nextRole]?.name}" to ${user.name}.`)
  }

  const deptNameById = id => departments.find(d => Number(d.id) === Number(id))?.name || 'All / Unassigned'
  const empNameById = id => {
    if (!id) return 'Unlinked'
    const emp = employees.find(e => e.id === id)
    return emp ? `${emp.name} (${emp.id})` : id
  }

  return (
    <RoleGuard allowedRoles={[ROLES.SUPER_ADMIN]} moduleKey={MODULES.USER_MANAGEMENT} action="view">
      <div className="page-title">
        <div>
          <div className="eyebrow">SUPER ADMIN · ACCESS CONTROL</div>
          <h1>User & Role Management</h1>
          <p>Create demo accounts, assign or change roles, link employees/departments, and manage account status.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <UserPlus size={17} /> Create demo user
        </button>
      </div>

      <div className="demo-banner">
        <ShieldCheck size={17} />
        <span>
          <b>Demo User Store</b> — Credentials are frontend-only demonstration entries persisted in LocalStorage. Never use real passwords or personal data.
        </span>
        <span className="banner-tag">SUPER ADMIN ONLY</span>
      </div>

      {feedback && (
        <div className="demo-banner" role="status">
          <Users size={16} />
          <span>{feedback}</span>
        </div>
      )}

      <div className="toolbar">
        <div className="search-box">
          <Search size={17} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name, email, role or employee ID..."
          />
        </div>
        <select
          className="select-control"
          value={roleFilter}
          onChange={e => setRoleFilter(e.target.value)}
          aria-label="Filter by role"
        >
          <option value="ALL">All roles ({users.length})</option>
          {ROLE_ORDER.map(r => (
            <option key={r} value={r}>
              {ROLE_META[r].name}
            </option>
          ))}
        </select>
      </div>

      <section className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>
              Demo User Accounts <span className="count-badge">{filteredUsers.length}</span>
            </h3>
            <p>Active/inactive status, role assignment, departmentId scope, and employeeId link</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>DEPARTMENT SCOPE</th>
                <th>LINKED EMPLOYEE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id}>
                  <td>
                    <div className="employee-cell">
                      <div className="avatar">
                        {u.name
                          .split(' ')
                          .map(p => p[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <div>
                        <b>{u.name}</b>
                        <small>{u.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={u.role}
                      onChange={e => quickRoleChange(u, e.target.value)}
                      aria-label={`Change role for ${u.name}`}
                    >
                      {ROLE_ORDER.map(r => (
                        <option key={r} value={r}>
                          {ROLE_META[r].name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>{deptNameById(u.departmentId)}</td>
                  <td>{empNameById(u.employeeId)}</td>
                  <td>
                    <span className={`status ${u.active ? 'status-green' : 'status-gray'}`}>
                      {u.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button type="button" title="Edit user" onClick={() => openEdit(u)}>
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        title={u.active ? 'Deactivate user' : 'Activate user'}
                        onClick={() => toggleActive(u)}
                      >
                        {u.active ? <UserX size={15} /> : <UserCheck size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredUsers.length === 0 && (
            <div className="empty-state">No demo users match your search or role filter.</div>
          )}
        </div>
      </section>

      {modalUser && (
        <div className="modal-backdrop" onClick={() => setModalUser(null)}>
          <form className="modal" onSubmit={handleSave} onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h2>{modalUser._isEdit ? 'Edit Demo User' : 'Create Demo User'}</h2>
                <p>Configure role, departmentId restriction, and employeeId profile link.</p>
              </div>
              <button type="button" className="icon-button" onClick={() => setModalUser(null)}>
                ×
              </button>
            </div>
            <div className="form-grid">
              <label>
                Full Name
                <input
                  required
                  value={modalUser.name}
                  onChange={e => setModalUser(m => ({ ...m, name: e.target.value }))}
                />
              </label>
              <label>
                Demo Email
                <input
                  required
                  type="email"
                  value={modalUser.email}
                  onChange={e => setModalUser(m => ({ ...m, email: e.target.value }))}
                />
              </label>
              <label>
                Demo Password (Non-production)
                <input
                  required
                  type="text"
                  value={modalUser.password}
                  onChange={e => setModalUser(m => ({ ...m, password: e.target.value }))}
                />
              </label>
              <label>
                Assigned Role
                <select
                  value={modalUser.role}
                  onChange={e => setModalUser(m => ({ ...m, role: e.target.value }))}
                >
                  {ROLE_ORDER.map(r => (
                    <option key={r} value={r}>
                      {ROLE_META[r].name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Department Scope (departmentId)
                <select
                  value={modalUser.departmentId ?? ''}
                  onChange={e => setModalUser(m => ({ ...m, departmentId: e.target.value }))}
                >
                  <option value="">All / Company-Wide</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} (ID: {d.id})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Linked Employee Record (employeeId)
                <select
                  value={modalUser.employeeId ?? ''}
                  onChange={e => setModalUser(m => ({ ...m, employeeId: e.target.value }))}
                >
                  <option value="">None / Unlinked</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.id})
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Account Status
                <select
                  value={modalUser.active ? 'active' : 'inactive'}
                  onChange={e => setModalUser(m => ({ ...m, active: e.target.value === 'active' }))}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-light" onClick={() => setModalUser(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save User
              </button>
            </div>
          </form>
        </div>
      )}
    </RoleGuard>
  )
}
