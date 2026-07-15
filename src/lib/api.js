/**
 * 前端模拟 API 层
 * 
 * 纯前端实现，使用 localStorage 存储数据，无需后端。
 * 如需接入真实后端，替换此文件中的实现即可。
 */

// ====== 种子数据版本号（修改数据时递增以触发刷新）=======
const SEED_VERSION = 2

// ====== 初始化种子数据 ======
const seedData = () => {
  const cached = localStorage.getItem('tutor_data')
  const version = localStorage.getItem('tutor_data_version')
  if (cached && version && parseInt(version) >= SEED_VERSION) return JSON.parse(cached)

  const store = {
    users: [
      { id: 1, username: 'admin', password: 'admin123', nickname: '管理员', role: 'admin', phone: '13800000000', status: 'active', created_at: '2026-01-01T00:00:00' },
      { id: 2, username: 'parent1', password: '123456', nickname: '张家长', role: 'parent', phone: '13800000001', status: 'active', created_at: '2026-01-02T00:00:00' },
      { id: 3, username: 'parent2', password: '123456', nickname: '李家长', role: 'parent', phone: '13800000002', status: 'active', created_at: '2026-01-03T00:00:00' },
      { id: 4, username: 'teacher1', password: '123456', nickname: '王老师', role: 'teacher', phone: '13800000003', status: 'active', created_at: '2026-01-04T00:00:00' },
      { id: 5, username: 'teacher2', password: '123456', nickname: '赵老师', role: 'teacher', phone: '13800000004', status: 'active', created_at: '2026-01-05T00:00:00' },
      { id: 6, username: 'teacher3', password: '123456', nickname: '孙老师', role: 'teacher', phone: '13800000005', status: 'active', created_at: '2026-01-06T00:00:00' },
    ],
    nextUserId: 7,
    teachers: [
      { id: 1, user_id: 4, nickname: '王建国', subjects: '数学,物理', area: '海淀区', price_per_hour: 200,
        university: '清华大学', college: '数学科学系', major: '数学与应用数学', grade: '硕士毕业',
        teaching_style: '严谨逻辑型', teaching_exp: 5, personality: '耐心细致',
        introduction: '清华本硕连读，5年一线教学经验。善于用生活化的例子讲解抽象的数理概念，让复杂问题简单化。曾辅导23名学生考入北京市重点高中。教学风格严谨而不失幽默，注重培养学生的逻辑思维能力和解题策略。课堂上经常用生活中的现象引入数学概念，比如用外卖配送讲最短路径问题，用篮球抛物线讲二次函数，孩子听了恍然大悟："原来数学就在身边！"',
        qualifications: '🎓 教育背景\n清华大学·数学与应用数学 本科（2016-2020，GPA 3.8/4.0）\n清华大学·物理学 硕士（2020-2022）\n\n📜 资格证书\n高级中学教师资格证（数学）\n国家奥数二级教练员\n普通话一级乙等\n\n🏆 教学成果\n5年家教/机构教学经验\n累计授课3000+小时\n辅导23名学生考入人大附中、清华附中等重点高中\n所带学生数学平均提分25分\n\n💡 教学特色\n"数理融合教学法"——将数学与物理打通讲解\n每节课配备定制化练习题\n课后48小时内反馈学习报告',
        status: 'approved', rating: 4.8, order_count: 23, created_at: '2026-01-04T00:00:00' },
      { id: 2, user_id: 5, nickname: '赵思涵', subjects: '英语,语文', area: '朝阳区', price_per_hour: 150,
        university: '北京外国语大学', college: '英语学院', major: '翻译', grade: '本科毕业',
        teaching_style: '活泼互动型', teaching_exp: 3, personality: '亲和力强',
        introduction: '北外英语专业八级（优秀），3年K12英语教学经验。独创"沉浸式情景教学法"，让孩子在真实语境中自然习得语言。擅长英语启蒙、小升初冲刺、中考提分。课堂氛围活跃，善于用英文电影片段、新闻、歌曲作为教学素材，让学生告别"哑巴英语"。对学生耐心细致，善于发现每个孩子的闪光点，被学生亲切地称为"思涵姐姐"。',
        qualifications: '🎓 教育背景\n北京外国语大学·英语语言文学 本科（2018-2022，专业排名前10%）\n\n📜 资格证书\n英语专业八级（优秀）\nTESOL国际英语教师资格证书\n高中英语教师资格证\n剑桥TKT教学能力认证（Band 4）\n普通话一级乙等\n\n🏆 教学成果\n3年K12教学经验，累计授课1800+小时\n小升初学员英语平均分95+\n中考学员提分率100%，平均提分28分\n\n💡 教学特色\n"沉浸式情景教学法"——全英文授课+生活化场景\n每周一次英文原版阅读课\n个性化学习计划+阶段测评',
        status: 'approved', rating: 4.9, order_count: 15, created_at: '2026-01-05T00:00:00' },
      { id: 3, user_id: 6, nickname: '孙明辉', subjects: '数学,奥数', area: '东城区', price_per_hour: 180,
        university: '北京师范大学', college: '数学科学学院', major: '数学与应用数学', grade: '硕士毕业',
        teaching_style: '系统规划型', teaching_exp: 10, personality: '沉稳负责',
        introduction: '北师大硕士毕业，10年教龄的"老教师"。专注中小学数学思维训练和奥数竞赛辅导，所带学生中有31人在各类数学竞赛中获奖。善于因材施教，对基础薄弱的学生耐心引导，对学有余力的学生拓展拔高。被家长称为"数学提分能手"，多名学生在他的辅导下从班级倒数冲进前十。',
        qualifications: '🎓 教育背景\n北京师范大学·数学与应用数学 本科（2009-2013）\n北京师范大学·学科教学（数学）硕士（2013-2016）\n\n📜 资格证书\n高级中学教师资格证（数学）\n中国数学奥林匹克一级教练员\n"华罗庚金杯"优秀辅导员\n\n🏆 教学成果\n10年中小学数学教学经验\n累计辅导学生500+\n所带学生奥数获奖31人次（其中国家级奖项8人）\n中考数学满分学员12人\n小升初名校录取率85%\n\n💡 教学特色\n"阶梯式教学法"——从基础到竞赛分层教学\n每周一次"数学思维训练营"\n错题本+专项突破双管齐下',
        status: 'approved', rating: 4.7, order_count: 31, created_at: '2026-01-06T00:00:00' },
      { id: 4, user_id: 0, nickname: '陈雨桐', subjects: '化学,生物', area: '西城区', price_per_hour: 220,
        university: '厦门大学', college: '化学化工学院', major: '化学', grade: '博士毕业',
        teaching_style: '启发探究型', teaching_exp: 6, personality: '思维活跃',
        introduction: '厦大→中科院化学博士，6年理科辅导经验。擅长将抽象的化学、生物知识与生活现象结合——用"煮鸡蛋"讲蛋白质变性，用"发面"讲发酵原理，让孩子在恍然大悟中记住知识点。辅导过多名国际学校学生，熟悉AP Chemistry、A-Level Chemistry课程体系。教学风格严谨细致，重视实验思维和科学素养的培养。',
        qualifications: '🎓 教育背景\n厦门大学·化学 本科（2012-2016，GPA 3.9/4.0）\n中国科学院大学·化学 博士（2016-2021）\n\n📜 资格证书\n高级中学教师资格证（化学）\nSCI论文6篇（一作3篇，总影响因子28.5）\n国家奖学金获得者\n\n🏆 教学成果\n6年家教/国际课程辅导经验\n辅导学生AP化学5分率90%\n国内中高考化学提分率100%\n多名学生考入清北复交\n\n💡 教学特色\n"生活化学教学法"——用生活现象讲解化学原理\n每节课配实验视频或动手小实验\n定期模拟考+试卷精讲',
        status: 'approved', rating: 4.9, order_count: 18, created_at: '2026-01-07T00:00:00' },
      { id: 5, user_id: 0, nickname: '刘美琪', subjects: '英语', area: '通州区', price_per_hour: 130,
        university: '厦门大学', college: '外文学院', major: '英语', grade: '本科毕业',
        teaching_style: '活泼互动型', teaching_exp: 3, personality: '温柔耐心',
        introduction: '厦大英语专业毕业，专业八级，3年公立小学一线教学经验。特别擅长零基础英语启蒙和"学困生"转化，曾帮助多名英语不及格的学生在期末考试中提升30+分。课堂氛围轻松活泼，善于用游戏、歌曲、绘本、角色扮演等方式激发孩子的英语学习兴趣。被学生们评为"最有趣的英语老师"。',
        qualifications: '🎓 教育背景\n厦门大学·英语 本科（2019-2023，优秀毕业生）\n\n📜 资格证书\n英语专业八级\n高中英语教师资格证\n国家三级心理咨询师\n家庭教育指导师（高级）\n\n🏆 教学成果\n3年公立小学英语教学经验\n"区级优秀青年教师"称号\n所带班级英语平均分年级第一\n辅导"学困生"成功转化率90%\n英语绘本教学示范课一等奖\n\n💡 教学特色\n"游戏化英语教学"——在玩中学，在学中玩\nTPR全身反应教学法\n每节课配套英文儿歌/绘本/手工',
        status: 'approved', rating: 4.6, order_count: 9, created_at: '2026-01-08T00:00:00' },
      { id: 6, user_id: 0, nickname: '周子轩', subjects: '数学,编程,物理', area: '海淀区', price_per_hour: 250,
        university: '北京航空航天大学', college: '计算机学院', major: '计算机科学与技术', grade: '硕士在读',
        teaching_style: '思维拓展型', teaching_exp: 3, personality: '风趣幽默',
        introduction: '北航计算机硕士在读，ACM-ICPC亚洲区域赛金牌得主，NOI银牌获得者。擅长用编程思维解构数学问题，独创"算法思维教学法"——把数学题当作算法来分析和优化，培养学生的结构化思维能力。开设的Python编程启蒙课（Scratch→Python→算法）和数学思维课深受海淀家长欢迎。适合希望拓展竞赛思维或学习编程的初高中学生。',
        qualifications: '🎓 教育背景\n北京航空航天大学·计算机科学与技术 硕士（2023-2026，在读）\n华中科技大学·计算机科学 本科（2019-2023，GPA 3.9/4.0）\n\n📜 资格证书\n高级中学教师资格证（信息技术）\nACM-ICPC亚洲区域赛金牌\n全国青少年信息学奥林匹克竞赛（NOI）银牌\nCCF CSP认证330分（全国前1%）\n\n🏆 教学成果\n3年竞赛辅导经验\n辅导学生NOIP一等奖5人\nPython编程课学员100+\n学员在北京市中小学生编程比赛中获奖12人次\n\n💡 教学特色\n"算法思维教学法"——用编程思维学数学\n项目式学习——每期完成一个编程项目\nCode Review+逐行代码点评',
        status: 'approved', rating: 5.0, order_count: 0, created_at: '2026-01-09T00:00:00' },
      { id: 7, user_id: 0, nickname: '张雅琴', subjects: '古筝,音乐素养', area: '朝阳区', price_per_hour: 200,
        university: '中央音乐学院', college: '民乐系', major: '古筝', grade: '硕士毕业',
        teaching_style: '艺术熏陶型', teaching_exp: 8, personality: '温婉优雅',
        introduction: '中央音乐学院硕士，古筝专业十级（最高级）。自幼习筝18年，师从著名古筝演奏家。从事古筝教学8年，培养的学生多次在"全国古筝大赛""敦煌杯""国际古筝比赛"等赛事中获奖。教学注重基本功训练与音乐表现力的结合，坚持"每个孩子都能弹好古筝"的理念，让孩子在掌握技艺的同时感受中国传统音乐之美。',
        qualifications: '🎓 教育背景\n中央音乐学院·古筝演奏 硕士\n中国音乐学院·音乐教育 本科（专业第一）\n\n📜 资格证书\n古筝专业十级（最高级别）\n中国民族管弦乐学会会员\n中央音乐学院认证古筝高级教师\n\n🏆 教学成果\n8年古筝教学经验，累计学员200+\n所带学生考级通过率100%\n学员在"敦煌杯"全国古筝大赛获奖8人次\n多名学员考入音乐学院附中\n\n💡 教学特色\n"四步教学法"——指法→曲目→表现力→舞台实践\n每年举办学员汇报音乐会\n可辅导中央音乐学院/中国音乐学院考级',
        status: 'approved', rating: 4.9, order_count: 42, created_at: '2026-01-10T00:00:00' },
      { id: 8, user_id: 0, nickname: '李昊然', subjects: '物理,数学', area: '丰台区', price_per_hour: 160,
        university: '北京理工大学', college: '物理学院', major: '物理学', grade: '硕士毕业',
        teaching_style: '系统规划型', teaching_exp: 6, personality: '严谨认真',
        introduction: '北京理工大学物理学硕士，高考物理满分。6年教龄，专注初高中物理辅导，尤其擅长帮"物理困难户"从不及格提到80+。独创"物理模型教学法"，将高中物理归纳为42个核心模型（如"传送带模型""板块模型""电磁感应单杆模型"等），让学生看到题目就知道用什么模型，举一反三。每年所带初三学生物理中考平均分92分。',
        qualifications: '🎓 教育背景\n北京理工大学·物理学 硕士\n师范院校·物理系 本科（专业第一）\n\n📜 资格证书\n高级中学教师资格证（物理）\n国家三级心理咨询师\n\n🏆 教学成果\n6年物理教学经验，累计辅导学生200+\n中考物理平均分92分（满分100）\n高考物理学员平均提分35分\n多名学员考入北理工、北航等985高校\n\n💡 教学特色\n"42物理模型教学法"——模型化解题思维\n"阶梯式难度"——从基础题到压轴题循序渐进\n每节课后配套视频讲解（可反复观看）',
        status: 'approved', rating: 4.7, order_count: 56, created_at: '2026-01-11T00:00:00' },
      { id: 9, user_id: 0, nickname: '吴思远', subjects: '书法,国画', area: '东城区', price_per_hour: 180,
        university: '中国美术学院', college: '中国画与书法艺术学院', major: '书法学', grade: '本科毕业',
        teaching_style: '艺术熏陶型', teaching_exp: 12, personality: '儒雅随和',
        introduction: '中国美术学院书法篆刻专业本科，中国书法家协会会员（最年轻会员之一）。自幼习书20年，师从著名书法家。教学强调"心正则笔正"，从执笔姿势、用笔方法到章法布局系统教学。软笔书法（楷书/行书/隶书/篆书）和硬笔书法均可教授。辅导学生在各类书法比赛中获奖30余次。被家长称为"最有书卷气的老师"。',
        qualifications: '🎓 教育背景\n中国美术学院·书法篆刻 本科（专业前5%）\n\n📜 资格证书\n中国书法家协会会员\n全国书法篆刻展入展3次\n西泠印社篆刻艺术展获奖\n高级中学教师资格证（美术）\n\n🏆 教学成果\n12年书法教学经验\n学生获奖30余次（国家级奖项5人）\n多名学员通过书法特长生考入重点中学\n成人书法班学员在各类展览中入展\n\n💡 教学特色\n"五体渐进教学法"——楷→行→隶→篆→草\n历史文化融入教学（每节课讲一个书法故事）\n可线上线下授课，提供全套练习材料',
        status: 'approved', rating: 5.0, order_count: 37, created_at: '2026-01-12T00:00:00' },
      { id: 10, user_id: 0, nickname: '郑晓东', subjects: '英语,历史,地理', area: '海淀区', price_per_hour: 175,
        university: '北京大学', college: '历史学系', major: '历史学', grade: '硕士毕业',
        teaching_style: '启发探究型', teaching_exp: 5, personality: '博学风趣',
        introduction: '北大历史系本硕，文综全能型老师。英语雅思7.5分，可全英文授课世界史。教学方式独特，善于用故事串联知识点——把历史讲成连续剧，让地理变成旅行攻略，让文科学习不再枯燥。独创"时空轴学习法"，帮助学生在宏观历史框架中理解事件脉络，建立系统的文科知识体系。',
        qualifications: '🎓 教育背景\n北京大学·历史学 硕士（中国近现代史方向）\n北京大学·世界史 本科\n\n📜 资格证书\n雅思7.5分（阅读8.5）\n高中教师资格证（历史）\nCATTI三级笔译\n\n🏆 教学成果\n5年文综辅导经验\n发表史学论文3篇（CSSCI来源期刊）\n辅导学生文综平均提分45分\n多名学生考入北大、人大等名校\n\n💡 教学特色\n"时空轴学习法"——建立系统化文科知识框架\n"故事化教学"——用叙事串联知识点\n全英文授课世界史（可选）\n每节课配套思维导图笔记',
        status: 'approved', rating: 4.8, order_count: 20, created_at: '2026-01-13T00:00:00' },
    ],
    nextTeacherId: 11,
    orders: [
      { id: 1, teacher_id: 1, parent_id: 2, student_name: '李明', student_grade: '五年级', student_gender: 'male', address: '海淀区中关村大街1号', expected_time: '周一至周五晚7点', weekly_times: 2, hours_per_time: 2, total_hours: 20, total_price: 4000, expected_teacher_type: '', notes: '孩子数学基础薄弱，希望老师耐心一些', phone: '13800000001', status: 'completed', created_at: '2026-03-01T10:00:00' },
      { id: 2, teacher_id: 2, parent_id: 3, student_name: '王雨涵', student_grade: '初二', student_gender: 'female', address: '朝阳区建国路88号', expected_time: '周六日下午2点', weekly_times: 2, hours_per_time: 2, total_hours: 16, total_price: 2400, expected_teacher_type: '', notes: '主要是英语阅读和写作需要加强', phone: '13800000002', status: 'confirmed', created_at: '2026-06-15T14:30:00' },
      { id: 3, teacher_id: 8, parent_id: 2, student_name: '李明', student_grade: '初三', student_gender: 'male', address: '丰台区万柳园小区', expected_time: '周日上午9-12点', weekly_times: 1, hours_per_time: 3, total_hours: 12, total_price: 1920, expected_teacher_type: 'institution', notes: '中考冲刺，需要刷真题', phone: '13800000001', status: 'completed', created_at: '2026-05-10T09:00:00' },
      { id: 4, teacher_id: 7, parent_id: 3, student_name: '王雨萱', student_grade: '三年级', student_gender: 'female', address: '朝阳区望京SOHO', expected_time: '周三晚6点', weekly_times: 1, hours_per_time: 1, total_hours: 10, total_price: 2000, expected_teacher_type: '', notes: '零基础学古筝', phone: '13800000002', status: 'completed', created_at: '2026-04-20T16:00:00' },
    ],
    nextOrderId: 5,
    reviews: [
      { id: 1, order_id: 1, teacher_id: 1, parent_id: 2, rating: 5, content: '王老师非常专业！孩子以前数学一直70多分，跟了王老师一个学期，期末考试考了93分。老师很有耐心，每道题都讲得特别细致，还会布置针对性练习。强烈推荐！', created_at: '2026-04-01T10:00:00' },
      { id: 2, order_id: 3, teacher_id: 8, parent_id: 2, rating: 5, content: '李老师太厉害了！我儿子物理之前一直不及格，上了李老师的课之后，中考物理考了88分！李老师总结的42个物理模型真的管用，孩子说做物理题再也不慌了。', created_at: '2026-06-20T15:00:00' },
      { id: 3, order_id: 4, teacher_id: 7, parent_id: 3, rating: 5, content: '张老师古筝教得特别好，女儿学了半年已经能弹《渔舟唱晚》了。张老师很温柔，孩子特别爱上她的课。考级前还额外加课辅导，非常负责任的好老师！', created_at: '2026-06-25T11:00:00' },
      { id: 4, teacher_id: 9, parent_id: 2, rating: 5, content: '吴老师的书法课太棒了！孩子学了三个月，字迹有了翻天覆地的变化。吴老师从握笔姿势开始一点点纠正，非常有耐心。学校老师都惊讶孩子的字怎么突然变好了。', order_id: 0, created_at: '2026-05-15T09:00:00' },
      { id: 5, teacher_id: 3, parent_id: 3, rating: 4, content: '孙老师数学功底很强，奥数辅导很专业。不过价格稍微贵了一些，但教学质量确实对得起这个价格。孩子参加区里的数学竞赛拿了二等奖，非常感谢孙老师。', order_id: 0, created_at: '2026-03-20T14:00:00' },
      { id: 6, teacher_id: 4, parent_id: 2, rating: 5, content: '陈博士真的太厉害了！孩子以前觉得化学就是背公式，上了陈老师的课后说"原来化学这么有意思"。老师会用生活中的例子解释化学原理，孩子现在对化学产生了浓厚的兴趣。', order_id: 0, created_at: '2026-06-10T10:00:00' },
      { id: 7, teacher_id: 1, parent_id: 3, rating: 5, content: '朋友推荐的王老师，说真的被惊艳到了。我家孩子初三数学本来只想保底的，王老师硬是给提到了班里前十。老师有一套自己的解题方法体系，孩子说"原来数学是有公式套路的"。期中考试从82分提到了96分，太感谢了。', order_id: 0, created_at: '2026-05-20T09:00:00' },
      { id: 8, teacher_id: 2, parent_id: 2, rating: 5, content: '赵老师是我遇到的最好的英语老师！孩子以前特别抵触英语，上课不敢开口。赵老师用了很多互动游戏和英文绘本，现在孩子每天主动要求读英语。一个学期下来，英语成绩从班级中下游到了前五名。更重要的是孩子爱上了英语！', order_id: 0, created_at: '2026-07-01T14:00:00' },
      { id: 9, teacher_id: 2, parent_id: 3, rating: 4, content: '赵老师英语发音非常标准，教学很有方法。我女儿初二英语阅读比较薄弱，赵老师每节课都会准备精读材料，逐句分析长难句。两个月下来阅读正确率从60%提高到了85%。唯一的小建议是希望课后作业反馈能更及时一些。', order_id: 0, created_at: '2026-06-28T11:00:00' },
      { id: 10, teacher_id: 10, parent_id: 2, rating: 5, content: '郑老师的历史课太精彩了！我儿子说郑老师讲历史就像在讲故事，每节课都听得入迷。以前历史就是死记硬背，现在孩子学会了用时间轴串联知识点，期末历史考了全班第一。而且郑老师的英语也很好，偶尔还会穿插英文历史小知识，一举两得。', order_id: 0, created_at: '2026-07-05T16:00:00' },
      { id: 11, teacher_id: 10, parent_id: 3, rating: 5, content: '郑老师的"时空轴学习法"真的绝了！我家孩子文科一直不太好，觉得历史地理就是背不完的知识点。郑老师帮他梳理了完整的时间线和地理脉络，现在孩子自己都能画出思维导图了。期中考试文综三科都上了90分，进步太大了！', order_id: 0, created_at: '2026-06-15T10:00:00' },
      { id: 12, teacher_id: 5, parent_id: 2, rating: 5, content: '刘老师太有耐心了！我家孩子英语零基础，三年级了26个字母都写不利索。刘老师从最基础的 phonics 开始教，用了很多有趣的英语绘本和儿歌。一个学期下来孩子能读简单的英文绘本了，期末考试居然考了85分！作为家长真的很感动。', order_id: 0, created_at: '2026-07-10T09:00:00' },
      { id: 13, teacher_id: 6, parent_id: 3, rating: 5, content: '周老师的编程课太有意思了！孩子之前沉迷打游戏，我就想着让他学编程。周老师用Python教孩子做小游戏，孩子学得特别起劲。现在不仅能自己写简单的游戏，数学成绩也提升了不少。周老师说编程锻炼了孩子的逻辑思维能力。强烈推荐！', order_id: 0, created_at: '2026-06-30T15:00:00' },
      { id: 14, teacher_id: 6, parent_id: 2, rating: 4, content: '周老师的算法思维课对我家孩子帮助很大。孩子说周老师教的解题方法和学校老师完全不一样，思路特别清晰。不过周老师的研究生学业比较忙，有时候调课不太方便，其他都很满意。', order_id: 0, created_at: '2026-07-08T11:00:00' },
      { id: 15, teacher_id: 7, parent_id: 2, rating: 5, content: '张老师的古筝课太棒了！我和孩子一起试听了第一节课，张老师从古筝的结构、指甲的佩戴到基本的指法，讲解得特别细致。孩子现在每天主动练琴一小时。最感动的是张老师每次课后都会发详细的练习要点视频，方便孩子复习。', order_id: 0, created_at: '2026-05-10T14:00:00' },
    ],
    nextReviewId: 16,
    requirements: [
      { id: 1, parent_id: 3, student_name: '小刚', student_grade: '高一', student_gender: 'male', address: '东城区王府井大街', expected_time: '周日晚', weekly_times: 1, expected_teacher_type: 'school', expected_price: '200', phone: '13800000002', notes: '需要物理老师', status: 'pending', created_at: '2026-07-01T10:00:00' },
    ],
    nextRequirementId: 2,
    currentUserId: null,
  }
  localStorage.setItem('tutor_data', JSON.stringify(store))
  localStorage.setItem('tutor_data_version', String(SEED_VERSION))
  return store
}

