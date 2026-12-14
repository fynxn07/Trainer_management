import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { Field, Select, inputClass } from '@/components/ui/Field';
import { TRAINER_STATUS } from '@/constants';
import { useTrainerMutations } from '@/hooks/useTrainers';
import { getErrorMessage } from '@/utils/format';

const EMPTY = {
  name: '',
  skills: '',
  email: '',
  phone: '',
  status: 'Active',
};

export default function TrainerFormModal({
  open,
  trainer,
  trainerType = 'Regular',
  onClose,
  onSaved,
}) {
  const [form, setForm] = useState(EMPTY);
  const { save } = useTrainerMutations();

  const selectedTrainerType = trainer?.trainer_type || trainerType;

  const trainerLabel =
    selectedTrainerType === 'Junior Trainer'
      ? 'Junior Trainer'
      : `${selectedTrainerType} Trainer`;

  useEffect(() => {
    if (open) {
      setForm(trainer ? { ...EMPTY, ...trainer } : EMPTY);
    }
  }, [open, trainer]);

  const set = (key) => (e) => {
    setForm((prev) => ({
      ...prev,
      [key]: e.target.value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    const { name, skills, email, phone, status } = form;

    save.mutate(
      {
        id: trainer?.id,
        name,
        skills,
        email,
        phone,
        status,
        trainer_type: selectedTrainerType,
      },
      {
        onSuccess: (data) => {
          toast.success(trainer ? 'Trainer updated' : 'Trainer added');
          onSaved?.(data);
          onClose();
        },
        onError: (err) => toast.error(getErrorMessage(err)),
      }
    );
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`${trainer ? 'Edit' : 'Add'} ${trainerLabel}`}
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Name" required>
          <input
            required
            maxLength={120}
            className={inputClass}
            value={form.name}
            onChange={set('name')}
          />
        </Field>

        <Field label="Skills">
          <input
            maxLength={255}
            placeholder="Python | Django"
            className={inputClass}
            value={form.skills}
            onChange={set('skills')}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Email">
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={set('email')}
            />
          </Field>

          <Field label="Phone">
            <input
              maxLength={20}
              className={inputClass}
              value={form.phone}
              onChange={set('phone')}
            />
          </Field>
        </div>

        <Field label="Status">
          <Select
            options={TRAINER_STATUS}
            value={form.status}
            onChange={set('status')}
          />
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="brand"
            loading={save.isPending}
          >
            Save trainer
          </Button>
        </div>
      </form>
    </Modal>
  );
}