import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import dayjs from 'dayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Modal } from '@/shared/ui/Modal'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { SelectField } from '@/shared/ui/SelectField'
import type { Supplier, SupplierStatus } from '@/types/models'
import type { SupplierDraft } from '@/services/firebase/suppliers'
import styles from './SupplierFormModal.module.css'

const SUPPLIER_STATUSES: readonly SupplierStatus[] = ['Active', 'Deactive']

const supplierSchema = yup.object({
  name: yup.string().trim().required('Suppliers info is required.'),
  address: yup.string().trim().required('Address is required.'),
  company: yup.string().trim().required('Company is required.'),
  deliveryDate: yup
    .number()
    .typeError('Choose a delivery date.')
    .required('Delivery date is required.'),
  amount: yup
    .number()
    .typeError('Amount must be a number.')
    .min(0, 'Amount cannot be negative.')
    .required('Amount is required.'),
  status: yup.string().oneOf(SUPPLIER_STATUSES, 'Choose a status.').required('Status is required.'),
})

type SupplierFormValues = yup.InferType<typeof supplierSchema>

interface SupplierFormModalProps {
  supplier?: Supplier
  submitting: boolean
  onSubmit: (draft: SupplierDraft) => void
  onClose: () => void
}

export function SupplierFormModal({
  supplier,
  submitting,
  onSubmit,
  onClose,
}: SupplierFormModalProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SupplierFormValues>({
    resolver: yupResolver(supplierSchema),
    defaultValues: {
      name: supplier?.name ?? '',
      address: supplier?.address ?? '',
      company: supplier?.company ?? '',
      deliveryDate: supplier?.deliveryDate ?? Date.now(),
      amount: supplier?.amount ?? 0,
      status: supplier?.status ?? 'Active',
    },
  })

  return (
    <Modal
      title={supplier ? 'Edit supplier' : 'Add a new supplier'}
      subtitle={
        supplier
          ? 'Update the supplier data and save your changes.'
          : 'Fill in the supplier data to add it to your list.'
      }
      wide
      onClose={onClose}
    >
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({
            name: values.name,
            address: values.address,
            company: values.company,
            deliveryDate: values.deliveryDate,
            amount: values.amount,
            status: values.status as SupplierStatus,
          }),
        )}
      >
        <div className={styles.grid}>
          <TextField
            label="Suppliers Info"
            placeholder="Supplier name"
            error={errors.name?.message}
            {...register('name')}
          />
          <TextField
            label="Address"
            placeholder="Street, city"
            error={errors.address?.message}
            {...register('address')}
          />
          <TextField
            label="Company"
            placeholder="Company name"
            error={errors.company?.message}
            {...register('company')}
          />

          <Controller
            control={control}
            name="deliveryDate"
            render={({ field }) => (
              <div className={styles.dateField}>
                <span className={styles.dateLabel}>Delivery date</span>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    value={dayjs(field.value)}
                    onChange={(value) => field.onChange(value ? value.valueOf() : null)}
                    format="DD MMM YYYY"
                    slotProps={{
                      textField: {
                        size: 'small',
                        fullWidth: true,
                        error: Boolean(errors.deliveryDate),
                        helperText: errors.deliveryDate?.message,
                      },
                    }}
                  />
                </LocalizationProvider>
              </div>
            )}
          />

          <TextField
            label="Amount"
            type="number"
            min={0}
            step="0.01"
            error={errors.amount?.message}
            {...register('amount')}
          />
          <SelectField
            label="Status"
            options={SUPPLIER_STATUSES}
            error={errors.status?.message}
            {...register('status')}
          />
        </div>

        <div className={styles.actions}>
          <Button type="submit" disabled={submitting}>
            {supplier ? 'Save' : 'Add'}
          </Button>
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  )
}
