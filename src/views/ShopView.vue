<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseModal from '../components/BaseModal.vue'
import CatalogFilters from '../components/CatalogFilters.vue'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'
import { useCatalogFilters } from '../composables/useCatalogFilters'
import { products } from '../data/mock'
import { useSiteStore } from '../stores/site'

const route = useRoute()
const router = useRouter()
const site = useSiteStore()
const { keyword, category, categories, filteredItems, resetFilters: clearSearch } = useCatalogFilters(products)
const sortBy = ref('default')
const modalStep = ref('detail')
const orderPending = ref(false)
const actionError = ref('')
const createdOrder = ref(null)

const formatPrice = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY', maximumFractionDigits: 2 })
const filteredProducts = computed(() => {
  const matches = filteredItems.value
  if (sortBy.value === 'price-asc') return [...matches].sort((left, right) => left.price - right.price)
  if (sortBy.value === 'price-desc') return [...matches].sort((left, right) => right.price - left.price)
  return matches
})
const selectedProduct = computed(() => {
  const item = typeof route.query.item === 'string' ? route.query.item : ''
  return products.find((product) => product.id === item) || null
})
const selectedOrder = computed(() => selectedProduct.value
  ? site.orders.find((order) => order.productId === selectedProduct.value.id)
  : null)

watch(() => route.query.item, () => {
  modalStep.value = 'detail'
  actionError.value = ''
  createdOrder.value = null
})

function resetFilters() {
  clearSearch()
  sortBy.value = 'default'
}

function openProduct(product) {
  actionError.value = ''
  modalStep.value = 'detail'
  router.push({ path: '/shop', query: { ...route.query, item: product.id } })
}

function closeProduct() {
  if (orderPending.value) return
  actionError.value = ''
  modalStep.value = 'detail'
  const { item: _item, ...query } = route.query
  router.replace({ path: '/shop', query })
}

async function startPurchase() {
  const product = selectedProduct.value
  if (!product || orderPending.value) return
  actionError.value = ''
  if (selectedOrder.value) {
    await viewOrders(selectedOrder.value)
    return
  }
  if (!site.isAuthenticated) {
    await router.push({ path: '/login', query: { redirect: `/shop?item=${encodeURIComponent(product.id)}` } })
    return
  }
  modalStep.value = 'confirm'
}

async function submitOrder() {
  const product = selectedProduct.value
  if (!product || orderPending.value || modalStep.value !== 'confirm') return
  actionError.value = ''
  if (selectedOrder.value) {
    actionError.value = '你已经为这件商品创建过演示订单。'
    return
  }
  orderPending.value = true
  try {
    createdOrder.value = await site.createOrder(product.id)
    modalStep.value = 'success'
  } catch (error) {
    actionError.value = error instanceof Error ? error.message : '演示订单创建失败，请重试。'
  } finally {
    orderPending.value = false
  }
}

async function viewOrders(order) {
  await router.push({ path: '/user', query: { tab: 'orders', ...(order?.id ? { order: order.id } : {}) } })
}
</script>

