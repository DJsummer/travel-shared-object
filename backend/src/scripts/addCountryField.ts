import mongoose from 'mongoose'
import { TravelPlan } from '../models/TravelPlan.model'

const MONGODB_URI = 'mongodb://localhost:27017/travel_plan'

async function addCountryField() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Update all existing plans without country field to have country='中国'
    const result = await TravelPlan.updateMany(
      { country: { $exists: false } },
      { $set: { country: '中国' } }
    )

    console.log(`✅ Updated ${result.modifiedCount} plans with country='中国'`)

    // Display all plans
    const allPlans = await TravelPlan.find({})
    console.log('\n📋 All plans in database:')
    allPlans.forEach(plan => {
      console.log(`  - ${plan.country} · ${plan.city}: ${plan.title}`)
    })

    await mongoose.disconnect()
    console.log('\n✅ Migration complete!')
  } catch (error) {
    console.error('❌ Migration failed:', error)
    process.exit(1)
  }
}

addCountryField()
