import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UserPlus, User, Lock, Phone, BookOpen, MapPin, DollarSign, FileText } from 'lucide-react'
import { SUBJECTS, AREAS } from '@/lib/utils'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    role: 'parent', username: '', password: '', confirmPassword: '',
    nickname: '', phone: '',
    subjects: '', area: '', price_per_hour: '', introduction: '', qualifications: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.username || !form.password) { setError('请填写用户名和密码'); return }
    if (form.password.length < 6) { setError('密码至少6位'); return }
    if (form.password !== form.confirmPassword) { setError('两次密码不一致'); return }
    if (form.role === 'teacher' && !form.subjects) { setError('请选择教授科目'); return }
    setLoading(true)
    const res = await authApi.register(form)
    setLoading(false)
    if (!res.success) { setError(res.message); return }
    localStorage.setItem('token', res.token)
    localStorage.setItem('user', JSON.stringify(res.user))
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefcf8] p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2"><UserPlus className="w-10 h-10 text-[#b8860b]" /></div>
          <CardTitle className="text-2xl">注册</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && <div className="text-red-500 text-sm p-2 bg-red-50 rounded">{error}</div>}

            <div className="flex gap-6 justify-center">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="role" value="parent" checked={form.role === 'parent'} onChange={e => update('role', e.target.value)} className="accent-[#b8860b]" />
                家长
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="role" value="teacher" checked={form.role === 'teacher'} onChange={e => update('role', e.target.value)} className="accent-[#b8860b]" />
                老师
              </label>
            </div>

            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" placeholder="用户名" value={form.username} onChange={e => update('username', e.target.value)} />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" placeholder="昵称" value={form.nickname} onChange={e => update('nickname', e.target.value)} />
            </div>
            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" placeholder="手机号" value={form.phone} onChange={e => update('phone', e.target.value)} />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" type="password" placeholder="密码（至少6位）" value={form.password} onChange={e => update('password', e.target.value)} />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" type="password" placeholder="确认密码" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} />
            </div>

            {form.role === 'teacher' && (
              <>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <select className="notebook-input pl-9 w-full" multiple size={3} value={form.subjects ? form.subjects.split(',') : []} onChange={e => update('subjects', [...e.target.selectedOptions].map(o => o.value).join(','))}>
                    {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <select className="notebook-input pl-9 w-full" value={form.area} onChange={e => update('area', e.target.value)}>
                    <option value="">选择区域</option>
                    {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input className="pl-9" type="number" placeholder="每小时价格（元）" value={form.price_per_hour} onChange={e => update('price_per_hour', e.target.value)} />
                </div>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <textarea className="notebook-input pl-9 w-full min-h-[60px]" placeholder="个人介绍" value={form.introduction} onChange={e => update('introduction', e.target.value)} />
                </div>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <textarea className="notebook-input pl-9 w-full min-h-[60px]" placeholder="资质证书" value={form.qualifications} onChange={e => update('qualifications', e.target.value)} />
                </div>
              </>
            )}
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>{loading ? '注册中...' : '注册'}</Button>
            <p className="text-sm text-gray-500">已有账号？<Link to="/login" className="text-[#b8860b] hover:underline">去登录</Link></p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
