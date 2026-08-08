import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { loginSchema, type LoginFormValues } from '@/features/auth/schemas'
import { loginUser } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectAuthLoading } from '@/store/selectors'
import styles from './AdminLoginPage.module.css'

export default function AdminLoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const loading = useAppSelector(selectAuthLoading)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: yupResolver(loginSchema) })

  async function onSubmit(values: LoginFormValues) {
    const result = await dispatch(
      loginUser({ email: values.email, password: values.password, role: 'vendor' }),
    )

    if (loginUser.rejected.match(result)) {
      toast.error(result.payload?.message ?? 'Login failed.')
      return
    }

    navigate('/dashboard')
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <Logo to="/admin/login" />

        <div>
          <h1 className={styles.title}>Medicine Store</h1>
          <p className={styles.subtitle}>Sign in to manage your pharmacy dashboard.</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
          <TextField
            label="Email"
            type="email"
            placeholder="vendor@gmail.com"
            autoComplete="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <TextField
            label="Password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register('password')}
          />

          <Button type="submit" size="lg" block disabled={loading}>
            {loading ? 'Logging in…' : 'Log In Now'}
          </Button>
        </form>

        <p className={styles.hint}>
          Looking for the storefront? <Link to="/home">Go to E-Pharmacy</Link>
        </p>
      </div>
    </main>
  )
}
