// import { CheckCircle2, Plus } from 'lucide-react';
// import { TIME_SLOTS } from '../../constants';
// import { formatDate } from '../../utils/format';

// const th = 'whitespace-nowrap px-3 py-3 text-left text-xs font-semibold text-slate-700';
// const td = 'px-3 py-3 text-sm text-slate-700';

// function getSessionStatus(session) {
//   const today = new Date();
//   const todayString = [
//     today.getFullYear(),
//     String(today.getMonth() + 1).padStart(2, '0'),
//     String(today.getDate()).padStart(2, '0'),
//   ].join('-');

//   if (todayString < session.start_date) {
//     return 'Upcoming';
//   }

//   if (todayString > session.end_date) {
//     return 'Completed';
//   }

//   return 'Ongoing';
// }

// function StatusBadge({ status }) {
//   const styles = {
//     Upcoming: 'bg-blue-100 text-blue-700',
//     Ongoing: 'bg-emerald-100 text-emerald-700',
//     Completed: 'bg-slate-100 text-slate-600',
//   };

//   return (
//     <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}>
//       {status}
//     </span>
//   );
// }

// export default function SessionGrid({ sessions, onSelect, onAddToSlot }) {
//   const bySlot = Object.fromEntries(
//     TIME_SLOTS.map((slot) => [
//       slot.value,
//       sessions
//         .filter((session) => session.time_slot === slot.value)
//         .sort((a, b) => b.start_date.localeCompare(a.start_date)),
//     ])
//   );

//   const dash = <span className="text-slate-400">–</span>;

//   const AddSessionButton = ({ slot }) => (
//     <button
//       type="button"
//       onClick={() => onAddToSlot(slot.value)}
//       className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium text-brand-600 transition hover:bg-brand-50"
//     >
//       <Plus className="h-3.5 w-3.5" />
//       Add
//     </button>
//   );

//   const renderSessions = (slot, render) => {
//     const slotSessions = bySlot[slot.value];

//     if (!slotSessions.length) {
//       return <span className="text-xs text-slate-400">Available</span>;
//     }

//     return (
//       <div className="space-y-3">
//         {slotSessions.map((session) => (
//           <div key={session.id}>
//             {render(session)}
//           </div>
//         ))}
//       </div>
//     );
//   };

//   const row = (label, render) => (
//     <tr className="border-t border-slate-200">
//       <th scope="row" className={`${th} bg-slate-50`}>
//         {label}
//       </th>

//       {TIME_SLOTS.map((slot) => (
//         <td key={slot.value} className={td}>
//           {renderSessions(slot, render)}
//         </td>
//       ))}
//     </tr>
//   );

//   return (
//     <>
//       {/* Desktop and tablet layout */}
//       <div className="hidden overflow-x-auto rounded-lg border border-slate-200 md:block">
//         <table className="w-full min-w-[950px]">
//           <thead className="bg-slate-50">
//             <tr>
//               <th className={th}>Details</th>

//               {TIME_SLOTS.map((slot) => (
//                 <th key={slot.value} className={th}>
//                   <div className="flex flex-col items-start gap-2">
//                     <span>{slot.label}</span>
//                     <AddSessionButton slot={slot} />
//                   </div>
//                 </th>
//               ))}
//             </tr>
//           </thead>

//           <tbody>
//             {row('Batch', (session) => (
//               <button
//                 type="button"
//                 onClick={() => onSelect(session)}
//                 className="inline-flex items-center gap-1 text-left text-emerald-700 hover:underline"
//               >
//                 <CheckCircle2 className="h-4 w-4 shrink-0" />
//                 <span>{session.batch_name}</span>
//               </button>
//             ))}

//             {row('Start Date', (session) => (
//               <span>{formatDate(session.start_date)}</span>
//             ))}

//             {row('End Date', (session) => (
//               <span>{formatDate(session.end_date)}</span>
//             ))}

//             {row('Status', (session) => (
//               <StatusBadge status={getSessionStatus(session)} />
//             ))}

//             {row('Remarks', (session) => (
//               <span>{session.remarks || dash}</span>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* Mobile layout */}
//       <div className="space-y-3 md:hidden">
//         {TIME_SLOTS.map((slot) => {
//           const slotSessions = bySlot[slot.value];

//           return (
//             <div
//               key={slot.value}
//               className="overflow-hidden rounded-lg border border-slate-200 bg-white"
//             >
//               <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-3">
//                 <h3 className="font-semibold text-slate-800">
//                   {slot.label}
//                 </h3>

//                 <AddSessionButton slot={slot} />
//               </div>

//               <div className="space-y-3 p-4">
//                 {!slotSessions.length ? (
//                   <p className="text-sm text-slate-400">
//                     Available – No session assigned
//                   </p>
//                 ) : (
//                   slotSessions.map((session) => (
//                     <button
//                       key={session.id}
//                       type="button"
//                       onClick={() => onSelect(session)}
//                       className="block w-full rounded-lg border border-slate-200 p-3 text-left transition hover:border-brand-500"
//                     >
//                       <div className="mb-3 flex items-center gap-2 font-semibold text-emerald-700">
//                         <CheckCircle2 className="h-4 w-4 shrink-0" />
//                         <span className="break-words">
//                           {session.batch_name}
//                         </span>
//                       </div>

