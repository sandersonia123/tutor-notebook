import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { teacherApi } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, Star, MapPin, BookOpen, GraduationCap, ChevronDown, ChevronRight } from 'lucide-react'
import { SUBJECTS, AREAS, formatPrice, UNIVERSITIES, getCollegesByUniversity, getMajorsByCollege } from '@/lib/utils'

export default function TeachersPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [teachers, setTeachers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showUnivPanel, setShowUnivPanel] = useState(false)
  const [filters, setFilters] = useState({
    keyword: searchParams.get('keyword') || '',
    subject: searchParams.get('subject') || '',
    area: searchParams.get('area') || '',
    university: searchParams.get('university') || '',
    college: searchParams.get('college') || '',
    major: searchParams.get('major') || '',
    min_price: searchParams.get('min_price') || '',
    max_price: searchParams.get('max_price') || '',
    sort: searchParams.get('sort') || 'rating',
  })

  const update = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    if (key === 'university') { newFilters.college = ''; newFilters.major = '' }
    if (key === 'college') newFilters.major = ''
    setFilters(newFilters)
  }

  useEffect(() => {
    setLoading(true)
    teacherApi.list(filters).then(res => {
      if (res.success) setTeachers(res.data)
      setLoading(false)
    })
  }, [filters])

  const handleSearch = () => {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => { if (v) params.set(k, v) })
    setSearchParams(params)
  }

  const colleges = filters.university ? getCollegesByUniversity(filters.university) : []
  const majors = filters.university && filters.college ? getMajorsByCollege(filters.university, filters.college) : []

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="font-handwriting text-3xl mb-2">找老师</h1>

      {/* 校内院系分类入口 */}
      <Button variant="outline" className="mb-4" onClick={() => setShowUnivPanel(!showUnivPanel)}>
        <GraduationCap className="w-4 h-4" />
        按大学院系筛选 {showUnivPanel ? <ChevronDown className="w-3 h-3" /> : <ChevronRight className="w-3 h-3" />}
      </Button>

      {/* 院校分类面板 */}
      {showUnivPanel && (
        <Card className="mb-4">
          <CardContent>
            <div className="flex flex-wrap gap-6">
              {UNIVERSITIES.map(univ => (
                <div key={univ.name} className="min-w-[160px]">
                  <button
                    className={`font-handwriting text-left text-sm font-bold mb-1 ${filters.university === univ.name ? 'text-[#b8860b]' : 'text-[#8b4513]'} hover:text-[#b8860b]`}
                    onClick={() => update('university', filters.university === univ.name ? '' : univ.name)}
                  >
                    {univ.name}
                  </button>
                  {filters.university === univ.name && (
                    <div className="pl-2 border-l-2 border-dashed border-[#d4c5a9] space-y-0.5">
                      <button className={`block text-xs ${!filters.college ? 'text-[#b8860b] font-bold' : 'text-gray-500'} hover:text-[#b8860b]`} onClick={() => update('college', '')}>
                        全部院系
                      </button>
                      {univ.colleges.map(col => (
                        <div key={col.name}>
                          <button
                            className={`block text-xs ${filters.college === col.name ? 'text-[#b8860b] font-bold' : 'text-gray-500'} hover:text-[#b8860b]`}
                            onClick={() => update('college', filters.college === col.name ? '' : col.name)}
                          >
                            {col.name}
                          </button>
                          {filters.college === col.name && (
                            <div className="pl-3 space-y-0.5 mt-0.5">
                              <button className={`block text-xs ${!filters.major ? 'text-[#b8860b] font-bold' : 'text-gray-400'} hover:text-[#b8860b]`} onClick={() => update('major', '')}>
                                全部专业
                              </button>
                              {col.majors.map(m => (
                                <button key={m} className={`block text-xs ${filters.major === m ? 'text-[#b8860b] font-bold' : 'text-gray-400'} hover:text-[#b8860b]`} onClick={() => update('major', filters.major === m ? '' : m)}>
                                  {m}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            {/* 已选标签 */}
            <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-dashed border-[#d4c5a9]">
              {filters.university && <span className="notebook-tag text-xs">{filters.university} {filters.college ? `› ${filters.college}` : ''} {filters.major ? `› ${filters.major}` : ''}</span>}
              <button className="text-xs text-red-400 hover:text-red-600" onClick={() => { setFilters(f => ({ ...f, university: '', college: '', major: '' })) }}>清除筛选</button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 搜索与筛选 */}
      <Card className="mb-6">
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input className="pl-9" placeholder="搜索老师、科目..." value={filters.keyword} onChange={e => update('keyword', e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSearch()} />
            </div>
            <Button variant="primary" onClick={handleSearch}><Search className="w-4 h-4" /> 搜索</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <select className="notebook-input text-sm" value={filters.subject} onChange={e => update('subject', e.target.value)}>
              <option value="">全部科目</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="notebook-input text-sm" value={filters.area} onChange={e => update('area', e.target.value)}>
              <option value="">全部区域</option>
              {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <Input className="w-24 text-sm" placeholder="最低价" value={filters.min_price} onChange={e => update('min_price', e.target.value)} />
            <Input className="w-24 text-sm" placeholder="最高价" value={filters.max_price} onChange={e => update('max_price', e.target.value)} />
            <select className="notebook-input text-sm" value={filters.sort} onChange={e => update('sort', e.target.value)}>
              <option value="rating">按评分</option>
              <option value="price_asc">价格从低</option>
              <option value="price_desc">价格从高</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* 老师列表 */}
      {loading ? (
        <div className="text-center py-12 text-gray-400">加载中...</div>
      ) : teachers.length === 0 ? (
        <div className="text-center py-12 text-gray-400">暂无匹配的老师</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teachers.map(t => (
            <Link key={t.id} to={`/teachers/${t.id}`} className="block">
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-[#b8860b] text-white flex items-center justify-center text-lg font-bold shrink-0">
                      {t.nickname?.[0]}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-handwriting text-lg truncate">{t.nickname}</h3>
                      <div className="flex items-center gap-1 text-sm text-yellow-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{t.rating}</span>
                      </div>
                    </div>
                    <div className="ml-auto text-right shrink-0">
                      <div className="text-[#b8860b] font-bold text-lg">{formatPrice(t.price_per_hour)}</div>
                      <div className="text-xs text-gray-400">/小时</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {t.subjects?.split(',').map(s => (
                      <span key={s} className="text-xs px-2 py-0.5 bg-[#fff3d6] text-[#8b4513] rounded">{s}</span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{t.area}</span>
                    {t.university && <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" />{t.university}</span>}
                    {t.major && <span>{t.major}</span>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
