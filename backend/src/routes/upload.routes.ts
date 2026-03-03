import { Router } from 'express';
import { upload } from '../config/upload';
import { uploadSingle, uploadMultiple } from '../controllers/upload.controller';
import { authMiddleware } from '../middleware/auth.middleware';

const router = Router();

// 所有上传都需要认证
router.use(authMiddleware);

// 单个文件上传
router.post('/single', upload.single('photo'), uploadSingle);

// 多个文件上传（最多10个）
router.post('/multiple', upload.array('photos', 10), uploadMultiple);

export default router;
