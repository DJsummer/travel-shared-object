import { Response } from 'express';
import mongoose from 'mongoose';
import { CheckInList, ICheckInActivity } from '../models/CheckInList.model';
import { TravelPlan } from '../models/TravelPlan.model';
import { AuthRequest } from '../middleware/auth.middleware';

// 创建打卡清单（从计划加入）
export const createCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '请先登录',
      });
      return;
    }

    // 检查计划是否存在
    const plan = await TravelPlan.findById(planId);
    if (!plan) {
      res.status(404).json({
        success: false,
        message: '计划不存在',
      });
      return;
    }

    // 检查是否已经加入过
    const existingCheckIn = await CheckInList.findOne({ userId, planId });
    if (existingCheckIn) {
      res.status(400).json({
        success: false,
        message: '您已经加入过该计划的打卡清单',
      });
      return;
    }

    // 将计划的活动转换为打卡活动
    const checkInDays = plan.dayPlans.map((dayPlan) => {
      const convertActivities = (activities: any[]): ICheckInActivity[] => {
        return (activities || []).map((activity) => ({
          time: activity.time,
          description: activity.description,
          location: activity.location,
          price: activity.price,
          tips: activity.tips,
          checked: false,
          photos: [],
          note: '',
        }));
      };

      return {
        day: dayPlan.day,
        date: dayPlan.date,
        title: dayPlan.title,
        description: dayPlan.description,
        morning: convertActivities(dayPlan.morning || []),
        afternoon: convertActivities(dayPlan.afternoon || []),
        evening: convertActivities(dayPlan.evening || []),
        meals: dayPlan.meals,
        accommodation: dayPlan.accommodation,
        transportation: dayPlan.transportation,
        budget: dayPlan.budget,
      };
    });

    // 计算总活动数
    const totalActivities = checkInDays.reduce((sum, day) => {
      return sum + day.morning.length + day.afternoon.length + day.evening.length;
    }, 0);

    // 创建打卡清单
    const checkInList = new CheckInList({
      userId,
      planId,
      country: plan.country,
      city: plan.city,
      days: plan.days,
      month: plan.month,
      title: plan.title,
      description: plan.description,
      coverImage: plan.coverImage,
      checkInDays,
      totalActivities,
      checkedActivities: 0,
      progress: 0,
      status: 'ongoing',
    });

    await checkInList.save();

    res.json({
      success: true,
      message: '成功加入打卡清单！',
      data: checkInList,
    });
  } catch (error: any) {
    console.error('创建打卡清单失败:', error);
    res.status(500).json({
      success: false,
      message: '加入打卡清单失败',
      error: error.message,
    });
  }
};

// 获取我的打卡清单
export const getMyCheckInLists = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '请先登录',
      });
      return;
    }

    const { status } = req.query;
    const query: any = { userId: new mongoose.Types.ObjectId(userId) };

    if (status && (status === 'ongoing' || status === 'completed')) {
      query.status = status;
    }

    const checkInLists = await CheckInList.find(query)
      .populate('planId', 'title city')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: checkInLists,
    });
  } catch (error: any) {
    console.error('获取打卡清单失败:', error);
    res.status(500).json({
      success: false,
      message: '获取打卡清单失败',
      error: error.message,
    });
  }
};

// 获取单个打卡清单详情
export const getCheckInListById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;
    const userRole = req.user?.role;

    const checkInList = await CheckInList.findById(id).populate('planId', 'title city');

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 确保只有创建者或管理员可以查看
    if (checkInList.userId.toString() !== userId && userRole !== 'admin') {
      res.status(403).json({
        success: false,
        message: '无权查看此打卡清单',
      });
      return;
    }

    res.json({
      success: true,
      data: checkInList,
    });
  } catch (error: any) {
    console.error('获取打卡清单详情失败:', error);
    res.status(500).json({
      success: false,
      message: '获取打卡清单详情失败',
      error: error.message,
    });
  }
};

// 更新打卡活动
export const updateCheckInActivity = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { day, period, activityIndex, checked, photos, note } = req.body;
    const userId = req.user?.userId;

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 确保只有创建者可以更新
    if (checkInList.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '无权修改此打卡清单',
      });
      return;
    }

    // 查找对应的天和活动
    const dayPlan = checkInList.checkInDays.find((d) => d.day === day);
    if (!dayPlan) {
      res.status(404).json({
        success: false,
        message: '未找到对应的日程',
      });
      return;
    }

    const activities = period === 'morning' ? dayPlan.morning : 
                      period === 'afternoon' ? dayPlan.afternoon : 
                      dayPlan.evening;

    if (!activities || !activities[activityIndex]) {
      res.status(404).json({
        success: false,
        message: '未找到对应的活动',
      });
      return;
    }

    const activity = activities[activityIndex];

    // 更新活动
    if (checked !== undefined) {
      const wasChecked = activity.checked;
      activity.checked = checked;
      
      if (checked && !wasChecked) {
        activity.checkedAt = new Date();
        checkInList.checkedActivities += 1;
      } else if (!checked && wasChecked) {
        activity.checkedAt = undefined;
        checkInList.checkedActivities -= 1;
      }
    }

    if (photos !== undefined) {
      activity.photos = photos;
    }

    if (note !== undefined) {
      activity.note = note;
    }

    // 重新计算进度
    checkInList.progress = Math.round((checkInList.checkedActivities / checkInList.totalActivities) * 100);
    
    // 如果全部完成，更新状态
    if (checkInList.progress === 100) {
      checkInList.status = 'completed';
    } else {
      checkInList.status = 'ongoing';
    }

    await checkInList.save();

    res.json({
      success: true,
      message: '更新成功',
      data: checkInList,
    });
  } catch (error: any) {
    console.error('更新打卡活动失败:', error);
    res.status(500).json({
      success: false,
      message: '更新打卡活动失败',
      error: error.message,
    });
  }
};

