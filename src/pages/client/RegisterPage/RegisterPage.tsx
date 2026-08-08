import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AuthShell } from '@/features/auth/AuthShell'
import { registerSchema, type RegisterFormValues } from '@/features/auth/schemas'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { registerUser } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectAuthLoading } from '@/store/selectors'
import styles from './RegisterPage.module.css'

export default function RegisterPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector(selectAuthLoading)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({ resolver: yupResolver(registerSchema), mode: 'onSubmit' })

  async function onSubmit(values: RegisterFormValues) {
    const result = await dispatch(registerUser(values))

    if (registerUser.rejected.match(result)) {
      toast.error(result.payload?.message ?? 'Registration failed.')
      return
    }

    // Registration signs the user in, so the private area is available at once.
    toast.success('Your account is ready.')
    navigate('/medicine')
  }

  return (
    <AuthShell>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          placeholder="User Name"
          autoComplete="name"
          error={errors.name?.message}
          {...register('name')}
        />
        <TextField
          placeholder="Email address"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          placeholder="Phone number"
          type="tel"
          autoComplete="tel"
          error={errors.phone?.message}
          {...register('phone')}
        />
        <TextField
          placeholder="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <Button type="submit" size="lg" block disabled={loading}>
          {loading ? 'Creating account…' : 'Register'}
        </Button>

        <p className={styles.switch}>
          <Link to="/login">Already have an account?</Link>
        </p>
      </form>
    </AuthShell>
  )
}
