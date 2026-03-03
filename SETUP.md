# 旅游打卡计划网站 - 快速开始指南

## 系统要求

- Node.js 18+ 
- MongoDB 4.4+
- npm 或 yarn

## 安装步骤

### 1. 安装根目录依赖

```bash
cd /home/jdong/trave_project
npm install
```

### 2. 安装后端依赖

```bash
cd backend
npm install
```

### 3. 安装前端依赖

```bash
cd ../frontend
npm install
```

### 4. 启动 MongoDB

确保 MongoDB 服务已启动。如果未启动，请运行：

```bash
# Ubuntu/Debian
sudo systemctl start mongodb
# 或
sudo systemctl start mongod

# 检查状态
sudo systemctl status mongodb
```

如果没有安装 MongoDB，可以使用 Docker：

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. 初始化数据库（填充示例数据）

```bash
cd backend
npm run seed
```

这将创建西安7日游的示例旅游计划数据。

### 6. 启动开发服务器

#### 方式 1：同时启动前后端（推荐）

```bash
cd /home/jdong/trave_project
npm run dev
```

#### 方式 2：分别启动

在一个终端启动后端：
```bash
cd backend
npm run dev
```

在另一个终端启动前端：
```bash
cd frontend
npm run dev
```

### 7. 访问应用

- 前端：http://localhost:5173
- 后端 API：http://localhost:3000
- API 健康检查：http://localhost:3000/health

## 测试账号

由于是新系统，需要先注册账号：

1. 访问 http://localhost:5173/register
2. 填写注册信息（用户名、邮箱、密码）
3. 注册成功后会自动登录

## 主要功能

### 游客（未登录）
- ✅ 浏览首页
- ✅ 查看所有旅游计划
- ✅ 按城市、天数筛选
- ✅ 查看详细行程

### 登录用户
- ✅ 所有游客功能
- ✅ 创建旅游计划（管理员功能，可扩展）

## API 端点

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息（需认证）

### 旅游计划相关
- `GET /api/travel-plans` - 获取所有旅游计划
  - 查询参数：`city`, `days`, `minDays`, `maxDays`, `search`
- `GET /api/travel-plans/:id` - 获取单个旅游计划详情
- `GET /api/travel-plans/cities` - 获取所有城市列表
- `GET /api/travel-plans/days` - 获取所有天数选项
- `POST /api/travel-plans` - 创建旅游计划（需认证）

## 项目结构

```
trave_project/
├── backend/                 # 后端服务
│   ├── src/
│   │   ├── config/         # 配置文件（数据库连接等）
│   │   ├── controllers/    # 控制器（业务逻辑）
│   │   ├── middleware/     # 中间件（认证、错误处理）
│   │   ├── models/         # 数据模型（User, TravelPlan）
│   │   ├── routes/         # 路由定义
│   │   ├── scripts/        # 脚本（数据填充）
│   │   ├── utils/          # 工具函数（JWT、密码加密）
│   │   └── server.ts       # 服务器入口
│   ├── .env                # 环境变量
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # 前端应用
│   ├── src/
│   │   ├── api/           # API 请求封装
│   │   ├── router/        # 路由配置
│   │   ├── stores/        # Pinia 状态管理
│   │   ├── views/         # 页面组件
│   │   ├── App.vue        # 根组件
│   │   ├── main.ts        # 应用入口
│   │   └── style.css      # 全局样式
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.ts
│
├── resource/              # 静态资源文件
│   └── xian_7.html       # 西安7日游原始HTML
│
├── package.json          # 根 package.json
└── README.md            # 项目说明
```

## 常见问题

### MongoDB 连接失败

确保 MongoDB 服务正在运行：
```bash
sudo systemctl status mongodb
```

如果需要修改数据库连接地址，编辑 `backend/.env` 文件中的 `MONGODB_URI`。

### 端口被占用

如果 3000 或 5173 端口被占用，可以修改：
- 后端端口：编辑 `backend/.env` 文件中的 `PORT`
- 前端端口：编辑 `frontend/vite.config.ts` 文件中的 `server.port`

### TypeScript 错误

如果遇到 TypeScript 类型错误，尝试：
```bash
# 重新安装依赖
rm -rf node_modules package-lock.json
npm install
```

## 下一步

1. 添加更多城市的旅游计划
2. 实现用户收藏功能
3. 添加评论和评分系统
4. 实现旅游计划分享功能
5. 添加图片上传功能
6. 实现旅游日记功能

## 技术支持

如有问题，请查看：
- 后端日志：后端终端输出
- 前端日志：浏览器控制台
- MongoDB 日志：`/var/log/mongodb/mongod.log`

祝你使用愉快！🎉
