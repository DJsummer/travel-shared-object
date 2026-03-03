# 复制计划功能说明

## 功能概述

用户可以在公共计划中挑选喜欢的计划并复制为自己的计划来修改。修改后的计划用户可以提交审核后发布到公共计划中让别人浏览。

## 实现详情

### 1. 后端实现

#### API 端点
- **路由**: `POST /api/travel-plans/:id/copy`
- **权限**: 需要登录认证
- **功能**: 复制已审核通过的公共计划为用户的草稿计划

#### 核心逻辑 (travelPlan.controller.ts)
```typescript
export const copyTravelPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  // 1. 验证用户登录状态
  // 2. 查找原计划
  // 3. 验证只能复制已审核通过的公共计划
  // 4. 复制计划内容（除了 ID、时间戳等系统字段）
  // 5. 设置新计划属性：
  //    - createdBy: 当前用户
  //    - submissionStatus: 'draft' (草稿状态)
  //    - isPublic: false (默认不公开)
  //    - title: 原标题 + " (副本)"
  //    - 清空审核相关字段
  // 6. 保存并返回新计划
}
```

#### 权限控制
- ✅ 只能复制 `submissionStatus === 'approved'` 的计划
- ✅ 只能复制 `isPublic === true` 的计划
- ✅ 需要用户登录认证

### 2. 前端实现

#### PlansPage.vue (计划列表页)
**UI 改动**:
- 移除卡片整体点击事件
- 添加"查看详情"按钮
- 添加"复制到我的"按钮（登录用户可见）
- 按钮使用响应式布局，并排显示

**交互流程**:
```
用户点击"复制到我的" 
  ↓
调用 travelPlanApi.copy(id)
  ↓
显示成功提示
  ↓
自动跳转到 MyPage (/my)
```

#### PlanDetailPage.vue (计划详情页)
**UI 改动**:
- 在标题右侧按钮组添加"复制到我的"按钮
- 与"收藏"按钮并列显示
- 使用绿色渐变背景突出显示

**交互流程**:
```
用户点击"复制到我的"
  ↓
调用 travelPlanApi.copy(plan._id)
  ↓
显示成功提示
  ↓
自动跳转到 MyPage (/my)
```

#### API 客户端 (travelPlan.ts)
```typescript
copy: (id: string) =>
  apiClient.post<{ success: boolean; message: string; data: TravelPlan }>(
    `/travel-plans/${id}/copy`
  )
```

### 3. 完整工作流程

#### 用户视角
1. **浏览计划**: 在 PlansPage 或 PlanDetailPage 浏览公共计划
2. **复制计划**: 点击"复制到我的"按钮
3. **查看副本**: 自动跳转到 MyPage，看到新复制的计划（标题带"副本"）
4. **编辑计划**: 在 MyPage 编辑计划内容（城市、天数、行程等）
5. **提交审核**: 点击"提交审核"按钮
6. **等待审核**: 计划状态变为 `pending`
7. **审核通过**: 管理员审核通过后，计划变为 `approved` 并显示在公共列表

#### 计划状态流转
```
原计划 (approved, public)
  ↓ 复制
新计划 (draft, private, 标题+"副本")
  ↓ 用户编辑
新计划 (draft, private)
  ↓ 提交审核
新计划 (pending, private)
  ↓ 管理员审核
新计划 (approved, public) → 出现在公共列表
```

### 4. 关键特性

#### 复制的内容
✅ **会复制**:
- 国家、城市
- 标题（加"副本"后缀）、描述
- 天数、月份
- 封面图片
- 季节、最佳时间
- 天气信息
- 预算信息
- 交通方式
- 标签
- 每日行程 (dayPlans)
- 亮点 (highlights)
- 建议 (tips)

❌ **不会复制**:
- 计划 ID
- 创建者 (设为当前用户)
- 创建/更新时间
- 审核状态 (重置为 draft)
- 公开状态 (重置为 false)
- 提交时间
- 审核时间
- 拒绝原因

