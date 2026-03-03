# 打卡功能测试指南

## 功能概述
用户可以在公共计划和自己创建的计划中加入打卡，逐日记录旅行体验，上传照片和笔记。完成后可以申请公开展示，需要管理员审核通过。

## 测试流程

### 1. 加入打卡
**步骤：**
1. 访问 http://localhost:5173/plans 浏览计划列表
2. 点击任意计划进入详情页
3. 点击右上角的「加入打卡」按钮（紫色渐变按钮）
4. 确认后会自动创建打卡记录并跳转到打卡页面

**期望结果：**
- 打卡记录创建成功
- 自动跳转到 `/check-in/:id` 页面
- 显示计划信息、进度条（0%）
- 显示所有天数的活动列表（未完成状态）

### 2. 进行打卡
**步骤：**
1. 在打卡页面选择某一天的活动
2. 勾选活动复选框标记为已完成
3. 点击「添加照片」按钮（+ 图标）
4. 输入图片URL（可使用 https://picsum.photos/400/300）
5. 在笔记区域输入打卡心得
6. 笔记失焦时会自动保存

**期望结果：**
- 勾选后进度条实时更新
- 照片上传成功并显示缩略图
- 笔记自动保存
- 活动卡片背景变为绿色（已完成状态）
- 顶部进度百分比更新

### 3. 继续打卡
**步骤：**
1. 访问计划详情页
2. 如果已加入打卡，显示「继续打卡」按钮
3. 点击按钮跳转到打卡页面
4. 继续完成剩余活动

**期望结果：**
- 保留之前的打卡记录
- 可以继续完成未打卡的活动
- 已完成的活动保持绿色背景

### 4. 完成所有打卡
**步骤：**
1. 逐步完成所有天数的所有活动
2. 当进度达到100%时，状态自动变为「已完成」
3. 顶部出现「设置为公开」按钮

**期望结果：**
- 进度条显示100%
- 状态标签变为「已完成」（绿色）
- 显示「设置为公开」按钮

### 5. 申请公开
**步骤：**
1. 点击「设置为公开」按钮
2. 确认公开申请
3. 系统提交审核请求

**期望结果：**
- 提示"已提交审核申请"
- 按钮变为「审核中」状态（黄色）
- 无法再次提交

### 6. 查看我的打卡
**步骤：**
1. 点击顶部导航的「我的打卡」链接
2. 查看「进行中」和「已完成」两个标签页
3. 进行中：显示未完成的打卡（<100%）
4. 已完成：显示已完成的打卡（100%）

**期望结果：**
- 正确分类显示打卡记录
- 显示进度条和完成度
- 显示公开状态（私密/审核中/已公开）
- 可以继续打卡或删除记录

### 7. 管理员审核（需要管理员权限）
**步骤：**
1. 使用管理员账号登录
2. 访问 http://localhost:5173/admin
3. 点击「待审核打卡」标签页
4. 查看待审核的打卡列表
5. 点击「查看打卡详情」查看详细信息
6. 点击「通过」或「拒绝」按钮

**审核通过：**
- 打卡状态变为「已公开」
- 可在公共打卡列表中展示

**审核拒绝：**
- 需要输入拒绝原因
- 打卡状态变为「已拒绝」
- 用户可在打卡页面看到拒绝原因

### 8. 删除打卡
**步骤：**
1. 在「我的打卡」页面
2. 点击打卡卡片右侧的删除按钮（红色垃圾桶图标）
3. 确认删除

**期望结果：**
- 打卡记录被删除
- 列表中移除该记录
- 可以重新加入打卡

## API端点测试

### 用户端API
```bash
# 1. 创建打卡
curl -X POST http://localhost:3000/api/check-ins \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"planId": "PLAN_ID"}'

# 2. 获取我的打卡列表
curl http://localhost:3000/api/check-ins/my?status=in-progress \
  -H "Authorization: Bearer YOUR_TOKEN"

# 3. 获取打卡详情
curl http://localhost:3000/api/check-ins/CHECK_IN_ID \
  -H "Authorization: Bearer YOUR_TOKEN"

# 4. 更新活动打卡
curl -X PUT http://localhost:3000/api/check-ins/CHECK_IN_ID/activity \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "day": 1,
    "period": "morning",
    "activityIndex": 0,
    "checked": true,
    "photos": ["https://picsum.photos/400/300"],
    "note": "非常棒的体验！"
  }'

# 5. 设置为公开
curl -X PUT http://localhost:3000/api/check-ins/CHECK_IN_ID/public \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"isPublic": true}'

# 6. 删除打卡
curl -X DELETE http://localhost:3000/api/check-ins/CHECK_IN_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### 管理员API
```bash
# 1. 获取待审核打卡列表
curl http://localhost:3000/api/admin/pending-check-ins \
  -H "Authorization: Bearer ADMIN_TOKEN"

