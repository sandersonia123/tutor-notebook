import { useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { authApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LogIn, User, Lock } from 'lucide-react'

export default function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.username || !form.password) { setError('请填写用户名和密码'); return }
    setLoading(true)
    const res = await authApi.login(form)
    setLoading(false)
    if (!res.success) { setError(res.message); return }
    localStorage.setItem('token', res.token)
    localStorage.setItem('user', JSON.stringify(res.user))
    navigate(searchParams.get('redirect') || '/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefcf8] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2"><LogIn className="w-10 h-10 text-[#b8860b]" /></div>
          <CardTitle className="text-2xl">登录</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {error && <div className="text-red-500 text-sm p-2 bg-red-50 rounded">{error}</div>}
            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" placeholder="用户名" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" type="password" placeholder="密码" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" variant="primary" className="w-full" disabled={loading}>{loading ? '登录中...' : '登录'}</Button>
            <p className="text-sm text-gray-500">还没有账号？<Link to="/register" className="text-[#b8860b] hover:underline">立即注册</Link></p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
