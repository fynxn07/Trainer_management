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

function SessionCard({ session, onSelect, isAdmin }) {
  const status = getSessionStatus(session);

  return (
    <div
      className={`block w-full rounded-lg border border-slate-200 bg-white p-3 text-left transition ${
        isAdmin
          ? 'cursor-pointer hover:border-brand-500 hover:shadow-sm'
          : ''
      }`}
      onClick={isAdmin ? () => onSelect(session) : undefined}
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
    </div>
  );
}

export default function SessionGrid({
  sessions,
  onSelect,
  onAddToSlot,
  isAdmin = false,
}) {
  const bySlot = Object.fromEntries(
    TIME_SLOTS.map((slot) => [
      slot.value,
      sessions
        .filter((session) => session.time_slot === slot.value)
        .sort((a, b) => b.start_date.localeCompare(a.start_date)),
    ])
  );

  const AddSessionButton = ({ slot }) => {
    if (!isAdmin) return null;

    return (
      <button
        type="button"
        onClick={() => onAddToSlot?.(slot.value)}
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium text-brand-600 transition hover:bg-brand-50"
      >
        <Plus className="h-3.5 w-3.5" />
        Add Session
      </button>
    );
  };

  return (
    <>
      {/* Desktop and tablet layout */}
      <div className="hidden overflow-x-auto rounded-lg border border-slate-200 bg-slate-50/50 md:block">
        <div className="grid min-w-[1200px] grid-cols-6 divide-x divide-slate-200">
          {TIME_SLOTS.map((slot) => {
            const slotSessions = bySlot[slot.value];

            return (
              <div key={slot.value} className="min-w-0">
                <div className="sticky top-0 border-b border-slate-200 bg-slate-50 px-3 py-3">
                  <h3 className="whitespace-nowrap text-sm font-semibold text-slate-800">
                    {slot.label}
                  </h3>

                  {isAdmin && (
                    <div className="mt-2">
                      <AddSessionButton slot={slot} />
                    </div>
                  )}
                </div>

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
                        isAdmin={isAdmin}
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
              <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-3">
                <h3 className="font-semibold text-slate-800">
                  {slot.label}
                </h3>

                <AddSessionButton slot={slot} />
              </div>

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
                      isAdmin={isAdmin}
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
