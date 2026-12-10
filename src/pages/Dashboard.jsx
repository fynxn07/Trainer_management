import { useMemo, useState } from 'react';
import {
  Download,
  IndianRupee,
  Layers,
  UserCheck,
  Users,
  Clock,
} from 'lucide-react';

import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import StatCard from '@/components/ui/StatCard';
import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
import { inputClass } from '@/components/ui/Field';
import ReportsTable from '@/components/reports/ReportsTable';

import { exportsApi } from '@/api/exports';
import { useDashboard } from '@/hooks/useDashboard';
import { useExport } from '@/hooks/useExport';
import { currentMonth, monthLabel } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';

export default function Dashboard() {
  const [month, setMonth] = useState(currentMonth());

  const { isAdmin } = useAuth();

  const { data, isLoading, isError } = useDashboard(month);

  const exporter = useExport(() => exportsApi.reports({ month }));

  const rows = data?.rows ?? [];

  const stats = useMemo(() => {
    const s = data?.stats ?? {};

    const sum = (key) =>
      rows.reduce(
        (total, row) => total + Number(row[key] || 0),
        0
      );

    return {
      trainers:
        s.trainers ??
        new Set(
          rows.map((r) => r.trainer?.id ?? r.trainer)
        ).size,

      batches: s.batches ?? rows.length,

      students: s.students ?? sum('student_count'),

      feePending:
        s.feePending ?? sum('fee_pending'),

      totalHours: sum('total_hours'),
    };
  }, [data, rows]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of trainer and batch performance"
        actions={
          <>
            <input
              type="month"
              aria-label="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className={`${inputClass} w-auto`}
            />

            <Button
              onClick={exporter.run}
              loading={exporter.loading}
            >
              <Download className="h-4 w-4" />
              Export report
            </Button>
          </>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Total Trainers"
          value={stats.trainers}
          icon={Users}
          tone="blue"
        />

        <StatCard
          label="Ongoing Batches"
          value={stats.batches}
          icon={Layers}
          tone="green"
        />

        <StatCard
          label="Total Students"
          value={stats.students}
          icon={UserCheck}
          tone="purple"
        />

        <StatCard
          label="Fee Pending"
          value={stats.feePending}
          icon={IndianRupee}
          tone="orange"
        />

        <StatCard
          label="Total Hours"
          value={stats.totalHours}
          icon={Clock}
          tone="blue"
        />
      </div>

      <div className="rounded-t-xl bg-navy-900 px-4 py-3 font-semibold text-white">
        Monthly Batch Report – {monthLabel(month)}
      </div>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <ErrorState />
      ) : rows.length ? (
        <ReportsTable rows={rows} />
      ) : (
        <EmptyState
          title="No reports for this month"
          hint={
            isAdmin
              ? 'Add a monthly report to see it here.'
              : 'No monthly reports are available for this month.'
          }
        />
      )}
    </>
  );
}