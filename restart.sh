#!/bin/bash
# 旅游打卡项目 - 快速重启脚本

echo "🔄 正在重启旅游打卡项目..."

# 停止所有服务
echo "⏹️  停止旧服务..."
pkill -f "node.*(vite|nodemon)" 2>/dev/null
sleep 2

# 检查 MongoDB
if ! pgrep -x mongod > /dev/null; then
    echo "⚠️  MongoDB 未运行，正在启动..."
    sudo systemctl start mongod
    sleep 2
fi

# 启动后端
echo "🚀 启动后端服务..."
cd /home/jdong/trave_project/backend
nohup npm run dev > /tmp/backend.log 2>&1 < /dev/null &
sleep 3

# 启动前端
echo "🎨 启动前端服务..."
cd /home/jdong/trave_project/frontend
nohup npm run dev > /tmp/frontend.log 2>&1 < /dev/null &
sleep 3

# 检查服务状态
echo ""
echo "📊 服务状态："
if ss -tln | grep -q ":3000"; then
    echo "  ✅ 后端运行中 (端口 3000)"
else
    echo "  ❌ 后端启动失败"
    echo "  查看日志: tail -30 /tmp/backend.log"
fi

if ss -tln | grep -q ":5173"; then
    echo "  ✅ 前端运行中 (端口 5173)"
else
    echo "  ❌ 前端启动失败"
    echo "  查看日志: tail -30 /tmp/frontend.log"
fi

echo ""
echo "🌐 访问地址："
echo "  本地访问: http://localhost:5173"
echo "  网络访问: http://192.168.0.108:5173"
echo ""
echo "📝 查看日志："
echo "  后端: tail -f /tmp/backend.log"
echo "  前端: tail -f /tmp/frontend.log"
echo ""
echo "✨ 启动完成！"