//                       <div className="mb-3">
//                         <StatusBadge status={getSessionStatus(session)} />
//                       </div>

//                       <div className="grid grid-cols-2 gap-3 text-sm">
//                         <div>
//                           <p className="text-xs text-slate-400">Start Date</p>
//                           <p className="mt-1 text-slate-700">
//                             {formatDate(session.start_date)}
//                           </p>
//                         </div>

//                         <div>
//                           <p className="text-xs text-slate-400">End Date</p>
//                           <p className="mt-1 text-slate-700">
//                             {formatDate(session.end_date)}
//                           </p>
//                         </div>
//                       </div>

//                       {session.remarks && (
//                         <div className="mt-3 border-t border-slate-100 pt-2">
//                           <p className="text-xs text-slate-400">Remarks</p>
//                           <p className="mt-1 break-words text-sm text-slate-700">
//                             {session.remarks}
//                           </p>
//                         </div>
//                       )}
//                     </button>
//                   ))
//                 )}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }


import { CheckCircle2, Plus } from 'lucide-react';
import { TIME_SLOTS } from '../../constants';
import { formatDate } from '../../utils/format';

function getSessionStatus(session) {
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');

  if (todayString < session.start_date) {
    return 'Upcoming';
  }

  if (todayString > session.end_date) {
    return 'Completed';
  }

  return 'Ongoing';
}

function StatusBadge({ status }) {
  const styles = {
    Upcoming: 'bg-blue-100 text-blue-700',
    Ongoing: 'bg-emerald-100 text-emerald-700',
    Completed: 'bg-slate-100 text-slate-600',
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function SessionCard({ session, onSelect }) {
  const status = getSessionStatus(session);

  return (
    <button
      type="button"
      onClick={() => onSelect(session)}
      className="block w-full rounded-lg border border-slate-200 bg-white p-3 text-left transition hover:border-brand-500 hover:shadow-sm"
    >
      <div className="mb-3 flex items-start gap-2">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />

        <span className="break-words text-sm font-semibold text-slate-800">
          {session.batch_name}
        </span>
      </div>

      <div className="mb-3">
        <StatusBadge status={status} />
      </div>

      <div className="space-y-2 border-t border-slate-100 pt-3">
        <div>
          <p className="text-xs text-slate-400">Start Date</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {formatDate(session.start_date)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">End Date</p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {formatDate(session.end_date)}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-400">Remarks</p>
          <p className="mt-1 break-words text-sm text-slate-600">
            {session.remarks || '–'}
          </p>
        </div>
      </div>
    </button>
  );
}

export default function SessionGrid({ sessions, onSelect, onAddToSlot }) {
  const bySlot = Object.fromEntries(
    TIME_SLOTS.map((slot) => [
      slot.value,
      sessions
        .filter((session) => session.time_slot === slot.value)
        .sort((a, b) => b.start_date.localeCompare(a.start_date)),
    ])
  );

  const AddSessionButton = ({ slot }) => (
    <button
      type="button"
      onClick={() => onAddToSlot(slot.value)}
      className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium text-brand-600 transition hover:bg-brand-50"
    >
      <Plus className="h-3.5 w-3.5" />
      Add Session
    </button>
  );

  return (
    <>
      {/* Desktop and tablet layout */}
      <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/50 md:block">
        <div className="grid min-w-[1200px] grid-cols-6 divide-x divide-slate-200">
          {TIME_SLOTS.map((slot) => {
            const slotSessions = bySlot[slot.value];

            return (
              <div key={slot.value} className="min-w-0">
                {/* Slot Header */}
                <div className="sticky top-0 border-b border-slate-200 bg-slate-50 px-3 py-3">
                  <h3 className="whitespace-nowrap text-sm font-semibold text-slate-800">
                    {slot.label}
                  </h3>

                  <div className="mt-2">
                    <AddSessionButton slot={slot} />
                  </div>
                </div>

                {/* Session Cards */}
                <div className="space-y-3 p-3">
                  {!slotSessions.length ? (
                    <div className="rounded-lg border border-dashed border-slate-300 bg-white px-3 py-6 text-center">
                      <p className="text-xs text-slate-400">
                        No session assigned
                      </p>
                      <p className="mt-1 text-xs text-emerald-600">
                        Available
                      </p>
                    </div>
                  ) : (
                    slotSessions.map((session) => (
                      <SessionCard
                        key={session.id}
                        session={session}
                        onSelect={onSelect}
                      />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile layout */}
      <div className="space-y-3 md:hidden">
        {TIME_SLOTS.map((slot) => {
          const slotSessions = bySlot[slot.value];

          return (
            <div
              key={slot.value}
              className="overflow-hidden rounded-lg border border-slate-200 bg-white"
            >
              {/* Slot Header */}
              <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-3">
                <h3 className="font-semibold text-slate-800">
                  {slot.label}
                </h3>

                <AddSessionButton slot={slot} />
              </div>

              {/* Session Cards */}
              <div className="space-y-3 p-3">
                {!slotSessions.length ? (
                  <p className="py-3 text-center text-sm text-slate-400">
                    Available – No session assigned
                  </p>
                ) : (
                  slotSessions.map((session) => (
                    <SessionCard
                      key={session.id}
                      session={session}
                      onSelect={onSelect}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}