// ====== 数据存取 ======
function getStore() {
  return JSON.parse(localStorage.getItem('tutor_data') || '{}')
}

function saveStore(store) {
  localStorage.setItem('tutor_data', JSON.stringify(store))
}

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// ====== 工具函数 ======
function now() {
  return new Date().toISOString()
}

// ====== AI 智能匹配算法 ======
function calculateMatch(studentNeeds, teacher) {
  let score = 0
  let totalWeight = 0
  const details = []

  // 1. 学科匹配（权重 25%）
  if (studentNeeds.subjects) {
    totalWeight += 25
    const stuSubjects = studentNeeds.subjects.split(',').map(s => s.trim())
    const tchSubjects = (teacher.subjects || '').split(',').map(s => s.trim())
    const matchCount = stuSubjects.filter(s => tchSubjects.includes(s)).length
    if (matchCount > 0) {
      const subScore = Math.min(matchCount / stuSubjects.length, 1) * 25
      score += subScore
      details.push({ item: '学科匹配', score: subScore, max: 25, desc: matchCount >= stuSubjects.length ? '完全匹配' : '部分匹配' })
    } else {
      details.push({ item: '学科匹配', score: 0, max: 25, desc: '未匹配' })
    }
  }

  // 2. 预算匹配（权重 15%）
  if (studentNeeds.budget_max && teacher.price_per_hour) {
    totalWeight += 15
    if (teacher.price_per_hour <= studentNeeds.budget_max) {
      const ratio = teacher.price_per_hour / studentNeeds.budget_max
      const budgetScore = ratio <= 0.6 ? 15 : ratio <= 0.8 ? 12 : ratio <= 1.0 ? 10 : 5
      score += budgetScore
      details.push({ item: '预算匹配', score: budgetScore, max: 15, desc: teacher.price_per_hour <= studentNeeds.budget_max ? '预算内' : '超出预算' })
    } else {
      details.push({ item: '预算匹配', score: 3, max: 15, desc: '略超预算' })
    }
  }

  // 3. 教学经验匹配（权重 15%）
  if (studentNeeds.preference) {
    totalWeight += 15
    const exp = teacher.teaching_exp || 0
    let expScore = 0
    if (studentNeeds.preference === '大学生' && exp <= 3) expScore = 15
    else if (studentNeeds.preference === '大学生' && exp > 3) expScore = 10
    else if (studentNeeds.preference === '机构专职教师' && exp >= 3 && exp <= 8) expScore = 15
    else if (studentNeeds.preference === '机构专职教师' && exp > 8) expScore = 12
    else if (studentNeeds.preference === '学校在职教师' && exp >= 5) expScore = 15
    else if (studentNeeds.preference === '学校在职教师' && exp < 5) expScore = 10
    else expScore = 12
    score += expScore
    details.push({ item: '经验适配', score: expScore, max: 15, desc: `${exp}年教学经验` })
  }

  // 4. 授课风格匹配（权重 15%）
  if (studentNeeds.personality) {
    totalWeight += 15
    const styleMap = {
      '内向腼腆': ['耐心细致', '温柔耐心', '亲和力强', '温婉优雅'],
      '活泼好动': ['严谨逻辑型', '思维拓展型', '幽默风趣'],
      '勤奋踏实': ['系统规划型', '严谨认真', '沉稳负责'],
      '聪明但粗心': ['严谨逻辑型', '系统规划型', '思维拓展型'],
    }
    const matchedStyles = styleMap[studentNeeds.personality] || []
    const tchrStyle = teacher.personality || ''
    const styleScore = matchedStyles.some(s => tchrStyle.includes(s)) ? 15 : matchedStyles.length > 0 ? 8 : 10
    score += styleScore
    details.push({ item: '性格适配', score: styleScore, max: 15, desc: styleScore >= 15 ? '高度匹配' : '基本匹配' })
  }

  // 5. 评分权重（权重 15%）
  totalWeight += 15
  const ratingScore = ((teacher.rating || 5) / 5) * 15
  score += ratingScore
  details.push({ item: '学员评分', score: ratingScore, max: 15, desc: `${teacher.rating}分` })

  // 6. 区域匹配（权重 10%）
  if (studentNeeds.area) {
    totalWeight += 10
    const areaScore = (teacher.area || '').includes(studentNeeds.area) ? 10 : 4
    score += areaScore
    details.push({ item: '区域匹配', score: areaScore, max: 10, desc: areaScore >= 10 ? '同区域' : '跨区域' })
  }

  // 7. 大学层次加分（权重 5%）
  totalWeight += 5
  const topUnivs = ['清华大学', '北京大学', '厦门大学', '北京航空航天大学', '北京师范大学']
  const univScore = topUnivs.includes(teacher.university || '') ? 5 : 3
  score += univScore
  details.push({ item: '院校背景', score: univScore, max: 5, desc: teacher.university || '其他院校' })

  const finalScore = totalWeight > 0 ? Math.round((score / totalWeight) * 100) : 50
  return { score: Math.min(finalScore, 100), details }
}