<template>
  <div class="shop-page">
    <PageHeading
      eyebrow="数字资源 / STORE"
      title="资源商城"
      description="浏览技术资源示例，体验商品详情与模拟购买流程。这里的商品、价格和订单均为演示数据。"
    />

    <div v-if="actionError && !selectedProduct" class="notice notice-error" role="alert">{{ actionError }}</div>

    <section class="panel shop-panel" aria-labelledby="shop-list-title">
      <div class="shop-head">
        <div>
          <h2 id="shop-list-title" class="shop-section-title">全部资源</h2>
          <p class="text-muted shop-caption">示例商品仅用于展示，不提供实际资源交付。</p>
        </div>
        <span class="shop-count">{{ filteredProducts.length }} / {{ products.length }} 件</span>
      </div>

      <CatalogFilters
        v-model:keyword="keyword"
        v-model:category="category"
        v-model:sort-by="sortBy"
        :categories="categories"
        subject="商品"
        placeholder="搜索资源名称或简介"
        @reset="resetFilters"
      />

      <div v-if="filteredProducts.length" class="product-grid">
        <article v-for="product in filteredProducts" :key="product.id" class="product-card">
          <div class="product-cover" :class="product.coverClass" aria-hidden="true">
            <span class="cover-index">ERA / RESOURCE</span>
            <span class="cover-art"><span class="cover-art-page"><span class="cover-art-kicker">era / studio</span><span class="cover-symbol">{{ product.symbol }}</span><span class="cover-art-rule"></span><span class="cover-art-rule short"></span></span></span>
            <span class="cover-type">{{ product.category }}</span>
          </div>
          <div class="product-content">
            <div class="product-topline"><span>{{ product.category }}</span><span class="demo-label">演示商品</span></div>
            <h3>{{ product.name }}</h3>
            <p class="product-description">{{ product.description }}</p>
            <p class="product-mock-stats">示例销量 {{ product.mockSales }} · 示例评分 {{ product.mockRating }}/5</p>
            <div class="product-bottom">
              <span class="product-price">{{ formatPrice.format(product.price) }}</span>
              <button type="button" class="button button-outline detail-button" :aria-label="`查看${product.name}详情`" @click="openProduct(product)">
                查看详情 <UiIcon name="chevron-right" :size="16" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
      <div v-else class="empty-state shop-empty">
        <UiIcon name="search" :size="27" aria-hidden="true" />
        <h3>没有找到匹配的资源</h3>
        <p>更换关键词，或清除当前筛选条件。</p>
        <button type="button" class="button button-outline" @click="resetFilters">清除条件</button>
      </div>
    </section>

    <BaseModal
      :open="Boolean(selectedProduct)"
      :title="modalStep === 'confirm' ? '确认演示订单' : modalStep === 'success' ? '演示订单已创建' : selectedProduct?.name || ''"
      :description="modalStep === 'detail' ? '资源详情' : modalStep === 'confirm' ? '请确认商品与展示金额' : '可在用户中心查看订单记录'"
      @close="closeProduct"
    >
      <template v-if="selectedProduct">
        <div v-if="modalStep === 'detail'" class="product-detail">
          <div class="detail-cover product-cover" :class="selectedProduct.coverClass" aria-hidden="true">
            <span class="cover-index">ERA / RESOURCE</span>
            <span class="cover-art"><span class="cover-art-page"><span class="cover-art-kicker">era / studio</span><span class="cover-symbol">{{ selectedProduct.symbol }}</span><span class="cover-art-rule"></span><span class="cover-art-rule short"></span></span></span>
            <span class="cover-type">{{ selectedProduct.category }}</span>
          </div>
          <div class="detail-meta"><span class="badge">{{ selectedProduct.category }}</span><span class="demo-label">演示商品</span><strong>{{ formatPrice.format(selectedProduct.price) }}</strong></div>
          <p class="detail-description">{{ selectedProduct.details || selectedProduct.description }}</p>
          <dl class="detail-table">
            <div><dt>适合人群</dt><dd>{{ selectedProduct.audience }}</dd></div>
            <div><dt>资源形式</dt><dd>{{ selectedProduct.format }}</dd></div>
            <div><dt>包含内容</dt><dd>{{ (selectedProduct.contents || []).join('、') }}</dd></div>
            <div><dt>演示统计</dt><dd>示例销量 {{ selectedProduct.mockSales }} · 示例评分 {{ selectedProduct.mockRating }}/5 · 示例评价数 {{ selectedProduct.mockReviewCount }}</dd></div>
          </dl>
          <p class="detail-mock-note">以上统计为固定演示数据，不随当前账号的操作变化。</p>
          <p class="detail-disclaimer"><UiIcon name="lock" :size="17" aria-hidden="true" /> 示例资源暂不提供真实文件或付款服务。</p>
        </div>

        <div v-else-if="modalStep === 'confirm'" class="confirm-order">
          <div class="order-line"><div><strong>{{ selectedProduct.name }}</strong><span>{{ selectedProduct.category }} · 数量 1</span></div><strong>{{ formatPrice.format(selectedProduct.price) }}</strong></div>
          <div class="order-total"><span>展示金额</span><strong>{{ formatPrice.format(selectedProduct.price) }}</strong></div>
          <div class="notice notice-info">仅创建演示订单，不发生实际付款，也不提供真实资源下载。</div>
        </div>

        <div v-else class="order-success">
          <span class="success-symbol"><UiIcon name="check" :size="28" aria-hidden="true" /></span>
          <h3>模拟购买已完成</h3>
          <p>{{ selectedProduct.name }} 已加入你的演示订单。</p>
          <p v-if="createdOrder" class="order-id">订单编号 {{ createdOrder.id }}</p>
        </div>
        <p v-if="actionError" class="field-error modal-error" role="alert">{{ actionError }}</p>
      </template>
      <template #footer>
        <template v-if="modalStep === 'detail'">
          <button type="button" class="button button-outline" @click="closeProduct">返回商城</button>
          <button v-if="selectedOrder" type="button" class="button button-primary" @click="viewOrders(selectedOrder)">已模拟购买 · 查看订单</button>
          <button v-else type="button" class="button button-primary" @click="startPurchase"><UiIcon name="cart" :size="17" aria-hidden="true" /> 模拟购买</button>
        </template>
        <template v-else-if="modalStep === 'confirm'">
          <button type="button" class="button button-outline" :disabled="orderPending" @click="modalStep = 'detail'">返回详情</button>
          <button type="button" class="button button-primary" :disabled="orderPending" @click="submitOrder">{{ orderPending ? '提交中…' : '确认创建演示订单' }}</button>
        </template>
        <template v-else>
          <button type="button" class="button button-outline" @click="closeProduct">继续浏览</button>
          <button type="button" class="button button-primary" @click="viewOrders(createdOrder)">前往我的订单 <UiIcon name="arrow-right" :size="17" aria-hidden="true" /></button>
        </template>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.shop-page { position: relative; padding-bottom: 82px; }
