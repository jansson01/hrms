# Sathasivan Pillai HRMS — Five-Role RBAC Demonstration

React + Vite HRMS demonstration with a five-role Role-Based Access Control (RBAC) system, scoped views (`departmentId` and `employeeId`), route/action guards, User Management, Role Permissions matrix, and LocalStorage persistence.

## Run Locally

```bash
npm install
npm run dev
```

## Five Demo Accounts (Frontend Demonstration Only)

All demo accounts use fictional data and password `demo123`:

- **Super Admin**: `admin@sathasivanpillai.demo` / `demo123`
- **HR Manager**: `hr@sathasivanpillai.demo` / `demo123`
- **Department Manager**: `manager@sathasivanpillai.demo` / `demo123` (scoped to `departmentId: 1`, *Men's Clothing*)
- **Employee**: `employee@sathasivanpillai.demo` / `demo123` (scoped to `employeeId: SP003`, *Karthik S*)
- **Payroll Officer**: `payroll@sathasivanpillai.demo` / `demo123`

## Security & Demo Limitations

- This is a **frontend-only static demonstration**.
- Do not enter real employee credentials, personal data, or banking details.
- `LocalStorage` is used for client-side state persistence and is **not** secure authentication storage. Real production applications require backend authentication, session/token security, and server-side authorization.
