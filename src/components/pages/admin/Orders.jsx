import { useState, useEffect } from 'react'
import { adminApi } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Search, XCircle } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { formatPrice, formatDateTime, getStatusLabel, getStatusColor } from '@/lib/utils'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')

  const load = (kw) => {
    setLoading(true)
    adminApi.orders(kw ? { keyword: kw } : {}).then(res => {
      if (res.success) setOrders(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleCancel = async (id) => {
    if (!confirm('确认取消此订单？')) return
    await adminApi.orderAction({ id, action: 'cancel' })
    load(keyword)
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">订单管理</h1>

      <Card className="mb-6 p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input className="pl-9" placeholder="搜索学生、老师..." value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load(keyword)} />
          </div>
          <Button variant="primary" onClick={() => load(keyword)}>搜索</Button>
        </div>
      </Card>

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-dashed border-[#d4c5a9] text-left">
                <th className="pb-3 font-handwriting text-base">ID</th>
                <th className="pb-3 font-handwriting text-base">学生</th>
                <th className="pb-3 font-handwriting text-base">老师</th>
                <th className="pb-3 font-handwriting text-base">家长</th>
                <th className="pb-3 font-handwriting text-base">课时</th>
                <th className="pb-3 font-handwriting text-base">总价</th>
                <th className="pb-3 font-handwriting text-base">状态</th>
                <th className="pb-3 font-handwriting text-base">创建时间</th>
                <th className="pb-3 font-handwriting text-base">操作</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} className="border-b border-dashed border-[#d4c5a9]">
                  <td className="py-3">{o.id}</td>
                  <td className="py-3">{o.student_name}</td>
                  <td className="py-3">{o.teacher_name || '-'}</td>
                  <td className="py-3">{o.parent_name || '-'}</td>
                  <td className="py-3">{o.total_hours}</td>
                  <td className="py-3">{formatPrice(o.total_price)}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded border ${getStatusColor(o.status)}`}>{getStatusLabel(o.status)}</span>
                  </td>
                  <td className="py-3 text-xs text-gray-400">{formatDateTime(o.created_at)}</td>
                  <td className="py-3">
                    {o.status === 'pending' && (
                      <Button variant="ghost" size="sm" onClick={() => handleCancel(o.id)}>
                        <XCircle className="w-4 h-4 text-red-400" /> 取消
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
