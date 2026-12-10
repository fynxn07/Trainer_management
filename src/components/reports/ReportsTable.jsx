// import { useEffect, useState } from 'react';
// import {
//   ExternalLink,
//   Pencil,
//   Trash2,
//   Eye,
//   X,
//   MessageSquareText,
// } from 'lucide-react';

// import Badge from '@/components/ui/Badge';
// import { formatDate } from '@/utils/format';

// const th =
//   'whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-slate-700';

// const td = 'px-3 py-3 text-sm text-slate-700 align-middle';

// export const trainerName = (report) =>
//   report.trainer_name ?? report.trainer?.name ?? '-';

// const trainerType = (report) =>
//   report.trainer_type ?? report.trainer?.trainer_type ?? 'Regular';

// const formatAmount = (amount) => {
//   if (amount === null || amount === undefined || amount === '') {
//     return '-';
//   }

//   return new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     maximumFractionDigits: 2,
//   }).format(Number(amount));
// };

// // Remarks Modal
// function RemarksModal({ report, onClose }) {
//   useEffect(() => {
//     const handleEscape = (event) => {
//       if (event.key === 'Escape') onClose();
//     };

//     window.addEventListener('keydown', handleEscape);

//     return () => window.removeEventListener('keydown', handleEscape);
//   }, [onClose]);

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
//       onMouseDown={(e) => {
//         if (e.target === e.currentTarget) onClose();
//       }}
//     >
//       <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

//         <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
//               <MessageSquareText className="h-5 w-5" />
//             </div>

//             <div>
//               <h2 className="text-base font-semibold text-slate-900">
//                 Report Remarks
//               </h2>
//               <p className="text-xs text-slate-500">
//                 Complete report information
//               </p>
//             </div>
//           </div>

//           <button
//             onClick={onClose}
//             aria-label="Close remarks"
//             className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
//           >
//             <X className="h-5 w-5" />
//           </button>
//         </div>

//         <div className="grid grid-cols-2 gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
//           <div>
//             <p className="text-xs font-medium text-slate-400">Trainer</p>
//             <p className="mt-1 text-sm font-semibold text-slate-800">
//               {trainerName(report)}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs font-medium text-slate-400">Trainer Type</p>
//             <p className="mt-1 text-sm font-semibold text-slate-800">
//               {trainerType(report)}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs font-medium text-slate-400">Batch</p>
//             <p className="mt-1 text-sm font-semibold text-slate-800">
//               {report.batch_name || '-'}
//             </p>
//           </div>

//           <div>
//             <p className="text-xs font-medium text-slate-400">Total Hours</p>
//             <p className="mt-1 text-sm font-semibold text-slate-800">
//               {report.total_hours ?? 0}
//             </p>
//           </div>

//           {trainerType(report) === 'Freelancer' && (
//             <div>
//               <p className="text-xs font-medium text-slate-400">Amount</p>
//               <p className="mt-1 text-sm font-semibold text-slate-800">
//                 {formatAmount(report.amount)}
//               </p>
//             </div>
//           )}
//         </div>

//         <div className="px-6 py-6">
//           <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
//             Remarks
//           </p>

//           <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
//             <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
//               {report.remarks || '-'}
//             </p>
//           </div>
//         </div>

//         <div className="flex justify-end border-t border-slate-100 px-6 py-4">
//           <button
//             onClick={onClose}
//             className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
//           >
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Student Names
// function StudentNames({ names }) {
//   if (!names || names.length === 0) {
//     return <span className="text-slate-400">None</span>;
//   }

//   return (
//     <div className="min-w-36 space-y-1">
//       {names.map((name, index) => (
//         <div
//           key={`${name}-${index}`}
//           className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
//         >
//           {name}
//         </div>
//       ))}
//     </div>
//   );
// }

// // Remarks Preview
// function RemarksPreview({ report, onView }) {
//   if (!report.remarks?.trim()) {
//     return <span className="text-slate-400">-</span>;
//   }

//   return (
//     <div className="flex min-w-48 max-w-64 flex-col items-start gap-2">
//       <p
//         title={report.remarks}
//         className="line-clamp-2 w-full break-words text-sm leading-5 text-slate-600"
//       >
//         {report.remarks}
//       </p>

//       <button
//         onClick={() => onView(report)}
//         className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
//       >
//         <Eye className="h-3.5 w-3.5" />
//         View details
//       </button>
//     </div>
//   );
// }

