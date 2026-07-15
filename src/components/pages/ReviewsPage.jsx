import { useState, useEffect } from 'react'
import { reviewApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, Trash2 } from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isParent = user.role === 'parent'

  const load = () => {
    setLoading(true)
    const params = isParent ? { parent_id: user.id } : { teacher_id: user.id }
    reviewApi.list(params).then(res => {
      if (res.success) setReviews(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!confirm('确认删除此评价？')) return
    const res = await reviewApi.delete(id)
    if (res.success) load()
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">我的评价</h1>

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-12 text-gray-400">暂无评价</div>
      ) : (
        <div className="space-y-4">
          {reviews.map(r => (
            <Card key={r.id}>
              <CardContent>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-handwriting text-lg">
                        {isParent ? `对 ${r.teacher_name} 的评价` : `${r.parent_name} 的评价`}
                      </div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={`w-4 h-4 ${i <= r.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{r.content}</p>
                    <p className="text-xs text-gray-400">{formatDateTime(r.created_at)}</p>
                  </div>
                  {isParent && (
                    <Button variant="danger" size="sm" onClick={() => handleDelete(r.id)}>
                      <Trash2 className="w-3 h-3" /> 删除
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
