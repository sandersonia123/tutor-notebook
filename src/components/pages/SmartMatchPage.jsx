import { useState } from 'react'
import { Link } from 'react-router-dom'
import { matchingApi } from '@/lib/api'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { SUBJECTS, AREAS, GRADES, TEACHER_TYPES, formatPrice } from '@/lib/utils'
import { Sparkles, Star, MapPin, BookOpen, GraduationCap, Target, Loader2, ChevronRight, User, Brain, Clock, DollarSign } from 'lucide-react'

const PERSONALITY_TYPES = [
  { value: '内向腼腆', label: '内向腼腆', desc: '需要耐心引导' },
  { value: '活泼好动', label: '活泼好动', desc: '需要有趣课堂' },
  { value: '勤奋踏实', label: '勤奋踏实', desc: '需要系统规划' },
  { value: '聪明但粗心', label: '聪明但粗心', desc: '需要严谨训练' },
]

const WEAK_POINTS = [
  '基础概念薄弱', '解题思路不清', '粗心大意', '缺乏学习兴趣',
  '应试技巧不足', '知识点记不住', '做题速度慢', '畏难情绪严重',
]

export default function SmartMatchPage() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    subjects: '',
    grade: '',
    area: '',
    budget_max: '',
    preference: '',
    weak_points: [],
    personality: '',
    attitude: '',
  })
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const toggleWeakPoint = (wp) => {
    setForm(f => ({
      ...f,
      weak_points: f.weak_points.includes(wp) ? f.weak_points.filter(x => x !== wp) : [...f.weak_points, wp],
    }))
  }

  const handleMatch = async () => {
    if (!form.subjects) { setError('请选择科目'); return }
    if (!form.grade) { setError('请选择年级'); return }
    if (!form.budget_max) { setError('请输入预算上限'); return }
    setError('')
    setLoading(true)
    try {
      const res = await matchingApi.match(form)
      if (res.success) {
        setResults(res.data)
        setStep(3)
      }
    } catch (err) {
      setError('匹配失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score) => {
    if (score >= 85) return 'text-green-600'
    if (score >= 70) return 'text-blue-600'
    if (score >= 55) return 'text-yellow-600'
    return 'text-gray-500'
  }

  const getScoreRing = (score) => {
    const r = 36; const circ = 2 * Math.PI * r; const offset = circ - (score / 100) * circ
    return { circ, offset }
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-[#fff3d6] border border-dashed border-[#d4c5a9] rounded-full px-4 py-1 mb-3">
          <Sparkles className="w-4 h-4 text-[#b8860b]" />
          <span className="text-sm font-handwriting text-[#8b4513]">AI 大数据智能匹配</span>
        </div>
        <h1 className="font-handwriting text-3xl text-[#8b4513] mb-2">填写学生档案 · 智能推荐最优师资</h1>
        <p className="text-sm text-gray-500">从性格、学习短板、预算等多维度精准匹配</p>
      </div>

      {/* 进度条 */}
      <div className="flex items-center justify-center gap-1 mb-8">
        {['基础需求', '学习画像', '匹配偏好'].map((label, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className={`text-xs px-3 py-1 rounded-full border ${step === i ? 'bg-[#b8860b] text-white border-[#b8860b]' : step > i ? 'bg-green-100 text-green-700 border-green-300' : 'bg-white text-gray-400 border-gray-300'}`}>
              {step > i ? '✓' : i + 1} {label}
            </div>
            {i < 2 && <ChevronRight className="w-4 h-4 text-gray-300" />}
          </div>
        ))}
      </div>

      {error && <div className="text-sm text-red-500 bg-red-50 border border-red-200 rounded p-3 mb-4 text-center">{error}</div>}

      {/* Step 0: 基础需求 */}
      {step === 0 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader><CardTitle className="flex items-center gap-2"><Target className="w-5 h-5" /> 基础信息</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">需要辅导的科目 *</label>
              <div className="flex flex-wrap gap-2">
                {SUBJECTS.map(s => (
                  <button key={s} onClick={() => setForm(f => ({ ...f, subjects: f.subjects === s ? '' : s }))}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${form.subjects === s ? 'bg-[#b8860b] text-white border-[#b8860b]' : 'bg-white text-gray-600 border-gray-300 hover:border-[#b8860b]'}`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">学生年级 *</label>
                <select className="notebook-input text-sm" value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}>
                  <option value="">选择年级</option>
                  {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">所在区域</label>
                <select className="notebook-input text-sm" value={form.area} onChange={e => setForm(f => ({ ...f, area: e.target.value }))}>
                  <option value="">选择区域</option>
                  {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">预算上限（元/小时）</label>
              <Input type="number" placeholder="如 200" value={form.budget_max} onChange={e => setForm(f => ({ ...f, budget_max: e.target.value }))} />
            </div>
            <Button className="w-full" onClick={() => setStep(1)}>下一步：学习画像 <ChevronRight className="w-4 h-4" /></Button>
          </CardContent>
        </Card>
      )}

      {/* Step 1: 学习画像 */}
      {step === 1 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader><CardTitle className="flex items-center gap-2"><Brain className="w-5 h-5" /> 学习画像</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">学习短板（可多选）</label>
              <div className="flex flex-wrap gap-2">
                {WEAK_POINTS.map(wp => (
                  <button key={wp} onClick={() => toggleWeakPoint(wp)}
                    className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${form.weak_points.includes(wp) ? 'bg-[#b8860b] text-white border-[#b8860b]' : 'bg-white text-gray-600 border-gray-300 hover:border-[#b8860b]'}`}>
                    {wp}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">学生性格特征</label>
              <div className="grid grid-cols-2 gap-2">
                {PERSONALITY_TYPES.map(pt => (
                  <button key={pt.value} onClick={() => setForm(f => ({ ...f, personality: pt.value }))}
                    className={`text-left p-3 rounded border transition-colors ${form.personality === pt.value ? 'bg-[#fff3d6] border-[#b8860b]' : 'bg-white border-gray-200 hover:border-[#b8860b]'}`}>
                    <div className="text-sm font-medium">{pt.label}</div>
                    <div className="text-xs text-gray-400">{pt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-2 block">学习态度</label>
              <div className="flex gap-3">
                {['非常主动', '需要督促', '缺乏动力'].map(a => (
                  <button key={a} onClick={() => setForm(f => ({ ...f, attitude: a }))}
                    className={`flex-1 text-sm p-3 rounded border text-center transition-colors ${form.attitude === a ? 'bg-[#fff3d6] border-[#b8860b]' : 'bg-white border-gray-200 hover:border-[#b8860b]'}`}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(0)}>上一步</Button>
              <Button className="flex-1" onClick={() => setStep(2)}>下一步：匹配偏好 <ChevronRight className="w-4 h-4" /></Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: 匹配偏好 */}
      {step === 2 && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader><CardTitle className="flex items-center gap-2"><User className="w-5 h-5" /> 老师偏好</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 mb-2 block">期望老师类型</label>
              <div className="flex gap-3">
                {TEACHER_TYPES.map(t => (
                  <button key={t.value} onClick={() => setForm(f => ({ ...f, preference: t.value }))}
                    className={`flex-1 text-sm p-3 rounded border text-center transition-colors ${form.preference === t.value ? 'bg-[#fff3d6] border-[#b8860b]' : 'bg-white border-gray-200 hover:border-[#b8860b]'}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-[#fff3d6]/50 p-4 rounded border border-dashed border-[#d4c5a9]">
              <h4 className="text-sm font-handwriting text-[#8b4513] mb-2">AI 匹配说明</h4>
              <ul className="text-xs text-gray-500 space-y-1">
                <li>• 根据学科匹配度、预算范围、教学风格偏好综合评分</li>
                <li>• 结合老师院校背景、学员评分、教学经验多维评估</li>
                <li>• 按性格特征推荐适配的授课风格（如内向学生配耐心型老师）</li>
                <li>• 自动按综合匹配度从高到低排序，推荐最优师资</li>
              </ul>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>上一步</Button>
              <Button className="flex-1" onClick={handleMatch} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {loading ? 'AI 匹配中...' : '开始智能匹配'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: 匹配结果 */}
      {step === 3 && results && (
        <div>
          <div className="text-center mb-6">
            <Sparkles className="w-8 h-8 text-[#b8860b] mx-auto mb-2" />
            <h2 className="font-handwriting text-2xl text-[#8b4513]">匹配完成！以下是为您推荐的最佳师资</h2>
            <p className="text-sm text-gray-500">基于 {results.length} 位老师数据，按综合匹配度排序</p>
            <div className="flex gap-2 justify-center mt-3">
              <Button variant="outline" size="sm" onClick={() => { setStep(0); setResults(null); setForm({ subjects: '', grade: '', area: '', budget_max: '', preference: '', weak_points: [], personality: '', attitude: '' }) }}>
                重新匹配
              </Button>
              <Link to="/teachers"><Button variant="ghost" size="sm">浏览全部老师</Button></Link>
            </div>
          </div>

          <div className="space-y-4">
            {results.map((r, idx) => {
              const { circ, offset } = getScoreRing(r.score)
              return (
                <Card key={r.teacher.id} className="hover:shadow-lg transition-shadow">
                  <CardContent>
                    <div className="flex items-start gap-4 flex-wrap">
                      {/* 匹配度环形图 */}
                      <div className="relative w-20 h-20 shrink-0">
                        <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                          <circle cx="40" cy="40" r="36" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                          <circle cx="40" cy="40" r="36" fill="none" stroke={r.score >= 85 ? '#16a34a' : r.score >= 70 ? '#2563eb' : r.score >= 55 ? '#ca8a04' : '#6b7280'} strokeWidth="4" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className={`text-lg font-bold ${getScoreColor(r.score)}`}>{r.score}%</span>
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-handwriting text-lg text-[#8b4513]">{r.teacher.nickname}</span>
                          <span className="notebook-tag text-xs">{r.teacher.teaching_style || '综合型'}</span>
                          <span className="text-xs text-gray-400">第{idx + 1}推荐</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-1">
                          {r.teacher.subjects?.split(',').map(s => <span key={s} className="text-xs px-1.5 py-0.5 bg-[#fff3d6] text-[#8b4513] rounded">{s}</span>)}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3" />{r.teacher.university || ''}</span>
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{r.teacher.area}</span>
                          <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-500 fill-current" />{r.teacher.rating}</span>
                          <span className="text-[#b8860b] font-bold">{formatPrice(r.teacher.price_per_hour)}/时</span>
                        </div>
                      </div>

                      <Link to={`/teachers/${r.teacher.id}`}>
                        <Button size="sm">查看详情</Button>
                      </Link>
                    </div>
                    {/* 匹配详情 */}
                    {r.details && (
                      <div className="mt-3 pt-3 border-t border-dashed border-[#d4c5a9]">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                          {r.details.map((d, i) => (
                            <div key={i} className="text-center">
                              <div className="text-xs text-gray-400">{d.item}</div>
                              <div className="flex items-center justify-center gap-1 mt-0.5">
                                <div className="h-1.5 bg-gray-200 rounded-full w-12 overflow-hidden">
                                  <div className={`h-full rounded-full ${d.score / d.max >= 0.8 ? 'bg-green-500' : d.score / d.max >= 0.5 ? 'bg-yellow-500' : 'bg-red-400'}`} style={{ width: `${(d.score / d.max) * 100}%` }} />
                                </div>
                                <span className="text-xs font-medium">{Math.round((d.score / d.max) * 100)}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-6">
            <Button variant="outline" onClick={() => { setStep(0); setResults(null); setForm({ subjects: '', grade: '', area: '', budget_max: '', preference: '', weak_points: [], personality: '', attitude: '' }) }}>
              重新填写，再次匹配
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
