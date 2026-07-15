import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { orderApi, teacherApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { ArrowLeft, DollarSign } from 'lucide-react'
import { GRADES, TEACHER_TYPES, formatPrice } from '@/lib/utils'

export default function CreateOrderPage() {
  const { teacherId } = useParams()
  const navigate = useNavigate()
  const [teacher, setTeacher] = useState(null)
  const [form, setForm] = useState({
    teacher_id: teacherId,
    student_name: '', student_grade: '', student_gender: '',
    phone: '', address: '', expected_time: '',
    weekly_times: '2', hours_per_time: '2',
    total_hours: '', expected_teacher_type: '', notes: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }))

  useEffect(() => {
    teacherApi.detail(teacherId).then(res => {
      if (res.success) setTeacher(res.data)
    })
  }, [teacherId])

  const weekly = parseFloat(form.weekly_times) || 1
  const hoursPer = parseFloat(form.hours_per_time) || 1
  const total = form.total_hours ? parseFloat(form.total_hours) : weekly * hoursPer * 4
  const totalPrice = teacher ? total * teacher.price_per_hour : 0

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.student_name || !form.phone) { setError('请填写学生姓名和联系电话'); return }
    setLoading(true)
    const res = await orderApi.create({ ...form, total_price: totalPrice, total_hours: total })
    setLoading(false)
    if (!res.success) { setError(res.message); return }
    navigate('/orders')
  }

  if (!teacher) return <div className="text-center py-12 text-gray-400">加载中...</div>

  return (
    <div className="max-w-2xl mx-auto p-4">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 mb-4 hover:text-[#b8860b]">
        <ArrowLeft className="w-4 h-4" /> 返回
      </button>

      <Card>
        <CardHeader><CardTitle className="text-2xl">预约 {teacher.nickname}</CardTitle></CardHeader>
        <form onSubmit={handleSubmit}>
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
            <Input placeholder="期望上课时间（如：周一至周五晚7点）" value={form.expected_time} onChange={e => update('expected_time', e.target.value)} />

            <div className="grid grid-cols-2 gap-3">
              <Select value={form.weekly_times} onValueChange={v => update('weekly_times', v)}>
                <SelectTrigger><SelectValue placeholder="每周次数" /></SelectTrigger>
                <SelectContent>
                  {[1,2,3,4,5,6,7].map(n => <SelectItem key={n} value={String(n)}>每周 {n} 次</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={form.hours_per_time} onValueChange={v => update('hours_per_time', v)}>
                <SelectTrigger><SelectValue placeholder="每次课时" /></SelectTrigger>
                <SelectContent>
                  {[1, 1.5, 2, 2.5, 3].map(n => <SelectItem key={n} value={String(n)}>每次 {n} 小时</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <Input type="number" placeholder="总课时（留空自动估算）" value={form.total_hours} onChange={e => update('total_hours', e.target.value)} />

            <Select value={form.expected_teacher_type} onValueChange={v => update('expected_teacher_type', v)}>
              <SelectTrigger><SelectValue placeholder="期望老师类型" /></SelectTrigger>
              <SelectContent>
                {TEACHER_TYPES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
              </SelectContent>
            </Select>

            <textarea className="notebook-input w-full min-h-[60px]" placeholder="备注" value={form.notes} onChange={e => update('notes', e.target.value)} />

            <div className="bg-[#fff3d6] p-4 rounded text-center">
              <div className="text-sm text-gray-500 mb-1">预估总价</div>
              <div className="text-3xl font-bold text-[#b8860b]">{formatPrice(totalPrice)}</div>
              <div className="text-xs text-gray-400">约 {total} 课时 × {formatPrice(teacher.price_per_hour)}/小时</div>
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>
              {loading ? '提交中...' : '提交预约'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
