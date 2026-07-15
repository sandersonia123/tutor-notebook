import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Users, ClipboardList, Star, Clock, GraduationCap, ArrowRight } from 'lucide-react'

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <Card className="text-center">
      <CardContent>
        <div className={`inline-flex p-3 rounded-full ${color} mb-3`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-3xl font-bold mb-1">{value ?? '-'}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </CardContent>
    </Card>
  )
}

function NavCard({ label, href, icon: Icon }) {
  const navigate = useNavigate()
  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => navigate(href)}>
      <CardContent className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded bg-[#fff3d6]"><Icon className="w-5 h-5 text-[#b8860b]" /></div>
          <span className="font-handwriting text-lg">{label}</span>
        </div>
        <ArrowRight className="w-5 h-5 text-gray-400" />
      </CardContent>
    </Card>
  )
}

export default function AdminDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (user.role !== 'admin') { navigate('/'); return }
    adminApi.dashboard().then(res => { if (res.success) setStats(res.data) })
  }, [])

  if (!stats) return <div className="text-center py-12 text-gray-400">加载中...</div>

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">管理后台</h1>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <StatCard icon={Users} label="家长用户" value={stats.total_users} color="bg-blue-500" />
        <StatCard icon={GraduationCap} label="老师" value={stats.total_teachers} color="bg-green-500" />
        <StatCard icon={ClipboardList} label="订单" value={stats.total_orders} color="bg-purple-500" />
        <StatCard icon={Star} label="评价" value={stats.total_reviews} color="bg-yellow-500" />
        <StatCard icon={Clock} label="待审核老师" value={stats.pending_teachers} color="bg-red-500" />
      </div>

      <h2 className="font-handwriting text-2xl mb-4">管理入口</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <NavCard label="用户管理" href="/admin/users" icon={Users} />
        <NavCard label="老师管理" href="/admin/teachers" icon={GraduationCap} />
        <NavCard label="订单管理" href="/admin/orders" icon={ClipboardList} />
        <NavCard label="评价管理" href="/admin/reviews" icon={Star} />
        <NavCard label="需求管理" href="/admin/requirements" icon={ClipboardList} />
      </div>
    </div>
  )
}
