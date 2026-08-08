import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { ClientLayout } from '@/layouts/ClientLayout/ClientLayout'
import { AdminLayout } from '@/layouts/AdminLayout/AdminLayout'
import { PrivateRoute, PublicOnlyRoute } from '@/app/routeGuards'
import { useSessionBootstrap } from '@/app/useSessionBootstrap'
import { Loader } from '@/shared/ui/Feedback'

const HomePage = lazy(() => import('@/pages/client/HomePage/HomePage'))
const MedicineStorePage = lazy(() => import('@/pages/client/MedicineStorePage/MedicineStorePage'))
const MedicinePage = lazy(() => import('@/pages/client/MedicinePage/MedicinePage'))
const ProductPage = lazy(() => import('@/pages/client/ProductPage/ProductPage'))
const CartPage = lazy(() => import('@/pages/client/CartPage/CartPage'))
const LoginPage = lazy(() => import('@/pages/client/LoginPage/LoginPage'))
const RegisterPage = lazy(() => import('@/pages/client/RegisterPage/RegisterPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage/NotFoundPage'))

const AdminLoginPage = lazy(() => import('@/pages/admin/AdminLoginPage/AdminLoginPage'))
const DashboardPage = lazy(() => import('@/pages/admin/DashboardPage/DashboardPage'))
const AllOrdersPage = lazy(() => import('@/pages/admin/AllOrdersPage/AllOrdersPage'))
const AllProductsPage = lazy(() => import('@/pages/admin/AllProductsPage/AllProductsPage'))
const AllSuppliersPage = lazy(() => import('@/pages/admin/AllSuppliersPage/AllSuppliersPage'))
const CustomersDataPage = lazy(() => import('@/pages/admin/CustomersDataPage/CustomersDataPage'))

export function App() {
  useSessionBootstrap()

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<HomePage />} />
          <Route path="medicine-store" element={<MedicineStorePage />} />
          <Route
            path="medicine"
            element={
              <PrivateRoute redirectTo="/login">
                <MedicinePage />
              </PrivateRoute>
            }
          />
          <Route path="product/:productId" element={<ProductPage />} />
          <Route
            path="cart"
            element={
              <PrivateRoute redirectTo="/login">
                <CartPage />
              </PrivateRoute>
            }
          />
          <Route
            path="login"
            element={
              <PublicOnlyRoute redirectTo="/home">
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="register"
            element={
              <PublicOnlyRoute redirectTo="/home">
                <RegisterPage />
              </PublicOnlyRoute>
            }
          />
        </Route>

        <Route
          path="/admin/login"
          element={
            <PublicOnlyRoute redirectTo="/dashboard">
              <AdminLoginPage />
            </PublicOnlyRoute>
          }
        />

        <Route
          element={
            <PrivateRoute role="vendor" redirectTo="/admin/login">
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/orders" element={<AllOrdersPage />} />
          <Route path="/products" element={<AllProductsPage />} />
          <Route path="/suppliers" element={<AllSuppliersPage />} />
          <Route path="/customers" element={<CustomersDataPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}
