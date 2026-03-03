#!/bin/bash

# 旅游打卡项目 - 快速安装脚本
# 适用于有 Node.js 和 MongoDB 的新机器

set -e

echo "================================================"
echo "   旅游打卡项目 - 快速安装"
echo "================================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检查 Node.js
echo -e "${YELLOW}检查 Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ 未找到 Node.js，请先安装 Node.js (v18+)${NC}"
    exit 1
fi
NODE_VERSION=$(node -v)
echo -e "${GREEN}✅ Node.js 版本: $NODE_VERSION${NC}"

# 检查 npm
echo -e "${YELLOW}检查 npm...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ 未找到 npm${NC}"
    exit 1
fi
NPM_VERSION=$(npm -v)
echo -e "${GREEN}✅ npm 版本: $NPM_VERSION${NC}"

# 检查 MongoDB
echo -e "${YELLOW}检查 MongoDB...${NC}"
if ! command -v mongod &> /dev/null && ! command -v mongosh &> /dev/null; then
    echo -e "${RED}⚠️  未找到 MongoDB${NC}"
    echo -e "${YELLOW}请按照以下方式安装 MongoDB:${NC}"
    echo ""
    echo "Ubuntu/Debian:"
    echo "  wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -"
    echo "  echo 'deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse' | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list"
    echo "  sudo apt-get update && sudo apt-get install -y mongodb-org"
    echo ""
    echo "macOS:"
    echo "  brew tap mongodb/brew"
    echo "  brew install mongodb-community"
    echo ""
    read -p "是否继续（不检查MongoDB）？(y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo -e "${GREEN}✅ MongoDB 已安装${NC}"
fi

echo ""
echo -e "${YELLOW}📦 开始安装项目依赖...${NC}"
echo ""

# 安装后端依赖
echo -e "${YELLOW}安装后端依赖...${NC}"
cd backend
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 后端依赖安装完成${NC}"
else
    echo -e "${RED}❌ 后端依赖安装失败${NC}"
    exit 1
fi
cd ..

# 安装前端依赖
echo -e "${YELLOW}安装前端依赖...${NC}"
cd frontend
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 前端依赖安装完成${NC}"
else
    echo -e "${RED}❌ 前端依赖安装失败${NC}"
    exit 1
fi
cd ..

# 安装根目录依赖
echo -e "${YELLOW}安装根目录依赖...${NC}"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 根目录依赖安装完成${NC}"
else
    echo -e "${RED}❌ 根目录依赖安装失败${NC}"
    exit 1
fi

# 检查 .env 文件
echo ""
echo -e "${YELLOW}检查环境配置...${NC}"
if [ ! -f "backend/.env" ]; then
    echo -e "${YELLOW}创建 backend/.env 文件...${NC}"
    cat > backend/.env << EOF
# MongoDB 连接
MONGODB_URI=mongodb://localhost:27017/travel_plan

# JWT 密钥（生产环境请修改此密钥）
JWT_SECRET=your-super-secret-jwt-key-$(date +%s)-change-this

# 服务器端口
PORT=3000

# 环境
NODE_ENV=development
EOF
    echo -e "${GREEN}✅ 已创建 backend/.env 文件${NC}"
else
    echo -e "${GREEN}✅ backend/.env 文件已存在${NC}"
fi

# 创建 uploads 目录
echo -e "${YELLOW}创建上传目录...${NC}"
mkdir -p backend/uploads
echo -e "${GREEN}✅ 上传目录创建完成${NC}"

echo ""
echo -e "${GREEN}================================================${NC}"
echo -e "${GREEN}   🎉 安装完成！${NC}"
echo -e "${GREEN}================================================${NC}"
echo ""
echo -e "${YELLOW}下一步:${NC}"
echo ""
echo "1. 确保 MongoDB 正在运行:"
echo "   Linux: sudo systemctl start mongod"
echo "   macOS: brew services start mongodb-community"
echo ""
echo "2. (可选) 初始化示例数据:"
echo "   cd backend && npm run seed"
echo ""
echo "3. 启动项目:"
echo "   ./start.sh"
echo ""
echo "   或者分别启动:"
echo "   后端: cd backend && npm run dev"
echo "   前端: cd frontend && npm run dev"
echo ""
echo "4. 访问应用:"
echo "   前端: http://localhost:5173"
echo "   后端: http://localhost:3000/api"
echo ""
echo -e "${YELLOW}详细部署说明请查看: DEPLOYMENT_LOCAL.md${NC}"
echo ""
