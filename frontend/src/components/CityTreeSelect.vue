<template>
  <div class="city-tree-select" ref="selectRef">
    <div class="select-input" @click="toggleDropdown">
      <span v-if="selectedCity" class="selected-value">{{ selectedCity }}</span>
      <span v-else class="placeholder">请选择城市</span>
      <i :class="['arrow', isOpen ? 'up' : 'down']">▼</i>
    </div>

    <transition name="dropdown">
      <div v-if="isOpen" class="dropdown-panel">
        <!-- 搜索框 -->
        <div class="search-box">
          <input
            v-model="searchText"
            type="text"
            placeholder="搜索城市或省份..."
            @input="handleSearch"
          />
          <i class="search-icon">🔍</i>
        </div>

        <!-- 树形列表 -->
        <div class="tree-list">
          <div
            v-for="province in filteredProvinces"
            :key="province.code"
            class="province-item"
          >
            <div 
              :class="[
                'province-header',
                { 'province-unavailable': !provinceHasAvailableCities(province) }
              ]"
              @click="toggleProvince(province.code)"
            >
              <i :class="['expand-icon', expandedProvinces.has(province.code) ? 'expanded' : '']">
                ▶
              </i>
              <span class="province-name">{{ province.name }}</span>
              <span class="city-count">({{ province.cities.length }})</span>
            </div>

            <transition name="expand">
              <div v-show="expandedProvinces.has(province.code)" class="city-list">
                <div
                  v-for="city in province.cities"
                  :key="city.code"
                  :class="[
                    'city-item',
                    { 
                      selected: selectedCity === city.name,
                      available: availableCities.includes(city.name),
                      unavailable: !availableCities.includes(city.name)
                    }
                  ]"
                  @click="selectCity(city.name)"
                >
                  <span class="city-name">{{ city.name }}</span>
                  <span v-if="getCityCount(city.name) > 0" class="plan-count">
                    {{ getCityCount(city.name) }}个计划
                  </span>
                  <i v-if="selectedCity === city.name" class="check-icon">✓</i>
                </div>
              </div>
            </transition>
          </div>

          <!-- 无搜索结果 -->
          <div v-if="filteredProvinces.length === 0" class="no-results">
            <p>😔 未找到相关城市</p>
          </div>
        </div>

        <!-- 底部操作 -->
        <div class="footer">
          <button @click="clearSelection" class="btn-clear">清除选择</button>
          <button @click="closeDropdown" class="btn-confirm">确定</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { chinaRegions, type Province } from '@/data/cities'

interface Props {
  modelValue?: string
  availableCities?: string[]
  cityPlans?: { city: string; count: number }[]
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  availableCities: () => [],
  cityPlans: () => [],
})

const emit = defineEmits<Emits>()

const selectRef = ref<HTMLElement>()
const isOpen = ref(false)
const searchText = ref('')
const expandedProvinces = ref<Set<string>>(new Set())

const selectedCity = computed({
  get: () => props.modelValue,
  set: (value: string) => {
    emit('update:modelValue', value)
    emit('change', value)
  },
})

// 过滤后的省份列表
const filteredProvinces = computed(() => {
  if (!searchText.value) {
    return chinaRegions
  }

  const keyword = searchText.value.toLowerCase()
  return chinaRegions
    .map((province) => {
      // 检查省份名是否匹配
      const provinceMatches = province.name.toLowerCase().includes(keyword)
      
      // 过滤城市
      const filteredCities = province.cities.filter((city) =>
        city.name.toLowerCase().includes(keyword)
      )

      // 如果省份名匹配或有匹配的城市，返回该省份
      if (provinceMatches || filteredCities.length > 0) {
        return {
          ...province,
          cities: provinceMatches ? province.cities : filteredCities,
        }
      }
      return null
    })
    .filter((p): p is Province => p !== null)
})

// 检查省份是否有可用城市
const provinceHasAvailableCities = (province: Province): boolean => {
  return province.cities.some((city) => props.availableCities.includes(city.name))
}

const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}

const closeDropdown = () => {
  isOpen.value = false
  searchText.value = ''
}

const toggleProvince = (code: string) => {
  if (expandedProvinces.value.has(code)) {
    expandedProvinces.value.delete(code)
  } else {
    expandedProvinces.value.add(code)
  }
}

