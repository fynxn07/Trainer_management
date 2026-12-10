//  import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Download, Plus } from 'lucide-react';
// import toast from 'react-hot-toast';

// import PageHeader from '@/components/ui/PageHeader';
// import Button from '@/components/ui/Button';
// import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
// import { Select, inputClass } from '@/components/ui/Field';

// import ReportsTable, {
//   trainerName,
// } from '@/components/reports/ReportsTable';

// import { exportsApi } from '@/api/exports';
// import { useExport } from '@/hooks/useExport';
// import { useReportMutations, useReports } from '@/hooks/useReports';
// import { useTrainers } from '@/hooks/useTrainers';

// import { currentMonth, getErrorMessage } from '@/utils/format';
// import { useAuth } from '@/context/AuthContext';

// export default function Reports() {
//   const navigate = useNavigate();
//   const { isAdmin } = useAuth();

//   const [month, setMonth] = useState(currentMonth());
//   const [trainer, setTrainer] = useState('');

//   const params = {
//     month,
//     trainer: trainer || undefined,
//   };

//   const { data: trainers = [] } = useTrainers();

//   const {
//     data: rows = [],
//     isLoading,
//     isError,
//   } = useReports(params);

//   const { remove } = useReportMutations();

//   const exporter = useExport(() => exportsApi.reports(params));

//   const onDelete = (r) => {
//     if (!isAdmin) return;

//     if (
//       !window.confirm(
//         `Delete the report for ${trainerName(r)} – ${r.batch_name}? Pending student names will be deleted too.`
//       )
//     ) {
//       return;
//     }

//     remove.mutate(r.id, {
//       onSuccess: () => toast.success('Report deleted'),
//       onError: (e) => toast.error(getErrorMessage(e)),
//     });
//   };

//   const add = () => {
//     if (!isAdmin) return;

//     navigate('/reports/new', {
//       state: { month },
//     });
//   };

//   return (
//     <>
//       <PageHeader
//         title="Monthly Reports"
//         subtitle="One report per batch per month"
//         actions={
//           <>
//             {/* Month Filter */}
//             <input
//               type="month"
//               aria-label="Month"
//               value={month}
//               onChange={(e) => setMonth(e.target.value)}
//               className={`${inputClass} w-auto`}
//             />

//             {/* Trainer Filter */}
//             <div className="w-44">
//               <Select
//                 aria-label="Trainer"
//                 placeholder="All trainers"
//                 value={trainer}
//                 onChange={(e) => setTrainer(e.target.value)}
//                 options={trainers.map((t) => ({
//                   value: t.id,
//                   label: t.name,
//                 }))}
//               />
//             </div>

//             {/* Both Admin and Head can export */}
//             <Button
//               variant="outline"
//               onClick={exporter.run}
//               loading={exporter.loading}
//             >
//               <Download className="h-4 w-4" />
//               Export
//             </Button>

//             {/* Admin only */}
//             {isAdmin && (
//               <Button variant="brand" onClick={add}>
//                 <Plus className="h-4 w-4" />
//                 Add report
//               </Button>
//             )}
//           </>
//         }
//       />