// ====== 匹配 API ======
export const matchingApi = {
  async match(data) {
    await delay(800)
    const store = getStore()
    const teachers = store.teachers.filter(t => t.status === 'approved')
    const results = teachers.map(t => {
      const match = calculateMatch(data, t)
      return { teacher: t, ...match }
    })
    results.sort((a, b) => b.score - a.score)
    return { success: true, data: results.slice(0, 10) }
  },
}

// ====== 模拟 API 对象 ======
export const authApi = {
  async login({ username, password }) {
    await delay()
    const store = getStore()
    const user = store.users.find(u => u.username === username && u.password === password)
    if (!user) return { success: false, message: '用户名或密码错误' }
    if (user.status === 'disabled') return { success: false, message: '账号已被禁用' }
    store.currentUserId = user.id
    saveStore(store)
    const { password: _, ...safe } = user
    return { success: true, token: `mock_token_${user.id}`, user: safe, message: '登录成功' }
  },

  async register(data) {
    await delay()
    const store = getStore()
    const exists = store.users.find(u => u.username === data.username)
    if (exists) return { success: false, message: '用户名已被注册' }
    const newUser = {
      id: store.nextUserId++,
      username: data.username,
      password: data.password,
      nickname: data.nickname || '',
      role: data.role || 'parent',
      phone: data.phone || '',
      status: 'active',
      created_at: now(),
    }
    store.users.push(newUser)
    // 老师角色创建老师档案
    if (data.role === 'teacher') {
      store.teachers.push({
        id: store.nextTeacherId++,
        user_id: newUser.id,
        nickname: data.nickname || data.username,
        subjects: data.subjects || '',
        area: data.area || '',
        price_per_hour: parseFloat(data.price_per_hour) || 0,
        introduction: data.introduction || '',
        qualifications: data.qualifications || '',
        status: 'pending',
        rating: 5.0,
        order_count: 0,
        created_at: now(),
      })
    }
    store.currentUserId = newUser.id
    saveStore(store)
    const { password: _, ...safe } = newUser
    return { success: true, token: `mock_token_${newUser.id}`, user: safe, message: '注册成功' }
  },

  async me() {
    await delay(100)
    const store = getStore()
    const token = localStorage.getItem('token')
    if (!token) return { success: false, message: '未登录' }
    const userId = parseInt(token.replace('mock_token_', ''))
    const user = store.users.find(u => u.id === userId)
    if (!user) return { success: false, message: '用户不存在' }
    const { password: _, ...safe } = user
    return { success: true, data: safe }
  },

  async updateProfile(data) {
    await delay()
    const store = getStore()
    const token = localStorage.getItem('token')
    const userId = parseInt(token.replace('mock_token_', ''))
    const user = store.users.find(u => u.id === userId)
    if (user) {
      if (data.nickname) user.nickname = data.nickname
      if (data.phone) user.phone = data.phone
      saveStore(store)
    }
    return { success: true, message: '更新成功' }
  },
}

