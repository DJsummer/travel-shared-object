# 旅游打卡项目 - 本地部署指南

## 项目打包文件
- 文件名: `trave_project_20251211_133705.tar.gz`
- 位置: `/tmp/trave_project_20251211_133705.tar.gz`

## 系统要求

### 必需软件
- **Node.js**: v18.x 或更高版本
- **MongoDB**: v5.x 或更高版本
- **操作系统**: Linux / macOS / Windows (推荐使用Linux或macOS)

### 端口要求
- 前端: 5173 (可配置)
- 后端: 3000 (可配置)
- MongoDB: 27017 (默认端口)

## 部署步骤

### 1. 解压项目

```bash
# 创建项目目录
mkdir -p ~/trave_project
cd ~/trave_project

# 解压项目文件
tar -xzf trave_project_20251211_133705.tar.gz
```

### 2. 安装 MongoDB

#### Linux (Ubuntu/Debian)
```bash
# 导入 MongoDB 公钥
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# 添加 MongoDB 源
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu $(lsb_release -sc)/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# 更新并安装
sudo apt-get update
sudo apt-get install -y mongodb-org

# 启动 MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# 验证安装
mongosh --eval "db.version()"
```

#### macOS
```bash
# 使用 Homebrew 安装
brew tap mongodb/brew
brew install mongodb-community

# 启动 MongoDB
brew services start mongodb-community

# 验证安装
mongosh --eval "db.version()"
```

#### Windows
1. 下载 MongoDB Community Server: https://www.mongodb.com/try/download/community
2. 运行安装程序
3. 添加到系统PATH
4. 启动 MongoDB 服务

### 3. 安装项目依赖

```bash
cd ~/trave_project

# 安装后端依赖
cd backend
npm install

# 返回项目根目录
cd ..

# 安装前端依赖
cd frontend
npm install

# 返回项目根目录
cd ..

# 安装根目录依赖（用于并发启动）
npm install
```

### 4. 配置环境变量

#### 后端配置
创建 `backend/.env` 文件（如果不存在）：

```bash
# MongoDB 连接
MONGODB_URI=mongodb://localhost:27017/travel_plan

# JWT 密钥（请更改为您自己的密钥）
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# 服务器端口
PORT=3000

# 环境
NODE_ENV=development
```

#### 前端配置
前端已配置代理，无需额外配置。如需修改，编辑 `frontend/vite.config.ts`。

### 5. 初始化数据库

```bash
cd backend

# 运行数据填充脚本（可选，创建示例数据）
npm run seed

cd ..
```

### 6. 启动项目

#### 方式一：使用启动脚本（推荐）

```bash
# 赋予执行权限
chmod +x start.sh

# 运行启动脚本
./start.sh
```

启动脚本会：
1. 检查 MongoDB 状态
2. 询问是否初始化示例数据
3. 同时启动前端和后端服务

#### 方式二：手动启动

**启动后端**（新终端窗口）：
```bash
cd backend
npm run dev
```

**启动前端**（新终端窗口）：
```bash
cd frontend
npm run dev
```

#### 方式三：并发启动

```bash
# 在项目根目录
npm run dev
```

### 7. 访问应用

- **前端地址**: http://localhost:5173
- **后端API**: http://localhost:3000/api

### 8. 创建管理员账号（可选）

```bash
cd backend
npm run create-admin
```

按提示输入管理员信息。

## 默认测试账号

如果运行了数据填充脚本，可使用以下账号：

### 管理员账号
- 用户名: `admin`
- 密码: `admin123`

### 普通用户
- 用户名: `testuser`
- 密码: `test123`

## 项目结构

```
trave_project/
├── backend/              # 后端代码
│   ├── src/
│   │   ├── controllers/  # 控制器
│   │   ├── models/       # 数据模型
│   │   ├── routes/       # 路由
│   │   ├── middleware/   # 中间件
│   │   ├── config/       # 配置
│   │   ├── scripts/      # 脚本（初始化数据等）
│   │   └── server.ts     # 入口文件
│   ├── uploads/          # 上传文件目录
│   ├── package.json
│   └── tsconfig.json
├── frontend/             # 前端代码
│   ├── src/
│   │   ├── api/          # API接口
│   │   ├── components/   # 组件
│   │   ├── views/        # 页面
│   │   ├── stores/       # 状态管理
│   │   ├── router/       # 路由
│   │   └── main.ts       # 入口文件
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
├── start.sh              # 启动脚本
├── package.json          # 根package.json
└── README.md             # 项目说明

```

