export interface City {
  value: string
  label: string
}

export interface Country {
  value: string
  label: string
  cities: City[]
}

export const countriesData: Country[] = [
  {
    value: '中国',
    label: '🇨🇳 中国',
    cities: [
      { value: '北京', label: '北京' },
      { value: '上海', label: '上海' },
      { value: '广州', label: '广州' },
      { value: '深圳', label: '深圳' },
      { value: '成都', label: '成都' },
      { value: '杭州', label: '杭州' },
      { value: '西安', label: '西安' },
      { value: '重庆', label: '重庆' },
      { value: '南京', label: '南京' },
      { value: '苏州', label: '苏州' },
      { value: '武汉', label: '武汉' },
      { value: '天津', label: '天津' },
      { value: '青岛', label: '青岛' },
      { value: '厦门', label: '厦门' },
      { value: '三亚', label: '三亚' },
      { value: '丽江', label: '丽江' },
      { value: '大理', label: '大理' },
      { value: '桂林', label: '桂林' },
      { value: '张家界', label: '张家界' },
      { value: '黄山', label: '黄山' },
    ],
  },
  {
    value: '日本',
    label: '🇯🇵 日本',
    cities: [
      { value: '东京', label: '东京' },
      { value: '大阪', label: '大阪' },
      { value: '京都', label: '京都' },
      { value: '奈良', label: '奈良' },
      { value: '北海道', label: '北海道' },
      { value: '冲绳', label: '冲绳' },
      { value: '福冈', label: '福冈' },
      { value: '名古屋', label: '名古屋' },
      { value: '横滨', label: '横滨' },
      { value: '神户', label: '神户' },
    ],
  },
  {
    value: '泰国',
    label: '🇹🇭 泰国',
    cities: [
      { value: '曼谷', label: '曼谷' },
      { value: '清迈', label: '清迈' },
      { value: '普吉岛', label: '普吉岛' },
      { value: '芭提雅', label: '芭提雅' },
      { value: '苏梅岛', label: '苏梅岛' },
      { value: '甲米', label: '甲米' },
      { value: '华欣', label: '华欣' },
    ],
  },
  {
    value: '韩国',
    label: '🇰🇷 韩国',
    cities: [
      { value: '首尔', label: '首尔' },
      { value: '釜山', label: '釜山' },
      { value: '济州岛', label: '济州岛' },
      { value: '仁川', label: '仁川' },
      { value: '大邱', label: '大邱' },
    ],
  },
  {
    value: '新加坡',
    label: '🇸🇬 新加坡',
    cities: [{ value: '新加坡', label: '新加坡' }],
  },
  {
    value: '马来西亚',
    label: '🇲🇾 马来西亚',
    cities: [
      { value: '吉隆坡', label: '吉隆坡' },
      { value: '槟城', label: '槟城' },
      { value: '马六甲', label: '马六甲' },
      { value: '兰卡威', label: '兰卡威' },
      { value: '沙巴', label: '沙巴' },
    ],
  },
  {
    value: '越南',
    label: '🇻🇳 越南',
    cities: [
      { value: '河内', label: '河内' },
      { value: '胡志明市', label: '胡志明市' },
      { value: '岘港', label: '岘港' },
      { value: '芽庄', label: '芽庄' },
      { value: '会安', label: '会安' },
    ],
  },
  {
    value: '美国',
    label: '🇺🇸 美国',
    cities: [
      { value: '纽约', label: '纽约' },
      { value: '洛杉矶', label: '洛杉矶' },
      { value: '旧金山', label: '旧金山' },
      { value: '拉斯维加斯', label: '拉斯维加斯' },
      { value: '芝加哥', label: '芝加哥' },
      { value: '华盛顿', label: '华盛顿' },
      { value: '西雅图', label: '西雅图' },
      { value: '波士顿', label: '波士顿' },
      { value: '迈阿密', label: '迈阿密' },
      { value: '夏威夷', label: '夏威夷' },
    ],
  },
  {
    value: '英国',
    label: '🇬🇧 英国',
    cities: [
      { value: '伦敦', label: '伦敦' },
      { value: '爱丁堡', label: '爱丁堡' },
      { value: '曼彻斯特', label: '曼彻斯特' },
      { value: '利物浦', label: '利物浦' },
      { value: '剑桥', label: '剑桥' },
      { value: '牛津', label: '牛津' },
    ],
  },
  {
    value: '法国',
    label: '🇫🇷 法国',
    cities: [
      { value: '巴黎', label: '巴黎' },
      { value: '尼斯', label: '尼斯' },
      { value: '马赛', label: '马赛' },
      { value: '里昂', label: '里昂' },
      { value: '戛纳', label: '戛纳' },
      { value: '波尔多', label: '波尔多' },
    ],
  },
  {
    value: '德国',
    label: '🇩🇪 德国',
    cities: [
      { value: '柏林', label: '柏林' },
      { value: '慕尼黑', label: '慕尼黑' },
      { value: '法兰克福', label: '法兰克福' },
      { value: '科隆', label: '科隆' },
      { value: '汉堡', label: '汉堡' },
    ],
  },
  {
    value: '意大利',
    label: '🇮🇹 意大利',
    cities: [
      { value: '罗马', label: '罗马' },
      { value: '威尼斯', label: '威尼斯' },
      { value: '佛罗伦萨', label: '佛罗伦萨' },
      { value: '米兰', label: '米兰' },
      { value: '那不勒斯', label: '那不勒斯' },
    ],
  },
  {
    value: '西班牙',
    label: '🇪🇸 西班牙',
    cities: [
      { value: '巴塞罗那', label: '巴塞罗那' },
      { value: '马德里', label: '马德里' },
      { value: '塞维利亚', label: '塞维利亚' },
      { value: '瓦伦西亚', label: '瓦伦西亚' },
    ],
  },
  {
    value: '瑞士',
    label: '🇨🇭 瑞士',
    cities: [
      { value: '苏黎世', label: '苏黎世' },
      { value: '日内瓦', label: '日内瓦' },
      { value: '因特拉肯', label: '因特拉肯' },
      { value: '卢塞恩', label: '卢塞恩' },
    ],
  },
  {
    value: '荷兰',
    label: '🇳🇱 荷兰',
    cities: [
      { value: '阿姆斯特丹', label: '阿姆斯特丹' },
      { value: '鹿特丹', label: '鹿特丹' },
      { value: '海牙', label: '海牙' },
    ],
  },
  {
    value: '澳大利亚',
    label: '🇦🇺 澳大利亚',
    cities: [
      { value: '悉尼', label: '悉尼' },
      { value: '墨尔本', label: '墨尔本' },
      { value: '黄金海岸', label: '黄金海岸' },
      { value: '凯恩斯', label: '凯恩斯' },
      { value: '珀斯', label: '珀斯' },
    ],
  },
  {
    value: '新西兰',
    label: '🇳🇿 新西兰',
    cities: [
      { value: '奥克兰', label: '奥克兰' },
      { value: '皇后镇', label: '皇后镇' },
      { value: '基督城', label: '基督城' },
      { value: '惠灵顿', label: '惠灵顿' },
    ],
  },
  {
    value: '加拿大',
    label: '🇨🇦 加拿大',
    cities: [
      { value: '多伦多', label: '多伦多' },
      { value: '温哥华', label: '温哥华' },
      { value: '蒙特利尔', label: '蒙特利尔' },
      { value: '渥太华', label: '渥太华' },
      { value: '魁北克', label: '魁北克' },
    ],
  },
  {
    value: '阿联酋',
    label: '🇦🇪 阿联酋',
    cities: [
      { value: '迪拜', label: '迪拜' },
      { value: '阿布扎比', label: '阿布扎比' },
    ],
  },
  {
    value: '土耳其',
    label: '🇹🇷 土耳其',
    cities: [
      { value: '伊斯坦布尔', label: '伊斯坦布尔' },
      { value: '安塔利亚', label: '安塔利亚' },
      { value: '卡帕多奇亚', label: '卡帕多奇亚' },
    ],
  },
  {
    value: '埃及',
    label: '🇪🇬 埃及',
    cities: [
      { value: '开罗', label: '开罗' },
      { value: '卢克索', label: '卢克索' },
      { value: '亚历山大', label: '亚历山大' },
    ],
  },
]

// 获取所有城市（扁平化）
export const getAllCities = (): Array<{ country: string; city: string; label: string }> => {
  const cities: Array<{ country: string; city: string; label: string }> = []
  countriesData.forEach((country) => {
    country.cities.forEach((city) => {
      cities.push({
        country: country.value,
        city: city.value,
        label: `${country.label} - ${city.label}`,
      })
    })
  })
  return cities
}

// 根据国家获取城市
export const getCitiesByCountry = (countryValue: string): City[] => {
  const country = countriesData.find((c) => c.value === countryValue)
  return country?.cities || []
}
