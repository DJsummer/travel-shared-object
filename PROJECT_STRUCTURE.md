# 旅游打卡项目 - 完整结构图

## 📁 项目总览

```
trave_project/                           # 项目根目录
│
├─── 📦 backend/                         # 后端服务 (Node.js + Express + TypeScript + MongoDB)
│    ├─── src/
│    │    ├─── config/                   # 配置文件
│    │    │    ├─── database.ts          # MongoDB 连接配置
│    │    │    └─── upload.ts            # 文件上传配置 (Multer)
│    │    │
│    │    ├─── controllers/              # 控制器层 (业务逻辑)
│    │    │    ├─── admin.controller.ts          # 管理员功能 (审核计划、打卡清单)
│    │    │    ├─── auth.controller.ts           # 认证 (注册、登录、验证token)
│    │    │    ├─── checkInList.controller.ts    # 打卡清单管理
│    │    │    ├─── favorite.controller.ts       # 收藏功能 (未启用)
│    │    │    ├─── travelPlan.controller.ts     # 旅游计划 CRUD
│    │    │    └─── upload.controller.ts         # 图片上传
│    │    │
│    │    ├─── middleware/               # 中间件
│    │    │    ├─── admin.middleware.ts  # 管理员权限验证
│    │    │    ├─── auth.middleware.ts   # JWT 认证中间件
│    │    │    └─── errorHandler.ts      # 全局错误处理
│    │    │
│    │    ├─── models/                   # 数据模型 (Mongoose Schemas)
│    │    │    ├─── CheckInList.model.ts # 打卡清单模型 (包含公开审核)
│    │    │    ├─── TravelPlan.model.ts  # 旅游计划模型 (含点赞、打卡统计)
│    │    │    └─── User.model.ts        # 用户模型 (包含角色管理)
│    │    │
│    │    ├─── routes/                   # 路由定义
│    │    │    ├─── admin.routes.ts      # 管理员路由 (审核、用户管理)
│    │    │    ├─── auth.routes.ts       # 认证路由
│    │    │    ├─── checkInList.routes.ts # 打卡清单路由
│    │    │    ├─── travelPlan.routes.ts # 计划路由
│    │    │    ├─── upload.routes.ts     # 上传路由
│    │    │    └─── user.routes.ts       # 用户路由
│    │    │
│    │    ├─── scripts/                  # 工具脚本
│    │    │    ├─── addCountryField.ts   # 数据迁移脚本 (添加国家字段)
│    │    │    ├─── createAdmin.ts       # 创建管理员账号
│    │    │    └─── seed.ts              # 数据填充 (示例旅游计划)
│    │    │
│    │    ├─── utils/                    # 工具函数
│    │    │    └─── auth.util.ts         # JWT 工具 (生成/验证 token)
│    │    │
│    │    └─── server.ts                 # 服务入口文件
│    │
│    ├─── uploads/                       # 上传文件存储目录 (封面图片等)
│    ├─── .env                           # 环境变量 (MongoDB URI, JWT Secret)
│    ├─── .env.example                   # 环境变量示例
│    ├─── package.json                   # 后端依赖配置
│    └─── tsconfig.json                  # TypeScript 配置
│
├─── 🎨 frontend/                        # 前端应用 (Vue 3 + TypeScript + Vite + Tailwind CSS)
│    ├─── src/
│    │    ├─── api/                      # API 接口层 (Axios)
│    │    │    ├─── admin.ts             # 管理员 API
│    │    │    ├─── auth.ts              # 认证 API
│    │    │    ├─── checkInList.ts       # 打卡清单 API
│    │    │    ├─── client.ts            # Axios 客户端配置 (拦截器)
│    │    │    ├─── travelPlan.ts        # 旅游计划 API
│    │    │    ├─── upload.ts            # 上传 API
│    │    │    └─── user.ts              # 用户 API
│    │    │
│    │    ├─── components/               # 可复用组件
│    │    │    ├─── CityTreeSelect.vue   # 城市树形选择器 (支持国家/城市)
│    │    │    └─── ParticlesBackground.vue # 粒子背景效果 (未使用)
│    │    │
│    │    ├─── data/                     # 静态数据
│    │    │    ├─── cities.ts            # 城市数据 (按国家分类)
│    │    │    └─── countries.ts         # 国家列表
│    │    │
│    │    ├─── router/                   # Vue Router 路由配置
│    │    │    └─── index.ts             # 路由定义 (含认证守卫)
│    │    │
│    │    ├─── stores/                   # Pinia 状态管理
│    │    │    ├─── auth.ts              # 用户认证状态 (登录/注册/登出)
│    │    │    └─── travelPlan.ts        # 旅游计划状态 (筛选/搜索)
│    │    │
│    │    ├─── views/                    # 页面组件
│    │    │    ├─── AdminPage.vue                # 管理员控制台 (3个Tab: 计划审核/打卡审核/用户管理)
│    │    │    ├─── CheckInListDetailPage.vue    # 打卡清单详情页 (提交公开)
│    │    │    ├─── CreatePlanPage.vue           # 创建旅游计划页
│    │    │    ├─── HomePage.vue                 # 首页 (受欢迎计划/热门目的地)
│    │    │    ├─── LoginPage.vue                # 登录页
│    │    │    ├─── MyCheckInListsPage.vue       # 我的打卡清单列表
│    │    │    ├─── MyPage.vue                   # 个人中心 (我的计划/已完成)
│    │    │    ├─── PlanDetailPage.vue           # 计划详情页 (含公开打卡展示/点赞)
│    │    │    ├─── PlansPage.vue                # 计划列表页 (筛选/搜索)
│    │    │    └─── RegisterPage.vue             # 注册页
│    │    │
│    │    ├─── App.vue                   # 根组件
│    │    ├─── main.ts                   # 应用入口
│    │    └─── style.css                 # 全局样式 (Tailwind CSS)
│    │
│    ├─── index.html                     # HTML 模板
│    ├─── package.json                   # 前端依赖配置
│    ├─── postcss.config.js              # PostCSS 配置 (Tailwind)
│    ├─── tailwind.config.js             # Tailwind CSS 配置
│    ├─── tsconfig.json                  # TypeScript 配置
│    ├─── tsconfig.node.json             # Node 环境 TypeScript 配置
│    └─── vite.config.ts                 # Vite 配置 (代理/HMR)
│
├─── 📚 resource/                        # 资源文件
│    └─── xian_7.html                    # 西安7日游参考资料
│
├─── 📄 文档文件
│    ├─── CHECKIN_FEATURE.md             # 打卡功能文档
│    ├─── CHECKIN_LIST_FEATURE.md        # 打卡清单功能
│    ├─── CHECKIN_PUBLIC_FEATURE.md      # 公开打卡功能需求
│    ├─── CHECKIN_PUBLIC_IMPLEMENTATION.md # 公开打卡实现文档
│    ├─── CHECKIN_REMOVAL_SUMMARY.md     # 打卡功能移除记录
│    ├─── CHECKIN_TESTING.md             # 测试文档
│    ├─── CITY_SELECTOR_GUIDE.md         # 城市选择器指南
│    ├─── CITY_TREE_SELECT.md            # 城市树形选择器文档
│    ├─── COMPLETED_VERSION_FEATURE.md   # 完成版本功能
│    ├─── COPY_PLAN_FEATURE.md           # 复制计划功能
│    ├─── DEPLOYMENT_LOCAL.md            # 本地部署指南 ⭐
│    ├─── DEPLOYMENT.md                  # 部署文档
│    ├─── FILE_LIST.md                   # 文件清单
│    ├─── FILTER_FIX.md                  # 筛选功能修复
│    ├─── PROJECT_SUMMARY.md             # 项目总结
│    ├─── QUICKSTART.md                  # 快速开始指南
│    ├─── README.md                      # 项目说明
│    ├─── REVIEW_SYSTEM.md               # 审核系统文档
│    └─── SETUP.md                       # 环境配置
│
├─── 🔧 脚本文件
│    ├─── install.sh                     # 自动安装脚本
│    ├─── restart.sh                     # 快速重启脚本 ⭐
│    ├─── start.sh                       # 启动脚本
│    └─── test-filter.sh                 # 筛选测试脚本
│
├─── 📦 其他文件
│    ├─── package.json                   # 根目录 package.json (并发启动)
│    ├─── package-lock.json              # 依赖锁定文件
│    ├─── test.txt                       # 测试文件
│    └─── trave_project_20251211_134632.tar.gz # 项目打包文件
│
└─── PROJECT_STRUCTURE.md                # 本文档 📍
```

