import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-[#d4c5a9] mt-16 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 text-lg font-handwriting text-[#8b4513] mb-3">
              <BookOpen className="w-5 h-5" />
              <span>家教笔记</span>
            </div>
            <p className="text-sm text-[#9c9c9c] leading-relaxed">
              连接优秀老师与求知家庭，让每一份教育都值得被记录。
            </p>
          </div>
          <div>
            <h4 className="font-handwriting text-base text-[#8b4513] mb-3">快速链接</h4>
            <ul className="space-y-2 text-sm text-[#9c9c9c]">
              <li><a href="/teachers" className="hover:text-[#b8860b]">找老师</a></li>
              <li><a href="/register" className="hover:text-[#b8860b]">成为老师</a></li>
              <li><a href="/register" className="hover:text-[#b8860b]">家长注册</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-handwriting text-base text-[#8b4513] mb-3">联系我们</h4>
            <ul className="space-y-2 text-sm text-[#9c9c9c]">
              <li>客服邮箱：service@tutornote.com</li>
              <li>工作时间：周一至周日 9:00-21:00</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-[#9c9c9c] mt-8 pt-4 border-t border-dashed border-[#d4c5a9]">
          &copy; 2026 家教笔记 &middot; 手写笔记风格家教服务平台
        </div>
      </div>
    </footer>
  )
}
