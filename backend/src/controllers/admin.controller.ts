import { Response } from 'express';
import { TravelPlan } from '../models/TravelPlan.model';
import { CheckInList } from '../models/CheckInList.model';
import { AuthRequest } from '../middleware/auth.middleware';

// 获取待审核的计划
export const getPendingPlans = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plans = await TravelPlan.find({
      submissionStatus: 'pending',
    })
      .populate('createdBy', 'username email')
      .sort({ submittedAt: -1 });

    res.json({
      success: true,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取待审核计划失败',
      error: error.message,
    });
  }
};

// 审核通过
export const approvePlan = async (req: AuthRequest, res: Response): Promise<void> => {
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

    if (plan.submissionStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该计划当前状态不是待审核',
      });
      return;
    }

    plan.submissionStatus = 'approved';
    plan.isPublic = true;
    plan.reviewedAt = new Date();
    await plan.save();

    res.json({
      success: true,
      message: '审核通过，计划已发布到公共列表',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '审核操作失败',
      error: error.message,
    });
  }
};

// 审核拒绝
export const rejectPlan = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason) {
      res.status(400).json({
        success: false,
        message: '请提供拒绝理由',
      });
      return;
    }

    const plan = await TravelPlan.findById(id);

    if (!plan) {
      res.status(404).json({
        success: false,
        message: '旅游计划不存在',
      });
      return;
    }

    if (plan.submissionStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该计划当前状态不是待审核',
      });
      return;
    }

    plan.submissionStatus = 'rejected';
    plan.isPublic = false;
    plan.reviewedAt = new Date();
    plan.rejectionReason = reason;
    await plan.save();

    res.json({
      success: true,
      message: '已拒绝该计划',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '审核操作失败',
      error: error.message,
    });
  }
};

// 获取所有已审核的计划（包括通过和拒绝的）
export const getReviewedPlans = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plans = await TravelPlan.find({
      submissionStatus: { $in: ['approved', 'rejected'] },
    })
      .populate('createdBy', 'username email')
      .sort({ reviewedAt: -1 });

    res.json({
      success: true,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取已审核计划失败',
      error: error.message,
    });
  }
};

// 获取待审核的完成版计划
export const getPendingCompletedVersions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const plans = await TravelPlan.find({
      hasCompletedVersion: true,
      'completedVersion.publicStatus': 'pending',
    })
      .populate('createdBy', 'username email')
      .populate('completedVersion.completedBy', 'username email')
      .sort({ 'completedVersion.completedAt': -1 });

    res.json({
      success: true,
      data: plans,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取待审核完成版失败',
      error: error.message,
    });
  }
};

// 审核通过完成版
export const approveCompletedVersion = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const plan = await TravelPlan.findById(id);
    if (!plan || !plan.hasCompletedVersion || !plan.completedVersion) {
      res.status(404).json({
        success: false,
        message: '完成版不存在',
      });
      return;
    }

    if (plan.completedVersion.publicStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该完成版当前状态不是待审核',
      });
      return;
    }

    plan.completedVersion.publicStatus = 'approved';
    plan.completedVersion.isPublic = true;

    await plan.save();

    res.json({
      success: true,
      message: '完成版已审核通过',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '审核完成版失败',
      error: error.message,
    });
  }
};

// 拒绝完成版
export const rejectCompletedVersion = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason || reason.trim() === '') {
      res.status(400).json({
        success: false,
        message: '拒绝原因不能为空',
      });
      return;
    }

    const plan = await TravelPlan.findById(id);
    if (!plan || !plan.hasCompletedVersion || !plan.completedVersion) {
      res.status(404).json({
        success: false,
        message: '完成版不存在',
      });
      return;
    }

    if (plan.completedVersion.publicStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该完成版当前状态不是待审核',
      });
      return;
    }

    plan.completedVersion.publicStatus = 'rejected';
    plan.completedVersion.rejectionReason = reason;
    plan.completedVersion.isPublic = false;

    await plan.save();

    res.json({
      success: true,
      message: '完成版已拒绝',
      data: plan,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '拒绝完成版失败',
      error: error.message,
    });
  }
};

// 获取待审核的打卡清单
export const getPendingCheckInLists = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const checkInLists = await CheckInList.find({
      submissionStatus: 'pending',
    })
      .populate('userId', 'username email')
      .populate('planId', 'title city')
      .sort({ updatedAt: -1 });

    res.json({
      success: true,
      data: checkInLists,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '获取待审核打卡清单失败',
      error: error.message,
    });
  }
};

// 审核通过打卡清单
export const approveCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const checkInList = await CheckInList.findById(id);

    if (!checkInList) {
      res.status(404).json({
        success: false,
        message: '打卡清单不存在',
      });
      return;
    }

    if (checkInList.submissionStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该打卡清单当前状态不是待审核',
      });
      return;
    }

    checkInList.submissionStatus = 'approved';
    await checkInList.save();

    res.json({
      success: true,
      message: '打卡清单审核通过',
      data: checkInList,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '审核打卡清单失败',
      error: error.message,
    });
  }
};

// 拒绝打卡清单
export const rejectCheckInList = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    if (!reason) {
      res.status(400).json({
        success: false,
        message: '请提供拒绝原因',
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

    if (checkInList.submissionStatus !== 'pending') {
      res.status(400).json({
        success: false,
        message: '该打卡清单当前状态不是待审核',
      });
      return;
    }

    checkInList.submissionStatus = 'rejected';
    checkInList.rejectionReason = reason;
    checkInList.isPublic = false;
    await checkInList.save();

    res.json({
      success: true,
      message: '打卡清单已拒绝',
      data: checkInList,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: '拒绝打卡清单失败',
      error: error.message,
    });
  }
};
