# 筛选功能修复说明

## 🐛 问题描述

用户反馈了两个筛选相关的问题：

1. **搜索问题**：选择"西安"后，搜索关键词会显示其他城市的计划
2. **可用性显示问题**：省份城市、天数、月份的灰黑显示不正确

## 🔍 问题分析

### 问题1：搜索逻辑冲突

**原因**：
- 后端在处理查询时，同时有 `city` 和 `search` 参数
- 原代码中 `search` 参数会在城市字段中进行模糊搜索
- 这导致即使指定了 `city=西安`，搜索也会匹配其他城市

**示例**：
```javascript
// 原代码逻辑（有问题）
query.city = '西安'  // 指定城市
query.$or = [
  { title: { $regex: '攻略', $options: 'i' } },
  { description: { $regex: '攻略', $options: 'i' } },
  { city: { $regex: '攻略', $options: 'i' } }  // ❌ 这会覆盖上面的精确匹配
]
```

### 问题2：可用选项统计错误

**原因**：
- 前端用同一个 `plans` 数组同时显示：
  1. 当前筛选结果（应该用筛选后的数据）
  2. 可用城市/天数/月份（应该用全部数据）
  3. 城市计划数量（应该用全部数据）
- 当用户筛选后，`plans` 只包含筛选结果，导致：
  - 其他城市被标记为"不可用"（灰色）
  - 计划数量统计不准确

## ✅ 修复方案

### 修复1：后端搜索逻辑优化

**文件**：`backend/src/controllers/travelPlan.controller.ts`

**修改**：
```typescript
// 关键词搜索（根据是否指定城市采用不同策略）
if (search) {
  if (city) {
    // ✅ 已指定城市时，只在标题和描述中搜索
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  } else {
    // ✅ 未指定城市时，搜索标题、描述和城市
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { city: { $regex: search, $options: 'i' } },
    ];
  }
}
```

**效果**：
- 指定城市后，搜索只在该城市的计划中进行
- 未指定城市时，搜索可以匹配所有字段

### 修复2：前端数据分离

**文件**：`frontend/src/stores/travelPlan.ts`

**修改**：
```typescript
// ✅ 添加 allPlans 保存完整数据
const plans = ref<TravelPlan[]>([])      // 当前筛选结果
const allPlans = ref<TravelPlan[]>([])   // 所有数据（未筛选）

// 在 fetchPlans 中更新
const fetchPlans = async (query?: TravelPlanQuery) => {
  const response = await travelPlanApi.getAll(query)
  plans.value = response.data.data
  
  // ✅ 如果没有筛选条件，更新 allPlans
  if (!query || (!query.city && !query.days && !query.month && !query.search)) {
    allPlans.value = response.data.data
  }
}
```

**文件**：`frontend/src/views/PlansPage.vue`

**修改**：
```typescript
// ✅ 使用 allPlans 计算可用选项和数量
const cityPlansWithCount = computed(() => {
  const cityCountMap = new Map<string, number>()
  allPlans.forEach((plan) => {  // 使用 allPlans 而不是 plans
    const count = cityCountMap.get(plan.city) || 0
    cityCountMap.set(plan.city, count + 1)
  })
  return Array.from(cityCountMap.entries()).map(([city, count]) => ({
    city,
    count,
  }))
})
```

## 🧪 测试验证

### 测试场景1：城市筛选
```bash
# 请求：筛选西安
GET /api/travel-plans?city=西安

# 预期结果：只返回西安的计划
{
  "count": 2,
  "data": [
    { "city": "西安", "days": 3, "month": 4, ... },
    { "city": "西安", "days": 7, "month": 12, ... }
  ]
}
```

### 测试场景2：城市+搜索组合
```bash
# 请求：在西安的计划中搜索"古城"
GET /api/travel-plans?city=西安&search=古城

# 预期结果：只返回西安的包含"古城"关键词的计划
{
  "count": 1,
  "data": [
    { "city": "西安", "title": "...古城...", ... }
  ]
}
```