---

## 🏗️ 技术架构

### 后端技术栈
- **运行时**: Node.js 18+
- **框架**: Express.js
- **语言**: TypeScript
- **数据库**: MongoDB (Mongoose ODM)
- **认证**: JWT (JSON Web Tokens)
- **文件上传**: Multer
- **环境管理**: dotenv

### 前端技术栈
- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **构建工具**: Vite
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP 客户端**: Axios
- **样式**: Tailwind CSS
- **图标**: Font Awesome

---

## 📊 数据库模型关系

```
┌─────────────────┐
│     User        │ (用户)
│─────────────────│
│ _id             │◄──────┐
│ username        │       │
│ email           │       │
│ password        │       │ 创建者
│ role            │       │
│ avatar          │       │
└─────────────────┘       │
                          │
        ┌─────────────────┼──────────────┐
        │                 │              │
        ▼                 ▼              ▼
┌─────────────────┐ ┌──────────────┐ ┌─────────────────┐
│  TravelPlan     │ │ CheckInList  │ │  likes (数组)   │
│─────────────────│ │──────────────│ │─────────────────│
│ _id             │ │ _id          │ │ 用户ID          │
│ city            │ │ planId       │───►点赞关联       │
│ days            │◄──┤ userId       │ └─────────────────┘
│ title           │   │ completedAt  │
│ dayPlans[]      │   │ isPublic     │
│ submissionStatus│   │ publicStatus │ (审核状态)
│ isPublic        │   │ likeCount    │
│ likeCount       │   │ likes[]      │
│ likes[]         │   │ dayPlans[]   │
│ publicCheckInCount│ └──────────────┘
└─────────────────┘
        │
        └─► 点赞/打卡统计关联
```

