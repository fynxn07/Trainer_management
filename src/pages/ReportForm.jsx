import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

import PageHeader from '@/components/ui/PageHeader';
import Button from '@/components/ui/Button';
import { Field, inputClass } from '@/components/ui/Field';
import { Spinner } from '@/components/ui/States';
import PendingNames from '@/components/reports/PendingNames';

import { WORK_STATUS } from '@/constants';
import { useReport, useReportMutations } from '@/hooks/useReports';
import { useTrainers } from '@/hooks/useTrainers';
import { currentMonth, getErrorMessage } from '@/utils/format';

const NUMBERS = [
  'student_count',
  'total_hours',
  'placement_count',
];

const emptyForm = (month) => ({
  month,
  trainer: '',
  batch_name: '',
  coordinator: '',
  student_count: 0,
  total_hours: 0,
  amount: '',
  fee_remarks: '',
  fee_pending_students: [],
  task_status: 'Pending',
  module_status: 'Pending',
  dropout_students: [],
  expected_closure_date: '',
  placement_count: 0,
  sheet_link: '',
  remarks: '',
});

export default function ReportForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const editing = Boolean(id);

  const trainerType = location.state?.trainerType || 'Regular';

  const { data: trainers = [] } = useTrainers();

  const existing = useReport(id);

  const { save } = useReportMutations();

  const [form, setForm] = useState(
    () => emptyForm(location.state?.month ?? currentMonth())
  );

  const availableTrainers = editing
    ? trainers
    : trainers.filter(
        (trainer) => trainer.trainer_type === trainerType
      );

  const selectedTrainer = trainers.find(
    (trainer) => String(trainer.id) === String(form.trainer)
  );

  const isFreelancer =
    selectedTrainer?.trainer_type === 'Freelancer';

  useEffect(() => {
    if (existing.data) {
      const data = existing.data;

      setForm({
        ...emptyForm(data.month),
        ...data,
        trainer: data.trainer?.id ?? data.trainer,
        amount: data.amount ?? '',
        expected_closure_date:
          data.expected_closure_date ?? '',
        fee_pending_students:
          data.fee_pending_students ?? [],
        dropout_students:
          data.dropout_students ?? [],
      });
    }
  }, [existing.data]);

  const set = (key) => (e) => {
    setForm((previous) => ({
      ...previous,
      [key]: NUMBERS.includes(key)
        ? Math.max(0, Number(e.target.value))
        : e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!form.trainer) {
      toast.error('Please select a trainer.');
      return;
    }

    if (
      form.fee_pending_students.length > form.student_count
    ) {
      toast.error(
        'Fee-pending students cannot exceed total student count.'
      );
      return;
    }

    if (
      isFreelancer &&
      (form.amount === '' || Number(form.amount) < 0)
    ) {
      toast.error('Please enter a valid freelancer amount.');
      return;
    }

    const payload = {
      month: form.month,
      trainer: Number(form.trainer),
      batch_name: form.batch_name,
      coordinator: form.coordinator,
      student_count: form.student_count,
      total_hours: form.total_hours,
      amount: isFreelancer ? Number(form.amount) : null,
      fee_remarks: form.fee_remarks,
      fee_pending_students: form.fee_pending_students,
      task_status: form.task_status,
      module_status: form.module_status,
      dropout_students: form.dropout_students,
      expected_closure_date:
        form.expected_closure_date || null,
      placement_count: form.placement_count,
      sheet_link: form.sheet_link,
      remarks: form.remarks,
    };

    save.mutate(
      {
        id,
        ...payload,
      },
      {
        onSuccess: () => {
          toast.success(
            editing ? 'Report updated' : 'Report added'
          );

          navigate('/reports', {
            state: { activeType: selectedTrainer?.trainer_type || trainerType },
          });
        },

        onError: (err) => {
          toast.error(getErrorMessage(err));
        },
      }
    );
  };

  if (editing && existing.isLoading) {
    return <Spinner />;
  }

  return (
    <>
      <PageHeader
        title={
          editing
            ? 'Edit monthly report'
            : 'Add monthly report'
        }
        actions={
          <Button
            variant="outline"
            onClick={() => navigate('/reports')}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to list
          </Button>
        }
      />

      <form
        onSubmit={onSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card"
      >
        <Section title="Report details">
          <Field label="Month" required>
            <input
              type="month"
              required
              className={inputClass}
              value={form.month}
              onChange={set('month')}
            />
          </Field>

          <Field label="Trainer" required>
            <select
              required
              className={inputClass}
              value={form.trainer}
              onChange={set('trainer')}
            >
              <option value="">Select trainer</option>

              {availableTrainers.map((trainer) => (
                <option
                  key={trainer.id}
                  value={trainer.id}
                >
                  {trainer.name} ({trainer.trainer_type || 'Regular'})
                </option>
              ))}
            </select>
          </Field>

          <Field label="Batch name" required>
            <input
              required
              maxLength={120}
              className={inputClass}
              value={form.batch_name}
              onChange={set('batch_name')}
            />
          </Field>

          <Field label="Coordinator">
            <input
              maxLength={120}
              className={inputClass}
              value={form.coordinator}
              onChange={set('coordinator')}
            />
          </Field>

          <Field label="Student count" required>
            <input
              type="number"
              min="0"
              required
              className={inputClass}
              value={form.student_count}
              onChange={set('student_count')}
            />
          </Field>

          <Field label="Total hours">
            <input
              type="number"
              min="0"
              className={inputClass}
              value={form.total_hours}
              onChange={set('total_hours')}
            />
          </Field>

          {isFreelancer && (
            <Field label="Amount" required>
              <input
                type="number"
                min="0"
                step="0.01"
                required
                className={inputClass}
                value={form.amount}
                onChange={(e) =>
                  setForm((previous) => ({
                    ...previous,
                    amount: e.target.value,
                  }))
                }
              />
            </Field>
          )}

          <Field label="Placement count">
            <input
              type="number"
              min="0"
              className={inputClass}
              value={form.placement_count}
              onChange={set('placement_count')}
            />
          </Field>

          <Field label="Expected closure date">
            <input
              type="date"
              className={inputClass}
              value={form.expected_closure_date}
              onChange={set('expected_closure_date')}
            />
          </Field>
        </Section>

        <Section title="Fees">
          <Field
            label="Fee remarks"
            className="sm:col-span-2"
          >
            <input
              maxLength={120}
              className={inputClass}
              value={form.fee_remarks}
              onChange={set('fee_remarks')}
            />
          </Field>

          <PendingNames
            label="Fee pending students"
            names={form.fee_pending_students}
            onChange={(value) =>
              setForm((previous) => ({
                ...previous,
                fee_pending_students: value,
              }))
            }
          />

          <div className="sm:col-span-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            Fee status is calculated automatically.

            <p className="mt-1 font-medium text-slate-800">
              {form.fee_pending_students.length > 0
                ? 'Pending'
                : 'Completed'}
            </p>
          </div>
        </Section>

        <Section title="Progress and drop out">
          <Field label="Task status">
            <select
              className={inputClass}
              value={form.task_status}
              onChange={set('task_status')}
            >
              {WORK_STATUS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Module status">
            <select
              className={inputClass}
              value={form.module_status}
              onChange={set('module_status')}
            >
              {WORK_STATUS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </Field>

          <PendingNames
            label="Dropout students"
            names={form.dropout_students}
            onChange={(value) =>
              setForm((previous) => ({
                ...previous,
                dropout_students: value,
              }))
            }
          />

          <div className="sm:col-span-2 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            Total dropout students:

            <span className="ml-2 font-semibold text-slate-900">
              {form.dropout_students.length}
            </span>
          </div>
        </Section>

        <Section title="Other">
          <Field
            label="Sheet link"
            className="sm:col-span-2"
          >
            <input
              type="url"
              placeholder="https://docs.google.com/..."
              className={inputClass}
              value={form.sheet_link}
              onChange={set('sheet_link')}
            />
          </Field>

          <Field
            label="Remarks"
            className="sm:col-span-2"
          >
            <textarea
              rows={3}
              className={inputClass}
              value={form.remarks}
              onChange={set('remarks')}
            />
          </Field>
        </Section>

        <div className="flex gap-3">
          <Button
            type="submit"
            variant="brand"
            loading={save.isPending}
          >
            {editing ? 'Save changes' : 'Add report'}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/reports')}
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}

function Section({ title, children }) {
  return (
    <fieldset>
      <legend className="mb-3 text-base font-semibold text-slate-900">
        {title}
      </legend>

      <div className="grid gap-4 sm:grid-cols-2">
        {children}
      </div>
    </fieldset>
  );
}
