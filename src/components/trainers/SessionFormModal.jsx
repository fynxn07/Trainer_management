import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Field, Select, inputClass } from '@/components/ui/Field';
import { TIME_SLOTS } from '@/constants';
import { useSessionMutations } from '@/hooks/useTrainers';
import { getErrorMessage } from '@/utils/format';

const EMPTY = { time_slot: '08-10', batch_name: '', start_date: '', end_date: '', remarks: '' };

export default function SessionFormModal({ open, trainerId, session, defaultSlot, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const { save, remove } = useSessionMutations();

  useEffect(() => {
    if (open) { setError(''); setForm(session ? { ...EMPTY, ...session } : { ...EMPTY, time_slot: defaultSlot ?? '08-10' }); }
  }, [open, session, defaultSlot]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (form.end_date < form.start_date) return setError('End date cannot be before start date.');
    setError('');
    const { time_slot, batch_name, start_date, end_date, remarks } = form;
    save.mutate({ id: session?.id, trainer: trainerId, time_slot, batch_name, start_date, end_date, remarks }, {
      onSuccess: () => { toast.success(session ? 'Session updated' : 'Session added'); onClose(); },
      onError: (err) => toast.error(getErrorMessage(err)),
    });
  };

  const onDelete = () => {
    if (!window.confirm('Delete this session?')) return;
    remove.mutate(session.id, { onSuccess: () => { toast.success('Session deleted'); onClose(); }, onError: (err) => toast.error(getErrorMessage(err)) });
  };

  return (
    <Modal open={open} onClose={onClose} title={session ? 'Edit session' : 'Add session'}>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Time slot" required><Select options={TIME_SLOTS} value={form.time_slot} onChange={set('time_slot')} /></Field>
          <Field label="Batch name" required><input required maxLength={120} className={inputClass} value={form.batch_name} onChange={set('batch_name')} /></Field>
          <Field label="Start date" required><input type="date" required className={inputClass} value={form.start_date} onChange={set('start_date')} /></Field>
          <Field label="End date" required error={error}><input type="date" required className={inputClass} value={form.end_date} onChange={set('end_date')} /></Field>
        </div>
        <Field label="Remarks"><input maxLength={255} className={inputClass} value={form.remarks} onChange={set('remarks')} /></Field>
        <div className="flex justify-between pt-2">
          {session ? <Button type="button" variant="danger" onClick={onDelete} loading={remove.isPending}>Delete</Button> : <span />}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="brand" loading={save.isPending}>Save session</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