// 删除打卡清单
export const deleteCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 确保只有创建者可以删除
    if (checkInList.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '无权删除此打卡清单',
      });
      return;
    }

    await CheckInList.findByIdAndDelete(id);

    res.json({
      success: true,
      message: '删除成功',
    });
  } catch (error: any) {
    console.error('删除打卡清单失败:', error);
    res.status(500).json({
      success: false,
      message: '删除打卡清单失败',
      error: error.message,
    });
  }
};

// 检查用户是否已加入某个计划的打卡清单
export const checkIfJoined = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planId } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.json({
        success: true,
        joined: false,
      });
      return;
    }

    const checkInList = await CheckInList.findOne({ userId, planId });

    res.json({
      success: true,
      joined: !!checkInList,
      checkInListId: checkInList?._id,
    });
  } catch (error: any) {
    console.error('检查加入状态失败:', error);
    res.status(500).json({
      success: false,
      message: '检查加入状态失败',
      error: error.message,
    });
  }
};

// 更新打卡清单封面图片
export const updateCheckInListCover = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { coverImage } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({
        success: false,
        message: '请先登录',
      });
      return;
    }

    // 查找打卡清单
    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 验证权限
    if (checkInList.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '没有权限修改此打卡清单',
      });
      return;
    }

    // 更新封面图片
    checkInList.coverImage = coverImage;
    await checkInList.save();

    res.json({
      success: true,
      message: '封面图片更新成功',
      data: checkInList,
    });
  } catch (error: any) {
    console.error('更新封面图片失败:', error);
    res.status(500).json({
      success: false,
      message: '更新封面图片失败',
      error: error.message,
    });
  }
};

// 提交打卡清单为公开（申请审核）
export const submitCheckInListForReview = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 验证权限
    if (checkInList.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '没有权限修改此打卡清单',
      });
      return;
    }

    // 只有已完成的打卡清单才能提交
    if (checkInList.status !== 'completed') {
      res.status(400).json({
        success: false,
        message: '只有已完成的打卡清单才能申请公开',
      });
      return;
    }

    // 更新状态
    checkInList.isPublic = true;
    checkInList.submissionStatus = 'pending';
    await checkInList.save();

    res.json({
      success: true,
      message: '已提交审核，等待管理员审核',
      data: checkInList,
    });
  } catch (error: any) {
    console.error('提交审核失败:', error);
    res.status(500).json({
      success: false,
      message: '提交审核失败',
      error: error.message,
    });
  }
};

// 取消公开
export const cancelPublicCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 验证权限
    if (checkInList.userId.toString() !== userId) {
      res.status(403).json({
        success: false,
        message: '没有权限修改此打卡清单',
      });
      return;
    }

    // 更新状态
    checkInList.isPublic = false;
    checkInList.submissionStatus = 'private';
    checkInList.rejectionReason = undefined;
    await checkInList.save();

    res.json({
      success: true,
      message: '已取消公开',
      data: checkInList,
    });
  } catch (error: any) {
    console.error('取消公开失败:', error);
    res.status(500).json({
      success: false,
      message: '取消公开失败',
      error: error.message,
    });
  }
};

// 获取计划的公开打卡清单
export const getPublicCheckInListsByPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { planId } = req.params;

    const checkInLists = await CheckInList.find({
      planId,
      isPublic: true,
      submissionStatus: 'approved',
    })
      .populate('userId', 'username')
      .select('-checkInDays')  // 不返回详细行程，减少数据量
      .sort({ likeCount: -1, createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      data: checkInLists,
    });
  } catch (error: any) {
    console.error('获取公开打卡清单失败:', error);
    res.status(500).json({
      success: false,
      message: '获取公开打卡清单失败',
      error: error.message,
    });
  }
};

// 点赞打卡清单
export const likeCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 检查是否已点赞
    const hasLiked = checkInList.likes.some(
      (likeUserId) => likeUserId.toString() === userId
    );

    if (hasLiked) {
      res.status(400).json({
        success: false,
        message: '您已经点赞过了',
      });
      return;
    }

    // 添加点赞
    checkInList.likes.push(new mongoose.Types.ObjectId(userId));
    checkInList.likeCount += 1;
    await checkInList.save();

    res.json({
      success: true,
      message: '点赞成功',
      data: {
        likeCount: checkInList.likeCount,
      },
    });
  } catch (error: any) {
    console.error('点赞失败:', error);
    res.status(500).json({
      success: false,
      message: '点赞失败',
      error: error.message,
    });
  }
};

// 取消点赞
export const unlikeCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    // 移除点赞
    checkInList.likes = checkInList.likes.filter(
      (likeUserId) => likeUserId.toString() !== userId
    );
    checkInList.likeCount = Math.max(0, checkInList.likeCount - 1);
    await checkInList.save();

    res.json({
      success: true,
      message: '取消点赞成功',
      data: {
        likeCount: checkInList.likeCount,
      },
    });
  } catch (error: any) {
    console.error('取消点赞失败:', error);
    res.status(500).json({
      success: false,
      message: '取消点赞失败',
      error: error.message,
    });
  }
};

// 检查点赞状态
export const checkLikeStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.json({
        success: true,
        data: { hasLiked: false },
      });
      return;
    }

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    const hasLiked = checkInList.likes.some(
      (likeUserId) => likeUserId.toString() === userId
    );

    res.json({
      success: true,
      data: { hasLiked },
    });
  } catch (error: any) {
    console.error('检查点赞状态失败:', error);
    res.status(500).json({
      success: false,
      message: '检查点赞状态失败',
      error: error.message,
    });
  }
};
