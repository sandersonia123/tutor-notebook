import { useState, useEffect } from 'react'
import { orderApi, reviewApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CalendarClock, Phone, User, Trash2, Star } from 'lucide-react'
import { formatPrice, formatDateTime, getStatusLabel, getStatusColor } from '@/lib/utils'

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [reviewModal, setReviewModal] = useState(null)
  const [reviewForm, setReviewForm] = useState({ rating: 5, content: '' })

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isParent = user.role === 'parent'
  const isTeacher = user.role === 'teacher'

  const loadOrders = () => {
    setLoading(true)
    const params = isParent ? { parent_id: user.id } : isTeacher ? { teacher_id: user.id } : {}
    orderApi.list(params).then(res => {
      if (res.success) setOrders(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { loadOrders() }, [])

  const handleAction = async (id, status) => {
    await orderApi.update({ id, status })
    loadOrders()
  }

  const handleDelete = async (id) => {
    if (!confirm('确认删除？')) return
    await orderApi.delete(id)
    loadOrders()
  }

  const handleReview = async () => {
    const res = await reviewApi.create({
      order_id: reviewModal.id,
      teacher_id: reviewModal.teacher_id,
      rating: reviewForm.rating,
      content: reviewForm.content,
    })
    if (res.success) { setReviewModal(null); setReviewForm({ rating: 5, content: '' }); loadOrders() }
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">
        {isParent ? '我的订单' : isTeacher ? '接到的订单' : '订单管理'}
      </h1>

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 text-gray-400">暂无订单</div>
      ) : (
        <div className="space-y-4">
          {orders.map(o => (
            <Card key={o.id}>
              <CardContent>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-handwriting text-lg">{o.student_name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded border ${getStatusColor(o.status)}`}>{getStatusLabel(o.status)}</span>
                    </div>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {isParent ? `老师: ${o.teacher_name}` : `家长: ${o.parent_name}`}</p>
                      {o.phone && <p className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {o.phone}</p>}
                      <p>年级: {o.student_grade} | 每周 {o.weekly_times} 次 × {o.hours_per_time}小时 | 共 {o.total_hours} 课时</p>
                      <p className="flex items-center gap-1"><CalendarClock className="w-3.5 h-3.5" /> {o.expected_time}</p>
                      <p className="text-[#b8860b] font-medium">{formatPrice(o.total_price)}</p>
                      <p className="text-xs text-gray-400">{formatDateTime(o.created_at)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    {isParent && o.status === 'pending' && (
                      <Button variant="outline" size="sm" onClick={() => handleAction(o.id, 'cancelled')}>取消</Button>
                    )}
                    {isParent && o.status === 'confirmed' && (
                      <Button variant="outline" size="sm" onClick={() => handleAction(o.id, 'cancelled')}>取消</Button>
                    )}
                    {isParent && o.status === 'completed' && !o.has_review && (
                      <Button variant="primary" size="sm" onClick={() => setReviewModal(o)}><Star className="w-3 h-3" /> 评价</Button>
                    )}
                    {isTeacher && o.status === 'pending' && (
                      <>
                        <Button variant="primary" size="sm" onClick={() => handleAction(o.id, 'confirmed')}>确认</Button>
                        <Button variant="outline" size="sm" onClick={() => handleAction(o.id, 'cancelled')}>拒绝</Button>
                      </>
                    )}
                    {isTeacher && o.status === 'confirmed' && (
                      <Button variant="primary" size="sm" onClick={() => handleAction(o.id, 'completed')}>完成</Button>
                    )}
                    {(o.status === 'completed' || o.status === 'cancelled') && (
                      <Button variant="danger" size="sm" onClick={() => handleDelete(o.id)}><Trash2 className="w-3 h-3" /> 删除</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {reviewModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setReviewModal(null)}>
          <Card className="w-full max-w-md" onClick={e => e.stopPropagation()}>
            <CardHeader><CardTitle>评价 {reviewModal.teacher_name}</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-center gap-2">
                {[1,2,3,4,5].map(i => (
                  <button key={i} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: i }))}>
                    <Star className={`w-8 h-8 ${i <= reviewForm.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                  </button>
                ))}
              </div>
              <textarea className="notebook-input w-full min-h-[80px]" placeholder="写下你的评价..." value={reviewForm.content} onChange={e => setReviewForm(f => ({ ...f, content: e.target.value }))} />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setReviewModal(null)}>取消</Button>
                <Button variant="primary" className="flex-1" onClick={handleReview}>提交评价</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
