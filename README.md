# Trainer Management System – Frontend

React 18 + Vite + Tailwind CSS 3 + React Router + TanStack Query + Axios.

## Run
```bash
npm install
cp .env.example .env     # set VITE_API_URL
npm run dev
```

## Structure
```
src/
  api/          axios client (JWT + refresh) and one file per resource
  components/
    layout/     AppLayout, Sidebar, Topbar
    ui/         Button, Badge, Field/Select, Modal, StatCard, States, PageHeader
    reports/    ReportsTable, PendingNames
    trainers/   TrainerFormModal, SessionFormModal, SessionGrid
  constants/    time slots + status choices (match the backend schema)
  context/      AuthContext
  hooks/        react-query hooks (useTrainers, useReports)
  pages/        Login, Dashboard, Trainers, Reports, ReportForm, NotFound
  routes/       ProtectedRoute
  utils/        format helpers, token storage
```

## API contract assumed (edit in src/api/*)
- POST /auth/login/ -> {access, refresh}; POST /auth/refresh/; POST /auth/logout/ {refresh}
- /trainers/, /sessions/?trainer=<id>, /reports/?month=YYYY-MM  (list/create/PATCH/DELETE)
- Report read/write uses `trainer` (id), `fee_pending_students` and `dropout_pending_students` (arrays of names)
- Report list should return `trainer_name` (or a nested `trainer` object)
