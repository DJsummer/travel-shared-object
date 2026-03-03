import { Request, Response } from 'express';
import { TravelPlan } from '../models/TravelPlan.model';
import { CheckInList } from '../models/CheckInList.model';
import { AuthRequest } from '../middleware/auth.middleware';

// 获取所有旅游计划（支持筛选）
export const getTravelPlans = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country, city, days, month, minDays, maxDays, search } = req.query;

    console.log('Query params:', { country, city, days, month, search });

    // 构建查询条件
    const query: any = {
      isPublic: true, // 只返回公开的计划
      submissionStatus: 'approved', // 只返回审核通过的计划
    };

    // 国家筛选
    if (country) {
      query.country = country;
      console.log('Country filter applied:', country);
    }

    // 城市筛选（精确匹配）
    if (city) {
      query.city = city;
      console.log('City filter applied:', city);
    }

    // 天数筛选
    if (days) {
      query.days = parseInt(days as string);
    }

    // 月份筛选
    if (month) {
      query.month = parseInt(month as string);
    }

    // 天数范围筛选
    if (minDays || maxDays) {
      query.days = {};
      if (minDays) query.days.$gte = parseInt(minDays as string);
      if (maxDays) query.days.$lte = parseInt(maxDays as string);
    }

    // 关键词搜索
    if (search) {
      const searchConditions: any[] = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
      
      // 如果没有指定城市和国家，也搜索这些字段
      if (!city && !country) {
        searchConditions.push({ city: { $regex: search, $options: 'i' } });
        searchConditions.push({ country: { $regex: search, $options: 'i' } });
      }
      
      query.$or = searchConditions;
    }

    const plans = await TravelPlan.find(query)
      .select('-dayPlans')
      .sort({ createdAt: -1 });

    // 为每个计划添加公开打卡清单数量（优化：使用聚合查询）
    const planIds = plans.map(p => p._id);
    const checkInCounts = await CheckInList.aggregate([
      {
        $match: {
          planId: { $in: planIds },
          isPublic: true,
          submissionStatus: 'approved'
        }
      },
      {
        $group: {
          _id: '$planId',
          count: { $sum: 1 }
        }
      }
    ]);

    const countMap = new Map(checkInCounts.map(c => [c._id.toString(), c.count]));
    
    const plansWithCheckInCount = plans.map(plan => ({
      ...plan.toObject(),
      publicCheckInCount: countMap.get(plan._id.toString()) || 0,
    }));

    res.json({
      success: true,
      count: plansWithCheckInCount.length,
      data: plansWithCheckInCount,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取旅游计划失败',
      error: error.message,
    });
  }
};

// 获取单个旅游计划详情
export const getTravelPlanById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '旅游计划不存在',
      });
      return;
    }

    res.json({
      success: true,
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取旅游计划详情失败',
      error: error.message,
    });
  }
};

// 创建旅游计划
export const createTravelPlan = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user?.userId;
    const planData = { ...req.body, createdBy: userId };

    const plan = await TravelPlan.create(planData);

    res.status(201).json({
      success: true,
      message: '旅游计划创建成功',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '创建旅游计划失败',
      error: error.message,
    });
  }
};

// 获取所有国家列表
export const getCountries = async (req: Request, res: Response): Promise<void> => {
  try {
    const countries = await TravelPlan.distinct('country');

    res.json({
      success: true,
      data: countries.sort(),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取国家列表失败',
      error: error.message,
    });
  }
};

// 获取所有城市列表
export const getCities = async (req: Request, res: Response): Promise<void> => {
  try {
    const { country } = req.query;
    const query: any = {};
    
    // 如果指定了国家，只返回该国家的城市
    if (country) {
      query.country = country;
    }
    
    const cities = await TravelPlan.distinct('city', query);

    res.json({
      success: true,
      data: cities.sort(),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取城市列表失败',
      error: error.message,
    });
  }
};

// 获取天数选项
export const getDaysOptions = async (req: Request, res: Response): Promise<void> => {
  try {
    const daysOptions = await TravelPlan.distinct('days');

    res.json({
      success: true,
      data: daysOptions.sort((a, b) => a - b),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取天数选项失败',
      error: error.message,
    });
  }
};

// 获取月份选项
export const getMonthOptions = async (req: Request, res: Response): Promise<void> => {
  try {
    const monthOptions = await TravelPlan.distinct('month');

    res.json({
      success: true,
      data: monthOptions.filter(m => m).sort((a: number, b: number) => a - b),
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取月份选项失败',
      error: error.message,
    });
  }
};

// 提交计划审核
export const submitPlanForReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '旅游计划不存在',
      });
      return;
    }

    // 检查是否是计划创建者
    if (plan.createdBy?.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '无权操作此计划',
      });
      return;
    }

    // 检查状态是否允许提交
    if (plan.submissionStatus !== 'draft' && plan.submissionStatus !== 'rejected') {
      res.status(400).json({
        success: false,
        message: '该计划当前状态不允许提交审核',
      });
      return;
    }

    plan.submissionStatus = 'pending';
    plan.submittedAt = new Date();
    await plan.save();

    res.json({
      success: true,
      message: '提交审核成功，请等待管理员审核',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '提交审核失败',
      error: error.message,
    });
  }
};

// 获取用户提交的计划（包含审核状态）
export const getMySubmissions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;

    const plans = await TravelPlan.find({
      createdBy: userId,
      submissionStatus: { $in: ['pending', 'approved', 'rejected'] },
    })
      .select('-dayPlans')
      .sort({ submittedAt: -1 });

    res.json({
      success: true,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取提交记录失败',
      error: error.message,
    });
  }
};

