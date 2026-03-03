# 打卡清单公开和点赞功能实现

## 功能概述

用户完成的打卡清单可以设置为公开并提交审核，管理员审核通过后其他用户可以查看并点赞。

## 后端实现

### 1. 数据模型更新 (`backend/src/models/CheckInList.model.ts`)

新增字段：
```typescript
isPublic: boolean                 // 是否设置为公开
submissionStatus: 'private' | 'pending' | 'approved' | 'rejected'
rejectionReason?: string          // 拒绝原因
likes: mongoose.Types.ObjectId[]  // 点赞用户ID列表
likeCount: number                 // 点赞数量
```

### 2. 打卡清单控制器新增功能 (`backend/src/controllers/checkInList.controller.ts`)

#### 用户功能：
- `submitCheckInListForReview()` - 提交打卡清单审核（仅已完成的清单）
- `cancelPublicCheckInList()` - 取消公开
- `getPublicCheckInListsByPlan()` - 获取某计划的所有审核通过的公开打卡清单
- `likeCheckInList()` - 点赞打卡清单
- `unlikeCheckInList()` - 取消点赞
- `checkLikeStatus()` - 检查点赞状态

### 3. 管理员审核功能 (`backend/src/controllers/admin.controller.ts`)

新增功能：
- `getPendingCheckInLists()` - 获取待审核的打卡清单
- `approveCheckInList()` - 审核通过
- `rejectCheckInList()` - 拒绝（需提供原因）

### 4. 路由配置

#### 打卡清单路由 (`backend/src/routes/checkInList.routes.ts`)
```typescript
POST   /api/checkin-lists/:id/submit           // 提交审核
POST   /api/checkin-lists/:id/cancel-public    // 取消公开
GET    /api/checkin-lists/plan/:planId/public  // 获取计划的公开打卡清单
POST   /api/checkin-lists/:id/like             // 点赞
DELETE /api/checkin-lists/:id/like             // 取消点赞
GET    /api/checkin-lists/:id/like-status      // 检查点赞状态
```

#### 管理员路由 (`backend/src/routes/admin.routes.ts`)
```typescript
GET  /api/admin/pending-checkin-lists       // 获取待审核打卡清单
POST /api/admin/checkin-lists/:id/approve  // 审核通过
POST /api/admin/checkin-lists/:id/reject   // 拒绝（body: {reason}）
```

## 前端实现 (待完成)

### 1. API接口 (`frontend/src/api/checkInList.ts`)

需要添加的方法：
```typescript
submitForReview(id: string)                    // 提交审核
cancelPublic(id: string)                       // 取消公开
getPublicListsByPlan(planId: string)          // 获取计划的公开打卡清单
like(id: string)                               // 点赞
unlike(id: string)                             // 取消点赞
checkLikeStatus(id: string)                    // 检查点赞状态
```

### 2. 打卡清单详情页 (`CheckInListDetailPage.vue`)

需要添加：
- "申请公开"按钮（status === 'completed' 且 submissionStatus === 'private'）
- 审核状态显示（pending/approved/rejected）
- 拒绝原因显示
- "取消公开"按钮

### 3. 计划详情页 (`PlanDetailPage.vue`)

需要添加：
- "打卡分享"区域
- 显示审核通过的公开打卡清单列表
- 点赞功能
- 点击查看打卡清单详情

### 4. 管理员页面 (`AdminPage.vue`)

需要添加：
- "打卡清单审核"标签页
- 待审核打卡清单列表
- 审核通过/拒绝操作
- 拒绝原因输入

## 业务逻辑

### 权限控制

1. **公共计划的打卡清单**：
   - 用户完成后可以申请公开
   - 管理员审核通过后，所有用户可见
   - 其他用户可以点赞

2. **私有计划的打卡清单**：
   - 仅自己可见
   - 不能申请公开
   - 计划创建者可以在自己的计划详情页看到

### 状态流转

```
private (私有) 
  ↓ 用户点击"申请公开"（需完成）
pending (待审核)
  ↓ 管理员审核
approved (已通过) ← 其他用户可见可点赞
  或
rejected (已拒绝) ← 显示拒绝原因，可重新申请
```

用户随时可以"取消公开" → 回到 private 状态

## API端点总览

| 方法 | 端点 | 说明 | 认证 | 权限 |
|------|------|------|------|------|
| POST | /api/checkin-lists/:id/submit | 提交审核 | ✓ | 本人 |
| POST | /api/checkin-lists/:id/cancel-public | 取消公开 | ✓ | 本人 |
| GET | /api/checkin-lists/plan/:planId/public | 获取公开清单 | ✓ | 所有人 |
| POST | /api/checkin-lists/:id/like | 点赞 | ✓ | 所有人 |
| DELETE | /api/checkin-lists/:id/like | 取消点赞 | ✓ | 所有人 |
| GET | /api/checkin-lists/:id/like-status | 点赞状态 | ✓ | 所有人 |
| GET | /api/admin/pending-checkin-lists | 待审核列表 | ✓ | 管理员 |
| POST | /api/admin/checkin-lists/:id/approve | 审核通过 | ✓ | 管理员 |
| POST | /api/admin/checkin-lists/:id/reject | 拒绝 | ✓ | 管理员 |

## 下一步

1. 更新前端API接口定义
2. 在CheckInListDetailPage添加申请公开功能
3. 在PlanDetailPage添加公开打卡清单展示
4. 在AdminPage添加打卡清单审核功能
5. 测试完整流程