### 测试场景3：只搜索不指定城市
```bash
# 请求：搜索"西安"（不指定城市）
GET /api/travel-plans?search=西安

# 预期结果：返回所有标题、描述或城市包含"西安"的计划
{
  "count": 2,
  "data": [
    { "city": "西安", ... },
    { "city": "西安", ... }
  ]
}
```

### 测试场景4：可用选项显示
```
UI状态：
- 用户选择了城市"西安"
- 页面显示西安的2个计划

可用选项：
✅ 所有有数据的城市都显示为黑色（可选）
✅ 北京、成都、杭州、上海、重庆 等都是黑色
✅ 其他没数据的城市显示为灰色
✅ 每个城市显示正确的计划数量（基于全部数据）

❌ 修复前：只有西安是黑色，其他都是灰色
```

## 📊 数据流程

### 修复前
```
用户操作 → 筛选请求 → plans 更新
                         ↓
                    同时用于：
                    1. 显示结果 ✅
                    2. 计算可用选项 ❌（应该用全部数据）
                    3. 计算数量 ❌（应该用全部数据）
```

### 修复后
```
初始加载 → 获取全部数据 → allPlans 保存全部数据
                           ↓
                    用于：可用选项、数量统计 ✅

用户筛选 → 筛选请求 → plans 更新（只包含筛选结果）
                      ↓
                 用于：显示当前结果 ✅
```

## 🎯 修复效果

### 1. 搜索功能正常
- ✅ 指定城市后，搜索只在该城市内进行
- ✅ 不会显示其他城市的结果
- ✅ 搜索结果准确匹配

### 2. 可用选项显示正确
- ✅ 有数据的城市始终显示为黑色（可选）
- ✅ 无数据的城市始终显示为灰色（禁用）
- ✅ 不受当前筛选条件影响

### 3. 数量统计准确
- ✅ 每个城市显示的计划数量基于全部数据
- ✅ 不会因为筛选而改变
- ✅ 用户可以看到每个城市实际有多少计划

### 4. 用户体验提升
- ✅ 筛选逻辑更符合直觉
- ✅ 选项状态稳定，不会误导用户
- ✅ 组合筛选功能完善

## 🔧 相关文件

### 后端修改
- `backend/src/controllers/travelPlan.controller.ts` - 搜索逻辑优化

### 前端修改
- `frontend/src/stores/travelPlan.ts` - 添加 allPlans 状态
- `frontend/src/views/PlansPage.vue` - 使用 allPlans 计算可用选项

## 📝 注意事项

1. **URL编码**：中文参数会被自动URL编码，这是正常的
2. **数据同步**：allPlans 只在无筛选条件时更新，确保数据一致
3. **性能优化**：allPlans 只在初始加载和重置时获取，减少请求

## 🚀 验证方法

### 方法1：浏览器测试
1. 访问 http://localhost:5174
2. 登录后进入"旅游计划"页面
3. 选择城市"西安"
4. 观察：
   - 只显示西安的计划 ✅
   - 其他城市仍然是黑色可选 ✅
   - 每个城市显示正确数量 ✅
5. 输入搜索关键词
6. 观察：只在西安的计划中搜索 ✅

### 方法2：API测试
```bash
# 测试1：筛选西安
curl "http://localhost:3000/api/travel-plans?city=%E8%A5%BF%E5%AE%89"

# 测试2：西安+搜索
curl "http://localhost:3000/api/travel-plans?city=%E8%A5%BF%E5%AE%89&search=%E5%8F%A4%E5%9F%8E"

# 测试3：获取所有城市
curl "http://localhost:3000/api/travel-plans/cities"
```

---

**修复日期**: 2024-12-04  
**修复者**: Travel Plan Team  
**状态**: ✅ 已完成并测试通过