.shop-page::before { content: '02 / RESOURCE STORE'; position: absolute; top: -2px; right: 0; color: #aa93b2; font: 600 9px/1 ui-monospace, monospace; letter-spacing: .18em; }
.shop-panel { overflow: visible; border: 0; border-radius: 0; background: transparent; }
.shop-head { display: flex; align-items: end; justify-content: space-between; gap: 20px; padding: 0 0 17px; }
.shop-section-title { margin: 0 0 5px; font-size: 21px; font-weight: 500; letter-spacing: -.02em; }
.shop-caption { margin: 0; font-size: 12px; color: #817286; }
.shop-count { color: #8b758f; font: 600 10px/1.4 ui-monospace, monospace; letter-spacing: .1em; white-space: nowrap; }
.product-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 15px; padding: 25px 0 8px; }
.product-card { min-width: 0; border: 1px solid #e5dce8; border-radius: 8px; overflow: hidden; background: #fff; display: flex; flex-direction: column; box-shadow: 0 14px 34px #5f3e6810; transition: border-color .25s ease, transform .25s ease, box-shadow .25s ease; }
.product-card:hover { border-color: #b98ac5; transform: translateY(-4px); box-shadow: 0 20px 42px #5f3e681c; }
.product-cover { position: relative; display: flex; flex-direction: column; justify-content: space-between; min-height: 188px; padding: 16px 18px; overflow: hidden; color: #39243e; isolation: isolate; }
.product-cover::before { content: ''; position: absolute; inset: 12px; z-index: -1; border: 1px solid #ffffff91; border-radius: 50%; transform: rotate(-18deg) scale(1.05, .62); opacity: .9; }
.product-cover::after { content: ''; position: absolute; right: -38px; bottom: -54px; z-index: -1; width: 145px; height: 145px; border: 1px solid #ffffff9e; border-radius: 50%; opacity: .8; }
.product-cover.cover-portfolio { background: linear-gradient(135deg, #e9c8d0, #d29db8); }
.product-cover.cover-notes { background: linear-gradient(135deg, #c9e0dc, #94c4bc); }
.product-cover.cover-dashboard { background: linear-gradient(135deg, #d4d1ed, #a79bd5); }
.product-cover.cover-guide { background: linear-gradient(135deg, #f0dfbf, #ddba83); }
.product-cover.cover-task { background: linear-gradient(135deg, #c9dae2, #8cabb9); }
.product-cover.cover-components { background: linear-gradient(135deg, #e4cee8, #c399d0); }
.cover-index, .cover-type { position: relative; z-index: 2; font: 600 9px/1.4 ui-monospace, monospace; letter-spacing: .14em; color: #563b5e; }
.cover-index { opacity: .76; }
.cover-type { font-size: 10px; opacity: .75; letter-spacing: .05em; }
.cover-art { position: absolute; top: 45px; left: 50%; width: 122px; height: 111px; transform: translateX(-50%) rotate(-7deg); filter: drop-shadow(0 14px 14px #62416c22); }
.cover-art-page { display: flex; flex-direction: column; width: 100%; height: 100%; padding: 12px; border: 1px solid #ffffffb5; border-radius: 3px; background: #fffaf6d9; box-shadow: 7px 9px 0 #9c6b9a55; }
.cover-art-kicker { color: #866789; font: 600 7px/1 ui-monospace, monospace; letter-spacing: .08em; }
.cover-symbol { display: block; margin: auto 0; color: #583b67; font-size: 30px; line-height: 1; font-weight: 700; overflow-wrap: anywhere; }
.cover-art-rule { display: block; width: 70%; height: 1px; background: #94729b; opacity: .65; }
.cover-art-rule.short { width: 44%; margin-top: 5px; opacity: .35; }
.product-content { display: flex; flex-direction: column; flex: 1; padding: 18px 18px 19px; }
.product-topline { display: flex; justify-content: space-between; align-items: center; gap: 8px; color: #817488; font: 600 10px/1.4 ui-monospace, monospace; letter-spacing: .06em; }
.demo-label { color: #755083; background: #f4e9f7; border: 1px solid #e7d5ec; border-radius: 999px; padding: 4px 8px; font-size: 10px; white-space: nowrap; letter-spacing: 0; }
.product-content h3 { margin: 13px 0 7px; font-size: 18px; line-height: 1.35; letter-spacing: -.015em; overflow-wrap: anywhere; }
.product-description { min-height: 3.3em; margin: 0; color: #68636c; font-size: 13px; line-height: 1.7; }
.product-mock-stats { margin: 11px 0 0; color: #9a879f; font-size: 10px; font-variant-numeric: tabular-nums; }
.product-bottom { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: auto; padding-top: 19px; }
.product-price { color: #51315e; font-size: 19px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.detail-button { white-space: nowrap; border: 0; padding-inline: 0; color: #5c3769; background: transparent; }
.detail-button:hover { color: #a163b1; background: transparent; }
.shop-empty { margin: 24px 0; padding: 58px 18px; border: 1px solid #e5dfe8; border-radius: 8px; background: #fffdfd; }
.shop-empty h3 { margin: 10px 0 5px; font-size: 17px; }
.shop-empty p { margin: 0 0 18px; color: #807486; }
.detail-cover { min-height: 214px; border-radius: 6px; }
.detail-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 17px 0 0; }
.detail-meta strong { margin-left: auto; font-size: 20px; color: #533366; }
.detail-description { line-height: 1.8; color: #514d55; margin: 15px 0 19px; }
.detail-table { margin: 0; border-top: 1px solid #e7e0ea; }
.detail-table div { display: grid; grid-template-columns: 100px minmax(0,1fr); gap: 14px; border-bottom: 1px solid #e7e0ea; padding: 11px 0; font-size: 13px; }
.detail-table dt { color: #84768a; }
.detail-table dd { margin: 0; line-height: 1.55; }
.detail-mock-note { margin: 11px 0 0; color: #8b7c90; font-size: 11px; }
.detail-disclaimer { display: flex; align-items: flex-start; gap: 8px; margin: 17px 0 0; color: #75667c; font-size: 13px; }
.detail-disclaimer :deep(svg) { flex: none; }
.order-line { display: flex; justify-content: space-between; align-items: start; gap: 15px; padding: 14px 0 20px; border-bottom: 1px solid #e7e0ea; }
.order-line div { display: flex; flex-direction: column; gap: 6px; }
.order-line div span { color: #84768a; font-size: 12px; }
.order-line > strong { white-space: nowrap; font-variant-numeric: tabular-nums; }
.order-total { display: flex; align-items: center; justify-content: space-between; margin: 18px 0 22px; }
.order-total strong { font-size: 21px; color: #533366; }
.confirm-order .notice { margin-bottom: 0; }
.order-success { text-align: center; padding: 20px 0; }
.success-symbol { display: grid; place-items: center; width: 55px; height: 55px; margin: auto; border-radius: 50%; color: #276e4d; background: #dff2e7; }
.order-success h3 { margin: 15px 0 6px; }
.order-success p { margin: 0; color: #66616b; }
.order-success .order-id { margin-top: 13px; font-size: 12px; font-variant-numeric: tabular-nums; }
.modal-error { margin: 14px 0 0; }
@media (max-width: 1050px) { .product-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 700px) {
  .shop-page { padding-bottom: 56px; }
  .shop-page::before { display: none; }
  .shop-head { align-items: start; }
  .shop-head { padding-left: 0; padding-right: 0; }
  .product-grid { grid-template-columns: minmax(0, 1fr); gap: 13px; padding-top: 18px; }
  .product-cover { min-height: 198px; }
  .shop-empty { margin: 16px 0; }
  .detail-table div { grid-template-columns: 78px minmax(0, 1fr); gap: 10px; }
}
@media (prefers-reduced-motion: reduce) { .product-card { transition: none; } }
</style>
