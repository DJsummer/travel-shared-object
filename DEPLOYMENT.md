# 🌐 生产环境部署指南

## 部署前准备

### 1. 环境要求
- Node.js 18+ LTS
- MongoDB 4.4+
- Nginx（可选，用于反向代理）
- SSL 证书（可选，用于 HTTPS）

## 部署步骤

### 1. 准备服务器

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装 Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 安装 MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org

# 启动 MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 2. 克隆项目

```bash
cd /var/www
git clone <your-repo-url> trave_project
cd trave_project
```

### 3. 安装依赖

```bash
# 安装所有依赖
npm run install:all
```

### 4. 配置环境变量

```bash
cd backend
nano .env
```

**生产环境配置示例**：
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/travel_plan_prod
JWT_SECRET=your_very_strong_random_secret_key_here_change_this
JWT_EXPIRES_IN=7d
NODE_ENV=production
```

⚠️ **重要**：请使用强随机密钥替换 JWT_SECRET！

生成随机密钥：
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 5. 初始化数据库

```bash
cd backend
npm run seed
```

### 6. 构建前端

```bash
cd ../frontend
npm run build
```

这会在 `frontend/dist` 目录生成生产版本。

### 7. 使用 PM2 管理后端进程

```bash
# 安装 PM2
sudo npm install -g pm2

# 启动后端
cd ../backend
npm run build
pm2 start dist/server.js --name travel-api

# 设置开机自启
pm2 startup
pm2 save
```

### 8. 配置 Nginx

安装 Nginx：
```bash
sudo apt install nginx -y
```

创建配置文件：
```bash
sudo nano /etc/nginx/sites-available/travel-plan
```

配置内容：
```nginx
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名

    # 前端静态文件
    location / {
        root /var/www/trave_project/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # 后端 API 代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # 健康检查
    location /health {
        proxy_pass http://localhost:3000/health;
    }
}
```

启用配置：
```bash
sudo ln -s /etc/nginx/sites-available/travel-plan /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 9. 配置 SSL（可选但推荐）

使用 Let's Encrypt 免费 SSL：

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx -y

# 获取证书
sudo certbot --nginx -d your-domain.com
```

Certbot 会自动配置 HTTPS 并设置自动续期。

## 维护和监控

### 查看后端日志
```bash
pm2 logs travel-api
```

### 重启服务
```bash
pm2 restart travel-api
```

### 查看服务状态
```bash
pm2 status
```

### MongoDB 备份
```bash
# 备份数据库
mongodump --db travel_plan_prod --out /backup/mongodb/$(date +%Y%m%d)

# 恢复数据库
mongorestore --db travel_plan_prod /backup/mongodb/20240101/travel_plan_prod
```

### 设置定时备份
```bash
# 编辑 crontab
crontab -e

# 添加每天凌晨2点备份
0 2 * * * mongodump --db travel_plan_prod --out /backup/mongodb/$(date +\%Y\%m\%d)
```

## 更新部署

```bash
# 1. 拉取最新代码
cd /var/www/trave_project
git pull

# 2. 安装新依赖（如有）
npm run install:all

# 3. 构建前端
cd frontend
npm run build

# 4. 重启后端
cd ../backend
npm run build
pm2 restart travel-api

# 5. 重启 Nginx
sudo systemctl reload nginx
```

## 性能优化

### 1. Nginx 缓存配置

在 Nginx 配置中添加：
```nginx
# 静态文件缓存
location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 2. MongoDB 优化

```bash
# 进入 MongoDB shell
mongosh

# 创建索引
use travel_plan_prod
db.travelplans.createIndex({ city: 1, days: 1 })
db.travelplans.createIndex({ "tags": 1 })
```

### 3. 启用 Gzip 压缩

在 Nginx 配置中添加：
```nginx
gzip on;
gzip_vary on;
gzip_min_length 10240;
gzip_proxied expired no-cache no-store private auth;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

## 安全加固

### 1. 防火墙设置
```bash
# 允许 HTTP/HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# 允许 SSH（确保在启用 UFW 前设置）
sudo ufw allow 22/tcp

# 启用防火墙
sudo ufw enable
```

### 2. MongoDB 安全

```bash
# 进入 MongoDB shell
mongosh

# 创建管理员用户
use admin
db.createUser({
  user: "admin",
  pwd: "strong_password_here",
  roles: [ { role: "userAdminAnyDatabase", db: "admin" } ]
})

# 创建应用用户
use travel_plan_prod
db.createUser({
  user: "travel_app",
  pwd: "another_strong_password",
  roles: [ { role: "readWrite", db: "travel_plan_prod" } ]
})
```

修改 `backend/.env`：
```env
MONGODB_URI=mongodb://travel_app:another_strong_password@localhost:27017/travel_plan_prod
```

### 3. 限制 API 请求速率

安装 express-rate-limit：
```bash
cd backend
npm install express-rate-limit
```

在 `backend/src/server.ts` 中添加：
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15分钟
  max: 100 // 限制100个请求
});

app.use('/api/', limiter);
```

## 监控

### 1. 设置监控告警

使用 PM2 Plus（可选）：
```bash
pm2 link <secret> <public>
```

### 2. 日志轮转

安装 pm2-logrotate：
```bash
pm2 install pm2-logrotate
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

## 故障排查

### 后端无法启动
```bash
# 查看日志
pm2 logs travel-api --err

# 检查端口
sudo lsof -i :3000

# 检查环境变量
pm2 env 0
```

### MongoDB 连接失败
```bash
# 检查 MongoDB 状态
sudo systemctl status mongod

# 查看 MongoDB 日志
sudo tail -f /var/log/mongodb/mongod.log
```

### Nginx 502 错误
```bash
# 检查后端是否运行
pm2 status

# 检查 Nginx 日志
sudo tail -f /var/log/nginx/error.log

# 测试后端连接
curl http://localhost:3000/health
```

## 成本估算（参考）

### VPS 服务器
- 2 CPU + 4GB RAM + 50GB SSD: ~$10-20/月
- 推荐：DigitalOcean, Vultr, Linode

### 域名
- .com 域名: ~$10-15/年

### SSL 证书
- Let's Encrypt: 免费

### 总计
约 $120-240/年

## CDN 配置（可选）

使用 Cloudflare 免费 CDN：

1. 注册 Cloudflare 账号
2. 添加你的域名
3. 更新域名 DNS 到 Cloudflare
4. 启用 CDN 和缓存

---

## 📞 技术支持

部署遇到问题？
1. 查看日志文件
2. 检查 [常见问题](SETUP.md#常见问题)
3. 提交 Issue

祝部署顺利！🚀
