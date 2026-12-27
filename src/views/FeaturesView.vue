<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseModal from '../components/BaseModal.vue'
import CatalogFilters from '../components/CatalogFilters.vue'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'
import { useCatalogFilters } from '../composables/useCatalogFilters'
import { features } from '../data/mock'
import { useSiteStore } from '../stores/site'

const route = useRoute()
const router = useRouter()
const site = useSiteStore()
const { keyword, category, categories, filteredItems: filteredFeatures, resetFilters } = useCatalogFilters(features)
const actionError = ref('')
const favoritePending = ref('')

const selectedFeature = computed(() => {
  const item = typeof route.query.item === 'string' ? route.query.item : ''
  return features.find((feature) => feature.id === item) || null
})

function openFeature(feature) {
  actionError.value = ''
  router.push({ path: '/features', query: { ...route.query, item: feature.id } })
}

function closeFeature() {
  const { item: _item, ...query } = route.query
  router.replace({ path: '/features', query })
}

async function toggleFavorite(feature) {
  actionError.value = ''
  if (!site.isAuthenticated) {
    await router.push({ path: '/login', query: { redirect: `/features?item=${encodeURIComponent(feature.id)}` } })
    return
  }
  if (favoritePending.value) return
  favoritePending.value = feature.id
  try {
    await site.toggleFavorite(feature.id)
  } catch (error) {
    actionError.value = error instanceof Error ? error.message : '收藏操作失败，请重试。'
  } finally {
    favoritePending.value = ''
  }
}
</script>

<template>
  <div class="directory-page">
    <PageHeading
      eyebrow="技术目录 / FEATURES"
      title="功能列表"
      description="浏览正在规划的技术工具。当前条目为演示数据，具体功能尚未开放。"
    />

    <div v-if="actionError" class="notice notice-error" role="alert">{{ actionError }}</div>

    <section class="panel catalog-panel" aria-labelledby="feature-filter-title">
      <div class="catalog-head">
        <div>
          <h2 id="feature-filter-title" class="catalog-section-title">浏览功能</h2>
          <p class="text-muted catalog-caption">按名称或分类查找，收藏你关注的条目。</p>
        </div>
        <span class="catalog-count">{{ filteredFeatures.length }} / {{ features.length }} 项</span>
      </div>

      <CatalogFilters
        v-model:keyword="keyword"
        v-model:category="category"
        :categories="categories"
        subject="功能"
        placeholder="搜索名称或简介"
        @reset="resetFilters"
      />

      <div v-if="filteredFeatures.length" class="feature-list">
        <article v-for="feature in filteredFeatures" :key="feature.id" class="feature-item">
          <div class="feature-symbol" aria-hidden="true"><UiIcon :name="feature.icon || 'code'" :size="25" /></div>
          <div class="feature-main">
            <div class="feature-title-row">
              <h3>{{ feature.name }}</h3>
              <span class="badge status-badge">{{ feature.status }}</span>
            </div>
            <p class="feature-description">{{ feature.description }}</p>
            <p class="mock-metric">示例使用人数 {{ feature.mockUserCount }} · 固定演示统计</p>
            <div class="feature-tags">
              <span class="feature-category">{{ feature.category }}</span>
              <span v-for="tag in feature.tags || []" :key="tag">{{ tag }}</span>
            </div>
          </div>
          <div class="feature-actions">
            <button
              type="button"
              class="button button-outline action-detail"
              :aria-label="`查看${feature.name}详情`"
              @click="openFeature(feature)"
            >
              查看详情 <UiIcon name="chevron-right" :size="16" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="button button-quiet bookmark-button"
              :class="{ bookmarked: site.favorites.includes(feature.id) }"
              :disabled="Boolean(favoritePending)"
              :aria-pressed="site.favorites.includes(feature.id)"
              :aria-label="`${site.favorites.includes(feature.id) ? '取消收藏' : '收藏'}${feature.name}`"
              :title="site.favorites.includes(feature.id) ? '取消收藏' : '收藏'"
              @click="toggleFavorite(feature)"
            >
              <UiIcon name="bookmark" :size="19" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
      <div v-else class="empty-state catalog-empty">
        <UiIcon name="search" :size="26" aria-hidden="true" />
        <h3>没有找到匹配的功能</h3>
        <p>试试其他关键词，或清除筛选条件。</p>
        <button type="button" class="button button-outline" @click="resetFilters">清除条件</button>
      </div>
    </section>

    <BaseModal
      :open="Boolean(selectedFeature)"
      :title="selectedFeature?.name || ''"
      description="功能条目详情"
      @close="closeFeature"
    >
      <template v-if="selectedFeature">
        <div class="detail-status"><span class="badge status-badge">{{ selectedFeature.status }}</span><span>{{ selectedFeature.category }}</span></div>
        <p class="detail-description">{{ selectedFeature.details || selectedFeature.description }}</p>
        <p class="mock-metric">示例使用人数 {{ selectedFeature.mockUserCount }}。此数值为固定演示数据，不随账号操作变化。</p>
        <div class="detail-divider"></div>
        <p class="detail-note"><UiIcon name="lock" :size="17" aria-hidden="true" />此条目目前为演示数据，功能尚未开放。</p>
        <p v-if="actionError" class="field-error" role="alert">{{ actionError }}</p>
      </template>
      <template #footer>
        <button type="button" class="button button-outline" @click="closeFeature">返回列表</button>
        <button
          v-if="selectedFeature"
          type="button"
          class="button button-primary"
          :disabled="Boolean(favoritePending)"
          @click="toggleFavorite(selectedFeature)"
        >
          <UiIcon name="bookmark" :size="17" aria-hidden="true" />
          {{ site.favorites.includes(selectedFeature.id) ? '取消收藏' : '收藏功能' }}
        </button>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.directory-page { position: relative; padding-bottom: 82px; }
