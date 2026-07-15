import { useState, useEffect } from 'react'
import { requirementApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Plus, Trash2, Hand, Clock, MapPin, User, DollarSign, Phone, BookOpen, FileText } from 'lucide-react'
import { GRADES, TEACHER_TYPES, formatDateTime, getStatusLabel, getStatusColor } from '@/lib/utils'

export default function RequirementsPage() {
  const [requirements, setRequirements] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    student_name: '', student_grade: '', student_gender: '',
    phone: '', address: '', expected_time: '',
    weekly_times: '2', expected_teacher_type: '', expected_price: '', notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const isParent = user.role === 'parent' || user.role === 'admin'
  const isTeacher = user.role === 'teacher' || user.role === 'admin'

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const load = () => {
    setLoading(true)
    const params = isParent ? { parent_id: user.id } : {}
    requirementApi.list(params).then(res => {
      if (res.success) setRequirements(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.student_name || !form.phone) { setError('请填写学生姓名和联系电话'); return }
    setSubmitting(true)
    const res = await requirementApi.create(form)
    setSubmitting(false)
    if (!res.success) { setError(res.message); return }
    setShowForm(false)
    setForm({ student_name: '', student_grade: '', student_gender: '', phone: '', address: '', expected_time: '', weekly_times: '2', expected_teacher_type: '', expected_price: '', notes: '' })
    load()
  }

  const handleDelete = async (id) => {
    if (!confirm('确认删除？')) return
    await requirementApi.delete(id)
    load()
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-handwriting text-3xl">
          {isParent ? '我的需求' : isTeacher ? '家长需求' : '需求管理'}
        </h1>
        {isParent && (
          <Button variant="primary" onClick={() => setShowForm(!showForm)}>
            <Plus className="w-4 h-4" /> {showForm ? '收起' : '发布需求'}
          </Button>
        )}
      </div>

      {showForm && isParent && (
        <Card className="mb-6">
          <CardHeader><CardTitle>发布新需求</CardTitle></CardHeader>
          <form onSubmit={handleCreate}>
            <CardContent className="space-y-4">
              {error && <div className="text-red-500 text-sm p-2 bg-red-50 rounded">{error}</div>}
              <Input placeholder="学生姓名 *" value={form.student_name} onChange={e => update('student_name', e.target.value)} />
              <Select value={form.student_grade} onValueChange={v => update('student_grade', v)}>
                <SelectTrigger><SelectValue placeholder="选择年级" /></SelectTrigger>
                <SelectContent>{GRADES.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
              </Select>
              <Select value={form.student_gender} onValueChange={v => update('student_gender', v)}>
                <SelectTrigger><SelectValue placeholder="学生性别" /></SelectTrigger>
                <SelectContent><SelectItem value="male">男生</SelectItem><SelectItem value="female">女生</SelectItem></SelectContent>
              </Select>
              <Input placeholder="联系电话 *" value={form.phone} onChange={e => update('phone', e.target.value)} />
              <Input placeholder="家庭地址" value={form.address} onChange={e => update('address', e.target.value)} />
              <Input placeholder="期望上课时间" value={form.expected_time} onChange={e => update('expected_time', e.target.value)} />
              <Select value={form.weekly_times} onValueChange={v => update('weekly_times', v)}>
                <SelectTrigger><SelectValue placeholder="每周次数" /></SelectTrigger>
                <SelectContent>
                  {[1,2,3,4,5,6,7].map(n => <SelectItem key={n} value={String(n)}>每周 {n} 次</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={form.expected_teacher_type} onValueChange={v => update('expected_teacher_type', v)}>
                <SelectTrigger><SelectValue placeholder="期望老师类型" /></SelectTrigger>
                <SelectContent>
                  {TEACHER_TYPES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input type="number" placeholder="期望价格（元/小时）" value={form.expected_price} onChange={e => update('expected_price', e.target.value)} />
              <textarea className="notebook-input w-full min-h-[60px]" placeholder="备注" value={form.notes} onChange={e => update('notes', e.target.value)} />
            </CardContent>
            <CardFooter>
              <Button type="submit" variant="primary" className="w-full" disabled={submitting}>
                {submitting ? '发布中...' : '发布'}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : requirements.length === 0 ? (
        <div className="text-center py-12 text-gray-400">暂无需求</div>
      ) : (
        <div className="space-y-4">
          {requirements.map(r => (
            <Card key={r.id}>
              <CardContent>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-handwriting text-lg">{r.student_name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded border ${getStatusColor(r.status)}`}>{getStatusLabel(r.status)}</span>
                    </div>
                    <div className="text-sm text-gray-500 space-y-1">
                      <p className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {r.parent_name}</p>
                      <p className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {r.student_grade || '未填'} | {r.student_gender === 'male' ? '男生' : r.student_gender === 'female' ? '女生' : '未填'}</p>
                      {r.phone && <p className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> {r.phone}</p>}
                      {r.address && <p className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {r.address}</p>}
                      {r.expected_time && <p className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {r.expected_time}</p>}
                      <p>每周 {r.weekly_times} 次</p>
                      {r.expected_price && <p className="flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> {r.expected_price} 元/小时</p>}
                      {r.notes && <p className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {r.notes}</p>}
                      <p className="text-xs text-gray-400">{formatDateTime(r.created_at)}</p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    {isTeacher && <Button variant="primary" size="sm"><Hand className="w-3 h-3" /> 接单</Button>}
                    {isParent && <Button variant="danger" size="sm" onClick={() => handleDelete(r.id)}><Trash2 className="w-3 h-3" /> 删除</Button>}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
