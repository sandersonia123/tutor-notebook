import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const SUBJECTS = [
  '语文', '数学', '英语', '物理', '化学', '生物',
  '历史', '地理', '政治', '奥数', '编程', '美术',
  '音乐', '书法', '围棋', '其他'
]

export const AREAS = [
  '海淀区', '朝阳区', '东城区', '西城区', '丰台区',
  '石景山区', '通州区', '大兴区', '昌平区', '顺义区',
  '房山区', '门头沟区', '平谷区', '怀柔区', '密云区', '延庆区'
]

export const TEACHER_TYPES = [
  { value: 'college', label: '大学生' },
  { value: 'institution', label: '机构专职教师' },
  { value: 'school', label: '学校在职教师' },
]

export const GRADES = [
  '学前', '一年级', '二年级', '三年级', '四年级',
  '五年级', '六年级', '初一', '初二', '初三',
  '高一', '高二', '高三'
]

export function formatPrice(price) {
  return `¥${Number(price).toFixed(0)}`
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`
}

export function formatDateTime(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`
}

export function getStatusLabel(status) {
  const map = {
    pending: '待确认',
    confirmed: '已确认',
    completed: '已完成',
    cancelled: '已取消',
  }
  return map[status] || status
}

export function getStatusColor(status) {
  const map = {
    pending: 'text-yellow-600 bg-yellow-50 border-yellow-300',
    confirmed: 'text-green-600 bg-green-50 border-green-300',
    completed: 'text-blue-600 bg-blue-50 border-blue-300',
    cancelled: 'text-gray-500 bg-gray-50 border-gray-300',
  }
  return map[status] || 'text-gray-500 bg-gray-50 border-gray-300'
}

// ====== 校内院系分类数据 ======
export const UNIVERSITIES = [
  {
    name: '厦门大学',
    colleges: [
      {
        name: '数学科学学院',
        majors: ['数学与应用数学', '信息与计算科学', '统计学'],
      },
      {
        name: '物理科学与技术学院',
        majors: ['物理学', '天文学'],
      },
      {
        name: '化学化工学院',
        majors: ['化学', '化学工程与工艺'],
      },
      {
        name: '外文学院',
        majors: ['英语', '日语', '法语', '翻译'],
      },
      {
        name: '人文学院',
        majors: ['汉语言文学', '历史学', '哲学'],
      },
      {
        name: '信息学院',
        majors: ['计算机科学与技术', '软件工程', '人工智能'],
      },
      {
        name: '艺术学院',
        majors: ['音乐学', '美术学', '设计学'],
      },
    ],
  },
  {
    name: '清华大学',
    colleges: [
      { name: '数学科学系', majors: ['数学与应用数学', '信息与计算科学'] },
      { name: '物理系', majors: ['物理学', '应用物理学'] },
      { name: '化学系', majors: ['化学', '化学生物学'] },
      { name: '外国语言文学系', majors: ['英语', '日语'] },
      { name: '计算机科学与技术系', majors: ['计算机科学与技术'] },
    ],
  },
  {
    name: '北京大学',
    colleges: [
      { name: '数学科学学院', majors: ['数学与应用数学', '信息与计算科学'] },
      { name: '物理学院', majors: ['物理学', '大气科学'] },
      { name: '化学与分子工程学院', majors: ['化学', '应用化学'] },
      { name: '外国语学院', majors: ['英语', '法语', '德语'] },
      { name: '历史学系', majors: ['历史学', '世界史'] },
    ],
  },
  {
    name: '北京师范大学',
    colleges: [
      { name: '数学科学学院', majors: ['数学与应用数学', '统计学'] },
      { name: '物理学系', majors: ['物理学'] },
      { name: '化学学院', majors: ['化学'] },
      { name: '外国语言文学学院', majors: ['英语', '俄语'] },
      { name: '艺术与传媒学院', majors: ['音乐学', '美术学', '书法学'] },
    ],
  },
  {
    name: '北京外国语大学',
    colleges: [
      { name: '英语学院', majors: ['英语', '翻译', '商务英语'] },
      { name: '国际商学院', majors: ['国际经济与贸易', '金融学'] },
    ],
  },
  {
    name: '中央音乐学院',
    colleges: [
      { name: '民乐系', majors: ['古筝', '二胡', '琵琶'] },
      { name: '钢琴系', majors: ['钢琴', '手风琴'] },
    ],
  },
  {
    name: '中国美术学院',
    colleges: [
      { name: '中国画与书法艺术学院', majors: ['书法学', '中国画'] },
      { name: '绘画艺术学院', majors: ['油画', '版画'] },
    ],
  },
  {
    name: '北京理工大学',
    colleges: [
      { name: '物理学院', majors: ['物理学', '应用物理学'] },
      { name: '计算机学院', majors: ['计算机科学与技术'] },
    ],
  },
  {
    name: '华中科技大学',
    colleges: [
      { name: '计算机科学与技术学院', majors: ['计算机科学与技术', '软件工程'] },
      { name: '数学与统计学院', majors: ['数学与应用数学', '统计学'] },
    ],
  },
  {
    name: '北京航空航天大学',
    colleges: [
      { name: '计算机学院', majors: ['计算机科学与技术'] },
      { name: '数学科学学院', majors: ['数学与应用数学'] },
    ],
  },
]

// 获取所有大学名称列表
export function getUniversityNames() {
  return UNIVERSITIES.map(u => u.name)
}

// 根据大学获取院系列表
export function getCollegesByUniversity(univName) {
  const univ = UNIVERSITIES.find(u => u.name === univName)
  return univ ? univ.colleges.map(c => c.name) : []
}

// 根据大学和院系获取专业列表
export function getMajorsByCollege(univName, collegeName) {
  const univ = UNIVERSITIES.find(u => u.name === univName)
  if (!univ) return []
  const college = univ.colleges.find(c => c.name === collegeName)
  return college ? college.majors : []
}
