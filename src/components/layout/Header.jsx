import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, X, LogOut, BookOpen, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [user, setUser] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) {
      try { setUser(JSON.parse(stored)) } catch {}
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/')
  }

  return (
    <header className="border-b-2 border-dashed border-[#d4c5a9] bg-[#fefcf8]/90 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-handwriting text-[#8b4513]">
          <BookOpen className="w-6 h-6" />
          <span>家教笔记</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm hover:text-[#b8860b] transition-colors">首页</Link>
          <Link to="/teachers" className="text-sm hover:text-[#b8860b] transition-colors">找老师</Link>
          <Link to="/smart-match" className="text-sm text-[#b8860b] font-bold hover:text-[#8b4513] transition-colors flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> AI 智能匹配
          </Link>
          {user && (
            <>
              <Link to="/orders" className="text-sm hover:text-[#b8860b] transition-colors">我的订单</Link>
              {(user.role === 'parent' || user.role === 'admin') && (
                <Link to="/requirements" className="text-sm hover:text-[#b8860b] transition-colors">发布需求</Link>
              )}
              {(user.role === 'teacher' || user.role === 'admin') && (
                <Link to="/requirements" className="text-sm hover:text-[#b8860b] transition-colors">接单大厅</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin" className="text-sm text-red-500 hover:text-red-700 transition-colors">管理后台</Link>
              )}
            </>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#9c9c9c]">
                {user.role === 'parent' ? '家长' : user.role === 'teacher' ? '老师' : '管理员'} | {user.nickname || user.username}
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4" /> 退出
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login"><Button variant="ghost" size="sm">登录</Button></Link>
              <Link to="/register"><Button size="sm">注册</Button></Link>
            </>
          )}
        </div>

        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t-2 border-dashed border-[#d4c5a9] bg-[#fefcf8] p-4 space-y-3">
          <Link to="/" className="block text-sm" onClick={() => setMenuOpen(false)}>首页</Link>
          <Link to="/teachers" className="block text-sm" onClick={() => setMenuOpen(false)}>找老师</Link>
          <Link to="/smart-match" className="block text-sm text-[#b8860b] font-bold" onClick={() => setMenuOpen(false)}>
            <Sparkles className="w-3.5 h-3.5 inline" /> AI 智能匹配
          </Link>
          {user && (
            <>
              <Link to="/orders" className="block text-sm" onClick={() => setMenuOpen(false)}>我的订单</Link>
              {(user.role === 'parent' || user.role === 'admin') && (
                <Link to="/requirements" className="block text-sm" onClick={() => setMenuOpen(false)}>发布需求</Link>
              )}
              {(user.role === 'teacher' || user.role === 'admin') && (
                <Link to="/requirements" className="block text-sm" onClick={() => setMenuOpen(false)}>接单大厅</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin" className="block text-sm text-red-500" onClick={() => setMenuOpen(false)}>管理后台</Link>
              )}
            </>
          )}
          {user ? (
            <div className="pt-2 border-t border-dashed border-[#d4c5a9]">
              <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full justify-start">
                <LogOut className="w-4 h-4" /> 退出登录
              </Button>
            </div>
          ) : (
            <div className="flex gap-2 pt-2 border-t border-dashed border-[#d4c5a9]">
              <Link to="/login" className="flex-1" onClick={() => setMenuOpen(false)}>
                <Button variant="outline" className="w-full">登录</Button>
              </Link>
              <Link to="/register" className="flex-1" onClick={() => setMenuOpen(false)}>
                <Button className="w-full">注册</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}