// export default function ReportsTable({ rows, onEdit, onDelete }) {
//   const [selectedReport, setSelectedReport] = useState(null);

//   // Show Amount column only when Freelancer reports exist
//   const showAmount = rows.some(
//     (report) => trainerType(report) === 'Freelancer'
//   );

//   const headings = [
//     'Month',
//     'Trainer',
//     'Trainer Type',
//     'Batch Name',
//     'Coordinator',
//     'Student Count',
//     'Total Hours',
//     ...(showAmount ? ['Amount'] : []),
//     'Fee Completed',
//     'Fee Pending',
//     'Fee Status',
//     'Fee Pending Students',
//     'Task Status',
//     'Module Status',
//     'Dropout Count',
//     'Dropout Students',
//     'Expected Closure',
//     'Placement Count',
//     'Sheet Link',
//     'Remarks',
//   ];

//   return (
//     <>
//       <div className="overflow-x-auto rounded-b-xl border border-slate-200 bg-white shadow-card">
//         <table className="min-w-full divide-y divide-slate-200">

//           <thead className="bg-slate-50">
//             <tr>
//               {headings.map((heading) => (
//                 <th key={heading} className={th}>
//                   {heading}
//                 </th>
//               ))}

//               {(onEdit || onDelete) && (
//                 <th className={th}>Actions</th>
//               )}
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-slate-100">
//             {rows.map((report) => {
//               const type = trainerType(report);

//               return (
//                 <tr
//                   key={report.id}
//                   className="transition-colors hover:bg-slate-50"
//                 >
//                   <td className={`${td} whitespace-nowrap`}>
//                     {report.month}
//                   </td>

//                   <td className={`${td} whitespace-nowrap font-medium text-slate-900`}>
//                     {trainerName(report)}
//                   </td>

//                   <td className={td}>
//                     <Badge>{type}</Badge>
//                   </td>

//                   <td className={`${td} whitespace-nowrap`}>
//                     {report.batch_name}
//                   </td>

//                   <td className={td}>
//                     {report.coordinator || '-'}
//                   </td>

//                   <td className={td}>
//                     {report.student_count}
//                   </td>

//                   <td className={`${td} font-medium`}>
//                     {report.total_hours ?? 0}
//                   </td>

//                   {showAmount && type === 'Freelancer' && (
//                     <td className={`${td} whitespace-nowrap font-medium`}>
//                       {formatAmount(report.amount)}
//                     </td>
//                   )}

//                   {showAmount && type !== 'Freelancer' && (
//                     <td className={td}></td>
//                   )}

//                   <td className={td}>
//                     {report.completed_student_count ?? 0}
//                   </td>

//                   <td className={td}>
//                     {report.pending_student_count ?? 0}
//                   </td>

//                   <td className={td}>
//                     <Badge>{report.fee_status}</Badge>
//                   </td>

//                   <td className={td}>
//                     <StudentNames names={report.fee_pending_students} />
//                   </td>

//                   <td className={td}>
//                     <Badge>{report.task_status}</Badge>
//                   </td>

//                   <td className={td}>
//                     <Badge>{report.module_status}</Badge>
//                   </td>

//                   <td className={td}>
//                     {report.drop_out_count}
//                   </td>

//                   <td className={td}>
//                     <StudentNames names={report.dropout_students} />
//                   </td>

//                   <td className={`${td} whitespace-nowrap`}>
//                     {formatDate(report.expected_closure_date)}
//                   </td>

//                   <td className={td}>
//                     {report.placement_count}
//                   </td>

//                   <td className={td}>
//                     {report.sheet_link ? (
//                       <a
//                         href={report.sheet_link}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="inline-flex items-center gap-1 text-brand-600 hover:underline"
//                       >
//                         View
//                         <ExternalLink className="h-3.5 w-3.5" />
//                       </a>
//                     ) : '-'}
//                   </td>

//                   <td className={td}>
//                     <RemarksPreview
//                       report={report}
//                       onView={setSelectedReport}
//                     />
//                   </td>

//                   {(onEdit || onDelete) && (
//                     <td className={`${td} whitespace-nowrap`}>
//                       {onEdit && (
//                         <button
//                           onClick={() => onEdit(report)}
//                           aria-label="Edit report"
//                           className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
//                         >
//                           <Pencil className="h-4 w-4" />
//                         </button>
//                       )}

