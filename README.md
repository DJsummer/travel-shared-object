# 旅游打卡计划展示网站 🌍✈️

一个基于 Vue 3 + Express + MongoDB 的全栈旅游打卡计划展示平台。用户可以浏览、筛选和查看各种城市的旅游计划，获取详细的每日行程安排。

![项目截图](https://img.shields.io/badge/Vue.js-3.4-4FC08D?logo=vue.js)
![项目截图](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript)
![项目截图](https://img.shields.io/badge/MongoDB-Latest-47A248?logo=mongodb)
![项目截图](https://img.shields.io/badge/Express-4.18-000000?logo=express)

## ✨ 功能特性

### 用户功能
- 🔐 用户注册和登录（JWT 认证）
- 🏙️ 浏览所有旅游计划
- 🔍 按城市筛选旅游计划
- 📅 按天数筛选旅游计划
- 🔎 关键词搜索
- 📖 查看详细的每日行程安排
- 💰 查看预算、天气、交通等信息
- 📱 完全响应式设计

### 管理员功能
- ➕ 创建新的旅游计划
- 📝 编辑现有计划（可扩展）

## 🛠️ 技术栈

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
- **TypeScript** - 类型安全
- **Vite** - 下一代前端构建工具
- **Vue Router** - 官方路由管理器
- **Pinia** - 轻量级状态管理
- **Tailwind CSS** - 实用优先的 CSS 框架
- **Axios** - HTTP 客户端
- **Font Awesome** - 图标库

### 后端
- **Node.js + Express** - Web 应用框架
- **TypeScript** - 类型安全
- **MongoDB + Mongoose** - NoSQL 数据库
- **JWT** - 身份验证
- **bcryptjs** - 密码加密
- **CORS** - 跨域资源共享

## 🚀 快速开始

### 方式一：使用启动脚本（推荐）

```bash
cd /home/jdong/trave_project
./start.sh
```

启动脚本会自动：
- ✅ 检查 MongoDB 状态
- ✅ 安装所有依赖
- ✅ 询问是否初始化示例数据
- ✅ 同时启动前后端服务

### 方式二：手动启动

#### 1. 安装依赖

```bash
# 安装所有依赖（根目录、前端、后端）
npm run install:all

# 或者分别安装
cd backend && npm install
cd ../frontend && npm install
```

#### 2. 启动 MongoDB

```bash
# Ubuntu/Debian
sudo systemctl start mongodb

# 或使用 Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### 3. 配置环境变量

后端的 `.env` 文件已经创建好了，如需修改：

```bash
cd backend
nano .env
```

#### 4. 初始化示例数据

```bash
cd backend
npm run seed
```

这会创建西安7日游的示例数据。

#### 5. 启动服务

```bash
# 同时启动前后端
npm run dev

# 或分别启动
cd backend && npm run dev    # 后端：http://localhost:3000
cd frontend && npm run dev   # 前端：http://localhost:5173
```

### 访问应用

- 🌐 **前端**: http://localhost:5173
- 🔧 **后端 API**: http://localhost:3000
- ❤️ **健康检查**: http://localhost:3000/health

## 📖 使用说明

### 1. 注册账号
访问 http://localhost:5173/register 创建新账号

### 2. 浏览旅游计划
- 首页查看热门目的地
- 点击"探索计划"查看所有旅游计划
- 使用筛选器按城市、天数、关键词筛选

### 3. 查看详细行程
点击任意旅游计划卡片，查看：
- 📋 详细的每日行程
- 🌡️ 天气信息
- 💰 预算范围
- 🚇 交通方式
- 🍽️ 餐食推荐
- 🏨 住宿建议
- 💡 旅行建议

## 📁 项目结构

```
trave_project/
├── backend/                    # 后端服务
│   ├── src/
│   │   ├── config/            # 配置（数据库连接）
│   │   ├── controllers/       # 控制器（业务逻辑）
│   │   │   ├── auth.controller.ts
│   │   │   └── travelPlan.controller.ts
│   │   ├── middleware/        # 中间件（认证、错误处理）
│   │   ├── models/            # 数据模型
│   │   │   ├── User.model.ts
│   │   │   └── TravelPlan.model.ts
│   │   ├── routes/            # API 路由
│   │   ├── scripts/           # 工具脚本
│   │   │   └── seed.ts        # 数据初始化
│   │   ├── utils/             # 工具函数
│   │   └── server.ts          # 服务器入口
│   ├── .env                   # 环境变量
│   └── package.json
│
├── frontend/                   # 前端应用
│   ├── src/
│   │   ├── api/               # API 客户端
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   └── travelPlan.ts
│   │   ├── router/            # 路由配置
│   │   ├── stores/            # Pinia 状态管理
│   │   │   ├── auth.ts
│   │   │   └── travelPlan.ts
│   │   ├── views/             # 页面组件
│   │   │   ├── HomePage.vue
│   │   │   ├── LoginPage.vue
│   │   │   ├── RegisterPage.vue
│   │   │   ├── PlansPage.vue
│   │   │   └── PlanDetailPage.vue
│   │   ├── App.vue
│   │   ├── main.ts
│   │   └── style.css
│   └── package.json
│
├── resource/                   # 静态资源
│   └── xian_7.html            # 西安7日游原始HTML
│
├── start.sh                   # 一键启动脚本
├── SETUP.md                   # 详细设置指南
├── README.md                  # 项目说明
└── package.json               # 根配置
```

## 🔌 API 端点

### 认证相关
```
POST   /api/auth/register      # 用户注册
POST   /api/auth/login         # 用户登录
GET    /api/auth/me            # 获取当前用户（需认证）
```

### 旅游计划相关
```
GET    /api/travel-plans        # 获取所有旅游计划
       ?city=西安               # 按城市筛选
       &days=7                  # 按天数筛选
       &search=关键词           # 关键词搜索

GET    /api/travel-plans/:id   # 获取单个计划详情
GET    /api/travel-plans/cities # 获取所有城市列表
GET    /api/travel-plans/days  # 获取所有天数选项
POST   /api/travel-plans       # 创建旅游计划（需认证）
```

## 🎨 界面预览

### 首页
- 英雄区域展示
- 特色介绍
- 热门目的地

### 计划列表页
- 卡片式展示
- 实时筛选
- 搜索功能

### 计划详情页
- 完整的行程信息
- 按天展示
- 上午/下午/晚上分类
- 餐食、住宿、交通信息

## 🔧 开发

### 构建生产版本

```bash
# 构建前端和后端
npm run build

# 或分别构建
cd frontend && npm run build
cd backend && npm run build
```

### 运行生产版本

```bash
cd backend
npm start
```

## 📝 下一步计划

- [ ] 用户收藏功能
- [ ] 评论和评分系统
- [ ] 旅游计划分享
- [ ] 图片上传
- [ ] 旅游日记
- [ ] 社交功能
- [ ] 移动端 App
- [ ] 管理后台

## 🐛 常见问题

详见 [SETUP.md](SETUP.md) 文件中的"常见问题"部分。

## 📄 许可证

MIT License

## 👥 贡献

欢迎提交 Pull Request！

## 📞 联系方式

如有问题，请提交 Issue。

---

⭐ 如果这个项目对你有帮助，请给它一个星标！