.directory-page::before { content: '01 / TOOL LIBRARY'; position: absolute; top: -2px; right: 0; color: #aa93b2; font: 600 9px/1 ui-monospace, monospace; letter-spacing: .18em; }
.catalog-panel { overflow: visible; border: 0; border-radius: 0; background: transparent; }
.catalog-head { display: flex; align-items: end; justify-content: space-between; gap: 20px; padding: 0 0 17px; }
.catalog-section-title { margin: 0 0 5px; font-size: 21px; font-weight: 500; letter-spacing: -.02em; }
.catalog-caption { margin: 0; font-size: 12px; color: #817286; }
.catalog-count { color: #8b758f; font: 600 10px/1.4 ui-monospace, monospace; letter-spacing: .1em; white-space: nowrap; }
.feature-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; padding: 24px 0 0; }
.feature-item { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 286px; padding: 23px 21px 20px; border: 1px solid #e5dce8; border-radius: 8px; background: linear-gradient(155deg, #fff 0%, #fcf8fc 70%, #f4edf6 100%); box-shadow: 0 14px 34px #5f3e6810; transition: border-color .25s, transform .25s, box-shadow .25s; }
.feature-item::after { content: ''; position: absolute; right: 14px; top: 14px; width: 28px; height: 28px; border-top: 1px solid #d9c2df; border-right: 1px solid #d9c2df; opacity: .75; }
.feature-item:hover { border-color: #b98ac5; transform: translateY(-4px); box-shadow: 0 20px 40px #5f3e681c; }
.feature-symbol { width: 48px; height: 48px; display: grid; place-items: center; margin-bottom: 25px; border: 1px solid #dec9e5; border-radius: 14px; background: #f7edf9; color: #9052a2; box-shadow: inset 0 0 0 5px #fff8; }
.feature-main { min-width: 0; }
.feature-title-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.feature-title-row h3 { margin: 0; font-size: 18px; line-height: 1.3; font-weight: 600; }
.status-badge { color: #704d7d; background: #f4e9f7; border: 1px solid #ead5ef; font-size: 10px; }
.feature-description { margin: 11px 0 11px; color: #68606d; font-size: 13px; line-height: 1.75; }
.mock-metric { margin: 0 0 14px; color: #9a879f; font-size: 10px; line-height: 1.6; font-variant-numeric: tabular-nums; }
.feature-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto; color: #7d6c81; font-size: 11px; }
.feature-tags span { padding: 4px 8px; background: #fff; border: 1px solid #e9e0eb; border-radius: 999px; }
.feature-tags .feature-category { color: #644274; background: #f1e5f4; border-color: #dfc9e4; }
.feature-actions { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-top: 21px; }
.action-detail { white-space: nowrap; border: 0; padding: 9px 0; color: #53335d; background: transparent; }
.action-detail:hover { color: #a163b1; background: transparent; }
.action-detail :deep(svg) { margin-left: 2px; }
.bookmark-button { width: 36px; height: 36px; padding: 0; display: grid; place-items: center; border: 1px solid #e6dbe8; border-radius: 50%; background: #fff; }
.bookmark-button:hover { color: #8d4e9f; border-color: #c9a4d3; background: #f8effa; }
.bookmark-button.bookmarked { color: #76408b; background: #f4e6f7; border-color: #d8b8e0; }
.catalog-empty { margin: 24px 0 0; padding: 58px 18px; border: 1px solid #e5dfe8; border-radius: 8px; background: #fffdfd; }
.catalog-empty h3 { margin: 10px 0 5px; font-size: 17px; }
.catalog-empty p { margin: 0 0 18px; color: #807486; }
.detail-status { display: flex; align-items: center; gap: 10px; color: #6a6870; font-size: 13px; }
.detail-description { line-height: 1.8; margin: 18px 0; color: #554d59; }
.detail-divider { border-top: 1px solid #e7e0ea; }
.detail-note { display: flex; align-items: center; gap: 8px; margin: 17px 0 0; color: #75667c; font-size: 13px; }
@media (max-width: 960px) { .feature-list { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) {
  .directory-page { padding-bottom: 56px; }
  .directory-page::before { display: none; }
  .catalog-head { align-items: start; padding-top: 19px; }
  .catalog-head { padding-left: 0; padding-right: 0; }
  .feature-list { grid-template-columns: minmax(0, 1fr); padding-top: 18px; }
  .feature-item { min-height: 0; padding: 21px 18px 17px; }
  .catalog-empty { margin-top: 16px; }
}
@media (prefers-reduced-motion: reduce) { .feature-item { transition: none; } }
</style>