export const teacherApi = {
  async list(params = {}) {
    await delay()
    const store = getStore()
    let list = store.teachers.filter(t => t.status === 'approved')

    if (params.keyword) {
      const kw = params.keyword
      list = list.filter(t => t.nickname.includes(kw) || t.subjects.includes(kw) || (t.introduction && t.introduction.includes(kw)))
    }
    if (params.subject) {
      list = list.filter(t => t.subjects.includes(params.subject))
    }
    if (params.area) {
      list = list.filter(t => t.area && t.area.includes(params.area))
    }
    if (params.university) {
      list = list.filter(t => t.university === params.university)
    }
    if (params.college) {
      list = list.filter(t => t.college === params.college)
    }
    if (params.major) {
      list = list.filter(t => t.major === params.major)
    }
    if (params.grade) {
      list = list.filter(t => t.grade === params.grade)
    }
    if (params.min_price) {
      list = list.filter(t => t.price_per_hour >= parseFloat(params.min_price))
    }
    if (params.max_price) {
      list = list.filter(t => t.price_per_hour <= parseFloat(params.max_price))
    }

    // 排序
    if (params.sort === 'rating') list.sort((a, b) => b.rating - a.rating)
    else if (params.sort === 'price_asc') list.sort((a, b) => a.price_per_hour - b.price_per_hour)
    else if (params.sort === 'price_desc') list.sort((a, b) => b.price_per_hour - a.price_per_hour)
    else list.sort((a, b) => b.rating - a.rating)

    const limit = parseInt(params.limit) || 20
    list = list.slice(0, limit)

    return { success: true, data: list, total: list.length, page: 1, limit }
  },

  async detail(id) {
    await delay(100)
    const store = getStore()
    const teacher = store.teachers.find(t => t.id === parseInt(id))
    if (!teacher) return { success: false, message: '老师不存在' }
    const user = store.users.find(u => u.id === teacher.user_id)
    return {
      success: true,
      data: { ...teacher, username: user?.username || '', nickname: user?.nickname || teacher.nickname, phone: user?.phone || '' },
    }
  },

  async reviews(teacherId) {
    await delay(100)
    const store = getStore()
    const list = store.reviews.filter(r => r.teacher_id === parseInt(teacherId))
    const enriched = list.map(r => ({
      ...r,
      parent_name: store.users.find(u => u.id === r.parent_id)?.nickname || '匿名家长',
    }))
    return { success: true, data: enriched }
  },
}

