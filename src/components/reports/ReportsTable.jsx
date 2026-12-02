import { ExternalLink, Pencil, Trash2 } from 'lucide-react';

import Badge from '@/components/ui/Badge';
import { formatDate } from '@/utils/format';

const th = 'whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-slate-700';

const td = 'px-3 py-3 text-sm text-slate-700 align-top';

export const trainerName = (report) =>
  report.trainer_name ?? report.trainer?.name ?? '-';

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

export default function ReportsTable({ rows, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-b-xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-200">

        <thead className="bg-slate-50">
          <tr>
            {[
              'Month',
              'Trainer',
              'Batch Name',
              'Coordinator',
              'Student Count',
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
            ].map((heading) => (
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

          {rows.map((report) => (
            <tr key={report.id} className="hover:bg-slate-50">

              <td className={td}>{report.month}</td>

              <td className={`${td} font-medium text-slate-900`}>
                {trainerName(report)}
              </td>

              <td className={td}>{report.batch_name}</td>

              <td className={td}>{report.coordinator || '-'}</td>

              <td className={td}>{report.student_count}</td>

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

              <td className={td}>{report.drop_out_count}</td>

              <td className={td}>
                <StudentNames names={report.dropout_students} />
              </td>

              <td className={`${td} whitespace-nowrap`}>
                {formatDate(report.expected_closure_date)}
              </td>

              <td className={td}>{report.placement_count}</td>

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
                ) : '-'}
              </td>

              <td className={td}>{report.remarks || '-'}</td>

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
          ))}

        </tbody>
      </table>
    </div>
  );
}