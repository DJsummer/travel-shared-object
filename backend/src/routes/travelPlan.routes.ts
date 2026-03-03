import { Router } from 'express';
import {
  getTravelPlans,
  getTravelPlanById,
  createTravelPlan,
  updateTravelPlan,
  getCountries,
  getCities,
  getDaysOptions,
  getMonthOptions,
  submitPlanForReview,
  getMySubmissions,
  copyTravelPlan,
  setCompletedVersionPublic,
  likePlan,
  unlikePlan,
  checkLikeStatus,
} from '../controllers/travelPlan.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 公开路由
router.get('/', getTravelPlans);
router.get('/countries', getCountries);
router.get('/cities', getCities);
router.get('/days', getDaysOptions);
router.get('/months', getMonthOptions);

// 需要认证的路由（特定路由必须在动态路由 /:id 之前）
router.post('/', authMiddleware, createTravelPlan);
router.get('/user/my-submissions', authMiddleware, getMySubmissions);
router.post('/:id/submit', authMiddleware, submitPlanForReview);
router.post('/:id/copy', authMiddleware, copyTravelPlan);
router.put('/:id/completed-version/public', authMiddleware, setCompletedVersionPublic);
router.post('/:id/like', authMiddleware, likePlan);
router.delete('/:id/like', authMiddleware, unlikePlan);
router.get('/:id/like-status', checkLikeStatus);
router.put('/:id', authMiddleware, updateTravelPlan);

// 动态路由（必须放在最后，避免匹配到上面的特定路径）
router.get('/:id', getTravelPlanById);

export default router;