//                       {onDelete && (
//                         <button
//                           onClick={() => onDelete(report)}
//                           aria-label="Delete report"
//                           className="rounded p-1.5 text-red-500 hover:bg-red-50"
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       )}
//                     </td>
//                   )}
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {selectedReport && (
//         <RemarksModal
//           report={selectedReport}
//           onClose={() => setSelectedReport(null)}
//         />
//       )}
//     </>
//   );
// }


import { useEffect, useState } from 'react';
import {
  ExternalLink,
  Pencil,
  Trash2,
  Eye,
  X,
  MessageSquareText,
} from 'lucide-react';

import Badge from '@/components/ui/Badge';
import { formatDate } from '@/utils/format';

const th =
  'whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-slate-700';

const td = 'px-3 py-3 text-sm text-slate-700 align-middle';

// Sticky column widths and positions
const stickyColumns = {
  month: 'sticky left-0 z-20 w-28 min-w-28 bg-white group-hover:bg-slate-50',
  trainer: 'sticky left-28 z-20 w-44 min-w-44 bg-white group-hover:bg-slate-50',
  type: 'sticky left-[16rem] z-20 w-36 min-w-36 bg-white group-hover:bg-slate-50',
  batch: 'sticky left-[25rem] z-20 w-48 min-w-48 bg-white group-hover:bg-slate-50',
};

// Sticky header styles
const stickyHeader = {
  month: 'sticky left-0 z-30 w-28 min-w-28 bg-slate-50',
  trainer: 'sticky left-28 z-30 w-44 min-w-44 bg-slate-50',
  type: 'sticky left-[16rem] z-30 w-36 min-w-36 bg-slate-50',
  batch: 'sticky left-[25rem] z-30 w-48 min-w-48 bg-slate-50',
};

export const trainerName = (report) =>
  report.trainer_name ?? report.trainer?.name ?? '-';

const trainerType = (report) =>
  report.trainer_type ?? report.trainer?.trainer_type ?? 'Regular';

const formatAmount = (amount) => {
  if (amount === null || amount === undefined || amount === '') {
    return '-';
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

// Remarks Modal
function RemarksModal({ report, onClose }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleEscape);

    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <MessageSquareText className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Report Remarks
              </h2>

              <p className="text-xs text-slate-500">
                Complete report information
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close remarks"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 border-b border-slate-100 bg-slate-50/70 px-6 py-4">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Trainer
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              {trainerName(report)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">
              Trainer Type
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              {trainerType(report)}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">
              Batch
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              {report.batch_name || '-'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-400">
              Total Hours
            </p>

            <p className="mt-1 text-sm font-semibold text-slate-800">
              {report.total_hours ?? 0}
            </p>
          </div>

          {trainerType(report) === 'Freelancer' && (
            <div>
              <p className="text-xs font-medium text-slate-400">
                Amount
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-800">
                {formatAmount(report.amount)}
              </p>
            </div>
          )}
        </div>

        <div className="px-6 py-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Remarks
          </p>

          <div className="max-h-72 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
              {report.remarks || '-'}
            </p>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Student Names
function StudentNames({ names }) {
  if (!names || names.length === 0) {
    return <span className="text-slate-400">None</span>;
  }

  return (
    <div className="min-w-36 space-y-1">
      {names.map((name, index) => (
        <div
          key={`${name}-${index}`}
          className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700"
        >
          {name}
        </div>
      ))}
    </div>
  );
}

// Remarks Preview
function RemarksPreview({ report, onView }) {
  if (!report.remarks?.trim()) {
    return <span className="text-slate-400">-</span>;
  }

  return (
    <div className="flex min-w-48 max-w-64 flex-col items-start gap-2">
      <p
        title={report.remarks}
        className="line-clamp-2 w-full break-words text-sm leading-5 text-slate-600"
      >
        {report.remarks}
      </p>

      <button
        onClick={() => onView(report)}
        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-brand-600 transition hover:bg-brand-50"
      >
        <Eye className="h-3.5 w-3.5" />
        View details
      </button>
    </div>
  );
}

export default function ReportsTable({ rows, onEdit, onDelete }) {
  const [selectedReport, setSelectedReport] = useState(null);

  const showAmount = rows.some(
    (report) => trainerType(report) === 'Freelancer'
  );

  const headings = [
    'Month',
    'Trainer',
    'Trainer Type',
    'Batch Name',
    'Coordinator',
    'Student Count',
    'Total Hours',
    ...(showAmount ? ['Amount'] : []),
    'Fee Completed',
    'Fee Pending',
    'Fee Status',
    'Fee Pending Students',
    'Task Status',
    'Module Status',
    'Dropout Count',
    'Dropout Students',
    'Expected Closure',
    'Placement Count',
    'Sheet Link',
    'Remarks',
  ];

  return (
    <>
      <div className="overflow-x-auto rounded-b-xl border border-slate-200 bg-white shadow-card">
        <table className="min-w-max divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className={`${th} ${stickyHeader.month}`}>
                Month
              </th>

              <th className={`${th} ${stickyHeader.trainer}`}>
                Trainer
              </th>

              <th className={`${th} ${stickyHeader.type}`}>
                Trainer Type
              </th>

              <th className={`${th} ${stickyHeader.batch}`}>
                Batch Name
              </th>

              {headings.slice(4).map((heading) => (
                <th key={heading} className={th}>
                  {heading}
                </th>
              ))}

              {(onEdit || onDelete) && (
                <th className={th}>Actions</th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {rows.map((report) => {
              const type = trainerType(report);

              return (
                <tr
                  key={report.id}
                  className="group transition-colors hover:bg-slate-50"
                >
                  {/* Sticky columns */}
                  <td className={`${td} whitespace-nowrap ${stickyColumns.month}`}>
                    {report.month}
                  </td>

                  <td className={`${td} whitespace-nowrap font-medium text-slate-900 ${stickyColumns.trainer}`}>
                    {trainerName(report)}
                  </td>

                  <td className={`${td} ${stickyColumns.type}`}>
                    <Badge>{type}</Badge>
                  </td>

                  <td className={`${td} whitespace-nowrap ${stickyColumns.batch}`}>
                    {report.batch_name}
                  </td>

                  {/* Remaining columns */}
                  <td className={td}>
                    {report.coordinator || '-'}
                  </td>

                  <td className={td}>
                    {report.student_count}
                  </td>

                  <td className={`${td} font-medium`}>
                    {report.total_hours ?? 0}
                  </td>

                  {showAmount && (
                    <td className={`${td} whitespace-nowrap font-medium`}>
                      {type === 'Freelancer'
                        ? formatAmount(report.amount)
                        : '-'}
                    </td>
                  )}

                  <td className={td}>
                    {report.completed_student_count ?? 0}
                  </td>

                  <td className={td}>
                    {report.pending_student_count ?? 0}
                  </td>

                  <td className={td}>
                    <Badge>{report.fee_status}</Badge>
                  </td>

                  <td className={td}>
                    <StudentNames names={report.fee_pending_students} />
                  </td>

                  <td className={td}>
                    <Badge>{report.task_status}</Badge>
                  </td>

                  <td className={td}>
                    <Badge>{report.module_status}</Badge>
                  </td>

                  <td className={td}>
                    {report.drop_out_count}
                  </td>

                  <td className={td}>
                    <StudentNames names={report.dropout_students} />
                  </td>

                  <td className={`${td} whitespace-nowrap`}>
                    {formatDate(report.expected_closure_date)}
                  </td>

                  <td className={td}>
                    {report.placement_count}
                  </td>

                  <td className={td}>
                    {report.sheet_link ? (
                      <a
                        href={report.sheet_link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-brand-600 hover:underline"
                      >
                        View
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      '-'
                    )}
                  </td>

                  <td className={td}>
                    <RemarksPreview
                      report={report}
                      onView={setSelectedReport}
                    />
                  </td>

                  {(onEdit || onDelete) && (
                    <td className={`${td} whitespace-nowrap`}>
                      {onEdit && (
                        <button
                          onClick={() => onEdit(report)}
                          aria-label="Edit report"
                          className="rounded p-1.5 text-slate-500 hover:bg-slate-100"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                      )}

                      {onDelete && (
                        <button
                          onClick={() => onDelete(report)}
                          aria-label="Delete report"
                          className="rounded p-1.5 text-red-500 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedReport && (
        <RemarksModal
          report={selectedReport}
          onClose={() => setSelectedReport(null)}
        />
      )}
    </>
  );
}