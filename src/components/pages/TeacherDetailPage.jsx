import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { teacherApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, MapPin, BookOpen, Award, Phone, UserCheck, GraduationCap, School, Pencil } from 'lucide-react'
import { formatPrice, formatDateTime } from '@/lib/utils'

export default function TeacherDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [teacher, setTeacher] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      teacherApi.detail(id),
      teacherApi.reviews(id),
    ]).then(([tRes, rRes]) => {
      if (tRes.success) setTeacher(tRes.data)
      if (rRes.success) setReviews(rRes.data)
      setLoading(false)
    })
  }, [id])

  const handleBooking = () => {
    const token = localStorage.getItem('token')
    if (!token) { navigate(`/login?redirect=/orders/create/${id}`); return }
    navigate(`/orders/create/${id}`)
  }

  if (loading) return <div className="text-center py-12 text-gray-400">加载中...</div>
  if (!teacher) return <div className="text-center py-12 text-gray-400">老师不存在</div>

  const styleTags = {
    '严谨逻辑型': 'bg-blue-50 text-blue-600 border-blue-200',
    '活泼互动型': 'bg-green-50 text-green-600 border-green-200',
    '系统规划型': 'bg-purple-50 text-purple-600 border-purple-200',
    '启发探究型': 'bg-orange-50 text-orange-600 border-orange-200',
    '思维拓展型': 'bg-pink-50 text-pink-600 border-pink-200',
    '艺术熏陶型': 'bg-rose-50 text-rose-600 border-rose-200',
  }
  const styleClass = styleTags[teacher.teaching_style] || 'bg-gray-50 text-gray-600 border-gray-200'

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* 基本信息 */}
      <Card className="mb-6">
        <CardContent>
          <div className="flex items-start gap-6 flex-wrap">
            <div className="w-20 h-20 rounded-full bg-[#b8860b] text-white flex items-center justify-center text-3xl font-bold shrink-0">
              {teacher.nickname?.[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="font-handwriting text-3xl">{teacher.nickname}</h1>
                {teacher.teaching_style && (
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${styleClass}`}>{teacher.teaching_style}</span>
                )}
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {teacher.subjects?.split(',').map(s => (
                  <span key={s} className="text-xs px-2 py-0.5 bg-[#fff3d6] text-[#8b4513] rounded">{s}</span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-2">
                <span className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-current" /> {teacher.rating} 分</span>
                <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {teacher.area}</span>
                <span className="flex items-center gap-1"><UserCheck className="w-4 h-4" /> {teacher.order_count} 单</span>
                <span className="flex items-center gap-1"><Pencil className="w-4 h-4" /> {teacher.teaching_exp} 年经验</span>
              </div>
              {/* 院校信息 */}
              {teacher.university && (
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 bg-[#faf6f0] p-2 rounded">
                  <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5 text-[#b8860b]" /> {teacher.university}</span>
                  <span className="flex items-center gap-1"><School className="w-3.5 h-3.5 text-[#b8860b]" /> {teacher.college}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-[#b8860b]" /> {teacher.major}</span>
                  <span className="text-[#b8860b]">{teacher.grade}</span>
                </div>
              )}
            </div>
            <div className="text-right">
              <div className="text-2xl text-[#b8860b] font-bold">{formatPrice(teacher.price_per_hour)}</div>
              <div className="text-sm text-gray-400">/小时</div>
              <Button variant="primary" className="mt-3" onClick={handleBooking}>立即预约</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Award className="w-5 h-5" /> 资质证书</CardTitle></CardHeader>
          <CardContent><p className="text-sm text-gray-700 whitespace-pre-wrap">{teacher.qualifications || '暂无'}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><BookOpen className="w-5 h-5" /> 个人介绍</CardTitle></CardHeader>
          <CardContent><p className="text-sm text-gray-700 whitespace-pre-wrap">{teacher.introduction || '暂无'}</p></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Star className="w-5 h-5" /> 学员评价 ({reviews.length})</CardTitle></CardHeader>
        <CardContent>
          {reviews.length === 0 ? (
            <p className="text-gray-400 text-sm">暂无评价</p>
          ) : (
            <div className="space-y-4">
              {reviews.map(r => (
                <div key={r.id} className="border-b border-dashed border-[#d4c5a9] pb-4 last:border-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{r.parent_name}</span>
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => <Star key={i} className={`w-3.5 h-3.5 ${i <= r.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />)}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{r.content}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDateTime(r.created_at)}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