export const orderApi = {
  async create(data) {
    await delay()
    const store = getStore()
    const token = localStorage.getItem('token')
    const userId = parseInt(token.replace('mock_token_', ''))
    const order = {
      id: store.nextOrderId++,
      teacher_id: parseInt(data.teacher_id),
      parent_id: userId,
      student_name: data.student_name,
      student_grade: data.student_grade || '',
      student_gender: data.student_gender || '',
      address: data.address || '',
      expected_time: data.expected_time || '',
      weekly_times: parseInt(data.weekly_times) || 2,
      hours_per_time: parseFloat(data.hours_per_time) || 2,
      total_hours: parseFloat(data.total_hours) || 0,
      total_price: parseFloat(data.total_price) || 0,
      expected_teacher_type: data.expected_teacher_type || '',
      notes: data.notes || '',
      phone: data.phone || '',
      status: 'pending',
      created_at: now(),
    }
    store.orders.push(order)
    saveStore(store)
    return { success: true, data: { id: order.id }, message: '下单成功' }
  },

  async list(params = {}) {
    await delay()
    const store = getStore()
    let list = []
    if (params.parent_id) {
      list = store.orders.filter(o => o.parent_id === parseInt(params.parent_id))
    } else if (params.teacher_id) {
      list = store.orders.filter(o => o.teacher_id === parseInt(params.teacher_id))
    }
    // 关联名称和联系方式
    const enriched = list.map(o => {
      const teacher = store.teachers.find(t => t.id === o.teacher_id)
      const teacherUser = store.users.find(u => u.id === teacher?.user_id)
      const parentUser = store.users.find(u => u.id === o.parent_id)
      const hasReview = store.reviews.some(r => r.order_id === o.id)
      return {
        ...o,
        teacher_name: teacher?.nickname || '',
        parent_name: parentUser?.nickname || '',
        // 已确认/已完成才显示联系号码
        phone: (o.status === 'confirmed' || o.status === 'completed') ? o.phone : '',
        has_review: hasReview,
      }
    })
    enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    return { success: true, data: enriched }
  },

  async update(data) {
    await delay()
    const store = getStore()
    const order = store.orders.find(o => o.id === parseInt(data.id))
    if (!order) return { success: false, message: '订单不存在' }
    order.status = data.status
    if (data.status === 'completed') {
      const teacher = store.teachers.find(t => t.id === order.teacher_id)
      if (teacher) teacher.order_count = (teacher.order_count || 0) + 1
    }
    saveStore(store)
    return { success: true, message: '更新成功' }
  },

  async delete(id) {
    await delay()
    const store = getStore()
    const idx = store.orders.findIndex(o => o.id === parseInt(id))
    if (idx === -1) return { success: false, message: '订单不存在' }
    store.orders.splice(idx, 1)
    saveStore(store)
    return { success: true, message: '删除成功' }
  },
}