## 常见问题

### Q1: MongoDB 连接失败
**问题**: `MongoNetworkError: connect ECONNREFUSED 127.0.0.1:27017`

**解决方案**:
```bash
# 检查 MongoDB 是否运行
sudo systemctl status mongod  # Linux
brew services list             # macOS

# 如果未运行，启动它
sudo systemctl start mongod    # Linux
brew services start mongodb-community  # macOS
```

### Q2: 端口被占用
**问题**: `Error: listen EADDRINUSE: address already in use :::3000`

**解决方案**:
```bash
# 查找占用端口的进程
lsof -i :3000  # 或 netstat -nlp | grep 3000

# 杀死进程
kill -9 <PID>

# 或修改端口，在 backend/.env 中设置：
PORT=3001
```

### Q3: 前端无法连接后端
**问题**: API请求失败，Network Error

**解决方案**:
1. 确保后端已启动并在 http://localhost:3000 运行
2. 检查 `frontend/vite.config.ts` 中的代理配置
3. 清除浏览器缓存并刷新

### Q4: npm install 失败
**问题**: 依赖安装失败

**解决方案**:
```bash
# 清理缓存
npm cache clean --force

# 删除 node_modules 和 package-lock.json
rm -rf node_modules package-lock.json

# 重新安装
npm install

# 如果还是失败，尝试使用国内镜像
npm config set registry https://registry.npmmirror.com
npm install
```

### Q5: TypeScript 编译错误
**问题**: 启动时出现 TS 编译错误

**解决方案**:
```bash
# 确保安装了 TypeScript
npm install -g typescript ts-node

# 重新安装项目依赖
cd backend
npm install
cd ../frontend
npm install
```

## 生产环境部署

### 构建前端

```bash
cd frontend
npm run build
```

构建产物在 `frontend/dist` 目录。

### 配置 Nginx (可选)

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /path/to/trave_project/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # 后端 API
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    # 上传文件
    location /uploads {
        proxy_pass http://localhost:3000;
    }
}
```

### 使用 PM2 管理后端进程

```bash
# 安装 PM2
npm install -g pm2

# 启动后端
cd backend
pm2 start npm --name "travel-backend" -- run dev

# 查看状态
pm2 status

# 查看日志
pm2 logs travel-backend

# 设置开机自启
pm2 startup
pm2 save
```

## 性能优化建议

1. **数据库索引**: 已在模型中配置，确保生产环境中索引已创建
2. **静态资源**: 使用 CDN 托管图片和静态资源
3. **缓存**: 考虑使用 Redis 缓存热门数据
4. **负载均衡**: 多实例部署时使用 Nginx 负载均衡
5. **MongoDB 复制集**: 生产环境建议使用 MongoDB 复制集

## 备份数据库

```bash
# 备份
mongodump --db travel_plan --out /backup/mongodb/$(date +%Y%m%d)

# 恢复
mongorestore --db travel_plan /backup/mongodb/20251211/travel_plan
```

## 更新项目

```bash
# 停止服务
pkill -f "node.*backend"
pkill -f "vite"

# 拉取新代码（如果使用 git）
git pull

# 更新依赖
cd backend && npm install
cd ../frontend && npm install

# 重启服务
./start.sh
```

## 技术栈

- **前端**: Vue 3 + TypeScript + Vite + Tailwind CSS + Pinia
- **后端**: Node.js + Express + TypeScript + MongoDB + Mongoose
- **认证**: JWT
- **文件上传**: Multer

## 功能特性

✅ 用户注册登录
✅ 旅游计划浏览和搜索
✅ 打卡清单功能
✅ 计划提交审核（管理员）
✅ 打卡清单公开分享
✅ 点赞系统
✅ 封面图片上传
✅ 响应式设计

## 联系支持

如有问题，请查看项目文档或联系开发团队。

## 许可证

本项目仅供学习和个人使用。
