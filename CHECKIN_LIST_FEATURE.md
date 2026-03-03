# 打卡清单功能完整实现文档

## 功能概述

用户可以将公共计划或自己创建的计划加入到个人的打卡清单中，创建一个可追踪、可打卡的旅行计划副本。

## 实现的功能

### 1. 后端实现

#### 数据模型 (`backend/src/models/CheckInList.model.ts`)
- **CheckInList** 模型：存储用户的打卡清单
  - `userId`: 用户ID
  - `planId`: 原计划ID（用于防止重复加入）
  - `title`: 计划标题
  - `description`: 计划描述
  - `city`: 城市
  - `days`: 天数
  - `coverImage`: 封面图片
  - `dayPlans[]`: 每日计划数组
    - 每个活动包含：
      - `checked`: 是否已打卡（布尔值）
      - `checkedAt`: 打卡时间
      - `photos`: 打卡照片数组
      - `note`: 打卡笔记
  - `checkedActivities`: 已打卡活动数
  - `totalActivities`: 总活动数
  - `progress`: 完成进度百分比
  - `status`: 状态（'ongoing' 或 'completed'）

#### 控制器 (`backend/src/controllers/checkInList.controller.ts`)
- `createCheckInList`: 从原计划创建打卡清单副本
- `getMyCheckInLists`: 获取用户的所有打卡清单
- `getCheckInListById`: 获取特定打卡清单详情
- `updateCheckInActivity`: 更新活动打卡状态、照片、笔记
- `deleteCheckInList`: 删除打卡清单
- `checkIfJoined`: 检查用户是否已加入某计划

#### 路由 (`backend/src/routes/checkInList.routes.ts`)
- `POST /api/checkin-lists` - 创建打卡清单
- `GET /api/checkin-lists/my` - 获取我的打卡清单
- `GET /api/checkin-lists/:id` - 获取打卡清单详情
- `PUT /api/checkin-lists/:id/activities` - 更新活动打卡
- `DELETE /api/checkin-lists/:id` - 删除打卡清单
- `GET /api/checkin-lists/check/:planId` - 检查是否已加入

### 2. 前端实现

#### API接口 (`frontend/src/api/checkInList.ts`)
类型定义：
- `CheckInActivity`: 打卡活动接口
- `CheckInDayPlan`: 每日打卡计划接口
- `CheckInList`: 打卡清单接口

API方法：
- `create(planId)`: 创建打卡清单
- `getMyLists()`: 获取我的打卡清单
- `getById(id)`: 获取打卡清单详情
- `updateActivity(id, data)`: 更新活动打卡
- `delete(id)`: 删除打卡清单
- `checkIfJoined(planId)`: 检查是否已加入

#### 页面组件

##### 1. PlanDetailPage.vue（更新）
功能：
- 显示"加入打卡清单"按钮
- 如果已加入，显示"查看打卡清单"按钮
- 自动检查用户是否已加入此计划
- 点击加入后跳转到打卡清单详情页

##### 2. CheckInListDetailPage.vue（新建）
路由：`/checkin-list/:id`

功能：
- 显示计划基本信息（标题、城市、天数）
- 进度条展示完成百分比
- 按天数组织活动列表
- 每个活动可以：
  - 勾选打卡状态
  - 上传打卡照片
  - 添加打卡笔记
- 实时计算并更新进度
- 保存按钮更新所有更改到后端

UI特点：
- 手风琴式日期展示
- 时段分组（上午/下午/晚上）
- 响应式设计
- 毛玻璃导航栏

##### 3. MyCheckInListsPage.vue（新建）
路由：`/my-checkin-lists`

功能：
- 展示所有打卡清单的网格布局
- 筛选标签：全部/进行中/已完成
- 每个卡片显示：
  - 封面图片
  - 标题和描述
  - 城市和天数标签
  - 状态标签（进行中/已完成）
  - 进度条和完成百分比
  - "继续打卡"或"查看详情"按钮
  - 删除按钮
- 空状态提示
- 点击跳转到详情页

#### 路由配置 (`frontend/src/router/index.ts`)
新增路由：
```typescript
{
  path: '/my-checkin-lists',
  name: 'MyCheckInLists',
  component: () => import('@/views/MyCheckInListsPage.vue'),
  meta: { requiresAuth: true },
}
{
  path: '/checkin-list/:id',
  name: 'CheckInListDetail',
  component: () => import('@/views/CheckInListDetailPage.vue'),
  meta: { requiresAuth: true },
}
```

