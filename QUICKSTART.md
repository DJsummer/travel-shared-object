# 🚀 5分钟快速上手指南

## 第一步：检查系统要求

确保你已安装：
- ✅ Node.js 18+ 
- ✅ MongoDB 4.4+
- ✅ npm

```bash
node --version    # 应该显示 v18 或更高
npm --version     # 应该显示 9 或更高
mongod --version  # 检查 MongoDB
```

## 第二步：启动 MongoDB

### 选项 A：使用系统服务
```bash
sudo systemctl start mongodb
# 或
sudo systemctl start mongod
```

### 选项 B：使用 Docker（推荐新手）
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## 第三步：一键启动项目

```bash
cd /home/jdong/trave_project
./start.sh
```

脚本会自动：
1. ✅ 检查 MongoDB 状态
2. ✅ 安装所有依赖
3. ✅ 询问是否初始化示例数据（选择 'y'）
4. ✅ 启动前后端服务

## 第四步：访问应用

浏览器打开：**http://localhost:5173**

## 第五步：注册账号

1. 点击右上角"注册"
2. 填写信息：
   - 用户名：test_user
   - 邮箱：test@example.com
   - 密码：123456
3. 点击"注册"按钮

## 第六步：开始使用

✅ 你现在可以：
- 浏览旅游计划
- 使用筛选器
- 查看详细行程
- 搜索目的地

---

## 🎉 完成！

恭喜！你已经成功运行了旅游打卡计划网站。

## 📸 快速截图指南

### 首页
- 显示欢迎信息和热门目的地

### 计划列表页（/plans）
- 尝试筛选"西安"
- 尝试筛选"7天"
- 点击任意卡片

### 计划详情页
- 查看完整的7天行程
- 滚动查看每天的详细安排
- 查看天气、预算、交通信息

## ⚡ 常用命令

```bash
# 停止服务（Ctrl+C）

# 重新启动
./start.sh

# 重新初始化数据
cd backend && npm run seed

# 查看后端日志
cd backend && npm run dev

# 查看前端日志
cd frontend && npm run dev
```

## 🐛 遇到问题？

### MongoDB 连接失败
```bash
# 检查 MongoDB 状态
sudo systemctl status mongodb

# 重启 MongoDB
sudo systemctl restart mongodb
```

### 端口被占用
- 3000 端口被占用：修改 `backend/.env` 中的 PORT
- 5173 端口被占用：修改 `frontend/vite.config.ts` 中的 port

### 看不到数据
```bash
# 重新运行种子脚本
cd backend
npm run seed
```

## 📚 更多信息

- 详细文档：[README.md](README.md)
- 设置指南：[SETUP.md](SETUP.md)
- 项目总结：[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)

---

💡 **提示**：第一次运行时，所有依赖的安装可能需要几分钟，请耐心等待。
