import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
import { Select, inputClass } from '@/components/ui/Field';
import ReportsTable, { trainerName } from '@/components/reports/ReportsTable';
import { exportsApi } from '@/api/exports';
import { useExport } from '@/hooks/useExport';
import { useReportMutations, useReports } from '@/hooks/useReports';
import { useTrainers } from '@/hooks/useTrainers';
import { currentMonth, getErrorMessage } from '@/utils/format';

export default function Reports() {
  const navigate = useNavigate();
  const [month, setMonth] = useState(currentMonth());
  const [trainer, setTrainer] = useState('');
  const params = { month, trainer: trainer || undefined };
  const { data: trainers = [] } = useTrainers();
  const { data: rows = [], isLoading, isError } = useReports(params);
  const { remove } = useReportMutations();
  const exporter = useExport(() => exportsApi.reports(params));

  const onDelete = (r) => {
    if (!window.confirm(`Delete the report for ${trainerName(r)} – ${r.batch_name}? Pending student names will be deleted too.`)) return;
    remove.mutate(r.id, {
      onSuccess: () => toast.success('Report deleted'),
      onError: (e) => toast.error(getErrorMessage(e)),
    });
  };

  const add = () => navigate('/reports/new', { state: { month } });

  return (
    <>
      <PageHeader title="Monthly Reports" subtitle="One report per batch per month"
        actions={<>
          <input type="month" aria-label="Month" value={month} onChange={(e) => setMonth(e.target.value)} className={`${inputClass} w-auto`} />
          <div className="w-44"><Select aria-label="Trainer" placeholder="All trainers" value={trainer} onChange={(e) => setTrainer(e.target.value)}
            options={trainers.map((t) => ({ value: t.id, label: t.name }))} /></div>
          <Button variant="outline" onClick={exporter.run} loading={exporter.loading}><Download className="h-4 w-4" />Export</Button>
          <Button variant="brand" onClick={add}><Plus className="h-4 w-4" />Add report</Button>
        </>} />
      {isLoading ? <Spinner /> : isError ? <ErrorState /> :
        rows.length ? <div className="[&>div]:rounded-xl"><ReportsTable rows={rows} onEdit={(r) => navigate(`/reports/${r.id}/edit`)} onDelete={onDelete} /></div> :
        <EmptyState title="No reports found" hint="Try another month or trainer." action={<Button variant="brand" onClick={add}>Add report</Button>} />}
    </>
  );
}
