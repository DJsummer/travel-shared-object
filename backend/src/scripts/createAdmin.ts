import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from '../models/User.model';
import { TravelPlan } from '../models/TravelPlan.model';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travel-plan-db';

async function createAdminUser() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // 检查是否已存在管理员
    const existingAdmin = await User.findOne({ email: 'admin@travel.com' });
    
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      
      // 更新为管理员角色
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('✅ Updated existing user to admin role');
    } else {
      // 创建管理员用户
      const hashedPassword = await bcrypt.hash('admin123', 10);
      
      const admin = await User.create({
        username: 'admin',
        email: 'admin@travel.com',
        password: hashedPassword,
        role: 'admin',
      });

      console.log('✅ Admin user created successfully');
      console.log('   Email: admin@travel.com');
      console.log('   Password: admin123');
      console.log('   Role: admin');
    }

    // 更新所有现有计划的新字段
    const updateResult = await TravelPlan.updateMany(
      { submissionStatus: { $exists: false } },
      {
        $set: {
          submissionStatus: 'approved', // 现有计划默认为已审核通过
          isPublic: true,
        }
      }
    );

    console.log(`✅ Updated ${updateResult.modifiedCount} existing travel plans with new fields`);

    await mongoose.disconnect();
    console.log('✅ Disconnected from MongoDB');
    console.log('\n🎉 Admin setup completed!');
    console.log('You can now login with:');
    console.log('  Email: admin@travel.com');
    console.log('  Password: admin123');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

createAdminUser();
