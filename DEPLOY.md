# 家教笔记 · 部署指南

## 开发环境

### 前端
```bash
cd frontend
npm install
npm run dev      # 启动 Vite 开发服务器（端口 5173）
```

### 后端（PHP）
```bash
cd backend
php -S localhost:8080
```

访问 http://localhost:5173（前端会自动代理 API 到 8080）

## 生产环境部署（虚拟主机）

### 1. 构建前端
```bash
cd frontend
npm install
npm run build
```
构建结果会输出到 `backend/public/` 目录。

### 2. 上传文件
将 `backend/` 目录下所有文件上传到虚拟主机的 `public_html/`（或 `www/`、`htdocs/`）目录。

> 注意：`backend/public/` 下的 `assets/` 和 `index.html` 需要放在网站根目录。

### 3. 配置数据库

#### 方式一：使用 install.php（推荐）
1. 先通过 phpMyAdmin 或命令行创建数据库（如 `tutor_notebook`）
2. 修改 `config/database.php` 中的数据库连接信息
3. 访问 `http://yourdomain.com/install.php`
4. **安装完成后务必删除 install.php**

#### 方式二：手动导入 SQL
1. 通过 phpMyAdmin 创建数据库
2. 导入 `database/schema.sql`
3. 修改 `config/database.php` 中的数据库连接信息

### 4. 配置 URL 重写

#### Apache（虚拟主机通常已支持）
确保 `.htaccess` 文件已上传到根目录。

#### Nginx
```nginx
location / {
    try_files $uri $uri/ /index.html;
}

location /api/ {
    try_files $uri $uri/ /api/index.php?$query_string;
}
```

### 5. 验证
访问 `http://yourdomain.com` 查看首页。

## 默认账号
| 角色 | 用户名 | 密码 |
|------|--------|------|
| 管理员 | admin | admin123456 |
| 家长 | parent1 | 123456 |
| 家长 | parent2 | 123456 |
| 老师 | teacher1 | 123456 |
| 老师 | teacher2 | 123456 |
| 老师 | teacher3 | 123456 |

## 目录结构说明
```
backend/
├── public/              # 前端构建产物（上传时移到根目录）
├── api/                 # API 接口
│   ├── auth/           # 认证相关
│   ├── teachers/       # 老师相关
│   ├── orders/         # 订单相关
│   ├── reviews/        # 评价相关
│   ├── requirements/   # 需求相关
│   └── admin/          # 管理后台 API
├── config/              # 数据库配置
├── includes/            # 核心类库
├── database/            # SQL 脚本
├── install.php          # 安装脚本（用后删除）
└── .htaccess            # URL 重写规则
```

## 数据库操作注意事项
- 本系统使用 PDO 参数化查询，已内置 SQL 注入防护
- 所有数据库操作均通过 PHP 脚本自动完成
- 无需手动修改数据库表结构、无需存储过程/触发器
- 虚拟主机数据库权限限制不影响正常使用