//       {isLoading ? (
//         <Spinner />
//       ) : isError ? (
//         <ErrorState />
//       ) : rows.length ? (
//         <div className="[&>div]:rounded-xl">
//           <ReportsTable
//             rows={rows}
//             onEdit={
//               isAdmin
//                 ? (r) => navigate(`/reports/${r.id}/edit`)
//                 : undefined
//             }
//             onDelete={isAdmin ? onDelete : undefined}
//           />
//         </div>
//       ) : (
//         <EmptyState
//           title="No reports found"
//           hint="Try another month or trainer."
//           action={
//             isAdmin ? (
//               <Button variant="brand" onClick={add}>
//                 Add report
//               </Button>
//             ) : undefined
//           }
//         />
//       )}
//     </>
//   );
// }

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { Download, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { EmptyState, ErrorState, Spinner } from '@/components/ui/States';
import { Select, inputClass } from '@/components/ui/Field';

import ReportsTable, {
  trainerName,
} from '@/components/reports/ReportsTable';

import { exportsApi } from '@/api/exports';
import { useExport } from '@/hooks/useExport';
import { useReportMutations, useReports } from '@/hooks/useReports';
import { useTrainers } from '@/hooks/useTrainers';

import { currentMonth, getErrorMessage } from '@/utils/format';
import { useAuth } from '@/context/AuthContext';

export default function Reports() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isAdmin } = useAuth();

  const [activeType, setActiveType] = useState(
    location.state?.activeType || 'Regular'
  );

  const [month, setMonth] = useState(currentMonth());
  const [trainer, setTrainer] = useState('');

  const params = {
    month,
    trainer: trainer || undefined,
  };

  const { data: trainers = [] } = useTrainers();

  const filteredTrainers = trainers.filter(
    (t) => t.trainer_type === activeType
  );

  const {
    data: rows = [],
    isLoading,
    isError,
  } = useReports(params);

  const filteredRows = rows.filter(
    (report) => report.trainer_type === activeType
  );

  const { remove } = useReportMutations();

  // Existing export behaviour remains unchanged.
  const exporter = useExport(() => exportsApi.reports(params));

  const onDelete = (r) => {
    if (!isAdmin) return;

    if (
      !window.confirm(
        `Delete the report for ${trainerName(r)} – ${r.batch_name}? Pending student names will be deleted too.`
      )
    ) {
      return;
    }

    remove.mutate(r.id, {
      onSuccess: () => toast.success('Report deleted'),
      onError: (e) => toast.error(getErrorMessage(e)),
    });
  };

  const add = () => {
    if (!isAdmin) return;

    navigate('/reports/new', {
      state: {
        month,
        trainerType: activeType,
        activeType,
      },
    });
  };

  const changeType = (type) => {
    setActiveType(type);
    setTrainer('');
  };

  return (
    <>
      <PageHeader
        title="Monthly Reports"
        subtitle="One report per batch per month"
        actions={
          <>
            <input
              type="month"
              aria-label="Month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className={`${inputClass} w-auto`}
            />

            <div className="w-44">
              <Select
                aria-label="Trainer"
                placeholder="All trainers"
                value={trainer}
                onChange={(e) => setTrainer(e.target.value)}
                options={filteredTrainers.map((t) => ({
                  value: t.id,
                  label: t.name,
                }))}
              />
            </div>

            <Button
              variant="outline"
              onClick={exporter.run}
              loading={exporter.loading}
            >
              <Download className="h-4 w-4" />
              Export
            </Button>

            {isAdmin && (
              <Button variant="brand" onClick={add}>
                <Plus className="h-4 w-4" />
                Add report
              </Button>
            )}
          </>
        }
      />

      {/* Report Type Tabs */}
      <div className="mb-6 flex gap-3 border-b border-slate-200">
        {['Regular', 'Freelancer'].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => changeType(type)}
            className={clsx(
              'border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
              activeType === type
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            )}
          >
            {type} Trainers
          </button>
        ))}
      </div>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <ErrorState />
      ) : filteredRows.length ? (
        <div className="[&>div]:rounded-xl">
          <ReportsTable
            rows={filteredRows}
            stickyColumns
            onEdit={
              isAdmin
                ? (r) =>
                    navigate(`/reports/${r.id}/edit`, {
                      state: { activeType },
                    })
                : undefined
            }
            onDelete={isAdmin ? onDelete : undefined}
          />
        </div>
      ) : (
        <EmptyState
          title={`No ${activeType.toLowerCase()} reports found`}
          hint="Try another month or trainer."
          action={
            isAdmin ? (
              <Button variant="brand" onClick={add}>
                Add report
              </Button>
            ) : undefined
          }
        />
      )}
    </>
  );
}