#### 权限保障
- 未登录用户：不显示"复制到我的"按钮
- 登录用户：可复制任何公共审核通过的计划
- 复制后的计划完全属于用户，可自由编辑

#### 编辑与重新审核
根据之前实现的功能：
- 用户编辑自己的 draft 计划：可直接保存
- 用户编辑自己的 approved 计划：保存后状态变回 draft，需重新提交审核
- 管理员编辑任何计划：不改变审核状态

### 5. 用户体验优化

#### 提示信息
- **复制成功**: "✨ 计划复制成功，您可以在'我的'页面中编辑和提交\n\n📝 您可以在'我的'页面中查看和编辑复制的计划。"
- **复制失败**: "复制计划失败，请稍后重试"
- **权限不足**: "只能复制已审核通过的公共计划"

#### 视觉反馈
- "复制到我的"按钮使用绿色渐变 (from-green-500 to-teal-500)
- 按钮带图标 (fas fa-copy)
- hover 效果：scale-110 + 阴影
- 成功后自动跳转到 MyPage

#### 标题标识
- 复制的计划标题自动添加 " (副本)" 后缀
- 用户可以在编辑时修改标题去掉后缀

## 测试场景

### 场景 1: 基本复制流程
1. 以普通用户身份登录
2. 访问 PlansPage，找到一个公共计划
3. 点击"复制到我的"按钮
4. 验证成功提示
5. 验证自动跳转到 MyPage
6. 在 MyPage 找到新复制的计划（带"副本"标识）
7. 验证计划状态为 draft

### 场景 2: 编辑并提交
1. 复制一个公共计划
2. 在 MyPage 编辑计划（修改标题、描述、行程等）
3. 点击"提交审核"
4. 验证状态变为 pending
5. 以管理员身份登录
6. 在 AdminPage 审核并通过
7. 验证计划出现在公共列表

### 场景 3: 权限测试
1. 未登录状态访问 PlansPage
2. 验证不显示"复制到我的"按钮
3. 只显示"查看详情"按钮

### 场景 4: 详情页复制
1. 访问 PlanDetailPage
2. 点击标题旁的"复制到我的"按钮
3. 验证复制成功并跳转

### 场景 5: 多次复制
1. 复制同一个计划多次
2. 验证每次都创建新的独立副本
3. 每个副本都可以独立编辑和提交

## 文件变更清单

### 后端
- ✅ `backend/src/controllers/travelPlan.controller.ts` - 添加 copyTravelPlan 函数
- ✅ `backend/src/routes/travelPlan.routes.ts` - 添加复制路由

### 前端
- ✅ `frontend/src/api/travelPlan.ts` - 添加 copy 方法
- ✅ `frontend/src/views/PlansPage.vue` - 添加复制按钮和处理函数
- ✅ `frontend/src/views/PlanDetailPage.vue` - 添加复制按钮和处理函数

## 技术要点

### TypeScript 类型安全
- 使用 `AuthRequest` 类型确保用户认证信息
- 使用 `TravelPlan` 接口保证数据结构一致性
- 使用 `any` 类型处理 mongoose 的 `toObject()` 返回值

### 数据清理
```typescript
const planData: any = originalPlan.toObject();
delete planData._id;
delete planData.createdAt;
delete planData.updatedAt;
delete planData.__v;
```

### 响应式设计
- 按钮在移动端和桌面端自适应
- 使用 flex 布局实现按钮组

### 错误处理
- API 层捕获网络错误
- 后端验证计划存在性和权限
- 前端显示友好的错误提示

## 后续扩展建议

1. **复制历史跟踪**: 记录计划的原始来源，显示"复制自XXX"
2. **批量复制**: 允许用户一次复制多个计划
3. **复制统计**: 显示计划被复制的次数
4. **版本管理**: 支持计划的多版本管理
5. **模板库**: 将热门计划设为模板，快速创建
6. **个性化推荐**: 根据用户喜好推荐可复制的计划

## 总结

✅ 完整实现了计划复制功能
✅ 支持完整的编辑-审核-发布流程
✅ 权限控制完善
✅ 用户体验友好
✅ 代码健壮，错误处理完整
