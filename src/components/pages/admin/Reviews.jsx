import { useState, useEffect } from 'react'
import { adminApi } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Search, Star, Trash2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { formatDateTime } from '@/lib/utils'

export default function AdminReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')

  const load = (kw) => {
    setLoading(true)
    adminApi.reviews(kw ? { keyword: kw } : {}).then(res => {
      if (res.success) setReviews(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!confirm('确认删除此评价？')) return
    await adminApi.reviewAction({ id, action: 'delete' })
    load(keyword)
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">评价管理</h1>

      <Card className="mb-6 p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input className="pl-9" placeholder="搜索评价内容..." value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load(keyword)} />
          </div>
          <Button variant="primary" onClick={() => load(keyword)}>搜索</Button>
        </div>
      </Card>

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
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-handwriting text-lg">{r.parent_name}</span>
                      <span className="text-sm text-gray-400">→</span>
                      <span className="text-sm">{r.teacher_name}</span>
                      <div className="flex gap-0.5 ml-2">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className={`w-3.5 h-3.5 ${i <= r.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{r.content}</p>
                    <p className="text-xs text-gray-400">{formatDateTime(r.created_at)}</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleDelete(r.id)}>
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