export const reviewApi = {
  async create(data) {
    await delay()
    const store = getStore()
    const token = localStorage.getItem('token')
    const userId = parseInt(token.replace('mock_token_', ''))
    const review = {
      id: store.nextReviewId++,
      order_id: parseInt(data.order_id),
      teacher_id: parseInt(data.teacher_id),
      parent_id: userId,
      rating: parseInt(data.rating) || 5,
      content: data.content,
      created_at: now(),
    }
    store.reviews.push(review)
    // 更新老师评分
    const teacherReviews = store.reviews.filter(r => r.teacher_id === review.teacher_id)
    const avg = teacherReviews.reduce((s, r) => s + r.rating, 0) / teacherReviews.length
    const teacher = store.teachers.find(t => t.id === review.teacher_id)
    if (teacher) teacher.rating = Math.round(avg * 10) / 10
    saveStore(store)
    return { success: true, message: '评价成功' }
  },

  async list(params = {}) {
    await delay()
    const store = getStore()
    let list = []
    if (params.teacher_id) {
      list = store.reviews.filter(r => r.teacher_id === parseInt(params.teacher_id))
    } else if (params.parent_id) {
      list = store.reviews.filter(r => r.parent_id === parseInt(params.parent_id))
    }
    const enriched = list.map(r => ({
      ...r,
      parent_name: store.users.find(u => u.id === r.parent_id)?.nickname || '匿名家长',
      teacher_name: store.teachers.find(t => t.id === r.teacher_id)?.nickname || '老师',
    }))
    enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    return { success: true, data: enriched }
  },

  async delete(id) {
    await delay()
    const store = getStore()
    const idx = store.reviews.findIndex(r => r.id === parseInt(id))
    if (idx === -1) return { success: false, message: '评价不存在' }
    const removed = store.reviews[idx]
    store.reviews.splice(idx, 1)
    // 重新计算评分
    const teacherReviews = store.reviews.filter(r => r.teacher_id === removed.teacher_id)
    const avg = teacherReviews.length ? teacherReviews.reduce((s, r) => s + r.rating, 0) / teacherReviews.length : 5
    const teacher = store.teachers.find(t => t.id === removed.teacher_id)
    if (teacher) teacher.rating = Math.round(avg * 10) / 10
    saveStore(store)
    return { success: true, message: '删除成功' }
  },
}

