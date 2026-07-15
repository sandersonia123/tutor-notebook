import { useState, useEffect } from 'react'
import { adminApi } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Trash2, User, BookOpen } from 'lucide-react'
import { formatDateTime, getStatusLabel, getStatusColor } from '@/lib/utils'

export default function AdminRequirements() {
  const [requirements, setRequirements] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')

  const load = (kw) => {
    setLoading(true)
    adminApi.requirements(kw ? { keyword: kw } : {}).then(res => {
      if (res.success) setRequirements(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleDelete = async (id) => {
    if (!confirm('确认删除此需求？')) return
    await adminApi.requirementAction({ id, action: 'delete' })
    load(keyword)
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">需求管理</h1>

      <Card className="mb-6 p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input className="pl-9" placeholder="搜索学生、家长..." value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load(keyword)} />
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
                <th className="pb-3 font-handwriting text-base">家长</th>
                <th className="pb-3 font-handwriting text-base">年级</th>
                <th className="pb-3 font-handwriting text-base">每周</th>
                <th className="pb-3 font-handwriting text-base">期望价格</th>
                <th className="pb-3 font-handwriting text-base">状态</th>
                <th className="pb-3 font-handwriting text-base">创建时间</th>
                <th className="pb-3 font-handwriting text-base">操作</th>
              </tr>
            </thead>
            <tbody>
              {requirements.map(r => (
                <tr key={r.id} className="border-b border-dashed border-[#d4c5a9]">
                  <td className="py-3">{r.id}</td>
                  <td className="py-3">{r.student_name}</td>
                  <td className="py-3">{r.parent_name || '-'}</td>
                  <td className="py-3">{r.student_grade || '-'}</td>
                  <td className="py-3">{r.weekly_times} 次</td>
                  <td className="py-3">{r.expected_price ? `¥${r.expected_price}` : '-'}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded border ${getStatusColor(r.status)}`}>{getStatusLabel(r.status)}</span>
                  </td>
                  <td className="py-3 text-xs text-gray-400">{formatDateTime(r.created_at)}</td>
                  <td className="py-3">
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(r.id)}>
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </Button>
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
