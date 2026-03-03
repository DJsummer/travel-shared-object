import { Request, Response } from 'express';
import { User } from '../models/User.model';
import { TravelPlan } from '../models/TravelPlan.model';
import bcrypt from 'bcryptjs';

// 添加收藏
export const addFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;
    const { planId } = req.body;

    if (!planId) {
      res.status(400).json({
        success: false,
        message: '计划ID不能为空',
      });
      return;
    }

    // 检查计划是否存在
    const plan = await TravelPlan.findById(planId);
    if (!plan) {
      res.status(404).json({
        success: false,
        message: '旅游计划不存在',
      });
      return;
    }

    // 添加到收藏
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    if (user.favorites.includes(planId)) {
      res.status(400).json({
        success: false,
        message: '已收藏该计划',
      });
      return;
    }

    user.favorites.push(planId);
    await user.save();

    res.json({
      success: true,
      message: '收藏成功',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '添加收藏失败',
      error: error.message,
    });
  }
};

// 取消收藏
export const removeFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;
    const { planId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    user.favorites = user.favorites.filter(id => id.toString() !== planId);
    await user.save();

    res.json({
      success: true,
      message: '取消收藏成功',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '取消收藏失败',
      error: error.message,
    });
  }
};

// 获取收藏列表
export const getFavorites = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;

    const user = await User.findById(userId).populate({
      path: 'favorites',
      select: '-dayPlans',
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    res.json({
      success: true,
      data: user.favorites,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取收藏列表失败',
      error: error.message,
    });
  }
};

// 检查是否已收藏
export const checkFavorite = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;
    const { planId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    const isFavorite = user.favorites.some(id => id.toString() === planId);

    res.json({
      success: true,
      isFavorite,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '检查收藏状态失败',
      error: error.message,
    });
  }
};

// 获取用户创建的计划
export const getMyPlans = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;

    const plans = await TravelPlan.find({ createdBy: userId })
      .select('-dayPlans')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: plans.length,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// 获取用户信息
export const getUserInfo = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;

    const user = await User.findById(userId).select('-password');
    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取用户信息失败',
      error: error.message,
    });
  }
};

// 修改密码
export const changePassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      res.status(400).json({
        success: false,
        message: '旧密码和新密码不能为空',
      });
      return;
    }

    if (newPassword.length < 6) {
      res.status(400).json({
        success: false,
        message: '新密码至少6个字符',
      });
      return;
    }

    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json({
        success: false,
        message: '用户不存在',
      });
      return;
    }

    // 验证旧密码
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      res.status(400).json({
        success: false,
        message: '旧密码错误',
      });
      return;
    }

    // 加密新密码
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({
      success: true,
      message: '密码修改成功',
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '修改密码失败',
      error: error.message,
    });
  }
};
