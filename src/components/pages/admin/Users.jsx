import { useState, useEffect } from 'react'
import { adminApi } from '@/lib/api'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ToggleLeft, ToggleRight, Trash2 } from 'lucide-react'
import { formatDateTime } from '@/lib/utils'

const ROLE_LABELS = { admin: '管理员', parent: '家长', teacher: '老师' }
const ROLE_COLORS = { admin: 'bg-red-100 text-red-600', parent: 'bg-green-100 text-green-600', teacher: 'bg-blue-100 text-blue-600' }

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')

  const load = (kw) => {
    setLoading(true)
    adminApi.users(kw ? { keyword: kw } : {}).then(res => {
      if (res.success) setUsers(res.data)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [])

  const handleAction = async (id, action) => {
    await adminApi.userAction({ id, action })
    load(keyword)
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-6">用户管理</h1>

      <Card className="mb-6 p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input className="pl-9" placeholder="搜索用户名、昵称、手机号..." value={keyword} onChange={e => setKeyword(e.target.value)} onKeyDown={e => e.key === 'Enter' && load(keyword)} />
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
                <th className="pb-3 font-handwriting text-base">用户名</th>
                <th className="pb-3 font-handwriting text-base">昵称</th>
                <th className="pb-3 font-handwriting text-base">角色</th>
                <th className="pb-3 font-handwriting text-base">手机</th>
                <th className="pb-3 font-handwriting text-base">状态</th>
                <th className="pb-3 font-handwriting text-base">注册时间</th>
                <th className="pb-3 font-handwriting text-base">操作</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b border-dashed border-[#d4c5a9]">
                  <td className="py-3">{u.id}</td>
                  <td className="py-3">{u.username}</td>
                  <td className="py-3">{u.nickname || '-'}</td>
                  <td className="py-3"><span className={`text-xs px-2 py-0.5 rounded ${ROLE_COLORS[u.role] || ''}`}>{ROLE_LABELS[u.role] || u.role}</span></td>
                  <td className="py-3">{u.phone || '-'}</td>
                  <td className="py-3">
                    <span className={`text-xs px-2 py-0.5 rounded ${u.status === 'active' ? 'text-green-600 bg-green-50' : 'text-gray-500 bg-gray-100'}`}>
                      {u.status === 'active' ? '正常' : '禁用'}
                    </span>
                  </td>
                  <td className="py-3 text-xs text-gray-400">{formatDateTime(u.created_at)}</td>
                  <td className="py-3">
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleAction(u.id, u.status === 'active' ? 'disable' : 'enable')}>
                        {u.status === 'active' ? <ToggleRight className="w-4 h-4 text-gray-400" /> : <ToggleLeft className="w-4 h-4 text-green-500" />}
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => { if (confirm('确认删除？')) handleAction(u.id, 'delete') }}>
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </div>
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
