import dotenv from 'dotenv';
import { connectDB } from '../config/database';
import { TravelPlan } from '../models/TravelPlan.model';

dotenv.config();

const xianPlan = {
  city: '西安',
  days: 7,
  month: 12, // 12月
  title: '西安7天游攻略 - 12月中旬浪漫之旅',
  description: '探索千年古都西安，体验历史文化与现代魅力的完美结合。从兵马俑到大雁塔，从古城墙到回民街，感受这座城市的独特韵味。',
  coverImage: 'https://images.unsplash.com/photo-1565967511849-76a60a516170',
  season: '冬季',
  bestTime: '12月中旬',
  weather: {
    minTemp: -5,
    maxTemp: 11,
    description: '干冷气候，昼夜温差大，以晴天为主',
  },
  budget: {
    min: 3000,
    max: 5000,
    currency: 'CNY',
  },
  transportation: ['地铁', '公交', '出租车'],
  tags: ['历史文化', '美食', '古迹', '情侣游', '摄影'],
  submissionStatus: 'approved' as const,
  isPublic: true,
  highlights: [
    '世界第八大奇迹 - 兵马俑',
    '千年古刹大雁塔',
    '明代城墙骑行',
    '回民街美食探索',
    '大唐不夜城夜景',
  ],
  tips: [
    '12月西安较冷，需准备厚外套、围巾、手套',
    '景点门票建议提前网上预订',
    '回民街人多，注意保管好随身物品',
    '地铁出行方便，建议办理长安通卡',
    '兵马俑建议请讲解员或租用讲解器',
  ],
  dayPlans: [
    {
      day: 1,
      date: '12月15日',
      title: '市区核心景点初探',
      description: '钟楼、鼓楼、回民街文化美食之旅',
      morning: [
        {
          time: '08:30-09:00',
          description: '酒店早餐，办理入住',
        },
        {
          time: '09:30-11:30',
          description: '游览钟楼',
          location: '西安市中心',
          price: '30元/人，学生票15元/人',
          tips: '登楼可俯瞰四条大街',
        },
      ],
      afternoon: [
        {
          time: '13:30-15:00',
          description: '游览鼓楼',
          location: '钟楼西侧',
          price: '30元/人，学生票15元/人',
          tips: '每天有鼓乐表演',
        },
        {
          time: '15:30-17:00',
          description: '游览回民街',
          location: '鼓楼后方',
          tips: '品尝各种小吃，注意选择卫生的店铺',
        },
      ],
      evening: [
        {
          time: '18:00-19:00',
          description: '晚餐',
          location: '子午路张记肉夹馍',
          price: '人均20-30元',
        },
        {
          time: '19:30-20:30',
          description: '欣赏钟鼓楼夜景',
          tips: '最佳观赏点：开元商城五楼观景台（免费）',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '老米家羊肉泡馍 (人均30-50元)',
        dinner: '子午路张记肉夹馍 (人均20-30元)',
      },
      accommodation: '市中心钟楼附近酒店',
      transportation: '地铁2号线',
      budget: 200,
    },
    {
      day: 2,
      date: '12月16日',
      title: '世界奇迹探索',
      description: '兵马俑、华清宫历史文化深度游',
      morning: [
        {
          time: '07:30-08:30',
          description: '早餐后出发',
          tips: '建议早起，避开人流高峰',
        },
        {
          time: '09:00-12:30',
          description: '游览秦始皇兵马俑博物馆',
          location: '临潼区',
          price: '120元/人，学生票60元/人',
          tips: '建议请讲解员（100元）或租用讲解器（30元）',
        },
      ],
      afternoon: [
        {
          time: '14:00-16:30',
          description: '游览华清宫',
          location: '临潼区',
          price: '120元/人，学生票60元/人',
          tips: '可观看《长恨歌》实景演出（需另购票）',
        },
      ],
      evening: [
        {
          time: '17:30-18:30',
          description: '返回市区',
        },
        {
          time: '19:00-20:00',
          description: '晚餐',
          location: '袁家村或回民街',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '景区周边餐厅 (人均40-60元)',
        dinner: '袁家村陕西美食 (人均50-80元)',
      },
      accommodation: '市中心酒店',
      transportation: '旅游专线或包车',
      budget: 350,
    },
    {
      day: 3,
      date: '12月17日',
      title: '文化艺术之旅',
      description: '陕西历史博物馆、大雁塔、大唐不夜城',
      morning: [
        {
          time: '08:30-09:00',
          description: '早餐',
        },
        {
          time: '09:30-12:30',
          description: '游览陕西历史博物馆',
          location: '小寨东路',
          price: '免费（需提前预约）',
          tips: '建议租用讲解器或请讲解员，珍宝馆需另购票30元',
        },
      ],
      afternoon: [
        {
          time: '14:00-16:00',
          description: '游览大雁塔',
          location: '雁塔区',
          price: '40元/人，登塔30元/人',
          tips: '周边有大慈恩寺可一并游览',
        },
        {
          time: '16:30-18:00',
          description: '大雁塔北广场音乐喷泉',
          tips: '免费，表演时间：12:00、16:00、19:00、21:00',
        },
      ],
      evening: [
        {
          time: '18:30-21:00',
          description: '游览大唐不夜城',
          tips: '夜景最美，可观看不倒翁小姐姐表演',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '赛格国际购物中心 (人均50-80元)',
        dinner: '大唐不夜城美食街 (人均60-100元)',
      },
      accommodation: '雁塔区酒店',
      transportation: '地铁3号线、4号线',
      budget: 250,
    },
    {
      day: 4,
      date: '12月18日',
      title: '古城墙文化体验',
      description: '明城墙骑行、书院门、碑林博物馆',
      morning: [
        {
          time: '09:00-11:30',
          description: '城墙骑行',
          location: '南门永宁门',
          price: '54元/人（含城墙门票），自行车45元/2小时',
          tips: '全程约13.7公里，骑行需2-3小时',
        },
      ],
      afternoon: [
        {
          time: '13:30-15:30',
          description: '游览碑林博物馆',
          location: '文昌门内',
          price: '65元/人，学生票32元/人',
          tips: '中国最大的石刻艺术博物馆',
        },
        {
          time: '16:00-17:30',
          description: '逛书院门文化街',
          tips: '可购买文房四宝、剪纸等特色纪念品',
        },
      ],
      evening: [
        {
          time: '18:00-19:00',
          description: '晚餐',
          location: '德福巷',
        },
        {
          time: '19:30-21:00',
          description: '德福巷酒吧街休闲',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '永兴坊陕西美食 (人均40-60元)',
        dinner: '德福巷特色餐厅 (人均60-100元)',
      },
      accommodation: '城墙附近酒店',
      transportation: '地铁2号线、步行',
      budget: 280,
    },
    {
      day: 5,
      date: '12月19日',
      title: '宗教文化与购物',
      description: '小雁塔、大兴善寺、小寨商圈',
      morning: [
        {
          time: '09:00-11:00',
          description: '游览小雁塔和西安博物院',
          location: '友谊西路',
          price: '免费（需提前预约）',
          tips: '环境清幽，适合慢慢游览',
        },
      ],
      afternoon: [
        {
          time: '13:00-15:00',
          description: '参观大兴善寺',
          location: '小寨东路',
          price: '免费',
          tips: '中国佛教密宗祖庭',
        },
        {
          time: '15:30-18:00',
          description: '小寨商圈购物',
          tips: '赛格国际购物中心、银泰百货等',
        },
      ],
      evening: [
        {
          time: '18:30-20:00',
          description: '晚餐及休闲',
          location: '小寨美食街',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '樊记腊汁肉夹馍 (人均20-30元)',
        dinner: '小寨美食街 (人均50-80元)',
      },
      accommodation: '小寨附近酒店',
      transportation: '地铁2号线、3号线',
      budget: 200,
    },
    {
      day: 6,
      date: '12月20日',
      title: '郊外自然探索',
      description: '秦岭野生动物园或翠华山、温泉休闲',
      morning: [
        {
          time: '08:30-09:30',
          description: '早餐后出发',
        },
        {
          time: '10:00-14:00',
          description: '游览秦岭野生动物园或翠华山',
          location: '长安区',
          price: '秦岭野生动物园100元/人，翠华山70元/人',
          tips: '根据天气和兴趣选择',
        },
      ],
      afternoon: [
        {
          time: '15:00-18:00',
          description: '温泉休闲',
          location: '临潼华清温泉或其他温泉',
          price: '150-300元/人',
          tips: '冬季泡温泉是绝佳体验',
        },
      ],
      evening: [
        {
          time: '19:00-20:00',
          description: '晚餐后返回市区',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: '景区餐厅 (人均40-60元)',
        dinner: '温泉度假村 (人均80-120元)',
      },
      accommodation: '市中心酒店',
      transportation: '包车或打车',
      budget: 450,
    },
    {
      day: 7,
      date: '12月21日',
      title: '购物与返程',
      description: '采购特产、整理行李、返程',
      morning: [
        {
          time: '09:00-11:00',
          description: '购买特产',
          location: '回民街或大型超市',
          tips: '推荐：肉夹馍、凉皮调料、柿饼、石榴等',
        },
      ],
      afternoon: [
        {
          time: '12:00-13:00',
          description: '午餐',
        },
        {
          time: '13:30-15:00',
          description: '整理行李，退房',
        },
        {
          time: '15:30',
          description: '前往机场或火车站',
          tips: '建议提前2-3小时到达',
        },
      ],
      meals: {
        breakfast: '酒店早餐',
        lunch: 'biangbiang面或羊肉泡馍 (人均30-50元)',
      },
      accommodation: '无',
      transportation: '地铁、机场大巴',
      budget: 100,
    },
  ],
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('🌱 开始填充数据...');

    // 检查是否已有数据
    const existingCount = await TravelPlan.countDocuments();
    if (existingCount > 0) {
      console.log(`⚠️  数据库中已有 ${existingCount} 个计划`);
      console.log('如果要重新填充数据，请先手动清空数据库');
      console.log('或者修改脚本中的 FORCE_RESET 选项');
      process.exit(0);
    }

    console.log('✅ 数据库为空，开始填充数据');

    // 插入西安7日游计划
    const plan = await TravelPlan.create(xianPlan);
    console.log('✅ 已添加西安7日游计划');

    // 北京5天游 - 3月春游
    await TravelPlan.create({
      city: '北京',
      days: 5,
      month: 3,
      title: '北京5天深度游 - 春暖花开',
      description: '游览故宫、长城等经典景点，体验老北京的文化魅力',
      coverImage: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d',
      season: '春季',
      bestTime: '3月下旬',
      weather: { minTemp: 3, maxTemp: 15, description: '春暖花开，气候宜人' },
      budget: { min: 4000, max: 6000, currency: 'CNY' },
      transportation: ['地铁', '公交'],
      tags: ['历史', '文化', '古迹'],
      submissionStatus: 'approved' as const,
      isPublic: true,
      highlights: ['故宫博物院', '八达岭长城', '颐和园', '天坛'],
      tips: ['提前预约故宫门票', '长城建议早去避开人流'],
      dayPlans: [
        {
          day: 1,
          date: '3月20日',
          title: '天安门广场与故宫',
          description: '探索皇家宫殿',
          morning: [{ time: '08:00-12:00', description: '游览故宫' }],
          afternoon: [{ time: '14:00-17:00', description: '景山公园' }],
          evening: [{ time: '18:00-20:00', description: '王府井大街' }],
          meals: { breakfast: '酒店', lunch: '故宫周边', dinner: '王府井' },
          accommodation: '市中心酒店',
          transportation: '地铁',
          budget: 500,
        },
      ],
    });

    // 成都3天游 - 5月
    await TravelPlan.create({
      city: '成都',
      days: 3,
      month: 5,
      title: '成都3天美食之旅',
      description: '品尝地道川菜，感受悠闲的成都生活',
      coverImage: 'https://images.unsplash.com/photo-1569688424-46a86ab2b44a',
      season: '春夏',
      bestTime: '5月初',
      weather: { minTemp: 16, maxTemp: 25, description: '温暖舒适' },
      budget: { min: 2000, max: 3500, currency: 'CNY' },
      transportation: ['地铁', '公交', '共享单车'],
      tags: ['美食', '熊猫', '休闲'],
      highlights: ['大熊猫基地', '宽窄巷子', '锦里古街', '武侯祠'],
      tips: ['火锅微辣起步', '提前预约熊猫基地'],
      dayPlans: [
        {
          day: 1,
          date: '5月1日',
          title: '熊猫基地与市区游览',
          description: '看国宝吃美食',
          morning: [{ time: '08:00-12:00', description: '大熊猫繁育研究基地' }],
          afternoon: [{ time: '14:00-17:00', description: '宽窄巷子' }],
          evening: [{ time: '18:00-21:00', description: '火锅晚餐' }],
          meals: { breakfast: '酒店', lunch: '春熙路', dinner: '小龙坎火锅' },
          accommodation: '春熙路商圈',
          transportation: '地铁+出租车',
          budget: 600,
        },
      ],
    });

    // 杭州4天游 - 10月
    await TravelPlan.create({
      city: '杭州',
      days: 4,
      month: 10,
      title: '杭州4天山水游 - 金秋时节',
      description: '西湖美景，江南韵味',
      coverImage: 'https://images.unsplash.com/photo-1559592413-7cce2524d3a8',
      season: '秋季',
      bestTime: '10月中旬',
      weather: { minTemp: 15, maxTemp: 23, description: '秋高气爽' },
      budget: { min: 3500, max: 5000, currency: 'CNY' },
      transportation: ['地铁', '公交', '共享单车'],
      tags: ['山水', '文化', '休闲'],
      highlights: ['西湖十景', '灵隐寺', '宋城千古情', '西溪湿地'],
      tips: ['建议骑行游西湖', '灵隐寺门票需单独购买'],
      dayPlans: [
        {
          day: 1,
          date: '10月15日',
          title: '西湖游览',
          description: '环湖骑行',
          morning: [{ time: '08:00-12:00', description: '西湖北线骑行' }],
          afternoon: [{ time: '14:00-17:00', description: '雷峰塔、三潭印月' }],
          evening: [{ time: '18:00-20:00', description: '河坊街夜市' }],
          meals: { breakfast: '酒店', lunch: '西湖周边', dinner: '河坊街' },
          accommodation: '西湖周边',
          transportation: '共享单车',
          budget: 450,
        },
      ],
    });

    // 上海3天游 - 6月
    await TravelPlan.create({
      city: '上海',
      days: 3,
      month: 6,
      title: '上海3天都市游',
      description: '魔都魅力，现代与传统的碰撞',
      coverImage: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9',
      season: '夏季',
      bestTime: '6月初',
      weather: { minTemp: 20, maxTemp: 28, description: '初夏温暖' },
      budget: { min: 4000, max: 6500, currency: 'CNY' },
      transportation: ['地铁'],
      tags: ['都市', '现代', '购物'],
      highlights: ['外滩', '南京路', '迪士尼', '田子坊'],
      tips: ['地铁出行最方便', '外滩夜景不容错过'],
      dayPlans: [
        {
          day: 1,
          date: '6月1日',
          title: '外滩与南京路',
          description: '感受魔都繁华',
          morning: [{ time: '09:00-12:00', description: '南京路步行街' }],
          afternoon: [{ time: '14:00-17:00', description: '外滩、东方明珠' }],
          evening: [{ time: '18:00-21:00', description: '外滩夜景' }],
          meals: { breakfast: '酒店', lunch: '南京路', dinner: '外滩餐厅' },
          accommodation: '南京路商圈',
          transportation: '地铁',
          budget: 800,
        },
      ],
    });

    // 重庆4天游 - 11月
    await TravelPlan.create({
      city: '重庆',
      days: 4,
      month: 11,
      title: '重庆4天山城游',
      description: '8D魔幻城市，火锅美食之都',
      coverImage: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2',
      season: '秋季',
      bestTime: '11月上旬',
      weather: { minTemp: 12, maxTemp: 18, description: '秋季舒适' },
      budget: { min: 2500, max: 4000, currency: 'CNY' },
      transportation: ['地铁', '轻轨'],
      tags: ['美食', '夜景', '3D城市'],
      highlights: ['洪崖洞', '解放碑', '磁器口', '长江索道'],
      tips: ['穿平底鞋，爬坡多', '火锅必吃'],
      dayPlans: [
        {
          day: 1,
          date: '11月5日',
          title: '解放碑与洪崖洞',
          description: '魔幻夜景',
          morning: [{ time: '09:00-12:00', description: '解放碑商圈' }],
          afternoon: [{ time: '14:00-17:00', description: '长江索道' }],
          evening: [{ time: '18:00-21:00', description: '洪崖洞夜景' }],
          meals: { breakfast: '酒店', lunch: '解放碑', dinner: '火锅' },
          accommodation: '解放碑附近',
          transportation: '地铁',
          budget: 500,
        },
      ],
    });

    // 西安3天游 - 4月（春季短途）
    await TravelPlan.create({
      city: '西安',
      days: 3,
      month: 4,
      title: '西安3天精华游 - 春游踏青',
      description: '春季游西安，感受千年古都的历史魅力',
      coverImage: 'https://images.unsplash.com/photo-1565967511849-76a60a516170',
      season: '春季',
      bestTime: '4月中旬',
      weather: { minTemp: 8, maxTemp: 20, description: '春暖花开' },
      budget: { min: 2000, max: 3000, currency: 'CNY' },
      transportation: ['地铁', '公交'],
      tags: ['历史', '文化', '短途'],
      highlights: ['兵马俑', '大雁塔', '古城墙'],
      tips: ['春季适合登城墙骑行', '兵马俑需半天时间'],
      dayPlans: [
        {
          day: 1,
          date: '4月15日',
          title: '兵马俑一日游',
          description: '探访世界第八大奇迹',
          morning: [{ time: '08:00-12:00', description: '秦始皇兵马俑博物馆' }],
          afternoon: [{ time: '14:00-17:00', description: '华清宫' }],
          evening: [{ time: '18:00-20:00', description: '回民街晚餐' }],
          meals: { breakfast: '酒店', lunch: '临潼', dinner: '回民街' },
          accommodation: '钟楼附近',
          transportation: '游5路',
          budget: 400,
        },
      ],
    });

    console.log('🎉 数据填充完成！');
    console.log(`📊 共创建 ${await TravelPlan.countDocuments()} 个旅游计划`);

    process.exit(0);
  } catch (error) {
    console.error('❌ 数据填充失败:', error);
    process.exit(1);
  }
};

seedDatabase();