const selectCity = (cityName: string) => {
  // 只允许选择有数据的城市
  if (!props.availableCities.includes(cityName)) {
    return
  }
  selectedCity.value = cityName
  setTimeout(() => {
    closeDropdown()
  }, 200)
}

const clearSelection = () => {
  selectedCity.value = ''
  closeDropdown()
}

const getCityCount = (cityName: string): number => {
  const plan = props.cityPlans.find((p) => p.city === cityName)
  return plan ? plan.count : 0
}

const handleSearch = () => {
  // 搜索时自动展开所有匹配的省份
  if (searchText.value) {
    filteredProvinces.value.forEach((province) => {
      expandedProvinces.value.add(province.code)
    })
  }
}

// 点击外部关闭下拉框
const handleClickOutside = (event: MouseEvent) => {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    closeDropdown()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.city-tree-select {
  position: relative;
  width: 100%;
  min-width: 280px;
}

.select-input {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 16px;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.select-input:hover {
  border-color: #3b82f6;
}

.selected-value {
  color: #111827;
  font-weight: 500;
}

.placeholder {
  color: #9ca3af;
}

.arrow {
  font-size: 12px;
  color: #6b7280;
  transition: transform 0.2s;
}

.arrow.up {
  transform: rotate(180deg);
}

.dropdown-panel {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  right: 0;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  max-height: 500px;
  display: flex;
  flex-direction: column;
}

.search-box {
  position: relative;
  padding: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.search-box input {
  width: 100%;
  padding: 8px 36px 8px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.search-box input:focus {
  border-color: #3b82f6;
}

.search-icon {
  position: absolute;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
}

.tree-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  max-height: 350px;
}

.tree-list::-webkit-scrollbar {
  width: 6px;
}

.tree-list::-webkit-scrollbar-track {
  background: #f3f4f6;
  border-radius: 3px;
}

.tree-list::-webkit-scrollbar-thumb {
  background: #d1d5db;
  border-radius: 3px;
}

.tree-list::-webkit-scrollbar-thumb:hover {
  background: #9ca3af;
}

.province-item {
  margin-bottom: 4px;
}

.province-header {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: #f9fafb;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  user-select: none;
}

.province-header:hover {
  background: #f3f4f6;
}

.province-header.province-unavailable {
  opacity: 0.5;
}

.province-header.province-unavailable .province-name,
.province-header.province-unavailable .city-count {
  color: #d1d5db;
}

.expand-icon {
  font-size: 10px;
  color: #6b7280;
  margin-right: 8px;
  transition: transform 0.2s;
  display: inline-block;
  width: 12px;
}

.expand-icon.expanded {
  transform: rotate(90deg);
}

.province-name {
  font-weight: 600;
  color: #374151;
  flex: 1;
}

.city-count {
  font-size: 12px;
  color: #9ca3af;
  margin-left: 8px;
}

.city-list {
  margin-left: 20px;
  margin-top: 4px;
}

.city-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.city-item.available {
  color: #111827;
}

.city-item.available:hover {
  background: #eff6ff;
}

.city-item.unavailable {
  color: #d1d5db;
  cursor: not-allowed;
}

.city-item.selected {
  background: #dbeafe;
  color: #1e40af;
  font-weight: 500;
}

.city-name {
  flex: 1;
}

.plan-count {
  font-size: 12px;
  color: #3b82f6;
  margin-right: 8px;
}

.check-icon {
  color: #3b82f6;
  font-weight: bold;
  font-size: 14px;
}

.no-results {
  text-align: center;
  padding: 40px 20px;
  color: #9ca3af;
}

.no-results p {
  font-size: 14px;
  margin: 0;
}

.footer {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #e5e7eb;
  background: #f9fafb;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

.footer button {
  flex: 1;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-clear {
  background: white;
  color: #6b7280;
  border: 1px solid #e5e7eb;
}

.btn-clear:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

.btn-confirm {
  background: #3b82f6;
  color: white;
}

.btn-confirm:hover {
  background: #2563eb;
}

/* 动画 */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.2s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.expand-enter-from,
.expand-leave-to {
  max-height: 0;
  opacity: 0;
}

.expand-enter-to,
.expand-leave-from {
  max-height: 1000px;
  opacity: 1;
}
</style>
