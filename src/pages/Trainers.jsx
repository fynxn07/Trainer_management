import { useState } from 'react';
import clsx from 'clsx';
import { Download, Mail, Phone, Plus } from 'lucide-react';
import toast from 'react-hot-toast';

import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import { EmptyState, ErrorState, Spinner } from '../components/ui/States';

import TrainerFormModal from '../components/trainers/TrainerFormModal';
import SessionFormModal from '../components/trainers/SessionFormModal';
import SessionGrid from '../components/trainers/SessionGrid';

import { exportsApi } from '../api/exports';
import { useExport } from '../hooks/useExport';

import {
  useSessions,
  useTrainerMutations,
  useTrainers,
} from '../hooks/useTrainers';

import { getErrorMessage } from '../utils/format';
import { useAuth } from '@/context/AuthContext';

export default function Trainers() {
  const { isAdmin } = useAuth();

  const [activeType, setActiveType] = useState('Regular');

  const trainerLabel =
    activeType === 'Junior Trainer'
      ? 'Junior Trainer'
      : `${activeType} Trainer`;

  const {
    data: trainers = [],
    isLoading,
    isError,
  } = useTrainers(activeType);

  const [selectedId, setSelectedId] = useState(null);

  const [trainerModal, setTrainerModal] = useState({
    open: false,
    trainer: null,
  });

  const [sessionModal, setSessionModal] = useState({
    open: false,
    session: null,
    slot: null,
  });

  const { remove } = useTrainerMutations();

  const exporter = useExport(() => exportsApi.trainers());

  const selected =
    trainers.find((t) => t.id === selectedId) ?? trainers[0];

  const sessions = useSessions(selected?.id);

  const onDelete = () => {
    if (!selected || !isAdmin) return;

    if (
      !window.confirm(
        `Delete ${selected.name}? Their sessions will be deleted too.`
      )
    ) {
      return;
    }

    remove.mutate(selected.id, {
      onSuccess: () => {
        toast.success('Trainer deleted');
        setSelectedId(null);
      },

      onError: (e) =>
        toast.error(
          getErrorMessage(
            e,
            'This trainer still has reports and cannot be deleted.'
          )
        ),
    });
  };

  return (
    <>
      <PageHeader
        title="Trainers"
        subtitle="Manage regular, junior and freelancer trainers"
        actions={
          <>
            <Button
              variant="outline"
              onClick={exporter.run}
              loading={exporter.loading}
            >
              <Download className="h-4 w-4" />
              Export
            </Button>

            {isAdmin && (
              <Button
                variant="brand"
                onClick={() =>
                  setTrainerModal({
                    open: true,
                    trainer: null,
                  })
                }
              >
                <Plus className="h-4 w-4" />
                <span className="ml-2">Add {trainerLabel}</span> 
              </Button>
            )}
          </>
        }
      />

      {/* Trainer Type Tabs */}
      <div className="mb-6 flex gap-3 overflow-x-auto border-b border-slate-200">
        {['Regular', 'Junior Trainer', 'Freelancer'].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => {
              setActiveType(type);
              setSelectedId(null);
            }}
            className={clsx(
              'whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors',
              activeType === type
                ? 'border-brand-600 text-brand-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            )}
          >
            {type === 'Junior Trainer' ? type : `${type} Trainer`}
          </button>
        ))}
      </div>

      {isLoading ? (
        <Spinner />
      ) : isError ? (
        <ErrorState />
      ) : !trainers.length ? (
        <EmptyState
          title={`No ${activeType.toLowerCase()} trainers yet`}
          hint={
            isAdmin
              ? `Add your first ${activeType.toLowerCase()} trainer to get started.`
              : `No ${activeType.toLowerCase()} trainers available.`
          }
        />
      ) : (
        <>
          {/* Trainer Selection Cards */}
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {trainers.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={clsx(
                  'flex min-w-0 items-center gap-3 rounded-xl border bg-white p-4 text-left shadow-card transition-colors',
                  t.id === selected.id
                    ? 'border-brand-600 ring-1 ring-brand-600'
                    : 'border-slate-200 hover:border-slate-300'
                )}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-lg font-semibold text-brand-700">
                  {t.name?.[0]}
                </span>

                <span className="min-w-0">
                  <span className="block truncate font-semibold text-slate-900">
                    {t.name}
                  </span>

                  <span className="block truncate text-sm text-slate-500">
                    {t.skills || 'No skills added'}
                  </span>
                </span>
              </button>
            ))}
          </div>

          {/* Selected Trainer Details */}
          <section className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
            <div className="bg-navy-900 px-4 py-3 font-semibold text-white sm:px-5">
              {trainerLabel} Details – {selected.name}
            </div>

            <div className="grid min-w-0 gap-6 p-4 sm:p-5 lg:grid-cols-[260px_minmax(0,1fr)]">
              {/* Trainer Information */}
              <div className="min-w-0 space-y-3">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-2xl font-semibold text-brand-700">
                  {selected.name?.[0]}
                </span>

                <p className="text-lg font-semibold text-slate-900">
                  {selected.name}
                </p>

                <p className="break-words text-sm text-slate-500">
                  {selected.skills || '–'}
                </p>

                {selected.email && (
                  <p className="flex min-w-0 items-start gap-2 text-sm">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span className="break-all">{selected.email}</span>
                  </p>
                )}

                {selected.phone && (
                  <p className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 shrink-0 text-slate-400" />
                    <span>{selected.phone}</span>
                  </p>
                )}

                <div>
                  <Badge>{selected.status}</Badge>
                </div>

                {/* Admin-only Trainer Actions */}
                {isAdmin && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button
                      variant="outline"
                      onClick={() =>
                        setTrainerModal({
                          open: true,
                          trainer: selected,
                        })
                      }
                    >
                      Edit details
                    </Button>

                    <Button
                      variant="danger"
                      onClick={onDelete}
                      loading={remove.isPending}
                    >
                      Delete
                    </Button>
                  </div>
                )}
              </div>

              {/* Sessions Section */}
              <div className="min-w-0">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-semibold text-slate-900">
                    Ongoing Sessions
                  </h2>

                  {/* Admin-only Add Session */}
                  {isAdmin && (
                    <Button
                      variant="outline"
                      onClick={() =>
                        setSessionModal({
                          open: true,
                          session: null,
                          slot: null,
                        })
                      }
                    >
                      <Plus className="h-4 w-4" />
                      Add session
                    </Button>
                  )}
                </div>

                {sessions.isLoading ? (
                  <Spinner />
                ) : sessions.isError ? (
                  <ErrorState />
                ) : (
                  <SessionGrid
                    sessions={sessions.data ?? []}
                    isAdmin={isAdmin}
                    onSelect={(s) =>
                      setSessionModal({
                        open: true,
                        session: s,
                        slot: null,
                      })
                    }
                    onAddToSlot={
                      isAdmin
                        ? (slot) =>
                          setSessionModal({
                            open: true,
                            session: null,
                            slot,
                          })
                        : undefined
                    }
                  />
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Admin-only Trainer Modal */}
      {isAdmin && (
        <TrainerFormModal
          open={trainerModal.open}
          trainer={trainerModal.trainer}
          trainerType={activeType}
          onClose={() =>
            setTrainerModal({
              open: false,
              trainer: null,
            })
          }
          onSaved={(t) => t?.id && setSelectedId(t.id)}
        />
      )}

      {/* Admin-only Session Modal */}
      {isAdmin && (
        <SessionFormModal
          open={sessionModal.open}
          session={sessionModal.session}
          defaultSlot={sessionModal.slot}
          trainerId={selected?.id}
          onClose={() =>
            setSessionModal({
              open: false,
              session: null,
              slot: null,
            })
          }
        />
      )}
    </>
  );
}