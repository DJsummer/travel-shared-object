#!/bin/bash

# 测试筛选功能的脚本

BASE_URL="http://localhost:3000"

echo "🧪 测试旅游计划筛选功能"
echo "================================"
echo ""

echo "1️⃣ 测试：获取所有计划"
curl -s "${BASE_URL}/api/travel-plans" | jq '.count, .data[].city'
echo ""

echo "2️⃣ 测试：筛选西安的计划"
curl -s "${BASE_URL}/api/travel-plans?city=西安" | jq '.count, .data[].city'
echo ""

echo "3️⃣ 测试：搜索关键词'西安'（不指定城市）"
curl -s "${BASE_URL}/api/travel-plans?search=西安" | jq '.count, .data[].city'
echo ""

echo "4️⃣ 测试：指定城市西安 + 搜索关键词'古城'（应该只返回西安的）"
curl -s "${BASE_URL}/api/travel-plans?city=西安&search=古城" | jq '.count, .data[].city'
echo ""

echo "5️⃣ 测试：获取所有可用城市"
curl -s "${BASE_URL}/api/travel-plans/cities" | jq '.data'
echo ""

echo "6️⃣ 测试：获取所有可用天数"
curl -s "${BASE_URL}/api/travel-plans/days" | jq '.data'
echo ""

echo "7️⃣ 测试：获取所有可用月份"
curl -s "${BASE_URL}/api/travel-plans/months" | jq '.data'
echo ""

echo "✅ 测试完成！"