---

## 🔐 权限系统

### 用户角色
- **admin**: 管理员 (审核、管理用户)
- **user**: 普通用户 (浏览、打卡、提交)

### 路由权限
- **公开路由**: 首页、登录、注册、计划列表、计划详情
- **认证路由**: 个人中心、创建计划、打卡清单、提交公开
- **管理员路由**: 管理页面、审核功能

---

## 🚀 核心功能模块

### 1️⃣ 用户认证模块
- 用户注册/登录
- JWT Token 认证
- 角色权限管理

### 2️⃣ 旅游计划模块
- 计划浏览 (筛选: 国家、城市、天数、月份)
- 计划详情 (日程、预算、天气、景点)
- 计划点赞
- 计划提交审核
- 公开打卡统计展示

### 3️⃣ 打卡清单模块
- 创建打卡清单 (选择计划)
- 每日打卡记录 (时间、照片、备注)
- 打卡进度追踪
- 打卡清单公开提交
- 公开打卡展示与点赞

### 4️⃣ 管理员模块
- 计划审核 (批准/拒绝)
- 打卡清单审核 (公开审核)
- 用户管理
- 审核历史查看

### 5️⃣ 图片上传模块
- 封面图片上传
- 打卡照片上传
- 图片存储管理

---

## 📡 API 端点概览

### 认证相关
- `POST /api/auth/register` - 注册
- `POST /api/auth/login` - 登录
- `GET /api/auth/me` - 获取当前用户

### 旅游计划
- `GET /api/travel-plans` - 获取计划列表 (支持筛选)
- `GET /api/travel-plans/:id` - 获取计划详情
- `POST /api/travel-plans/:id/like` - 点赞计划
- `DELETE /api/travel-plans/:id/unlike` - 取消点赞
- `GET /api/travel-plans/countries` - 获取国家列表
- `GET /api/travel-plans/cities` - 获取城市列表

