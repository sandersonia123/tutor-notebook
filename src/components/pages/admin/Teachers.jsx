import { useState, useEffect } from 'react'
import { adminApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Eye, Check, X, MapPin, Award, BookOpen, Phone as PhoneIcon } from 'lucide-react'
import { formatPrice, formatDateTime } from '@/lib/utils'

const STATUS_MAP = { pending: '待审核', approved: '已通过', rejected: '已拒绝' }
const STATUS_COLORS = { pending: 'text-yellow-600 bg-yellow-50', approved: 'text-green-600 bg-green-50', rejected: 'text-red-600 bg-red-50' }

export default function AdminTeachers() {
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [detail, setDetail] = useState(null)

  const load = (kw) => {
    setLoading(true)
    adminApi.teachers(kw ? { keyword: kw } : {}).then(res => {
      if (res.success) setTeachers(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleAction = async (id, action) => {
    await adminApi.teacherAction({ id, action })
    load(keyword)
    setDetail(null)
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">老师管理</h1>

      <Card className="mb-6 p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input className="pl-9" placeholder="搜索老师名称、科目..." value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load(keyword)} />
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
                <th className="pb-3 font-handwriting text-base">名称</th>
                <th className="pb-3 font-handwriting text-base">科目</th>
                <th className="pb-3 font-handwriting text-base">区域</th>
                <th className="pb-3 font-handwriting text-base">价格</th>
                <th className="pb-3 font-handwriting text-base">状态</th>
                <th className="pb-3 font-handwriting text-base">注册时间</th>
                <th className="pb-3 font-handwriting text-base">操作</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map(t => (
                <tr key={t.id} className="border-b border-dashed border-[#d4c5a9]">
                  <td className="py-3">{t.id}</td>
                  <td className="py-3">{t.nickname}</td>
                  <td className="py-3">{t.subjects}</td>
                  <td className="py-3">{t.area}</td>
                  <td className="py-3">{formatPrice(t.price_per_hour)}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${STATUS_COLORS[t.status] || ''}`}>{STATUS_MAP[t.status] || t.status}</span>
                  </td>
                  <td className="py-3 text-xs text-gray-400">{formatDateTime(t.created_at)}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => setDetail(t)}><Eye className="w-4 h-4" /></Button>
                      {t.status === 'pending' && (
                        <>
                          <Button variant="ghost" size="sm" onClick={() => handleAction(t.id, 'approve')}><Check className="w-4 h-4 text-green-500" /></Button>
                          <Button variant="ghost" size="sm" onClick={() => handleAction(t.id, 'reject')}><X className="w-4 h-4 text-red-500" /></Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {detail && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setDetail(null)}>
          <Card className="w-full max-w-lg max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <CardHeader><CardTitle>{detail.nickname} 详细信息</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#b8860b] text-white flex items-center justify-center text-lg font-bold">{detail.nickname?.[0]}</div>
                <div>
                  <div className="font-medium">{detail.nickname}</div>
                  <div className="text-sm text-gray-500">@{detail.username}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div><span className="text-gray-400">科目：</span>{detail.subjects}</div>
                <div><span className="text-gray-400">区域：</span><span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{detail.area}</span></div>
                <div><span className="text-gray-400">价格：</span>{formatPrice(detail.price_per_hour)}/小时</div>
                <div><span className="text-gray-400">评分：</span>{detail.rating}</div>
                <div><span className="text-gray-400">订单数：</span>{detail.order_count}</div>
                <div><span className="text-gray-400">状态：</span><span className={`text-xs px-2 py-0.5 rounded ${STATUS_COLORS[detail.status] || ''}`}>{STATUS_MAP[detail.status] || detail.status}</span></div>
              </div>
              {detail.phone && <div className="text-sm flex items-center gap-1"><PhoneIcon className="w-3 h-3 text-gray-400" /> {detail.phone}</div>}
              <div>
                <div className="text-sm font-medium flex items-center gap-1 mb-1"><Award className="w-4 h-4" /> 资质证书</div>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{detail.qualifications || '暂无'}</p>
              </div>
              <div>
                <div className="text-sm font-medium flex items-center gap-1 mb-1"><BookOpen className="w-4 h-4" /> 个人介绍</div>
                <p className="text-sm text-gray-600 whitespace-pre-wrap">{detail.introduction || '暂无'}</p>
              </div>
            </CardContent>
            {detail.status === 'pending' && (
              <CardFooter className="flex gap-2">
                <Button variant="primary" className="flex-1" onClick={() => handleAction(detail.id, 'approve')}><Check className="w-4 h-4" /> 通过</Button>
                <Button variant="danger" className="flex-1" onClick={() => handleAction(detail.id, 'reject')}><X className="w-4 h-4" /> 拒绝</Button>
              </CardFooter>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
