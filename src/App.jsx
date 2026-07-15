import { Routes, Route } from 'react-router-dom'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/components/pages/HomePage'
import TeachersPage from '@/components/pages/TeachersPage'
import TeacherDetailPage from '@/components/pages/TeacherDetailPage'
import LoginPage from '@/components/pages/LoginPage'
import RegisterPage from '@/components/pages/RegisterPage'
import OrdersPage from '@/components/pages/OrdersPage'
import CreateOrderPage from '@/components/pages/CreateOrderPage'
import RequirementsPage from '@/components/pages/RequirementsPage'
import ReviewsPage from '@/components/pages/ReviewsPage'
import SmartMatchPage from '@/components/pages/SmartMatchPage'
import AdminDashboard from '@/components/pages/admin/Dashboard'
import AdminUsers from '@/components/pages/admin/Users'
import AdminTeachers from '@/components/pages/admin/Teachers'
import AdminOrders from '@/components/pages/admin/Orders'
import AdminReviews from '@/components/pages/admin/Reviews'
import AdminRequirements from '@/components/pages/admin/Requirements'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/teachers/:id" element={<TeacherDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/orders/create/:teacherId" element={<CreateOrderPage />} />
          <Route path="/requirements" element={<RequirementsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/smart-match" element={<SmartMatchPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/teachers" element={<AdminTeachers />} />
          <Route path="/admin/orders" element={<AdminOrders />} />
          <Route path="/admin/reviews" element={<AdminReviews />} />
          <Route path="/admin/requirements" element={<AdminRequirements />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