# 2. 通过审核
curl -X POST http://localhost:3000/api/admin/check-ins/CHECK_IN_ID/approve \
  -H "Authorization: Bearer ADMIN_TOKEN"

# 3. 拒绝审核
curl -X POST http://localhost:3000/api/admin/check-ins/CHECK_IN_ID/reject \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ADMIN_TOKEN" \
  -d '{"reason": "照片质量不符合要求"}'
```

## 数据结构

### CheckIn Document
```typescript
{
  _id: string
  userId: string              // 用户ID
  planId: string             // 计划ID
  planTitle: string          // 计划标题（冗余字段）
  planCity: string           // 城市（冗余字段）
  planDays: number           // 天数（冗余字段）
  checkInDays: [
    {
      day: number           // 第几天
      activities: [
        {
          period: 'morning' | 'afternoon' | 'evening'
          activityIndex: number    // 活动索引
          checked: boolean         // 是否打卡
          photos: string[]         // 照片URLs
          note: string            // 打卡笔记
          checkedAt: Date         // 打卡时间
        }
      ]
      allChecked: boolean   // 当天是否全部完成
    }
  ]
  totalActivities: number     // 总活动数
  checkedActivities: number   // 已打卡数
  progress: number           // 完成百分比 (0-100)
  status: 'in-progress' | 'completed'
  isPublic: boolean         // 是否公开
  publicStatus: 'private' | 'pending' | 'approved' | 'rejected'
  rejectionReason?: string  // 拒绝原因
  createdAt: Date
  updatedAt: Date
}
```

## 常见问题

### Q1: 打卡按钮不显示？
**原因：** 可能未登录或计划数据加载失败
**解决：** 确保已登录并刷新页面

### Q2: 进度不更新？
**原因：** 可能是网络请求失败
**解决：** 检查浏览器控制台错误信息

### Q3: 照片无法显示？
**原因：** 图片URL无效或CORS问题
**解决：** 使用 picsum.photos 等支持CORS的图片服务

### Q4: 无法提交公开审核？
**原因：** 打卡未完成（进度<100%）
**解决：** 完成所有活动打卡后才能申请公开

### Q5: 管理员看不到待审核打卡？
**原因：** 没有用户提交公开申请
**解决：** 确保至少有一个完成的打卡申请了公开

## 测试数据建议

### 图片URL示例
```
https://picsum.photos/400/300?random=1
https://picsum.photos/400/300?random=2
https://picsum.photos/400/300?random=3
```

### 打卡笔记示例
```
早上参观了故宫，天气很好，游客不多，拍了很多美照！
午餐品尝了正宗的北京烤鸭，味道一绝！
晚上逛了王府井，买了一些纪念品。
```

## 功能清单

✅ 已实现：
- [x] 后端API完整实现（7个用户端点 + 3个管理端点）
- [x] 数据模型（CheckIn schema with nested schemas）
- [x] 前端API客户端（checkIn.ts）
- [x] 打卡详情页（CheckInPage.vue）
- [x] 我的打卡列表页（MyCheckInsPage.vue）
- [x] 计划详情页集成（加入打卡/继续打卡按钮）
- [x] 管理员审核界面（AdminPage.vue）
- [x] 路由配置
- [x] 导航菜单更新

⏳ 待优化：
- [ ] 公共打卡浏览页面（PublicCheckInsPage.vue）
- [ ] 图片上传功能（现在使用URL输入）
- [ ] 打卡详情的弹窗预览
- [ ] 数据统计和可视化
- [ ] 导出打卡记录

## 性能考虑
- 打卡数据使用索引优化查询（userId+planId, userId+status, publicStatus+isPublic）
- 冗余字段（planTitle, planCity, planDays）避免每次都联表查询
- 自动计算进度，无需手动更新
- 笔记使用失焦自动保存，减少请求次数
