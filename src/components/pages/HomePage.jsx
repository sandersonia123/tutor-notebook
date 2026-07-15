import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, UserCheck, MessageSquare, ArrowRight, BookOpen, GraduationCap, ClipboardList, Sparkles, Brain, Target, School } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { teacherApi } from '@/lib/api'
import { formatPrice } from '@/lib/utils'

export default function HomePage() {
  const [teachers, setTeachers] = useState([])

  useEffect(() => {
    teacherApi.list({ limit: 4, sort: 'rating' }).then(res => {
      if (res.success) setTeachers(res.data || [])
    }).catch(() => {})
  }, [])

  const steps = [
    { icon: Search, title: '浏览老师', desc: '按学科、地区、价格筛选心仪的老师' },
    { icon: UserCheck, title: '预约下单', desc: '填写学生信息，自动计算课时费用' },
    { icon: MessageSquare, title: '开始上课', desc: '老师确认后双方可见联系方式，沟通上课' },
  ]

  return (
    <div>
      <section className="relative py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="inline-block mb-4">
            <span className="notebook-tag text-lg px-6 py-2">用心连接每一个家庭</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-handwriting text-[#8b4513] mb-6 leading-tight">家教笔记</h1>
          <p className="text-xl md:text-2xl text-[#9c9c9c] mb-4 font-handwriting">找到最适合孩子的家庭教师</p>
          <p className="text-base text-[#9c9c9c] mb-10 max-w-lg mx-auto">严格筛选老师资质 &middot; 透明价格体系 &middot; 课后评价保障</p>
          <div className="flex gap-4 justify-center">
            <Link to="/teachers"><Button size="lg" className="text-lg"><Search className="w-5 h-5" /> 查找老师</Button></Link>
            <Link to="/register?role=teacher"><Button variant="outline" size="lg" className="text-lg"><GraduationCap className="w-5 h-5" /> 成为老师</Button></Link>
          </div>
        </div>
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-[#b8860b]/20 hidden md:block" />
      </section>

      <section className="py-16 bg-[#fff3d6]/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-handwriting text-center text-[#8b4513] mb-12">三步找到好老师</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center binding-line">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#fefcf8] border-2 border-dashed border-[#d4c5a9] flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-[#b8860b]" />
                </div>
                <h3 className="text-lg font-handwriting text-[#8b4513] mb-2">{step.title}</h3>
                <p className="text-sm text-[#9c9c9c]">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/register"><Button><ClipboardList className="w-4 h-4" /> 立即注册</Button></Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-handwriting text-[#8b4513]">推荐老师</h2>
            <Link to="/teachers" className="text-sm text-[#b8860b] hover:underline flex items-center gap-1">
              查看全部 <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map(t => (
              <Link to={`/teachers/${t.id}`} key={t.id}>
                <Card className="h-full hover:shadow-notebook-hover transition-shadow cursor-pointer">
                  <CardContent className="text-center pt-6">
                    <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-[#fff3d6] border-2 border-dashed border-[#d4c5a9] flex items-center justify-center text-2xl">
                      {t.nickname ? t.nickname[0] : '师'}
                    </div>
                    <h3 className="font-handwriting text-lg text-[#8b4513] mb-1">{t.nickname || t.username}</h3>
                    <div className="flex items-center justify-center gap-2 mb-2">
                      {t.subjects && t.subjects.split(',').slice(0, 2).map((s, i) => (
                        <span key={i} className="notebook-tag text-xs">{s}</span>
                      ))}
                    </div>
                    <p className="text-sm text-[#9c9c9c]">{t.area || '全城'}</p>
                    <div className="flex items-center justify-center gap-4 mt-3 text-sm">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {t.rating || '5.0'}
                      </span>
                      <span className="text-[#b8860b] font-handwriting">{formatPrice(t.price_per_hour)}/时</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
            {teachers.length === 0 && (
              <div className="col-span-4 text-center py-12 text-[#9c9c9c]">暂无老师数据</div>
            )}
          </div>
        </div>
      </section>

      {/* AI 智能匹配 */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-8">
            <span className="notebook-tag text-base px-4 py-1"><Sparkles className="w-4 h-4 inline" /> 全新上线</span>
          </div>
          <h2 className="text-3xl font-handwriting text-center text-[#8b4513] mb-4">AI 智能双向精准匹配</h2>
          <p className="text-center text-sm text-gray-500 mb-10 max-w-2xl mx-auto">
            根据学生年级、学习短板、性格特征、预算区间，结合老师专业优势、授课风格、教学经验、学员评价，<br />
            多维度大数据算法自动匹配最优师资，实现千人千面精准对接
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: '学习画像分析', desc: '录入学生年级、学习态度、性格特征、薄弱知识点，AI 构建完整学习画像' },
              { icon: Target, title: '多维度智能匹配', desc: '7 大维度权重算法：学科匹配、预算范围、经验适配、性格适配、评分、区域、院校背景' },
              { icon: Sparkles, title: '最优师资推荐', desc: '按综合匹配度从高到低排序，可视化呈现匹配详情，让你选老师不再盲目' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[#fff3d6] border-2 border-dashed border-[#d4c5a9] flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-[#b8860b]" />
                </div>
                <h3 className="font-handwriting text-lg text-[#8b4513] mb-2">{item.title}</h3>
                <p className="text-sm text-[#9c9c9c] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/smart-match"><Button size="lg"><Sparkles className="w-4 h-4" /> 开始智能匹配</Button></Link>
          </div>
        </div>
      </section>

      {/* 校内院系分类 */}
      <section className="py-16 bg-[#fff3d6]/30">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-handwriting text-center text-[#8b4513] mb-4">校内院系分类检索</h2>
          <p className="text-center text-sm text-gray-500 mb-10 max-w-2xl mx-auto">
            按大学 → 院系 → 专业 → 年级逐级筛选，精准锁定目标院校目标专业的优秀学子，<br />
            实现"按院系找老师、按专业挑学霸"的透明化选择模式
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: School, title: '大学层级', desc: '覆盖清华、北大、厦大、北师等 10+ 所重点高校，持续扩展中' },
              { icon: BookOpen, title: '院系专业', desc: '数学系、物理学院、外文学院……精细分类到具体专业方向' },
              { icon: GraduationCap, title: '学历年级', desc: '本科、硕士、博士，精准匹配不同学业阶段的优秀师资' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full border-2 border-dashed border-[#d4c5a9] flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-[#b8860b]" />
                </div>
                <h3 className="font-handwriting text-lg text-[#8b4513] mb-2">{item.title}</h3>
                <p className="text-sm text-[#9c9c9c]">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/teachers"><Button variant="outline" size="lg"><GraduationCap className="w-4 h-4" /> 按院校找老师</Button></Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-handwriting text-center text-[#8b4513] mb-12">为什么选择我们</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: UserCheck, title: '资质审核', desc: '每位老师均经过身份与资质严格审核' },
              { icon: Star, title: '真实评价', desc: '课后评价体系保障教学质量' },
              { icon: ClipboardList, title: '需求发布', desc: '找不到合适老师？发布需求让老师来找你' },
            ].map((item, i) => (
              <div key={i} className="p-6">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full border-2 border-dashed border-[#d4c5a9] flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-[#b8860b]" />
                </div>
                <h3 className="font-handwriting text-lg text-[#8b4513] mb-2">{item.title}</h3>
                <p className="text-sm text-[#9c9c9c]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
