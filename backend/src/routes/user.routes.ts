import { Router } from 'express';
import {
  addFavorite,
  removeFavorite,
  getFavorites,
  checkFavorite,
  getMyPlans,
  getUserInfo,
  changePassword,
} from '../controllers/favorite.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 所有路由都需要认证
router.use(authMiddleware);

// 用户信息
router.get('/info', getUserInfo);
router.put('/change-password', changePassword);

// 收藏相关
router.post('/favorites', addFavorite);
router.delete('/favorites/:planId', removeFavorite);
router.get('/favorites', getFavorites);
router.get('/favorites/check/:planId', checkFavorite);

// 我的计划
router.get('/my-plans', getMyPlans);

export default router;
