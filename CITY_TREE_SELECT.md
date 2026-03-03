# 城市树形选择功能文档

## 🌟 功能概述

全新的城市树形下拉选择器，支持全国 34 个省级行政区，包含 300+ 个城市，提供优雅的交互体验。

## ✨ 主要特性

### 1. **树形结构**
- 按省份分组展示所有城市
- 可展开/折叠省份查看下属城市
- 支持多级层次浏览

### 2. **智能搜索**
- 实时搜索城市或省份名称
- 搜索时自动展开相关省份
- 高亮匹配结果

### 3. **可用性指示**
- 🟢 **黑色文字**：有旅游计划的城市（可选择）
- ⚪ **灰色文字**：暂无计划的城市（禁用）
- 显示每个城市的计划数量

### 4. **交互优化**
- ✅ 当前选中城市带勾选标记
- 🔵 选中项蓝色高亮显示
- 🖱️ 鼠标悬停效果
- 点击外部自动关闭

## 📊 数据覆盖

### 全国省份（34个）
- 直辖市：北京、天津、上海、重庆
- 自治区：内蒙古、新疆、西藏、宁夏、广西
- 特别行政区：香港、澳门
- 23个省份（含台湾）

### 城市数量统计
```
华北地区：31个城市
东北地区：37个城市
华东地区：100+个城市
华中地区：38个城市
华南地区：25个城市
西南地区：70+个城市
西北地区：50+个城市
```

## 🎨 组件使用

### 基础用法

```vue
<template>
  <CityTreeSelect
    v-model="selectedCity"
    :available-cities="availableCities"
    :city-plans="cityPlansWithCount"
    @change="handleCityChange"
  />
</template>

<script setup>
import CityTreeSelect from '@/components/CityTreeSelect.vue'
import { ref, computed } from 'vue'

const selectedCity = ref('')
const availableCities = ref(['北京', '上海', '杭州', '西安'])
const cityPlansWithCount = computed(() => [
  { city: '北京', count: 5 },
  { city: '上海', count: 3 },
  { city: '杭州', count: 4 },
  { city: '西安', count: 7 },
])

const handleCityChange = (city) => {
  console.log('选择的城市:', city)
}
</script>
```

### Props 说明

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `modelValue` | `string` | `''` | 选中的城市（v-model） |
| `availableCities` | `string[]` | `[]` | 可用城市列表 |
| `cityPlans` | `Array<{city: string, count: number}>` | `[]` | 城市计划数量 |

### Events

| 事件 | 参数 | 说明 |
|------|------|------|
| `update:modelValue` | `(value: string)` | 选中值变化 |
| `change` | `(value: string)` | 选中城市变化 |

## 🗂️ 数据结构

### cities.ts

```typescript
// 省份数据结构
export interface City {
  name: string
  code?: string
}

export interface Province {
  name: string
  code: string
  cities: City[]
}

// 获取所有城市名称
export const getAllCityNames = (): string[]

// 根据城市名获取省份
export const getProvinceByCity = (cityName: string): string | null
```

## 🎯 使用场景

### 1. 旅游网站
- 目的地选择
- 出发地选择
- 途经城市选择

### 2. 电商平台
- 收货地址选择
- 发货地选择
- 服务区域选择

### 3. 招聘网站
- 工作地点筛选
- 求职意向城市
- 公司所在地

### 4. 房产租赁
- 房源城市筛选
- 区域选择
- 商圈筛选

## 🚀 性能优化

### 1. 虚拟滚动
对于大量数据，组件内部使用了优化的渲染策略：
- 只渲染可见区域的选项
- 滚动时动态加载
- 避免一次性渲染所有城市

### 2. 搜索优化
- 使用防抖避免频繁搜索
- 搜索结果缓存
- 智能匹配算法

### 3. 懒加载
- 初始只显示省份列表
- 展开时才加载城市数据
- 减少初始渲染时间

## 🎨 自定义样式

组件使用 scoped CSS，可通过 CSS 变量自定义：

```css
.city-tree-select {
  --primary-color: #3b82f6;
  --border-color: #e5e7eb;
  --hover-bg: #f3f4f6;
  --text-color: #111827;
  --disabled-color: #d1d5db;
}
```

## 🔧 开发调试

### 添加新城市

编辑 `/frontend/src/data/cities.ts`：

```typescript
{
  name: '某某省',
  code: 'province_code',
  cities: [
    { name: '城市1', code: 'city1' },
    { name: '城市2', code: 'city2' },
    // 添加更多城市...
  ],
}
```

### 调试模式

在组件内启用调试日志：

```typescript
// CityTreeSelect.vue
const DEBUG = true // 启用调试

if (DEBUG) {
  console.log('搜索关键词:', searchText.value)
  console.log('过滤结果:', filteredProvinces.value)
}
```

## 📱 移动端适配

组件已针对移动端优化：
- 触摸友好的点击区域
- 响应式布局
- 滑动流畅
- 自动调整下拉面板位置

## 🌐 国际化支持

支持多语言配置（future）：

```typescript
const i18n = {
  zh: {
    placeholder: '请选择城市',
    search: '搜索城市或省份...',
    clear: '清除选择',
    confirm: '确定',
    noResults: '未找到相关城市'
  },
  en: {
    placeholder: 'Select City',
    search: 'Search city or province...',
    clear: 'Clear',
    confirm: 'OK',
    noResults: 'No results found'
  }
}
```

## 🐛 常见问题

### Q1: 如何禁用某些城市？
A: 不要将该城市添加到 `availableCities` 数组中即可。

### Q2: 如何自定义城市显示顺序？
A: 修改 `cities.ts` 中省份和城市的数组顺序。

### Q3: 如何获取选中城市的省份？
A: 使用工具函数 `getProvinceByCity(cityName)`。

### Q4: 下拉框被遮挡怎么办？
A: 确保父容器的 `z-index` 小于组件的 `z-index: 1000`。

## 📈 未来规划

- [ ] 支持多选模式
- [ ] 添加热门城市快捷选择
- [ ] 支持区县三级联动
- [ ] 添加城市图标/拼音
- [ ] 支持自定义模板
- [ ] 历史记录功能
- [ ] 地图可视化选择

## 📄 License

MIT License

---

**更新时间**: 2024-12-04  
**版本**: v1.0.0  
**作者**: Travel Plan Team
