# 打卡功能实现说明

## 已完成的后端实现

### 1. 数据模型 (CheckIn.model.ts)
✅ 已创建打卡记录模型，包含：
- 用户ID、计划ID、计划信息（标题、城市、天数）
- 打卡进度：每日打卡记录、活动打卡状态、照片、笔记
- 状态：in-progress（进行中）、completed（已完成）
- 公开状态：private、pending、approved、rejected
- 时间戳：开始时间、完成时间、提交审核时间等

### 2. 控制器 (checkIn.controller.ts)
✅ 已实现以下API：
- `POST /api/check-ins` - 创建打卡记录（加入打卡）
- `GET /api/check-ins/my` - 获取我的打卡列表
- `GET /api/check-ins/:id` - 获取打卡详情
- `PUT /api/check-ins/:id/activity` - 更新打卡活动（打卡、上传照片）
- `PUT /api/check-ins/:id/public` - 设置公开/私密状态
- `GET /api/check-ins/public` - 获取公开的打卡列表
- `DELETE /api/check-ins/:id` - 删除打卡记录

### 3. 管理员功能 (admin.controller.ts)
✅ 已添加打卡审核功能：
- `GET /api/admin/pending-check-ins` - 获取待审核的打卡
- `POST /api/admin/check-ins/:id/approve` - 审核通过
- `POST /api/admin/check-ins/:id/reject` - 审核拒绝

### 4. 路由配置
✅ 已配置所有路由：
- checkIn.routes.ts - 打卡相关路由
- admin.routes.ts - 添加打卡审核路由
- server.ts - 注册打卡路由

## 需要实现的前端部分

### 1. API 客户端 (frontend/src/api/checkIn.ts)
需要创建包含以下方法的API客户端：
```typescript
export const checkInApi = {
  create: (planId: string) => POST /api/check-ins
  getMyCheckIns: (status?: string) => GET /api/check-ins/my
  getById: (id: string) => GET /api/check-ins/:id
  updateActivity: (id, data) => PUT /api/check-ins/:id/activity
  setPublic: (id, isPublic) => PUT /api/check-ins/:id/public
  getPublic: (city?) => GET /api/check-ins/public
  delete: (id) => DELETE /api/check-ins/:id
}
```

### 2. 管理员API (frontend/src/api/admin.ts)
添加打卡审核方法：
```typescript
getPendingCheckIns: () => GET /api/admin/pending-check-ins
approveCheckIn: (id) => POST /api/admin/check-ins/:id/approve
rejectCheckIn: (id, reason) => POST /api/admin/check-ins/:id/reject
```

### 3. 界面组件

#### A. PlansPage.vue 和 PlanDetailPage.vue
添加"加入打卡"按钮：
- 检查是否已加入打卡
- 点击创建打卡记录
- 跳转到打卡页面

#### B. CheckInPage.vue (新建)
打卡主页面：
- 显示计划信息和封面图
- 按天展示行程
- 每个活动显示：
  * 打卡状态（已打卡/未打卡）
  * 上传照片按钮
  * 照片预览
  * 打卡笔记输入
- 打卡进度条
- 完成后显示"设置为公开"按钮

#### C. MyCheckInsPage.vue (新建)
我的打卡列表页面：
- Tab切换：进行中 / 已完成
- 显示打卡卡片：
  * 计划标题、城市、天数
  * 打卡进度
  * 公开状态
  * 操作按钮（继续打卡、查看、删除）

#### D. PublicCheckInsPage.vue (新建)
公开打卡列表页面：
- 展示所有已审核通过的公开打卡
- 筛选：城市
- 显示：用户名、计划、打卡照片、完成时间

#### E. AdminPage.vue
在管理页面添加"打卡审核"Tab：
- 显示待审核的打卡列表
- 查看打卡详情（所有照片）
- 审核通过/拒绝按钮

