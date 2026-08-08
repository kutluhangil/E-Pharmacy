import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { AuthShell } from '@/features/auth/AuthShell'
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { loginUser } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectAuthLoading } from '@/store/selectors'
import styles from './LoginPage.module.css'

export default function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector(selectAuthLoading)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: yupResolver(loginSchema), mode: 'onSubmit' })

  async function onSubmit(values: LoginFormValues) {
    const result = await dispatch(
      loginUser({ email: values.email, password: values.password, role: 'customer' }),
    )

    if (loginUser.rejected.match(result)) {
      toast.error(result.payload?.message ?? 'Login failed.')
      return
    }

    toast.success(`Welcome back, ${result.payload.name}.`)
    navigate('/home')
  }

  return (
    <AuthShell>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
        <TextField
          placeholder="Email address"
          type="email"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />
        <TextField
          placeholder="Password"
          type="password"
          autoComplete="current-password"
          error={errors.password?.message}
          {...register('password')}
        />

        <Button type="submit" size="lg" block disabled={loading}>
          {loading ? 'Logging in…' : 'Log in'}
        </Button>

        <p className={styles.switch}>
          <Link to="/register">Don&apos;t have an account?</Link>
        </p>
      </form>
    </AuthShell>
  )
}