export const requirementApi = {
  async create(data) {
    await delay()
    const store = getStore()
    const token = localStorage.getItem('token')
    const userId = parseInt(token.replace('mock_token_', ''))
    const req = {
      id: store.nextRequirementId++,
      parent_id: userId,
      student_name: data.student_name,
      student_grade: data.student_grade || '',
      student_gender: data.student_gender || '',
      address: data.address || '',
      expected_time: data.expected_time || '',
      weekly_times: parseInt(data.weekly_times) || 2,
      expected_teacher_type: data.expected_teacher_type || '',
      expected_price: data.expected_price || '',
      phone: data.phone || '',
      notes: data.notes || '',
      status: 'pending',
      created_at: now(),
    }
    store.requirements.push(req)
    saveStore(store)
    return { success: true, data: { id: req.id }, message: '发布成功' }
  },

  async list(params = {}) {
    await delay()
    const store = getStore()
    let list = []
    if (params.parent_id) {
      list = store.requirements.filter(r => r.parent_id === parseInt(params.parent_id))
    } else {
      list = [...store.requirements]
    }
    const enriched = list.map(r => ({
      ...r,
      parent_name: store.users.find(u => u.id === r.parent_id)?.nickname || '',
      phone: r.status === 'confirmed' ? r.phone : ('parent_id' in params ? r.phone : ''),
    }))
    enriched.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    return { success: true, data: enriched }
  },

  async update(data) {
    await delay()
    const store = getStore()
    const req = store.requirements.find(r => r.id === parseInt(data.id))
    if (!req) return { success: false, message: '需求不存在' }
    req.status = data.status
    saveStore(store)
    return { success: true, message: '更新成功' }
  },

  async delete(id) {
    await delay()
    const store = getStore()
    const idx = store.requirements.findIndex(r => r.id === parseInt(id))
    if (idx === -1) return { success: false, message: '需求不存在' }
    store.requirements.splice(idx, 1)
    saveStore(store)
    return { success: true, message: '删除成功' }
  },
}

