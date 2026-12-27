<script setup>
import UiIcon from './UiIcon.vue'

defineProps({ subject: String, placeholder: String, categories: Array })
defineEmits(['reset'])

const keyword = defineModel('keyword', { type: String, required: true })
const category = defineModel('category', { type: String, required: true })
const sortBy = defineModel('sortBy', { type: String })
</script>

<template>
  <div class="filter-bar catalog-filters" :class="{ 'shop-filters': sortBy }">
    <label class="search-field">
      <UiIcon name="search" :size="18" aria-hidden="true" />
      <span class="sr-only">搜索{{ subject }}</span>
      <input v-model="keyword" class="input" type="search" :placeholder="placeholder" />
    </label>
    <label class="select-field">
      <span class="select-label">分类</span>
      <select v-model="category" class="input" :aria-label="`按分类筛选${subject}`">
        <option v-for="option in categories" :key="option" :value="option">{{ option }}</option>
      </select>
    </label>
    <label v-if="sortBy" class="select-field sort-field">
      <span class="select-label">排序</span>
      <select v-model="sortBy" class="input" aria-label="商品排序">
        <option value="default">默认顺序</option>
        <option value="price-asc">价格从低到高</option>
        <option value="price-desc">价格从高到低</option>
      </select>
    </label>
    <button
      v-if="keyword || category !== '全部' || (sortBy && sortBy !== 'default')"
      type="button"
      class="button button-quiet reset-button"
      @click="$emit('reset')"
    >清除条件</button>
  </div>
</template>

<style scoped>
.catalog-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 0 0 20px; border-bottom: 1px solid #e5dfe8; background: transparent; }
.catalog-filters label.search-field { display: flex; flex-direction: row; align-items: center; gap: 0; position: relative; flex: 1 1 290px; min-width: 0; }
.search-field :deep(svg) { position: absolute; left: 15px; color: #aa7eb7; pointer-events: none; }
.search-field .input { width: 100%; padding-left: 42px; border-color: #ded3e2; border-radius: 999px; background: #fffdfd; box-shadow: 0 8px 22px #7151810b; }
.catalog-filters label.select-field { display: flex; flex-direction: row; align-items: center; gap: 8px; flex: 0 1 210px; }
.select-label { font: 600 10px/1 ui-monospace, monospace; letter-spacing: .11em; color: #8a748d; white-space: nowrap; }
.select-field .input { width: 100%; min-width: 0; border-color: #ded3e2; border-radius: 999px; background: #fffdfd; }
.shop-filters label.search-field { flex-basis: 250px; }
.shop-filters label.select-field { flex-basis: 200px; }
.shop-filters label.sort-field { flex-basis: 220px; }
.reset-button { white-space: nowrap; border-radius: 999px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
@media (max-width: 700px) {
  .catalog-filters { flex-direction: column; align-items: stretch; }
  .catalog-filters label.search-field, .catalog-filters label.select-field { flex: auto; width: 100%; }
}
</style>