### 打卡清单
- `GET /api/checkin-lists/my` - 我的打卡清单
- `GET /api/checkin-lists/:id` - 打卡清单详情
- `POST /api/checkin-lists` - 创建打卡清单
- `POST /api/checkin-lists/:id/submit-public` - 提交公开审核
- `GET /api/checkin-lists/public/:planId` - 获取计划的公开打卡

### 管理员
- `GET /api/admin/plans/pending` - 待审核计划
- `POST /api/admin/plans/:id/approve` - 批准计划
- `POST /api/admin/plans/:id/reject` - 拒绝计划
- `GET /api/admin/checkin-lists/pending` - 待审核打卡清单
- `POST /api/admin/checkin-lists/:id/approve` - 批准公开
- `POST /api/admin/checkin-lists/:id/reject` - 拒绝公开

### 上传
- `POST /api/upload/image` - 上传图片

---

## 🔄 开发工作流

### 启动开发环境
```bash
# 方式1: 使用快速重启脚本 (推荐)
cd /home/jdong/trave_project
./restart.sh

# 方式2: 手动启动
cd backend && npm run dev  # 终端1
cd frontend && npm run dev # 终端2
```

### 初始化数据
```bash
cd backend
npm run seed  # 填充示例数据
npm run create-admin  # 创建管理员账号
```

### 访问地址
- **前端**: http://localhost:5173
- **后端API**: http://localhost:3000/api
- **网络访问**: http://192.168.0.108:5173

### 默认账号
- **管理员**: admin / admin123
- **测试用户**: testuser / test123

---

## 📝 开发注意事项

1. **环境变量**: 确保 `backend/.env` 配置正确
2. **MongoDB**: 必须启动 MongoDB 服务
3. **端口冲突**: 确保 3000 和 5173 端口未被占用
4. **VSCode 端口转发**: 使用远程开发时需配置端口转发
5. **图片上传**: 上传文件存储在 `backend/uploads/` 目录
6. **SELinux**: Linux 系统需配置端口权限

---

## 🎯 核心功能流程

### 用户打卡流程
1. 用户浏览旅游计划列表
2. 选择计划查看详情
3. 创建打卡清单
4. 按日程打卡 (上传照片、记录)
5. 完成后提交公开审核
6. 管理员审核通过
7. 打卡清单公开展示
8. 其他用户可查看和点赞

### 管理员审核流程
1. 查看待审核列表 (计划/打卡清单)
2. 查看详情内容
3. 批准或拒绝 (可填写拒绝原因)
4. 状态更新 (pending → approved/rejected)
5. 用户收到审核结果

---

## 📦 部署说明

详见 `DEPLOYMENT_LOCAL.md` 文档

### 快速部署命令
```bash
# 解压项目
tar -xzf trave_project_20251211_134632.tar.gz

# 安装依赖
cd backend && npm install
cd ../frontend && npm install

# 配置环境变量
cp backend/.env.example backend/.env
# 编辑 .env 文件

# 启动服务
./restart.sh
```

---

## 🔧 性能优化

1. **数据库索引**: 已在模型中配置关键字段索引
2. **MongoDB 聚合**: 公开打卡统计使用聚合查询
3. **相对路径存储**: 图片使用相对路径避免域名变更问题
4. **JWT 认证**: Token 过期时间配置
5. **Vite HMR**: 开发环境热更新

---

## 🐛 常见问题

### 服务启动失败
- 检查 MongoDB 是否运行: `sudo systemctl status mongod`
- 检查端口占用: `lsof -i :3000` 或 `lsof -i :5173`

### 页面一直加载
- 清除浏览器缓存 (Ctrl+Shift+R)
- 检查 VSCode 端口转发配置
- 查看浏览器控制台错误信息

### 图片上传失败
- 确保 `backend/uploads/` 目录存在
- 检查文件大小限制 (默认 5MB)
- 检查文件类型 (仅支持 jpg, jpeg, png, gif)

---

## 📞 技术支持

如有问题，请参考项目文档或查看日志：
- 后端日志: `/tmp/backend.log`
- 前端日志: `/tmp/frontend.log`

---

**生成时间**: 2025-12-24  
**版本**: v1.0
