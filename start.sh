#!/bin/bash

echo "🚀 旅游打卡计划网站 - 启动脚本"
echo "================================"
echo ""

# 检查 MongoDB 是否运行
echo "📊 检查 MongoDB 状态..."
if systemctl is-active --quiet mongod || systemctl is-active --quiet mongodb; then
    echo "✅ MongoDB 正在运行"
elif pgrep -x mongod > /dev/null; then
    echo "✅ MongoDB 正在运行"
else
    echo "⚠️  MongoDB 未运行"
    echo "请启动 MongoDB:"
    echo "  sudo systemctl start mongodb"
    echo "或使用 Docker:"
    echo "  docker run -d -p 27017:27017 --name mongodb mongo:latest"
    echo ""
    read -p "是否继续启动？(y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

echo ""
echo "📦 检查依赖..."

# 检查根目录依赖
if [ ! -d "node_modules" ]; then
    echo "安装根目录依赖..."
    npm install
fi

# 检查后端依赖
if [ ! -d "backend/node_modules" ]; then
    echo "安装后端依赖..."
    cd backend && npm install && cd ..
fi

# 检查前端依赖
if [ ! -d "frontend/node_modules" ]; then
    echo "安装前端依赖..."
    cd frontend && npm install && cd ..
fi

echo ""
echo "🌱 初始化数据库（如果需要）..."
read -p "是否需要初始化示例数据？(y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd backend && npm run seed && cd ..
fi

echo ""
echo "🎉 启动开发服务器..."
echo ""
echo "访问地址："
echo "  前端：http://localhost:5173"
echo "  后端：http://localhost:3000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

npm run dev
