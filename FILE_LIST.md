# 📂 项目文件清单

## 📚 文档文件（根目录）
- `README.md` - 项目主文档，包含功能介绍、技术栈、快速开始
- `QUICKSTART.md` - 5分钟快速上手指南
- `SETUP.md` - 详细的安装和设置指南
- `PROJECT_SUMMARY.md` - 项目完整总结，包含架构、功能、技术选型
- `DEPLOYMENT.md` - 生产环境部署指南
- `package.json` - 根项目配置，包含并行启动脚本
- `.gitignore` - Git 忽略文件配置
- `start.sh` - 一键启动脚本（可执行）

## 🎨 前端文件（frontend/）

### 配置文件
- `package.json` - 前端依赖和脚本
- `tsconfig.json` - TypeScript 配置
- `tsconfig.node.json` - Vite TypeScript 配置
- `vite.config.ts` - Vite 构建配置
- `tailwind.config.js` - Tailwind CSS 配置
- `postcss.config.js` - PostCSS 配置
- `index.html` - HTML 入口文件

### 源代码（src/）
- `main.ts` - 应用入口文件
- `App.vue` - 根组件
- `style.css` - 全局样式（Tailwind）

### API 模块（src/api/）
- `client.ts` - Axios 客户端配置，包含拦截器
- `auth.ts` - 认证相关 API（登录、注册）
- `travelPlan.ts` - 旅游计划相关 API

### 路由（src/router/）
- `index.ts` - Vue Router 配置，包含路由守卫

### 状态管理（src/stores/）
- `auth.ts` - 用户认证状态（Pinia）
- `travelPlan.ts` - 旅游计划状态（Pinia）

### 页面组件（src/views/）
- `HomePage.vue` - 首页（英雄区域、特色、热门目的地）
- `LoginPage.vue` - 登录页
- `RegisterPage.vue` - 注册页
- `PlansPage.vue` - 旅游计划列表页（筛选、搜索）
- `PlanDetailPage.vue` - 旅游计划详情页（完整行程）

## 🔧 后端文件（backend/）

### 配置文件
- `package.json` - 后端依赖和脚本
- `tsconfig.json` - TypeScript 配置
- `.env` - 环境变量（已创建）
- `.env.example` - 环境变量示例

### 源代码（src/）
- `server.ts` - Express 服务器入口

### 配置模块（src/config/）
- `database.ts` - MongoDB 连接配置

### 数据模型（src/models/）
- `User.model.ts` - 用户模型（username, email, password）
- `TravelPlan.model.ts` - 旅游计划模型（完整结构）

### 控制器（src/controllers/）
- `auth.controller.ts` - 认证控制器（注册、登录、获取用户）
- `travelPlan.controller.ts` - 旅游计划控制器（CRUD、筛选）

### 路由（src/routes/）
- `auth.routes.ts` - 认证路由定义
- `travelPlan.routes.ts` - 旅游计划路由定义

### 中间件（src/middleware/）
- `auth.middleware.ts` - JWT 认证中间件
- `errorHandler.ts` - 全局错误处理中间件

### 工具函数（src/utils/）
- `auth.util.ts` - JWT 和密码加密工具

### 脚本（src/scripts/）
- `seed.ts` - 数据库初始化脚本（西安7日游数据）

## 📦 资源文件（resource/）
- `xian_7.html` - 西安7日游原始HTML文件（参考）

## 📊 统计信息

### 文件数量
- **文档**: 6 个
- **前端源文件**: 16 个（.ts/.vue）
- **后端源文件**: 14 个（.ts）
- **配置文件**: 10 个
- **总计**: ~46 个主要文件

### 代码行数估算
- **前端**: ~2,000 行
- **后端**: ~1,500 行
- **配置**: ~300 行
- **文档**: ~2,000 行
- **总计**: ~5,800 行

### 功能模块
- ✅ 用户认证系统
- ✅ 旅游计划管理
- ✅ 筛选和搜索
- ✅ 详细行程展示
- ✅ 响应式设计

## 🎯 关键文件说明

### 必须配置的文件
1. `backend/.env` - 环境变量（已创建，可修改）
2. `backend/src/scripts/seed.ts` - 初始数据（已包含西安数据）

### 主要入口文件
1. `backend/src/server.ts` - 后端服务器启动
2. `frontend/src/main.ts` - 前端应用启动
3. `start.sh` - 一键启动脚本

### API 定义文件
1. `backend/src/routes/*.routes.ts` - 路由定义
2. `backend/src/controllers/*.controller.ts` - 业务逻辑
3. `frontend/src/api/*.ts` - API 调用封装

### 数据模型文件
1. `backend/src/models/User.model.ts` - 用户数据结构
2. `backend/src/models/TravelPlan.model.ts` - 旅游计划数据结构

### 页面组件文件
1. `frontend/src/views/*.vue` - 所有页面组件
2. `frontend/src/App.vue` - 根组件

## 📝 依赖包

### 前端主要依赖
- vue@3.4.0
- vue-router@4.2.5
- pinia@2.1.7
- axios@1.6.5
- vite@5.0.11
- typescript@5.3.3
- tailwindcss@3.4.1

### 后端主要依赖
- express@4.18.2
- mongoose@8.0.3
- jsonwebtoken@9.0.2
- bcryptjs@2.4.3
- cors@2.8.5
- typescript@5.3.3

## 🔄 项目工作流

### 开发流程
```
1. 修改代码
2. 自动热更新（Vite HMR + Nodemon）
3. 浏览器自动刷新
4. 测试功能
5. 提交代码
```

### 部署流程
```
1. 构建前端（npm run build:frontend）
2. 构建后端（npm run build:backend）
3. 上传到服务器
4. 配置 Nginx
5. 使用 PM2 启动
```

## 📂 未来可能添加的文件

### 功能扩展
- `frontend/src/views/ProfilePage.vue` - 用户个人页面
- `frontend/src/views/FavoritesPage.vue` - 收藏页面
- `backend/src/models/Comment.model.ts` - 评论模型
- `backend/src/controllers/favorite.controller.ts` - 收藏控制器

### 测试文件
- `frontend/src/**/*.spec.ts` - 前端单元测试
- `backend/src/**/*.test.ts` - 后端单元测试
- `e2e/*.spec.ts` - 端到端测试

### 文档
- `API.md` - API 详细文档
- `CONTRIBUTING.md` - 贡献指南
- `CHANGELOG.md` - 更新日志

---

## 🗂️ 文件组织原则

### 前端
- **按功能分层**: api → stores → views
- **单一职责**: 每个文件只负责一个功能
- **类型安全**: 所有文件使用 TypeScript

### 后端
- **MVC 架构**: models → controllers → routes
- **中间件分离**: 认证、错误处理独立
- **工具函数**: 可复用逻辑抽取到 utils

### 文档
- **分级详细**: QUICKSTART → README → SETUP → DEPLOYMENT
- **场景导向**: 不同用户查看不同文档
- **持续更新**: 随功能更新文档

---

💡 **提示**: 所有源代码文件都有详细的注释和类型定义，便于理解和维护。