#### 导航栏更新
已在以下页面的导航栏添加"我的打卡清单"链接：
- `HomePage.vue`
- `PlansPage.vue`
- `MyPage.vue`

图标：`fas fa-clipboard-check`

## 使用流程

### 1. 加入打卡清单
1. 用户浏览公共计划或自己的计划
2. 点击"加入打卡清单"按钮
3. 系统创建计划副本并跳转到详情页

### 2. 进行打卡
1. 在详情页查看每天的活动
2. 完成活动后勾选打卡框
3. （可选）上传打卡照片
4. （可选）添加打卡笔记
5. 点击"保存进度"同步到服务器

### 3. 查看所有打卡清单
1. 点击导航栏"我的打卡清单"
2. 查看所有清单的进度
3. 使用筛选标签过滤清单
4. 点击卡片继续打卡

### 4. 删除打卡清单
1. 在清单列表页点击删除按钮
2. 确认删除操作
3. 清单永久删除（不影响原计划）

## 技术特点

### 数据独立性
- 打卡清单是原计划的完整副本
- 修改打卡清单不影响原计划
- 删除原计划不影响已创建的打卡清单

### 防重复机制
- 使用 `userId` + `planId` 唯一索引
- 同一用户不能对同一计划创建多个打卡清单
- 前端检查是否已加入，显示相应按钮

### 进度追踪
- 自动计算总活动数
- 实时更新已打卡活动数
- 计算完成百分比
- 100%完成自动标记为'completed'

### 照片存储
- 使用文件上传API
- 每个活动可上传多张照片
- 照片URL存储在数据库

## API端点总览

| 方法 | 端点 | 说明 | 认证 |
|------|------|------|------|
| POST | /api/checkin-lists | 创建打卡清单 | 需要 |
| GET | /api/checkin-lists/my | 获取我的清单 | 需要 |
| GET | /api/checkin-lists/:id | 获取清单详情 | 需要 |
| PUT | /api/checkin-lists/:id/activities | 更新活动 | 需要 |
| DELETE | /api/checkin-lists/:id | 删除清单 | 需要 |
| GET | /api/checkin-lists/check/:planId | 检查是否已加入 | 需要 |

## 文件清单

### 后端
- `backend/src/models/CheckInList.model.ts` - 数据模型
- `backend/src/controllers/checkInList.controller.ts` - 业务逻辑
- `backend/src/routes/checkInList.routes.ts` - 路由配置

### 前端
- `frontend/src/api/checkInList.ts` - API接口
- `frontend/src/views/CheckInListDetailPage.vue` - 详情页
- `frontend/src/views/MyCheckInListsPage.vue` - 列表页
- `frontend/src/views/PlanDetailPage.vue` - 已更新（添加加入按钮）

### 配置
- `backend/src/server.ts` - 已注册路由
- `frontend/src/router/index.ts` - 已添加路由

## 启动服务

### 后端
```bash
cd backend
npm run dev
# 运行在 http://localhost:3000
```

### 前端
```bash
cd frontend
npm run dev
# 运行在 http://localhost:5173
```

## 测试建议

1. **创建打卡清单**
   - 选择一个计划点击"加入打卡清单"
   - 验证跳转到详情页
   - 确认数据正确复制

2. **打卡功能**
   - 勾选活动
   - 上传照片
   - 添加笔记
   - 保存并刷新页面验证持久化

3. **进度更新**
   - 逐步打卡活动
   - 观察进度条变化
   - 完成所有活动验证状态变为'completed'

4. **列表页**
   - 创建多个打卡清单
   - 测试筛选功能
   - 验证删除功能

5. **防重复**
   - 尝试加入同一计划两次
   - 验证提示已加入

## 已知限制

1. 照片上传大小由后端配置限制
2. 每个活动的照片数量无前端限制（建议添加）
3. 打卡清单不自动同步原计划的更新

## 未来改进方向

1. 添加打卡提醒功能
2. 支持分享打卡清单
3. 添加打卡统计和成就系统
4. 支持导出打卡记录
5. 添加地图定位验证打卡
6. 支持多人协同打卡
