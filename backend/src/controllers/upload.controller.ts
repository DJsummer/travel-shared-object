import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';

// 单个文件上传
export const uploadSingle = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        success: false,
        message: '没有上传文件',
      });
      return;
    }

    // 返回可访问的URL
    const fileUrl = `/uploads/${req.file.filename}`;

    res.json({
      success: true,
      message: '文件上传成功',
      data: {
        filename: req.file.filename,
        originalname: req.file.originalname,
        size: req.file.size,
        url: fileUrl,
      },
    });
  } catch (error: any) {
    console.error('文件上传失败:', error);
    res.status(500).json({
      success: false,
      message: '文件上传失败',
      error: error.message,
    });
  }
};

// 多个文件上传
export const uploadMultiple = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
      res.status(400).json({
        success: false,
        message: '没有上传文件',
      });
      return;
    }

    const files = req.files.map((file) => ({
      filename: file.filename,
      originalname: file.originalname,
      size: file.size,
      url: `/uploads/${file.filename}`,
    }));

    res.json({
      success: true,
      message: `成功上传${files.length}个文件`,
      data: files,
    });
  } catch (error: any) {
    console.error('文件上传失败:', error);
    res.status(500).json({
      success: false,
      message: '文件上传失败',
      error: error.message,
    });
  }
};