export const adminApi = {
  async dashboard() {
    await delay()
    const store = getStore()
    return {
      success: true,
      data: {
        total_users: store.users.filter(u => u.role === 'parent').length,
        total_teachers: store.teachers.length,
        total_orders: store.orders.length,
        total_reviews: store.reviews.length,
        pending_teachers: store.teachers.filter(t => t.status === 'pending').length,
      },
    }
  },

  async users(params = {}) {
    await delay()
    const store = getStore()
    let list = store.users.map(u => {
      const { password, ...safe } = u
      return safe
    })
    if (params.keyword) {
      const kw = params.keyword
      list = list.filter(u => u.username.includes(kw) || (u.nickname && u.nickname.includes(kw)) || (u.phone && u.phone.includes(kw)))
    }
    return { success: true, data: list }
  },

  async userAction(data) {
    await delay()
    const store = getStore()
    const user = store.users.find(u => u.id === parseInt(data.id))
    if (!user) return { success: false, message: '用户不存在' }
    if (data.action === 'enable') user.status = 'active'
    else if (data.action === 'disable') user.status = 'disabled'
    else if (data.action === 'delete') {
      const idx = store.users.indexOf(user)
      store.users.splice(idx, 1)
    }
    saveStore(store)
    return { success: true, message: '操作成功' }
  },

  async teachers(params = {}) {
    await delay()
    const store = getStore()
    let list = store.teachers.map(t => ({
      ...t,
      username: store.users.find(u => u.id === t.user_id)?.username || '',
      phone: store.users.find(u => u.id === t.user_id)?.phone || '',
    }))
    if (params.keyword) {
      const kw = params.keyword
      list = list.filter(t => t.nickname.includes(kw) || (t.subjects && t.subjects.includes(kw)) || t.username.includes(kw))
    }
    return { success: true, data: list }
  },

  async teacherAction(data) {
    await delay()
    const store = getStore()
    const teacher = store.teachers.find(t => t.id === parseInt(data.id))
    if (!teacher) return { success: false, message: '老师不存在' }
    teacher.status = data.action === 'approve' ? 'approved' : 'rejected'
    saveStore(store)
    return { success: true, message: data.action === 'approve' ? '已通过审核' : '已拒绝' }
  },

  async orders(params = {}) {
    await delay()
    const store = getStore()
    let list = store.orders.map(o => {
      const teacher = store.teachers.find(t => t.id === o.teacher_id)
      const parent = store.users.find(u => u.id === o.parent_id)
      return { ...o, teacher_name: teacher?.nickname || '', parent_name: parent?.nickname || '' }
    })
    if (params.keyword) {
      const kw = params.keyword
      list = list.filter(o => o.student_name.includes(kw) || (o.teacher_name && o.teacher_name.includes(kw)))
    }
    return { success: true, data: list }
  },

  async orderAction(data) {
    await delay()
    const store = getStore()
    const order = store.orders.find(o => o.id === parseInt(data.id))
    if (!order) return { success: false, message: '订单不存在' }
    if (data.action === 'cancel') order.status = 'cancelled'
    saveStore(store)
    return { success: true, message: '操作成功' }
  },

  async reviews(params = {}) {
    await delay()
    const store = getStore()
    let list = store.reviews.map(r => ({
      ...r,
      parent_name: store.users.find(u => u.id === r.parent_id)?.nickname || '',
      teacher_name: store.teachers.find(t => t.id === r.teacher_id)?.nickname || '',
    }))
    if (params.keyword) {
      list = list.filter(r => r.content && r.content.includes(params.keyword))
    }
    return { success: true, data: list }
  },

  async reviewAction(data) {
    await delay()
    const store = getStore()
    if (data.action === 'delete') {
      const idx = store.reviews.findIndex(r => r.id === parseInt(data.id))
      if (idx !== -1) store.reviews.splice(idx, 1)
      saveStore(store)
    }
    return { success: true, message: '操作成功' }
  },

  async requirements(params = {}) {
    await delay()
    const store = getStore()
    let list = store.requirements.map(r => ({
      ...r,
      parent_name: store.users.find(u => u.id === r.parent_id)?.nickname || '',
    }))
    if (params.keyword) {
      const kw = params.keyword
      list = list.filter(r => r.student_name.includes(kw) || (r.parent_name && r.parent_name.includes(kw)))
    }
    return { success: true, data: list }
  },

  async requirementAction(data) {
    await delay()
    const store = getStore()
    if (data.action === 'delete') {
      const idx = store.requirements.findIndex(r => r.id === parseInt(data.id))
      if (idx !== -1) store.requirements.splice(idx, 1)
    } else if (data.action === 'cancel') {
      const req = store.requirements.find(r => r.id === parseInt(data.id))
      if (req) req.status = 'cancelled'
    }
    saveStore(store)
    return { success: true, message: '操作成功' }
  },
}

// ====== 初始化 ======
seedData()
