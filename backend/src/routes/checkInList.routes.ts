import { Router } from 'express';
import {
  createCheckInList,
  getMyCheckInLists,
  getCheckInListById,
  updateCheckInActivity,
  deleteCheckInList,
  checkIfJoined,
  updateCheckInListCover,
  submitCheckInListForReview,
  cancelPublicCheckInList,
  getPublicCheckInListsByPlan,
  likeCheckInList,
  unlikeCheckInList,
  checkLikeStatus,
} from '../controllers/checkInList.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 所有路由都需要认证
router.use(authMiddleware);

// 打卡清单路由
router.post('/plan/:planId', createCheckInList);  // 从计划创建打卡清单
router.get('/my', getMyCheckInLists);              // 获取我的打卡清单
router.get('/:id', getCheckInListById);            // 获取打卡清单详情
router.put('/:id/activity', updateCheckInActivity); // 更新打卡活动
router.put('/:id/cover', updateCheckInListCover);  // 更新封面图片
router.post('/:id/submit', submitCheckInListForReview); // 提交审核
router.post('/:id/cancel-public', cancelPublicCheckInList); // 取消公开
router.get('/plan/:planId/public', getPublicCheckInListsByPlan); // 获取计划的公开打卡清单
router.post('/:id/like', likeCheckInList);        // 点赞
router.delete('/:id/like', unlikeCheckInList);    // 取消点赞
router.get('/:id/like-status', checkLikeStatus);  // 检查点赞状态
router.delete('/:id', deleteCheckInList);          // 删除打卡清单
router.get('/plan/:planId/check', checkIfJoined);  // 检查是否已加入

export default router;