### 4. 路由配置 (frontend/src/router/index.ts)
添加新路由：
```typescript
{
  path: '/check-in/:id',
  component: CheckInPage,
  meta: { requiresAuth: true }
},
{
  path: '/my-check-ins',
  component: MyCheckInsPage,
  meta: { requiresAuth: true }
},
{
  path: '/check-ins/public',
  component: PublicCheckInsPage
}
```

### 5. 导航菜单更新
在导航栏添加"打卡"入口：
- 首页、计划列表 → "我的打卡"链接
- "公开打卡"栏目

## 功能流程

### 用户打卡流程
```
1. 浏览计划 → 点击"加入打卡"
2. 创建打卡记录 → 跳转到打卡页面
3. 按行程打卡：
   - 勾选完成
   - 上传照片
   - 添加笔记
   - 保存
4. 全部完成后 → 选择"设置为公开"
5. 提交审核 → 管理员审核
6. 审核通过 → 显示在公开打卡列表
```

### 管理员审核流程
```
1. 进入管理页面 → "打卡审核"Tab
2. 查看待审核打卡列表
3. 点击查看详情
4. 查看所有打卡照片和信息
5. 审核通过 / 拒绝（填写原因）
```

## 数据结构示例

### 打卡记录结构
```json
{
  "_id": "xxx",
  "userId": "用户ID",
  "planId": "计划ID",
  "planTitle": "杭州3日游",
  "planCity": "杭州",
  "planDays": 3,
  "checkInDays": [
    {
      "day": 1,
      "activities": [
        {
          "activityIndex": 0,
          "period": "morning",
          "checked": true,
          "photos": ["url1", "url2"],
          "note": "西湖真美！",
          "checkedAt": "2024-01-01T10:00:00Z"
        }
      ],
      "allChecked": true
    }
  ],
  "totalActivities": 10,
  "checkedActivities": 10,
  "progress": 100,
  "status": "completed",
  "isPublic": true,
  "publicStatus": "approved",
  "completedAt": "2024-01-03T20:00:00Z"
}
```

## 下一步实现优先级

### 高优先级（核心功能）
1. ✅ 后端API（已完成）
2. 前端API客户端
3. "加入打卡"按钮集成
4. CheckInPage 打卡主页面
5. MyCheckInsPage 我的打卡列表

### 中优先级（完善功能）
6. PublicCheckInsPage 公开打卡列表
7. AdminPage 打卡审核功能
8. 导航菜单更新
9. 图片上传功能（可能需要图床服务）

### 低优先级（增强功能）
10. 打卡统计和徽章系统
11. 打卡分享功能
12. 打卡评论功能

## 技术要点

### 图片上传方案
有几种选择：
1. **直接存储URL** - 用户输入图片URL（最简单）
2. **Base64编码** - 存储到数据库（不推荐，数据库会很大）
3. **云存储服务** - 阿里云OSS、七牛云等（推荐，但需要配置）
4. **本地存储** - 上传到服务器（需要文件上传API）

建议先用方案1（URL输入），后期可以升级到云存储。

### 状态管理
考虑使用Pinia store管理打卡状态：
```typescript
// stores/checkIn.ts
export const useCheckInStore = defineStore('checkIn', {
  state: () => ({
    myCheckIns: [],
    currentCheckIn: null,
  }),
  actions: {
    async fetchMyCheckIns() { },
    async updateActivity() { },
  }
})
```

## 预估工作量

- 前端API客户端：30分钟
- 加入打卡按钮：30分钟
- CheckInPage 打卡页面：2-3小时
- MyCheckInsPage：1-2小时
- PublicCheckInsPage：1小时
- AdminPage 审核功能：1小时
- 测试和调试：1-2小时

**总计：7-10小时**

## 当前状态

✅ **后端完成度：100%**
- 数据模型
- API接口
- 管理员审核

⏳ **前端完成度：0%**
- 需要实现所有前端界面和交互

建议按照优先级逐步实现，先完成核心打卡流程，再添加公开和审核功能。
