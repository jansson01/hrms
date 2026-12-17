import { useMemo, useState } from 'react'
import { Routes, Route, Navigate, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Building2, CalendarCheck, CalendarDays, Clock3, Wallet,
  ChartNoAxesCombined, Settings, LogOut, Menu, Search, Bell, Plus, Download,
  MoreHorizontal, ArrowUpRight, ArrowDownRight, Check, X, Pencil, Trash2,
  BriefcaseBusiness, TrendingUp, UserRound, ChevronDown, RotateCcw, Filter,
  CircleHelp, Sparkles, Shield, UserCog, Lock, FileText
} from 'lucide-react'
import {
  ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'
import { useDemoData } from './hooks'
import { ROLES, ROLE_META } from './auth/roles'
import { MODULES } from './auth/permissions'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { RoleProvider, useRole } from './auth/RoleContext'
import RoleGuard from './components/RoleGuard'
import AccessDenied from './components/AccessDenied'
import UserManagement from './pages/UserManagement'
import RolePermissions from './pages/RolePermissions'

const money = n =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(Number(n || 0))

function Brand({ small = false }) {
  return (
    <div className={`brand ${small ? 'brand-small' : ''}`}>
      <img
        className="official-logo"
        src="/assets/images/sathasivan-pillai-logo.jpg"
        alt="Sathasivan Pillai official company logo"
      />
    </div>
  )
}

function getNavForRole(role) {
  switch (role) {
    case ROLES.SUPER_ADMIN:
      return [
        { label: 'Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD },
        { label: 'Employees', path: '/employees', icon: Users, moduleKey: MODULES.EMPLOYEES },
        { label: 'Departments', path: '/departments', icon: Building2, moduleKey: MODULES.DEPARTMENTS },
        { label: 'Attendance', path: '/attendance', icon: CalendarCheck, moduleKey: MODULES.ATTENDANCE },
        { label: 'Leave Management', path: '/leaves', icon: CalendarDays, moduleKey: MODULES.LEAVES },
        { label: 'Shifts', path: '/shifts', icon: Clock3, moduleKey: MODULES.SHIFTS },
        { label: 'Payroll', path: '/payroll', icon: Wallet, moduleKey: MODULES.PAYROLL },
        { label: 'Reports', path: '/reports', icon: ChartNoAxesCombined, moduleKey: MODULES.REPORTS },
        { label: 'User Management', path: '/user-management', icon: UserCog, moduleKey: MODULES.USER_MANAGEMENT },
        { label: 'Role Permissions', path: '/role-permissions', icon: Shield, moduleKey: MODULES.ROLE_PERMISSIONS },
        { label: 'Settings', path: '/settings', icon: Settings, moduleKey: MODULES.SETTINGS }
      ]
    case ROLES.HR_MANAGER:
      return [
        { label: 'Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD },
        { label: 'Employees', path: '/employees', icon: Users, moduleKey: MODULES.EMPLOYEES },
        { label: 'Departments', path: '/departments', icon: Building2, moduleKey: MODULES.DEPARTMENTS },
        { label: 'Attendance', path: '/attendance', icon: CalendarCheck, moduleKey: MODULES.ATTENDANCE },
        { label: 'Leave Management', path: '/leaves', icon: CalendarDays, moduleKey: MODULES.LEAVES },
        { label: 'Shifts', path: '/shifts', icon: Clock3, moduleKey: MODULES.SHIFTS },
        { label: 'Reports', path: '/reports', icon: ChartNoAxesCombined, moduleKey: MODULES.REPORTS },
        { label: 'HR Settings', path: '/settings', icon: Settings, moduleKey: MODULES.SETTINGS }
      ]
    case ROLES.DEPARTMENT_MANAGER:
      return [
        { label: 'Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD },
        { label: 'My Department', path: '/departments', icon: Building2, moduleKey: MODULES.DEPARTMENTS },
        { label: 'Department Employees', path: '/employees', icon: Users, moduleKey: MODULES.EMPLOYEES },
        { label: 'Attendance', path: '/attendance', icon: CalendarCheck, moduleKey: MODULES.ATTENDANCE },
        { label: 'Leave Requests', path: '/leaves', icon: CalendarDays, moduleKey: MODULES.LEAVES },
        { label: 'Shift Schedule', path: '/shifts', icon: Clock3, moduleKey: MODULES.SHIFTS },
        { label: 'Department Reports', path: '/reports', icon: ChartNoAxesCombined, moduleKey: MODULES.REPORTS }
      ]
    case ROLES.EMPLOYEE:
      return [
        { label: 'My Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD },
        { label: 'My Profile', path: '/employees', icon: UserRound, moduleKey: MODULES.EMPLOYEES },
        { label: 'My Attendance', path: '/attendance', icon: CalendarCheck, moduleKey: MODULES.ATTENDANCE },
        { label: 'Apply Leave', path: '/leaves', icon: CalendarDays, moduleKey: MODULES.LEAVES, subTab: 'apply' },
        { label: 'My Leave History', path: '/leaves/history', icon: FileText, moduleKey: MODULES.LEAVES },
        { label: 'My Shifts', path: '/shifts', icon: Clock3, moduleKey: MODULES.SHIFTS },
        { label: 'My Payslips', path: '/payroll', icon: Wallet, moduleKey: MODULES.PAYROLL }
      ]
    case ROLES.PAYROLL_OFFICER:
      return [
        { label: 'Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD },
        { label: 'Payroll', path: '/payroll', icon: Wallet, moduleKey: MODULES.PAYROLL },
        { label: 'Salary Management', path: '/payroll/salaries', icon: TrendingUp, moduleKey: MODULES.PAYROLL },
        { label: 'Allowances', path: '/payroll/allowances', icon: Plus, moduleKey: MODULES.PAYROLL },
        { label: 'Deductions', path: '/payroll/deductions', icon: ArrowDownRight, moduleKey: MODULES.PAYROLL },
        { label: 'Payslips', path: '/payroll/payslips', icon: FileText, moduleKey: MODULES.PAYROLL },
        { label: 'Payroll Reports', path: '/reports', icon: ChartNoAxesCombined, moduleKey: MODULES.REPORTS }
      ]
    default:
      return [
        { label: 'My Dashboard', path: '/', icon: LayoutDashboard, moduleKey: MODULES.DASHBOARD }
      ]
  }
}

function Sidebar({ open, onClose, onLogout, pendingLeavesCount }) {
  const { role, roleMeta, hasPermission } = useRole()
  const navItems = getNavForRole(role).filter(item => !item.moduleKey || hasPermission(item.moduleKey, 'view'))

  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <Brand />
        <div className="role-pill-box">
          <span className="role-pill-label">ACTIVE DEMO ROLE</span>
          <span className="role-pill-name">{roleMeta?.name}</span>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          {navItems.map(item => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
                {item.moduleKey === MODULES.LEAVES && pendingLeavesCount > 0 && (
                  <i className="nav-count">{pendingLeavesCount}</i>
                )}
              </NavLink>
            )
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <CircleHelp size={18} />
            </div>
            <b>RBAC Demo Workspace</b>
            <p>Permissions & data scope are enforced by role.</p>
            <button
              type="button"
              onClick={() =>
                alert('Frontend-only RBAC demonstration using fictional sample records and LocalStorage.')
              }
            >
              View guide <ArrowUpRight size={14} />
            </button>
          </div>
          <button type="button" className="nav-link logout" onClick={onLogout}>
            <LogOut size={18} />
            Sign out
          </button>
          <div className="sidebar-version">HRMS DEMO · 5-ROLE RBAC</div>
        </div>
      </aside>
    </>
  )
}

function Header({ title, onMenu }) {
  const { user } = useAuth()
  const { roleMeta } = useRole()
  const displayName = user?.name || roleMeta?.shortName || 'Demo User'
  const initials = displayName
    .split(' ')
    .map(p => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="topbar">
      <button type="button" className="icon-button mobile-menu" onClick={onMenu}>
        <Menu />
      </button>
      <div className="breadcrumbs">
        Workspace <span>/</span> <b>{title}</b>
      </div>
      <div className="top-actions">
        <div className="today-pill">
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'short',
            day: '2-digit',
            month: 'short',
            year: 'numeric'
          })}
        </div>
        <button type="button" className="icon-button notification" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>
        <div className="profile">
          <div className="avatar">{initials}</div>
          <div>
            <b>{displayName}</b>
            <small>{roleMeta?.name}</small>
          </div>
          <ChevronDown size={15} />
        </div>
      </div>
    </header>
  )
}

function PageTitle({ eyebrow = 'OVERVIEW', title, description, action }) {
  return (
    <div className="page-title">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  )
}

function StatCard({ label, value, change, icon: Icon, tone = 'violet', note }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon ${tone}`}>
          <Icon size={19} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-foot">
        <span className={String(change || '').startsWith('-') ? 'negative' : 'positive'}>
          {String(change || '').startsWith('-') ? (
            <ArrowDownRight size={14} />
          ) : (
            <ArrowUpRight size={14} />
          )}{' '}
          {change}
        </span>
        <span>{note || 'Demo metric'}</span>
      </div>
    </div>
  )
}

function Dashboard({ data }) {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { role, isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, isPayrollOfficer, departmentId, employeeId } =
    useRole()

  const deptEmployees = useMemo(
    () => (departmentId != null ? data.employees.filter(e => Number(e.departmentId) === Number(departmentId)) : []),
    [data.employees, departmentId]
  )
  const deptAttendance = useMemo(
    () => (departmentId != null ? data.attendance.filter(a => Number(a.departmentId) === Number(departmentId)) : []),
    [data.attendance, departmentId]
  )
  const deptLeaves = useMemo(
    () => (departmentId != null ? data.leaves.filter(l => Number(l.departmentId) === Number(departmentId)) : []),
    [data.leaves, departmentId]
  )
  const myEmployee = useMemo(
    () => data.employees.find(e => e.id === employeeId) || data.employees[2] || data.employees[0],
    [data.employees, employeeId]
  )
  const myAttendance = useMemo(
    () => (data.attendanceHistory || []).filter(h => h.employeeId === myEmployee?.id),
    [data.attendanceHistory, myEmployee]
  )
  const myLeaves = useMemo(
    () => data.leaves.filter(l => l.employeeId === myEmployee?.id || l.employee === myEmployee?.name),
    [data.leaves, myEmployee]
  )

  const allowanceRate = data.payrollSettings?.allowanceRate ?? 0.08
  const deductionRate = data.payrollSettings?.deductionRate ?? 0.05
  const grossPayroll = data.employees.reduce((s, e) => s + Number(e.salary || 0), 0)
  const totalAllowances = Math.round(grossPayroll * allowanceRate)
  const totalDeductions = Math.round(grossPayroll * deductionRate)
  const netPayroll = grossPayroll + totalAllowances - totalDeductions

  const departmentData = data.departments
    .map(d => ({
      name: d.name.replace(' and ', ' & '),
      count: data.employees.filter(e => Number(e.departmentId) === Number(d.id) || e.department === d.name).length
    }))
    .filter(x => x.count)

  const activeCount = data.employees.filter(x => x.status === 'Active').length
  const presentAll = data.attendance.filter(x => x.status === 'Present').length
  const absentAll = data.attendance.filter(x => x.status === 'Absent').length
  const onLeaveAll = data.attendance.filter(x => x.status === 'On Leave').length
  const pendingAll = data.leaves.filter(x => x.status === 'Pending').length

  if (isEmployee) {
    const todayAtt = data.attendance.find(a => a.employeeId === myEmployee?.id || a.name === myEmployee?.name)
    const latestNet = Math.round((myEmployee?.salary || 19000) * (1 + allowanceRate - deductionRate))
    return (
      <>
        <PageTitle
          eyebrow="EMPLOYEE SELF-SERVICE"
          title={`Welcome back, ${myEmployee?.name || user?.name || 'Employee'} 👋`}
          description={`Personal workspace scoped to Employee ID ${myEmployee?.id} · ${myEmployee?.department}`}
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/leaves')}>
              <Plus size={17} /> Apply Leave
            </button>
          }
        />
        <div className="demo-banner">
          <Sparkles size={17} />
          <span>
            <b>Personal Data Scope</b> — Showing only records linked to your employeeId ({myEmployee?.id}). Other employees' records and salaries are hidden.
          </span>
          <span className="banner-tag">EMPLOYEE ROLE</span>
        </div>
        <div className="stats-grid">
          <StatCard label="Today's Attendance" value={todayAtt?.status || 'Present'} change={todayAtt?.time || '09:05 AM'} icon={CalendarCheck} tone="green" note="Personal status" />
          <StatCard label="Leave Balance" value={`${myEmployee?.leaveBalance ?? 12} days`} change={`${myLeaves.length} requests`} icon={CalendarDays} tone="orange" note="Available quota" />
          <StatCard label="Assigned Shift" value={myEmployee?.shift || 'General Shift'} change="Active schedule" icon={Clock3} tone="blue" note="Store roster" />
          <StatCard label="Latest Demo Payslip" value={money(latestNet)} change="Net estimate" icon={Wallet} tone="violet" note="Monthly preview" />
        </div>
        <div className="lower-grid">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Personal Profile & Leave Status</h3>
                <p>Designation: {myEmployee?.role} · Email: {myEmployee?.email} · Phone: {myEmployee?.phone}</p>
              </div>
              <button type="button" className="text-button" onClick={() => navigate('/employees')}>
                Edit contact <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="activity-list">
              {myLeaves.map(l => (
                <div className="activity-item" key={l.id}>
                  <div className="activity-avatar">{l.type.slice(0, 2).toUpperCase()}</div>
                  <div className="activity-copy">
                    <b>{l.type} ({l.days}d) · {l.from} to {l.to}</b>
                    <small>{l.reason}</small>
                  </div>
                  <span className={`status ${l.status === 'Approved' ? 'status-green' : l.status === 'Rejected' ? 'status-gray' : 'status-orange'}`}>
                    {l.status}
                  </span>
                </div>
              ))}
            </div>
          </section>
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Personal Attendance</h3>
                <p>Logged check-in history for {myEmployee?.name}</p>
              </div>
            </div>
            <div className="activity-list">
              {myAttendance.map(h => (
                <div className="activity-item" key={h.recordId}>
                  <div className="activity-avatar a1">{h.status.slice(0, 2).toUpperCase()}</div>
                  <div className="activity-copy">
                    <b>{h.date} · Check-in {h.time}</b>
                    <small>{h.shift}</small>
                  </div>
                  <span className={`status ${h.status === 'Present' ? 'status-green' : 'status-orange'}`}>{h.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </>
    )
  }

  if (isDepartmentManager) {
    const deptInfo = data.departments.find(d => Number(d.id) === Number(departmentId)) || data.departments[0]
    const deptPresent = deptAttendance.filter(a => a.status === 'Present').length
    const deptAbsent = deptAttendance.filter(a => a.status === 'Absent').length
    const deptPendingLeaves = deptLeaves.filter(l => l.status === 'Pending').length

    return (
      <>
        <PageTitle
          eyebrow="DEPARTMENT MANAGER"
          title={`${deptInfo?.name || 'Department'} Dashboard`}
          description={`Restricted to departmentId ${deptInfo?.id} · Lead: ${deptInfo?.lead} · ${deptInfo?.floor || ''}`}
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/attendance')}>
              <CalendarCheck size={17} /> Update Dept Attendance
            </button>
          }
        />
        <div className="demo-banner">
          <Sparkles size={17} />
          <span>
            <b>Department Scope Active</b> — Displaying only employees, attendance, leave requests, and shifts for <b>{deptInfo?.name}</b> (departmentId: {deptInfo?.id}).
          </span>
          <span className="banner-tag">DEPT MANAGER</span>
        </div>
        <div className="stats-grid">
          <StatCard label="Department Employees" value={deptEmployees.length} change={deptInfo?.name} icon={Users} tone="violet" note="Assigned roster" />
          <StatCard label="Present Today" value={deptPresent} change={`${deptAbsent} absent`} icon={CalendarCheck} tone="green" note="Department attendance" />
          <StatCard label="Pending Dept Leaves" value={deptPendingLeaves} change="Awaiting review" icon={CalendarDays} tone="orange" note="Department leaves" />
          <StatCard label="Department Shifts" value={data.shifts.length} change="Active templates" icon={Clock3} tone="blue" note="Shift schedule" />
        </div>
        <section className="panel table-panel">
          <div className="table-heading">
            <div>
              <h3>Department Employee Roster ({deptInfo?.name})</h3>
              <p>Scoped strictly to departmentId = {deptInfo?.id}</p>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>ROLE</th>
                  <th>SHIFT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {deptEmployees.map(emp => (
                  <tr key={emp.id}>
                    <td>
                      <b>{emp.name}</b> <small className="table-sub">({emp.id})</small>
                    </td>
                    <td>{emp.role}</td>
                    <td>{emp.shift || 'Morning Shift'}</td>
                    <td>
                      <span className={`status ${emp.status === 'Active' ? 'status-green' : 'status-orange'}`}>
                        {emp.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </>
    )
  }

  if (isPayrollOfficer) {
    return (
      <>
        <PageTitle
          eyebrow="PAYROLL OPERATIONS"
          title="Payroll Officer Dashboard"
          description="Manage basic salaries, allowances, deductions, net salary calculations, monthly summaries, and demo payslips."
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/payroll')}>
              <Wallet size={17} /> Open Payroll Workspace
            </button>
          }
        />
        <div className="demo-banner">
          <Wallet size={17} />
          <span>
            <b>Payroll Simulation Only</b> — Illustrative INR figures for demo purposes. No actual salary disbursement or banking occurs.
          </span>
          <span className="banner-tag">PAYROLL ROLE</span>
        </div>
        <div className="stats-grid">
          <StatCard label="Total Payroll Employees" value={data.employees.length} change="Active & sample" icon={Users} tone="violet" note="On payroll list" />
          <StatCard label="Monthly Basic Salary" value={money(grossPayroll)} change="Gross basic" icon={Wallet} tone="blue" note="Base payroll" />
          <StatCard label="Total Allowances" value={money(totalAllowances)} change={`${Math.round(allowanceRate * 100)}% rate`} icon={TrendingUp} tone="green" note="Earnings add-ons" />
          <StatCard label="Estimated Net Payroll" value={money(netPayroll)} change={`-${money(totalDeductions)} ded.`} icon={ChartNoAxesCombined} tone="orange" note="After deductions" />
        </div>
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Monthly Payroll Summary & Quick Actions</h3>
              <p>Pay cycle: {data.payrollSettings?.payCycle || 'Monthly (Demo Preview)'}</p>
            </div>
            <button type="button" className="text-button" onClick={() => navigate('/payroll/payslips')}>
              Generate demo payslips <ArrowUpRight size={14} />
            </button>
          </div>
          <p className="access-denied-copy" style={{ margin: 0, textAlign: 'left', maxWidth: 'none' }}>
            Use <b>Salary Management</b>, <b>Allowances</b>, and <b>Deductions</b> in the sidebar to adjust rates or individual basic salaries and inspect net salary calculations.
          </p>
        </section>
      </>
    )
  }

  if (isHRManager) {
    const newHires = data.employees.filter(e => e.joined >= '2024-01-01').length
    return (
      <>
        <PageTitle
          eyebrow="HUMAN RESOURCES"
          title="HR Manager Dashboard"
          description="Employee records, new hires, attendance overview, pending leave approvals, birthdays, and department stats."
          action={
            <button type="button" className="btn btn-primary" onClick={() => navigate('/employees')}>
              <Plus size={17} /> Manage Employees
            </button>
          }
        />
        <div className="demo-banner">
          <Sparkles size={17} />
          <span>
            <b>HR Manager Scope</b> — Full HR operations access. Super Admin account changes, system role permission edits, and restricted payroll controls are protected.
          </span>
          <span className="banner-tag">HR MANAGER</span>
        </div>
        <div className="stats-grid">
          <StatCard label="Total Employees" value={data.employees.length} change={`${newHires} recent hires`} icon={Users} tone="violet" note="HR directory" />
          <StatCard label="Present Today" value={presentAll} change={`${absentAll} absent`} icon={CalendarCheck} tone="green" note="Attendance overview" />
          <StatCard label="Pending Leave Requests" value={pendingAll} change="Needs HR action" icon={CalendarDays} tone="orange" note="Leave approvals" />
          <StatCard label="Departments" value={data.departments.length} change="Store teams" icon={Building2} tone="blue" note="Department stats" />
        </div>
        <div className="lower-grid">
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Recent HR Activities</h3>
                <p>Latest employee, attendance, and leave updates</p>
              </div>
              <button type="button" className="text-button" onClick={() => navigate('/leaves')}>
                Review leaves <ArrowUpRight size={14} />
              </button>
            </div>
            <div className="activity-list">
              <div className="activity-item">
                <div className="activity-avatar">PR</div>
                <div className="activity-copy">
                  <b>Priya R submitted Casual Leave (2 days)</b>
                  <small>Billing and Cash Counter · Pending approval</small>
                </div>
                <time>2 min ago</time>
              </div>
              <div className="activity-item">
                <div className="activity-avatar a1">KS</div>
                <div className="activity-copy">
                  <b>Karthik S marked Late check-in (09:42 AM)</b>
                  <small>Kids' Wear · Today</small>
                </div>
                <time>18 min ago</time>
              </div>
            </div>
          </section>
          <section className="panel birthdays">
            <div className="panel-heading">
              <div>
                <h3>Upcoming Employee Birthdays</h3>
                <p>Celebrate Sathasivan Pillai team members</p>
              </div>
              <span className="birthday-emoji">🎂</span>
            </div>
            {[
              ['Meena Devi', '19 December', "Women's Clothing"],
              ['Vijay M', '23 December', 'Sales and Marketing'],
              ['Bala P', '28 December', 'Warehouse']
            ].map(b => (
              <div className="birthday-row" key={b[0]}>
                <div className="avatar birthday-avatar">
                  {b[0]
                    .split(' ')
                    .map(x => x[0])
                    .join('')}
                </div>
                <div>
                  <b>{b[0]}</b>
                  <small>{b[2]}</small>
                </div>
                <span>{b[1]}</span>
              </div>
            ))}
          </section>
        </div>
      </>
    )
  }

  // Default: Super Admin Dashboard
  const activity = [
    ['SP', 'Priya R submitted a leave request', 'Leave management · 18 Dec', '2 min ago'],
    ['AK', 'Arun Kumar attendance marked present', 'Attendance · Today', '18 min ago'],
    ['KM', 'Karthik S profile updated', 'Employee records', '1 hour ago'],
    ['AD', `Monthly payroll preview (${money(netPayroll)}) calculated`, 'Payroll · Demo', 'Yesterday']
  ]

  return (
    <>
      <PageTitle
        eyebrow="SUPER ADMIN · FULL ACCESS"
        title="Good morning, Super Admin 👋"
        description="Complete workforce, payroll, department, and role-based access overview."
        action={
          <button type="button" className="btn btn-primary" onClick={() => navigate('/employees')}>
            <Plus size={17} /> Add employee
          </button>
        }
      />
      <div className="demo-banner">
        <Sparkles size={17} />
        <span>
          <b>Demo environment</b> — All employee records, user accounts, and payroll figures are fictional sample data.
        </span>
        <span className="banner-tag">SUPER ADMIN</span>
      </div>
      <div className="stats-grid">
        <StatCard label="Total employees" value={data.employees.length} change={`${data.departments.length} depts`} icon={Users} tone="violet" note="Company-wide" />
        <StatCard label="Present today" value={presentAll} change={`${absentAll} absent`} icon={CalendarCheck} tone="green" note="Attendance summary" />
        <StatCard label="Employees on leave" value={onLeaveAll} change={`${pendingAll} pending`} icon={CalendarDays} tone="orange" note="Leave status" />
        <StatCard label="Payroll overview" value={money(netPayroll)} change="Est. net INR" icon={Wallet} tone="blue" note="Monthly preview" />
      </div>
      <div className="dashboard-grid">
        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Workforce overview</h3>
              <p>Employee attendance trends · This week</p>
            </div>
            <button type="button" className="select-lite">
              This week <ChevronDown size={14} />
            </button>
          </div>
          <div className="chart-legend">
            <span>
              <i className="legend-dot violet-dot" /> Present
            </span>
            <span>
              <i className="legend-dot lavender-dot" /> Absent
            </span>
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={[
                  { day: 'Mon', present: 36, absent: 4 },
                  { day: 'Tue', present: 39, absent: 2 },
                  { day: 'Wed', present: 34, absent: 6 },
                  { day: 'Thu', present: 40, absent: 3 },
                  { day: 'Fri', present: 37, absent: 4 },
                  { day: 'Sat', present: 42, absent: 2 },
                  { day: 'Sun', present: presentAll, absent: absentAll }
                ]}
              >
                <defs>
                  <linearGradient id="purpleFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#5141E8" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#7866E9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ece8f6" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#8c889c', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8c889c', fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="present" stroke="#5141E8" strokeWidth={3} fill="url(#purpleFill)" />
                <Area type="monotone" dataKey="absent" stroke="#D9D5E8" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>
        <section className="panel dept-panel">
          <div className="panel-heading">
            <div>
              <h3>Department statistics</h3>
              <p>Employees by department</p>
            </div>
            <button type="button" className="more-btn">
              <MoreHorizontal />
            </button>
          </div>
          <div className="dept-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData.length ? departmentData : [{ name: 'No data', count: 1 }]}
                  dataKey="count"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={76}
                  paddingAngle={4}
                >
                  <Cell fill="#5141E8" />
                  <Cell fill="#7866E9" />
                  <Cell fill="#a89cf2" />
                  <Cell fill="#D9D5E8" />
                  <Cell fill="#171717" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="donut-center">
              <b>{activeCount}</b>
              <small>Active staff</small>
            </div>
          </div>
          <div className="dept-legend">
            {departmentData.slice(0, 4).map((d, i) => (
              <div key={d.name}>
                <span>
                  <i className={`legend-dot dot-${i}`} />
                  {d.name}
                </span>
                <b>{d.count}</b>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="lower-grid">
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h3>Recent activities</h3>
              <p>Latest updates across your workspace</p>
            </div>
            <button type="button" className="text-button" onClick={() => navigate('/reports')}>
              View all <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="activity-list">
            {activity.map((a, i) => (
              <div className="activity-item" key={i}>
                <div className={`activity-avatar a${i}`}>{a[0]}</div>
                <div className="activity-copy">
                  <b>{a[1]}</b>
                  <small>{a[2]}</small>
                </div>
                <time>{a[3]}</time>
              </div>
            ))}
          </div>
        </section>
        <section className="panel birthdays">
          <div className="panel-heading">
            <div>
              <h3>Upcoming birthdays</h3>
              <p>Celebrate your team</p>
            </div>
            <span className="birthday-emoji">🎂</span>
          </div>
          {[
            ['Meena Devi', '19 December', "Women's Clothing"],
            ['Vijay M', '23 December', 'Sales and Marketing'],
            ['Bala P', '28 December', 'Warehouse']
          ].map(b => (
            <div className="birthday-row" key={b[0]}>
              <div className="avatar birthday-avatar">
                {b[0]
                  .split(' ')
                  .map(x => x[0])
                  .join('')}
              </div>
              <div>
                <b>{b[0]}</b>
                <small>{b[2]}</small>
              </div>
              <span>{b[1]}</span>
            </div>
          ))}
        </section>
      </div>
    </>
  )
}

function Employees({ data, setData }) {
  const { role, isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, departmentId, employeeId, hasPermission, MODULES } =
    useRole()
  const [query, setQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All departments')
  const [modal, setModal] = useState(null)

  if (role === ROLES.PAYROLL_OFFICER) {
    return (
      <AccessDenied
        title="Access Denied"
        message="Payroll Officers cannot access confidential HR employee directory profiles unrelated to payroll."
        requiredRoles={['Super Admin', 'HR Manager', 'Department Manager', 'Employee (Own Profile)']}
      />
    )
  }

  const scopedEmployees = useMemo(() => {
    if (isEmployee) {
      return data.employees.filter(e => e.id === employeeId)
    }
    if (isDepartmentManager) {
      return data.employees.filter(e => Number(e.departmentId) === Number(departmentId))
    }
    return data.employees
  }, [data.employees, isEmployee, isDepartmentManager, employeeId, departmentId])

  const filtered = scopedEmployees.filter(
    e =>
      `${e.name} ${e.id} ${e.role}`.toLowerCase().includes(query.toLowerCase()) &&
      (departmentFilter === 'All departments' || e.department === departmentFilter)
  )

  const canAdd = (isSuperAdmin || isHRManager) && hasPermission(MODULES.EMPLOYEES, 'add')
  const canEditAny = (isSuperAdmin || isHRManager) && hasPermission(MODULES.EMPLOYEES, 'edit')
  const canDelete = isSuperAdmin && hasPermission(MODULES.EMPLOYEES, 'delete')

  const blank = {
    id: '',
    name: '',
    role: '',
    departmentId: data.departments[0]?.id || 1,
    department: data.departments[0]?.name || "Men's Clothing",
    email: '',
    phone: '',
    joined: new Date().toISOString().slice(0, 10),
    status: 'Active',
    salary: 20000,
    shift: 'General Shift',
    leaveBalance: 12
  }

  const save = e => {
    e.preventDefault()
    if (isEmployee && modal._edit) {
      if (modal.id !== employeeId) return
      setData(d => ({
        ...d,
        employees: d.employees.map(x =>
          x.id === modal.id ? { ...x, phone: modal.phone, email: modal.email } : x
        )
      }))
      setModal(null)
      return
    }
    if (!canAdd && !canEditAny) return
    const deptObj = data.departments.find(d => d.name === modal.department) || data.departments[0]
    const record = {
      ...modal,
      id: modal.id || `SP${String(Date.now()).slice(-4)}`,
      departmentId: deptObj ? deptObj.id : modal.departmentId || 1,
      department: deptObj ? deptObj.name : modal.department
    }
    setData(d => ({
      ...d,
      employees: modal._edit
        ? d.employees.map(x => (x.id === record.id ? record : x))
        : [record, ...d.employees]
    }))
    setModal(null)
  }

  return (
    <>
      <PageTitle
        eyebrow={isEmployee ? 'EMPLOYEE SELF-SERVICE' : isDepartmentManager ? 'DEPARTMENT ROSTER' : 'WORKFORCE DIRECTORY'}
        title={isEmployee ? 'My Profile' : isDepartmentManager ? 'Department Employees' : 'Employee Management'}
        description={
          isEmployee
            ? `Personal profile restricted to employeeId ${employeeId}. You may update permitted contact details.`
            : isDepartmentManager
            ? `Showing employees assigned to departmentId ${departmentId}.`
            : 'Manage employee records across Sathasivan Pillai.'
        }
        action={
          canAdd ? (
            <button type="button" className="btn btn-primary" onClick={() => setModal({ ...blank, _edit: false })}>
              <Plus size={17} /> Add employee
            </button>
          ) : null
        }
      />
      {!isEmployee && (
        <div className="toolbar">
          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name, ID or designation..."
            />
          </div>
          {!isDepartmentManager && (
            <select
              className="select-control"
              value={departmentFilter}
              onChange={e => setDepartmentFilter(e.target.value)}
            >
              <option>All departments</option>
              {data.departments.map(d => (
                <option key={d.id}>{d.name}</option>
              ))}
            </select>
          )}
          <button type="button" className="btn btn-light" onClick={() => alert('Demo export preview.')}>
            <Download size={16} /> Export
          </button>
        </div>
      )}
      <div className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>
              {isEmployee ? 'My Employee Record' : 'Employees'} <span className="count-badge">{filtered.length}</span>
            </h3>
            <p>
              {isEmployee
                ? 'Restricted to your own employeeId'
                : isDepartmentManager
                ? 'Restricted to your assigned departmentId'
                : 'Fictional demo workforce directory'}
            </p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>ID</th>
                <th>DEPARTMENT</th>
                <th>DESIGNATION</th>
                <th>PHONE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(emp => {
                const allowRowEdit = canEditAny || (isEmployee && emp.id === employeeId)
                return (
                  <tr key={emp.id}>
                    <td>
                      <div className="employee-cell">
                        <div className="avatar">
                          {emp.name
                            .split(' ')
                            .map(x => x[0])
                            .join('')
                            .slice(0, 2)}
                        </div>
                        <div>
                          <b>{emp.name}</b>
                          <small>{emp.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>{emp.id}</td>
                    <td>{emp.department}</td>
                    <td>{emp.role}</td>
                    <td>{emp.phone}</td>
                    <td>
                      <span
                        className={`status ${
                          emp.status === 'Active' ? 'status-green' : emp.status === 'On Leave' ? 'status-orange' : 'status-gray'
                        }`}
                      >
                        {emp.status}
                      </span>
                    </td>
                    <td>
                      <div className="row-actions">
                        {allowRowEdit && (
                          <button type="button" title="Edit" onClick={() => setModal({ ...emp, _edit: true })}>
                            <Pencil size={15} />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            title="Delete"
                            onClick={() => {
                              if (confirm(`Delete ${emp.name}?`)) {
                                setData(d => ({
                                  ...d,
                                  employees: d.employees.filter(x => x.id !== emp.id)
                                }))
                              }
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                        {!allowRowEdit && !canDelete && <span>View only</span>}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal(null)}>
          <form className="modal" onSubmit={save} onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h2>
                  {isEmployee
                    ? 'Update Permitted Contact Info'
                    : modal._edit
                    ? 'Edit Employee'
                    : 'Add Employee'}
                </h2>
                <p>
                  {isEmployee
                    ? 'Employees can update their phone and email contact details.'
                    : 'Fictional demo employee record.'}
                </p>
              </div>
              <button type="button" className="icon-button" onClick={() => setModal(null)}>
                ×
              </button>
            </div>
            <div className="form-grid">
              {isEmployee ? (
                <>
                  <label>
                    Email Address
                    <input
                      required
                      type="email"
                      value={modal.email}
                      onChange={e => setModal(m => ({ ...m, email: e.target.value }))}
                    />
                  </label>
                  <label>
                    Phone Number
                    <input
                      required
                      type="text"
                      value={modal.phone}
                      onChange={e => setModal(m => ({ ...m, phone: e.target.value }))}
                    />
                  </label>
                </>
              ) : (
                <>
                  <label>
                    Full Name
                    <input
                      required
                      value={modal.name}
                      onChange={e => setModal(m => ({ ...m, name: e.target.value }))}
                    />
                  </label>
                  <label>
                    Designation
                    <input
                      required
                      value={modal.role}
                      onChange={e => setModal(m => ({ ...m, role: e.target.value }))}
                    />
                  </label>
                  <label>
                    Email
                    <input
                      required
                      type="email"
                      value={modal.email}
                      onChange={e => setModal(m => ({ ...m, email: e.target.value }))}
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      required
                      value={modal.phone}
                      onChange={e => setModal(m => ({ ...m, phone: e.target.value }))}
                    />
                  </label>
                  <label>
                    Department
                    <select
                      value={modal.department}
                      onChange={e => setModal(m => ({ ...m, department: e.target.value }))}
                    >
                      {data.departments.map(d => (
                        <option key={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Status
                    <select
                      value={modal.status}
                      onChange={e => setModal(m => ({ ...m, status: e.target.value }))}
                    >
                      <option>Active</option>
                      <option>On Leave</option>
                      <option>Inactive</option>
                    </select>
                  </label>
                </>
              )}
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-light" onClick={() => setModal(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

function Departments({ data, setData }) {
  const { isSuperAdmin, isHRManager, isDepartmentManager, departmentId } = useRole()
  const [newDeptName, setNewDeptName] = useState('')
  const [newDeptLead, setNewDeptLead] = useState('')

  const visibleDepartments = isDepartmentManager
    ? data.departments.filter(d => Number(d.id) === Number(departmentId))
    : data.departments

  const canManageDept = isSuperAdmin || isHRManager

  const createDept = e => {
    e.preventDefault()
    if (!canManageDept || !newDeptName.trim()) return
    const nextId = Math.max(0, ...data.departments.map(d => Number(d.id) || 0)) + 1
    setData(d => ({
      ...d,
      departments: [
        ...d.departments,
        { id: nextId, name: newDeptName.trim(), lead: newDeptLead.trim() || 'Assigned Lead', floor: 'Store Wing' }
      ]
    }))
    setNewDeptName('')
    setNewDeptLead('')
  }

  return (
    <RoleGuard allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_MANAGER, ROLES.DEPARTMENT_MANAGER]}>
      <PageTitle
        eyebrow={isDepartmentManager ? 'DEPARTMENT SCOPE' : 'ORGANIZATION STRUCTURE'}
        title={isDepartmentManager ? 'My Department' : 'Departments'}
        description={
          isDepartmentManager
            ? `Viewing assigned department (departmentId: ${departmentId}). Cross-department data is restricted.`
            : 'Store teams and department leads at Sathasivan Pillai.'
        }
      />
      {canManageDept && (
        <form className="toolbar" onSubmit={createDept}>
          <div className="search-box">
            <input
              value={newDeptName}
              onChange={e => setNewDeptName(e.target.value)}
              placeholder="New department name..."
              required
            />
          </div>
          <div className="search-box">
            <input
              value={newDeptLead}
              onChange={e => setNewDeptLead(e.target.value)}
              placeholder="Department lead..."
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <Plus size={16} /> Add department
          </button>
        </form>
      )}
      <div className="department-grid">
        {visibleDepartments.map((d, i) => (
          <div className="panel department-card" key={d.id}>
            <div className="department-icon">
              <BriefcaseBusiness />
            </div>
            <div className="department-card-top">
              <span className="status status-green">Active</span>
              <span>ID: {d.id}</span>
            </div>
            <h3>{d.name}</h3>
            <p>Lead: {d.lead} · {d.floor || 'Store Floor'}</p>
            <div className="department-foot">
              <span>
                <Users size={15} />{' '}
                {data.employees.filter(e => Number(e.departmentId) === Number(d.id) || e.department === d.name).length}{' '}
                employees
              </span>
              <span className="department-link">
                Scoped <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </RoleGuard>
  )
}

function Attendance({ data, setData }) {
  const { isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, isPayrollOfficer, departmentId, employeeId } =
    useRole()

  if (isEmployee) {
    const myEmp = data.employees.find(e => e.id === employeeId) || data.employees[2]
    const history = (data.attendanceHistory || []).filter(h => h.employeeId === myEmp?.id)
    return (
      <>
        <PageTitle
          eyebrow="PERSONAL ATTENDANCE"
          title="My Attendance History"
          description={`Read-only personal attendance log for ${myEmp?.name} (${myEmp?.id}). Employees cannot modify attendance records.`}
        />
        <div className="panel table-panel">
          <div className="table-heading">
            <div>
              <h3>Personal Attendance Log</h3>
              <p>Filtered by employeeId = {myEmp?.id}</p>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>DATE</th>
                  <th>CHECK-IN</th>
                  <th>SHIFT</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {history.map(h => (
                  <tr key={h.recordId}>
                    <td>{h.date}</td>
                    <td>{h.time}</td>
                    <td>{h.shift}</td>
                    <td>
                      <span className={`status ${h.status === 'Present' ? 'status-green' : 'status-orange'}`}>
                        {h.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </>
    )
  }

  const canModifyAttendance = isSuperAdmin || isHRManager || isDepartmentManager
  const rows = isDepartmentManager
    ? data.attendance.filter(a => Number(a.departmentId) === Number(departmentId))
    : data.attendance

  return (
    <>
      <PageTitle
        eyebrow={isPayrollOfficer ? 'PAYROLL ATTENDANCE SUMMARY' : 'DAILY ATTENDANCE'}
        title={isPayrollOfficer ? 'Payroll Attendance Summaries' : 'Attendance'}
        description={
          isPayrollOfficer
            ? 'Read-only attendance summary for payroll calculation context.'
            : isDepartmentManager
            ? `Showing attendance for departmentId ${departmentId}. You can update department statuses.`
            : 'Track daily attendance and update employee status.'
        }
      />
      <div className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>Attendance Records <span className="count-badge">{rows.length}</span></h3>
            <p>{canModifyAttendance ? 'Update status directly via dropdown' : 'Read-only view'}</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>ID</th>
                <th>DEPARTMENT</th>
                <th>CHECK-IN</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(a => (
                <tr key={a.id}>
                  <td>
                    <b>{a.name}</b>
                  </td>
                  <td>{a.id}</td>
                  <td>{a.department}</td>
                  <td>{a.time}</td>
                  <td>
                    {canModifyAttendance ? (
                      <select
                        className="status-select"
                        value={a.status}
                        onChange={e =>
                          setData(d => ({
                            ...d,
                            attendance: d.attendance.map(x =>
                              x.id === a.id ? { ...x, status: e.target.value } : x
                            )
                          }))
                        }
                      >
                        {['Present', 'Absent', 'Late', 'Half-day', 'On Leave'].map(s => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <span className={`status ${a.status === 'Present' ? 'status-green' : 'status-orange'}`}>
                        {a.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function Leaves({ data, setData }) {
  const { isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, isPayrollOfficer, departmentId, employeeId } =
    useRole()
  const [form, setForm] = useState({ type: 'Casual Leave', from: '2026-12-20', to: '2026-12-21', days: 2, reason: '' })

  if (isPayrollOfficer) {
    return (
      <AccessDenied
        title="Access Denied"
        message="Payroll Officers cannot approve or manage employee leave requests."
        requiredRoles={['Super Admin', 'HR Manager', 'Department Manager', 'Employee']}
      />
    )
  }

  const canApprove = isSuperAdmin || isHRManager || isDepartmentManager

  const updateStatus = (id, status) => {
    if (!canApprove) return
    setData(d => ({
      ...d,
      leaves: d.leaves.map(l => (l.id === id ? { ...l, status } : l))
    }))
  }

  const myEmp = data.employees.find(e => e.id === employeeId) || data.employees[2]

  const submitLeave = e => {
    e.preventDefault()
    if (!isEmployee || !myEmp) return
    const nextId = Math.max(0, ...data.leaves.map(l => Number(l.id) || 0)) + 1
    setData(d => ({
      ...d,
      leaves: [
        {
          id: nextId,
          employeeId: myEmp.id,
          employee: myEmp.name,
          departmentId: myEmp.departmentId,
          department: myEmp.department,
          type: form.type,
          from: form.from,
          to: form.to,
          days: Number(form.days || 1),
          reason: form.reason || 'Personal leave request',
          status: 'Pending'
        },
        ...d.leaves
      ]
    }))
    setForm({ type: 'Casual Leave', from: '2026-12-20', to: '2026-12-21', days: 2, reason: '' })
  }

  const visibleLeaves = isEmployee
    ? data.leaves.filter(l => l.employeeId === myEmp?.id || l.employee === myEmp?.name)
    : isDepartmentManager
    ? data.leaves.filter(l => Number(l.departmentId) === Number(departmentId))
    : data.leaves

  return (
    <>
      <PageTitle
        eyebrow={isEmployee ? 'EMPLOYEE SELF-SERVICE' : 'LEAVE WORKFLOW'}
        title={isEmployee ? 'Apply & Track Leave' : 'Leave Management'}
        description={
          isEmployee
            ? `Submit leave applications and view status/balance (${myEmp?.leaveBalance ?? 12} days remaining).`
            : isDepartmentManager
            ? `Review and approve leave requests for departmentId ${departmentId}.`
            : 'Approve or reject employee leave requests.'
        }
      />

      {isEmployee && (
        <form className="panel" style={{ marginBottom: 18 }} onSubmit={submitLeave}>
          <div className="panel-heading">
            <div>
              <h3>Apply for Leave</h3>
              <p>Submitted requests start as Pending and appear in your leave history</p>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Leave Type
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                <option>Casual Leave</option>
                <option>Sick Leave</option>
                <option>Annual Leave</option>
              </select>
            </label>
            <label>
              Days
              <input
                type="number"
                min="1"
                value={form.days}
                onChange={e => setForm(f => ({ ...f, days: e.target.value }))}
              />
            </label>
            <label>
              From Date
              <input type="date" value={form.from} onChange={e => setForm(f => ({ ...f, from: e.target.value }))} />
            </label>
            <label>
              To Date
              <input type="date" value={form.to} onChange={e => setForm(f => ({ ...f, to: e.target.value }))} />
            </label>
            <label style={{ gridColumn: '1 / -1' }}>
              Reason
              <input
                value={form.reason}
                onChange={e => setForm(f => ({ ...f, reason: e.target.value }))}
                placeholder="Reason for leave..."
                required
              />
            </label>
          </div>
          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">
              Submit Leave Request
            </button>
          </div>
        </form>
      )}

      <div className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>Leave Requests <span className="count-badge">{visibleLeaves.length}</span></h3>
            <p>{canApprove ? 'Approve or reject pending requests' : 'Status history'}</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>TYPE</th>
                <th>DATES</th>
                <th>DAYS</th>
                <th>REASON</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {visibleLeaves.map(l => (
                <tr key={l.id}>
                  <td>
                    <b>{l.employee}</b>
                  </td>
                  <td>{l.type}</td>
                  <td>
                    {l.from} – {l.to}
                  </td>
                  <td>{l.days}</td>
                  <td>{l.reason}</td>
                  <td>
                    <span
                      className={`status ${
                        l.status === 'Approved' ? 'status-green' : l.status === 'Rejected' ? 'status-gray' : 'status-orange'
                      }`}
                    >
                      {l.status}
                    </span>
                  </td>
                  <td>
                    {canApprove && l.status === 'Pending' ? (
                      <div className="row-actions">
                        <button type="button" title="Approve" onClick={() => updateStatus(l.id, 'Approved')}>
                          <Check size={16} />
                        </button>
                        <button type="button" title="Reject" onClick={() => updateStatus(l.id, 'Rejected')}>
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

function Shifts({ data, setData }) {
  const { isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, isPayrollOfficer, employeeId } = useRole()

  if (isPayrollOfficer) {
    return (
      <AccessDenied
        title="Access Denied"
        message="Payroll Officers do not manage shift schedules."
        requiredRoles={['Super Admin', 'HR Manager', 'Department Manager', 'Employee']}
      />
    )
  }

  const myEmp = data.employees.find(e => e.id === employeeId) || data.employees[2]
  const canAssign = isSuperAdmin || isHRManager || isDepartmentManager

  const assignShift = shiftName => {
    if (!canAssign) return
    setData(d => ({
      ...d,
      shifts: d.shifts.map(s => (s.name === shiftName ? { ...s, assigned: Number(s.assigned || 0) + 1 } : s))
    }))
  }

  return (
    <>
      <PageTitle
        eyebrow={isEmployee ? 'MY ASSIGNED SHIFT' : 'SHIFT SCHEDULE'}
        title={isEmployee ? 'My Shifts' : 'Shift Management'}
        description={
          isEmployee
            ? `Currently assigned shift for ${myEmp?.name}: ${myEmp?.shift || 'General Shift'}.`
            : 'View and assign shifts across store teams.'
        }
      />
      <div className="shift-grid">
        {data.shifts.map(s => {
          const isAssignedToMe = isEmployee && myEmp?.shift === s.name
          return (
            <div className="panel shift-card" key={s.name}>
              <div className="shift-icon">
                <Clock3 />
              </div>
              <span className={`status ${isAssignedToMe ? 'status-green' : 'status-gray'}`}>
                {isAssignedToMe ? 'Assigned to You' : 'Active Shift'}
              </span>
              <h3>{s.name}</h3>
              <p>{s.time}</p>
              <div className="shift-bottom">
                <span>
                  <Users size={16} /> {s.assigned} assigned
                </span>
                {canAssign && (
                  <button type="button" className="text-button" onClick={() => assignShift(s.name)}>
                    Assign +1 <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

function Payroll({ data, setData }) {
  const { isSuperAdmin, isHRManager, isDepartmentManager, isEmployee, isPayrollOfficer, employeeId } = useRole()
  const [selectedPayslipEmp, setSelectedPayslipEmp] = useState(null)

  if (isHRManager || isDepartmentManager) {
    return (
      <AccessDenied
        title="Access Denied"
        message="This role does not have permission to access payroll management or salary records."
        requiredRoles={['Super Admin', 'Payroll Officer', 'Employee (Own Payslip)']}
      />
    )
  }

  const allowanceRate = data.payrollSettings?.allowanceRate ?? 0.08
  const deductionRate = data.payrollSettings?.deductionRate ?? 0.05
  const canEditRates = isSuperAdmin || isPayrollOfficer

  const updateRate = (key, pctValue) => {
    if (!canEditRates) return
    const num = Math.max(0, Math.min(0.8, Number(pctValue) / 100))
    setData(d => ({
      ...d,
      payrollSettings: { ...(d.payrollSettings || {}), [key]: num }
    }))
  }

  const updateBasicSalary = (empId, nextSalary) => {
    if (!canEditRates) return
    setData(d => ({
      ...d,
      employees: d.employees.map(e => (e.id === empId ? { ...e, salary: Math.max(0, Number(nextSalary) || 0) } : e))
    }))
  }

  const rows = isEmployee
    ? data.employees.filter(e => e.id === employeeId)
    : data.employees

  const gross = rows.reduce((s, e) => s + Number(e.salary || 0), 0)
  const allowTotal = Math.round(gross * allowanceRate)
  const dedTotal = Math.round(gross * deductionRate)
  const netTotal = gross + allowTotal - dedTotal

  return (
    <>
      <PageTitle
        eyebrow={isEmployee ? 'MY PAYSLIPS' : 'PAYROLL & SALARY CALCULATIONS'}
        title={isEmployee ? 'My Payslips & Salary' : 'Payroll Management'}
        description={
          isEmployee
            ? `Personal salary and demo payslip scoped to employeeId ${employeeId}.`
            : 'Calculate basic salary, allowances, deductions, net salary, and generate demo payslips.'
        }
      />
      <div className="demo-banner">
        <Wallet size={17} />
        <span>
          <b>Demo Payroll Simulation</b> — Illustrative values in INR only. No real bank transfer or tax filing occurs.
        </span>
      </div>

      {canEditRates && (
        <div className="toolbar">
          <label className="select-control" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Allowance %:
            <input
              type="number"
              step="1"
              min="0"
              max="50"
              value={Math.round(allowanceRate * 100)}
              onChange={e => updateRate('allowanceRate', e.target.value)}
              style={{ width: 54, border: 0, outline: 0, fontWeight: 700 }}
            />
          </label>
          <label className="select-control" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Deduction %:
            <input
              type="number"
              step="1"
              min="0"
              max="50"
              value={Math.round(deductionRate * 100)}
              onChange={e => updateRate('deductionRate', e.target.value)}
              style={{ width: 54, border: 0, outline: 0, fontWeight: 700 }}
            />
          </label>
        </div>
      )}

      <div className="stats-grid">
        <StatCard label="Basic Salary" value={money(gross)} change="Base total" icon={Wallet} />
        <StatCard label="Allowances" value={money(allowTotal)} change={`${Math.round(allowanceRate * 100)}%`} icon={TrendingUp} tone="green" />
        <StatCard label="Deductions" value={money(dedTotal)} change={`${Math.round(deductionRate * 100)}%`} icon={ArrowDownRight} tone="orange" />
        <StatCard label="Net Salary" value={money(netTotal)} change="Demo net" icon={ChartNoAxesCombined} tone="blue" />
      </div>

      <div className="panel table-panel">
        <div className="table-heading">
          <div>
            <h3>Salary & Payslip Breakdown</h3>
            <p>View or preview fictional monthly demo payslips</p>
          </div>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>EMPLOYEE</th>
                <th>DEPARTMENT</th>
                <th>BASIC</th>
                <th>ALLOWANCES</th>
                <th>DEDUCTIONS</th>
                <th>NET SALARY</th>
                <th>PAYSLIP</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(emp => {
                const basic = Number(emp.salary || 0)
                const alw = Math.round(basic * allowanceRate)
                const ded = Math.round(basic * deductionRate)
                const net = basic + alw - ded
                return (
                  <tr key={emp.id}>
                    <td>
                      <b>{emp.name}</b> <small className="table-sub">({emp.id})</small>
                    </td>
                    <td>{emp.department}</td>
                    <td>
                      {canEditRates ? (
                        <input
                          type="number"
                          value={basic}
                          onChange={e => updateBasicSalary(emp.id, e.target.value)}
                          style={{ width: 86, padding: '4px 6px', borderRadius: 6, border: '1px solid #D9D5E8' }}
                        />
                      ) : (
                        money(basic)
                      )}
                    </td>
                    <td>{money(alw)}</td>
                    <td>{money(ded)}</td>
                    <td>
                      <b>{money(net)}</b>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-light"
                        onClick={() => setSelectedPayslipEmp({ ...emp, basic, alw, ded, net })}
                      >
                        <Download size={14} /> Payslip
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {selectedPayslipEmp && (
        <div className="modal-backdrop" onClick={() => setSelectedPayslipEmp(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h2>Demo Payslip Preview · {selectedPayslipEmp.name}</h2>
                <p>Sathasivan Pillai HRMS · Fictional Sample Payslip (No Real Payout)</p>
              </div>
              <button type="button" className="icon-button" onClick={() => setSelectedPayslipEmp(null)}>
                ×
              </button>
            </div>
            <p>
              <b>Employee ID:</b> {selectedPayslipEmp.id} · <b>Department:</b> {selectedPayslipEmp.department}
            </p>
            <p>
              <b>Basic Salary:</b> {money(selectedPayslipEmp.basic)}
            </p>
            <p>
              <b>Allowances:</b> {money(selectedPayslipEmp.alw)}
            </p>
            <p>
              <b>Deductions:</b> -{money(selectedPayslipEmp.ded)}
            </p>
            <p>
              <b>Net Pay (Demo):</b> {money(selectedPayslipEmp.net)}
            </p>
            <div className="modal-actions">
              <button type="button" className="btn btn-primary" onClick={() => window.print()}>
                Print / Save Demo Payslip
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Reports({ data }) {
  const { isDepartmentManager, isPayrollOfficer, departmentId } = useRole()
  const empList = isDepartmentManager
    ? data.employees.filter(e => Number(e.departmentId) === Number(departmentId))
    : data.employees

  return (
    <RoleGuard allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_MANAGER, ROLES.DEPARTMENT_MANAGER, ROLES.PAYROLL_OFFICER]}>
      <PageTitle
        eyebrow={isDepartmentManager ? 'DEPARTMENT ANALYTICS' : isPayrollOfficer ? 'PAYROLL ANALYTICS' : 'REPORTS'}
        title={isDepartmentManager ? 'Department Performance Reports' : isPayrollOfficer ? 'Payroll Reports' : 'Reports & Analytics'}
        description="Workforce and operational summary generated from demo data."
        action={
          <button type="button" className="btn btn-light" onClick={() => window.print()}>
            <Download size={16} /> Print report
          </button>
        }
      />
      <div className="stats-grid">
        <StatCard label="Employees" value={empList.length} change="In scope" icon={Users} />
        <StatCard label="Departments" value={isDepartmentManager ? 1 : data.departments.length} change="Active" icon={Building2} tone="blue" />
        <StatCard label="Attendance rows" value={data.attendance.length} change="Sample" icon={CalendarCheck} tone="green" />
        <StatCard label="Leave records" value={data.leaves.length} change="Sample" icon={CalendarDays} tone="orange" />
      </div>
      <div className="panel chart-panel">
        <div className="panel-heading">
          <div>
            <h3>Headcount by Department</h3>
            <p>Distribution from current demo records</p>
          </div>
        </div>
        <div className="chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.departments.map(d => ({
                department: d.name,
                count: data.employees.filter(e => Number(e.departmentId) === Number(d.id) || e.department === d.name).length
              }))}
              margin={{ bottom: 30 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="department" angle={-18} textAnchor="end" interval={0} height={65} tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" fill="#5141E8" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </RoleGuard>
  )
}

function SettingsPage({ data, setData, reset }) {
  const { isSuperAdmin, isHRManager } = useRole()
  const [notice, setNotice] = useState('')
  const policyNote = data.companySettings?.hrPolicyNote || ''

  const savePolicy = e => {
    e.preventDefault()
    setData(d => ({
      ...d,
      companySettings: { ...(d.companySettings || {}), hrPolicyNote: policyNote }
    }))
    setNotice('HR & workspace settings saved to LocalStorage.')
  }

  return (
    <RoleGuard allowedRoles={[ROLES.SUPER_ADMIN, ROLES.HR_MANAGER]}>
      <PageTitle
        eyebrow={isSuperAdmin ? 'SYSTEM SETTINGS' : 'HR SETTINGS'}
        title={isSuperAdmin ? 'Settings & Demo Reset' : 'HR Settings'}
        description={
          isSuperAdmin
            ? 'Manage company identity, HR policies, and reset demo data.'
            : 'Manage HR policy notes. System-level role permissions and demo resets are restricted to Super Admin.'
        }
      />
      <div className="settings-grid">
        <section className="panel settings-panel">
          <div className="settings-title">
            <div className="settings-symbol">
              <Building2 />
            </div>
            <div>
              <h3>Company & HR Configuration</h3>
              <p>Sathasivan Pillai official branding and HR settings</p>
            </div>
          </div>
          <label>
            Company name
            <input value="Sathasivan Pillai" readOnly />
          </label>
          <label>
            Application name
            <input value="Human Resource Management System" readOnly />
          </label>
          <form onSubmit={savePolicy}>
            <label>
              HR Policy Note
              <input
                value={policyNote}
                onChange={e =>
                  setData(d => ({
                    ...d,
                    companySettings: { ...(d.companySettings || {}), hrPolicyNote: e.target.value }
                  }))
                }
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Save HR Policy
            </button>
          </form>
          <div className="logo-preview">
            <Brand small />
            <span>public/assets/images/sathasivan-pillai-logo.jpg</span>
          </div>
        </section>

        <section className="panel settings-panel">
          <div className="settings-title">
            <div className="settings-symbol">
              <RotateCcw />
            </div>
            <div>
              <h3>Demo Data & Security Notice</h3>
              <p>Frontend-only demonstration constraints</p>
            </div>
          </div>
          {isSuperAdmin ? (
            <div className="warning-box">
              <b>Reset all demo data?</b>
              <p>
                Restores original fictional employees, departments, attendance, leaves, shifts, demo users, and role permissions.
              </p>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => {
                  if (confirm('Reset all HRMS demo data to original sample values?')) {
                    reset()
                    setNotice('Demo data and role permissions have been restored.')
                  }
                }}
              >
                <RotateCcw size={16} /> Reset demo data
              </button>
            </div>
          ) : (
            <div className="warning-box">
              <b>Super Admin Required for Demo Reset & Role Permissions</b>
              <p>HR Managers can edit HR settings, while full system resets and role permission changes belong to Super Admin.</p>
            </div>
          )}
          {notice && (
            <p className="success-message">
              <Check size={15} /> {notice}
            </p>
          )}
          <div className="settings-note">
            <b>Security & Demo Limitations</b>
            <p>
              This is a frontend-only static demonstration. LocalStorage is not secure authentication storage; real security requires backend authentication and server-side authorization. Do not enter real passwords or bank details.
            </p>
          </div>
        </section>
      </div>
    </RoleGuard>
  )
}

const DEMO_QUICK_ACCOUNTS = [
  { roleName: 'Super Admin', email: 'admin@sathasivanpillai.demo', password: 'demo123' },
  { roleName: 'HR Manager', email: 'hr@sathasivanpillai.demo', password: 'demo123' },
  { roleName: 'Dept Manager', email: 'manager@sathasivanpillai.demo', password: 'demo123' },
  { roleName: 'Employee', email: 'employee@sathasivanpillai.demo', password: 'demo123' },
  { roleName: 'Payroll Officer', email: 'payroll@sathasivanpillai.demo', password: 'demo123' }
]

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@sathasivanpillai.demo')
  const [password, setPassword] = useState('demo123')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = e => {
    e.preventDefault()
    setError('')
    const res = login(email, password)
    if (!res.ok) {
      setError(res.error || 'Access Denied: Invalid credentials.')
      return
    }
    navigate('/')
  }

  const applyPreset = acc => {
    setEmail(acc.email)
    setPassword(acc.password)
    setError('')
  }

  return (
    <div className="login-screen">
      <div className="login-frame">
        <header className="login-nav">
          <Brand />
          <div className="login-nav-links">
            <span>5-ROLE RBAC DEMO</span>
            <span>SATHASIVAN PILLAI</span>
            <span className="login-version">DEMO</span>
          </div>
        </header>

        <section className="login-content">
          <div className="login-heading">
            <span className="login-kicker">
              <i /> SATHASIVAN PILLAI · ROLE-BASED ACCESS CONTROL DEMO
            </span>
            <h1>Login to Your Account</h1>
            <p>
              Select one of the five demo accounts below or enter demo credentials to test role-based dashboards and permissions.
            </p>
          </div>

          <div className="demo-presets-bar">
            {DEMO_QUICK_ACCOUNTS.map(acc => (
              <button
                key={acc.email}
                type="button"
                className="preset-btn"
                onClick={() => applyPreset(acc)}
              >
                {acc.roleName} ({acc.email})
              </button>
            ))}
          </div>

          {error && (
            <div className="login-error-box" role="alert">
              {error}
            </div>
          )}

          <div className="login-form-grid">
            <form className="login-form" onSubmit={handleSubmit}>
              <label>
                Demo Account Email
                <div className="login-input-wrap">
                  <UserRound size={18} />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter demo email"
                    required
                  />
                </div>
              </label>
              <label>
                Demo Password
                <div className="login-input-wrap">
                  <Lock size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter demo password"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(v => !v)}
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </label>
              <div className="login-options">
                <label className="remember">
                  <input type="checkbox" defaultChecked /> Remember session
                </label>
                <span>Frontend demo only</span>
              </div>
              <button className="login-gradient-button" type="submit">
                Login to Your Account <ArrowUpRight size={19} />
              </button>
            </form>

            <aside className="login-aside">
              <div className="login-aside-mark">
                <img src="/assets/images/sathasivan-pillai-logo.jpg" alt="Sathasivan Pillai" />
              </div>
              <div className="login-aside-copy">
                <span>FIVE ROLES · SCOPED ACCESS</span>
                <h2>People are the heart of our business.</h2>
                <p>
                  Super Admin, HR Manager, Department Manager (by departmentId), Employee (by employeeId), and Payroll Officer each experience tailored dashboards and route guards.
                </p>
              </div>
              <div className="login-aside-foot">
                <span>Demo environment · Fictional data</span>
                <span>SP · RBAC</span>
              </div>
            </aside>
          </div>
        </section>

        <footer className="login-footer">
          <span>© {new Date().getFullYear()} Sathasivan Pillai. All rights reserved.</span>
          <span>LocalStorage demo only · Not production authentication</span>
        </footer>
      </div>
    </div>
  )
}

function AuthenticatedWorkspace({ data, setData, reset }) {
  const { isAuthenticated, logout } = useAuth()
  const { role } = useRole()
  const [menu, setMenu] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  if (!isAuthenticated) {
    return <Login />
  }

  const navItems = getNavForRole(role)
  const currentTitle = navItems.find(x => x.path === location.pathname)?.label || 'Dashboard'
  const pendingLeavesCount = data.leaves.filter(l => l.status === 'Pending').length

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="app-shell">
      <Sidebar
        open={menu}
        onClose={() => setMenu(false)}
        onLogout={handleLogout}
        pendingLeavesCount={pendingLeavesCount}
      />
      <main className="main-area">
        <Header title={currentTitle} onMenu={() => setMenu(true)} />
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard data={data} />} />
            <Route path="/employees" element={<Employees data={data} setData={setData} />} />
            <Route path="/departments" element={<Departments data={data} setData={setData} />} />
            <Route path="/attendance" element={<Attendance data={data} setData={setData} />} />
            <Route path="/leaves" element={<Leaves data={data} setData={setData} />} />
            <Route path="/leaves/history" element={<Leaves data={data} setData={setData} />} />
            <Route path="/shifts" element={<Shifts data={data} setData={setData} />} />
            <Route path="/payroll" element={<Payroll data={data} setData={setData} />} />
            <Route path="/payroll/salaries" element={<Payroll data={data} setData={setData} />} />
            <Route path="/payroll/allowances" element={<Payroll data={data} setData={setData} />} />
            <Route path="/payroll/deductions" element={<Payroll data={data} setData={setData} />} />
            <Route path="/payroll/payslips" element={<Payroll data={data} setData={setData} />} />
            <Route path="/reports" element={<Reports data={data} />} />
            <Route
              path="/user-management"
              element={<UserManagement data={data} setData={setData} />}
            />
            <Route
              path="/role-permissions"
              element={<RolePermissions data={data} setData={setData} />}
            />
            <Route
              path="/settings"
              element={<SettingsPage data={data} setData={setData} reset={reset} />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer className="app-footer">
            <span>© {new Date().getFullYear()} Sathasivan Pillai. All rights reserved.</span>
            <span>
              <i /> Frontend RBAC demo · Fictional sample data only
            </span>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default function App() {
  const [data, setData, reset] = useDemoData()

  return (
    <AuthProvider users={data.users}>
      <RoleProvider rolePermissions={data.rolePermissions}>
        <AuthenticatedWorkspace data={data} setData={setData} reset={reset} />
      </RoleProvider>
    </AuthProvider>
  )
}
