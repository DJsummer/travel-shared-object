import { Router } from 'express';
import {
  getPendingPlans,
  approvePlan,
  rejectPlan,
  getReviewedPlans,
  getPendingCompletedVersions,
  approveCompletedVersion,
  rejectCompletedVersion,
  getPendingCheckInLists,
  approveCheckInList,
  rejectCheckInList,
} from '../controllers/admin.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { adminMiddleware } from '../middleware/admin.middleware';

const router = Router();

// 所有管理员路由都需要认证和管理员权限
router.use(authMiddleware);
router.use(adminMiddleware);

// 计划审核
router.get('/pending-plans', getPendingPlans);
router.get('/reviewed-plans', getReviewedPlans);
router.post('/plans/:id/approve', approvePlan);
router.post('/plans/:id/reject', rejectPlan);

// 完成版审核
router.get('/pending-completed-versions', getPendingCompletedVersions);
router.post('/completed-versions/:id/approve', approveCompletedVersion);
router.post('/completed-versions/:id/reject', rejectCompletedVersion);

// 打卡清单审核
router.get('/pending-checkin-lists', getPendingCheckInLists);
router.post('/checkin-lists/:id/approve', approveCheckInList);
router.post('/checkin-lists/:id/reject', rejectCheckInList);

export default router;