// 更新旅游计划
export const updateTravelPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;
    const userRole = req.user?.role;

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '旅游计划不存在',
      });
      return;
    }

    // 权限检查：
    // 1. 管理员可以编辑所有计划
    // 2. 普通用户只能编辑自己创建的 draft 或 rejected 状态的计划
    const isAdmin = userRole === 'admin';
    const isOwner = plan.createdBy?.toString() === userId;

    if (!isAdmin && !isOwner) {
      res.status(403).json({
        success: false,
        message: '您没有权限编辑此计划',
      });
      return;
    }

    // 普通用户不能编辑已提交审核（pending）或已通过审核（approved）的计划
    if (!isAdmin && (plan.submissionStatus === 'pending' || plan.submissionStatus === 'approved')) {
      res.status(403).json({
        success: false,
        message: plan.submissionStatus === 'pending' 
          ? '计划正在审核中，无法编辑' 
          : '已通过审核的计划无法编辑，如需修改请联系管理员',
      });
      return;
    }

    // 更新计划
    Object.assign(plan, req.body);

    await plan.save();

    res.json({
      success: true,
      message: '计划更新成功',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '更新计划失败',
      error: error.message,
    });
  }
};

// 复制旅游计划（用户可以复制已审核的公共计划为自己的草稿）
export const copyTravelPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '未授权，请先登录',
      });
      return;
    }

    // 查找原计划
    const originalPlan = await TravelPlan.findById(id);
    if (!originalPlan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    // 只能复制已审核通过的公共计划
    if (originalPlan.submissionStatus !== 'approved' || !originalPlan.isPublic) {
      res.status(403).json({
        success: false,
        message: '只能复制已审核通过的公共计划',
      });
      return;
    }

    // 创建新计划（复制除了状态和创建者之外的所有内容）
    const planData: any = originalPlan.toObject();
    delete planData._id;
    delete planData.createdAt;
    delete planData.updatedAt;
    delete planData.__v;

    const newPlan = new TravelPlan({
      ...planData,
      createdBy: userId,
      submissionStatus: 'draft', // 复制后的计划状态为草稿
      isPublic: false, // 复制的计划默认不公开
      submittedAt: undefined, // 清空提交时间
      reviewedAt: undefined, // 清空审核时间
      rejectionReason: undefined, // 清空拒绝原因
      title: `${originalPlan.title} (副本)`, // 标题加上"副本"标识
    });

    await newPlan.save();

    res.status(201).json({
      success: true,
      message: '计划复制成功，您可以在"我的"页面中编辑和提交',
      data: newPlan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '复制计划失败',
      error: error.message,
    });
  }
};

// 设置完成版的公开/私密状态
export const setCompletedVersionPublic = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { isPublic } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '未授权，请先登录',
      });
      return;
    }

    const plan = await TravelPlan.findById(id);
    if (!plan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    // 检查是否有完成版
    if (!plan.hasCompletedVersion || !plan.completedVersion) {
      res.status(400).json({
        success: false,
        message: '该计划没有完成版',
      });
      return;
    }

    // 权限检查：只有完成者可以设置
    if (plan.completedVersion.completedBy.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '您没有权限操作该完成版',
      });
      return;
    }

    // 更新公开状态
    plan.completedVersion.isPublic = isPublic;
    plan.completedVersion.publicStatus = isPublic ? 'pending' : 'private';
    
    if (!isPublic) {
      // 设为私密时清空拒绝原因
      plan.completedVersion.rejectionReason = undefined;
    }

    await plan.save();

    res.json({
      success: true,
      message: isPublic ? '已提交审核，审核通过后将公开展示' : '已设为私密',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '设置失败',
      error: error.message,
    });
  }
};

// 点赞计划
export const likePlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '请先登录',
      });
      return;
    }

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    // 检查是否已点赞
    const hasLiked = plan.likes.some(like => like.toString() === userId);

    if (hasLiked) {
      res.status(400).json({
        success: false,
        message: '已经点赞过了',
      });
      return;
    }

    // 添加点赞
    plan.likes.push(userId as any);
    plan.likeCount = plan.likes.length;
    await plan.save();

    res.json({
      success: true,
      message: '点赞成功',
      data: {
        likeCount: plan.likeCount,
        hasLiked: true,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '点赞失败',
      error: error.message,
    });
  }
};

// 取消点赞
export const unlikePlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '请先登录',
      });
      return;
    }

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    // 检查是否已点赞
    const likeIndex = plan.likes.findIndex(like => like.toString() === userId);

    if (likeIndex === -1) {
      res.status(400).json({
        success: false,
        message: '还未点赞',
      });
      return;
    }

    // 移除点赞
    plan.likes.splice(likeIndex, 1);
    plan.likeCount = plan.likes.length;
    await plan.save();

    res.json({
      success: true,
      message: '取消点赞成功',
      data: {
        likeCount: plan.likeCount,
        hasLiked: false,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '取消点赞失败',
      error: error.message,
    });
  }
};

// 检查用户是否点赞
export const checkLikeStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.json({
        success: true,
        hasLiked: false,
      });
      return;
    }

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    const hasLiked = plan.likes.some(like => like.toString() === userId);

    res.json({
      success: true,
      hasLiked,
      likeCount: plan.likeCount,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '查询失败',
      error: error.message,
    });
  }
};
