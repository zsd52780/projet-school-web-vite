<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseModal from '../components/BaseModal.vue'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'
import { avatars, features } from '../data/mock'
import { useSiteStore } from '../stores/site'

const route = useRoute()
const router = useRouter()
const store = useSiteStore()

const sections = [
  { id: 'overview', label: '账户概览', icon: 'user' },
  { id: 'profile', label: '个人资料', icon: 'settings' },
  { id: 'favorites', label: '我的收藏', icon: 'bookmark' },
  { id: 'orders', label: '我的订单', icon: 'box' },
]

const activeSection = computed(() => sections.some((item) => item.id === route.query.tab) ? route.query.tab : 'overview')
const selectedAvatar = computed(() => avatars.find((avatar) => avatar.id === store.user?.avatar) ?? avatars[0])
const favoriteFeatures = computed(() => features.filter((feature) => store.favorites.includes(feature.id)))
const selectedOrder = computed(() => store.orders.find((order) => order.id === route.query.order) ?? null)
const profile = reactive({ nickname: '', bio: '', avatar: '' })
const profileErrors = reactive({ nickname: '', bio: '' })
const pending = ref(false)
const profileMessage = ref('')
const profileSaved = ref(false)
const favoriteError = ref('')
const profileUserId = ref(null)

watch(
  () => [store.user?.id ?? null, store.user?.nickname ?? '', store.user?.bio ?? '', store.user?.avatar ?? avatars[0]?.id ?? ''],
  (current, previous) => {
    const [userId, nickname, bio, avatar] = current
    if (userId !== previous?.[0]) {
      profileUserId.value = userId
      Object.assign(profile, { nickname, bio, avatar })
      Object.assign(profileErrors, { nickname: '', bio: '' })
      profileMessage.value = ''
      profileSaved.value = false
      favoriteError.value = ''
      return
    }
    if (pending.value) return
    let conflict = false
    for (const [index, field] of ['nickname', 'bio', 'avatar'].entries()) {
      const nextValue = current[index + 1]
      const previousValue = previous[index + 1]
      if (nextValue === previousValue) continue
      if (profile[field] === previousValue) profile[field] = nextValue
      else conflict = true
      profileSaved.value = false
    }
    if (conflict) profileMessage.value = '资料已在其他窗口更新，请核对当前输入后再保存。'
  },
  { immediate: true, flush: 'sync' },
)

function formatDate(value) {
  if (!value) return '未记录'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '未记录' : new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

function formatPrice(value) {
  return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(Number(value) || 0)
}

function goToSection(section) {
  router.push({ path: '/user', query: { tab: section } })
  profileMessage.value = ''
  profileSaved.value = false
  favoriteError.value = ''
}

function closeOrder() {
  router.push({ path: '/user', query: { tab: 'orders' } })
}

async function saveProfile() {
  if (pending.value) return
  if (!profileUserId.value || profileUserId.value !== store.user?.id) {
    profileMessage.value = '登录状态已变化，请重新操作。'
    return
  }
  profileErrors.nickname = ''
  profileErrors.bio = ''
  profileMessage.value = ''
  profileSaved.value = false

  const nickname = profile.nickname.trim()
  const bio = profile.bio.trim()
  if (nickname.length < 2 || nickname.length > 20) profileErrors.nickname = '昵称请输入 2～20 个字符。'
  if (bio.length > 300) profileErrors.bio = '个人简介最多 300 个字符。'
  if (profileErrors.nickname || profileErrors.bio) return

  const userId = profileUserId.value
  pending.value = true
  try {
    await store.updateProfile({ nickname, bio, avatar: profile.avatar })
    if (store.user?.id === userId) {
      Object.assign(profile, { nickname: store.user.nickname, bio: store.user.bio, avatar: store.user.avatar })
      profileSaved.value = true
    }
  } catch (error) {
    if (store.user?.id === userId) profileMessage.value = error instanceof Error ? error.message : '保存失败，请稍后重试。'
  } finally {
    pending.value = false
  }
}

async function removeFavorite(featureId) {
  if (pending.value) return
  pending.value = true
  favoriteError.value = ''
  try {
    await store.toggleFavorite(featureId)
  } catch (error) {
    favoriteError.value = error instanceof Error ? error.message : '取消收藏失败，请稍后重试。'
  } finally {
    pending.value = false
  }
}

function signOut() {
  store.logout()
  router.push('/')
}
</script>

<template>
  <div class="account-page">
    <PageHeading eyebrow="YOUR ACCOUNT" title="用户中心" description="管理你的演示资料、功能收藏与模拟订单。" />

    <div v-if="store.storageError" class="notice notice-error" role="alert">{{ store.storageError }}</div>

    <div class="account-layout">
      <aside class="account-aside" aria-label="账户菜单">
        <div class="panel account-menu">
          <div class="account-identity">
            <div class="account-avatar" :style="{ backgroundColor: selectedAvatar?.color ?? '#d16be4' }" aria-hidden="true">
              {{ selectedAvatar?.initials ?? store.user?.nickname?.slice(0, 1) ?? '访' }}
            </div>
            <div class="account-identity-copy">
              <strong>{{ store.user?.nickname ?? '访客' }}</strong>
              <small>{{ store.user?.email ?? '' }}</small>
            </div>
          </div>
          <nav class="account-nav">
            <button
              v-for="section in sections"
              :key="section.id"
              class="account-nav-item"
              :class="{ active: activeSection === section.id }"
              type="button"
              :aria-current="activeSection === section.id ? 'page' : undefined"
              @click="goToSection(section.id)"
            >
              <UiIcon :name="section.icon" :size="17" />
              <span>{{ section.label }}</span>
              <UiIcon name="chevron-right" :size="15" class="account-chevron" />
            </button>
          </nav>
        </div>
        <button class="account-logout" type="button" @click="signOut">
          <UiIcon name="log-out" :size="17" />
          退出登录
        </button>
      </aside>

      <section class="account-content">
        <div v-if="activeSection === 'overview'" class="panel">
          <div class="panel-title">账户概览</div>
          <div class="panel-body">
            <div class="overview-profile">
              <div class="overview-avatar" :style="{ backgroundColor: selectedAvatar?.color ?? '#d16be4' }" aria-hidden="true">
                {{ selectedAvatar?.initials ?? store.user?.nickname?.slice(0, 1) ?? '访' }}
              </div>
              <div>
                <p class="overview-eyebrow">WELCOME BACK</p>
                <h2>{{ store.user?.nickname }}</h2>
                <p class="text-muted">{{ store.user?.email }}</p>
              </div>
            </div>
            <div class="overview-stats">
              <button class="stat" type="button" @click="goToSection('favorites')">
                <UiIcon name="bookmark" :size="20" />
                <strong>{{ store.favorites.length }}</strong>
                <span>已收藏功能</span>
              </button>
              <button class="stat" type="button" @click="goToSection('orders')">
                <UiIcon name="box" :size="20" />
                <strong>{{ store.orders.length }}</strong>
                <span>演示订单</span>
              </button>
            </div>
            <p class="overview-meta">加入时间：{{ formatDate(store.user?.createdAt) }}</p>
          </div>
        </div>

        <form v-else-if="activeSection === 'profile'" class="panel profile-panel" novalidate @submit.prevent="saveProfile">
          <div class="panel-title">个人资料</div>
          <div v-if="profileMessage" class="notice notice-error profile-notice" role="alert">{{ profileMessage }}</div>
          <div v-if="profileSaved" class="notice notice-success profile-notice" role="status">个人资料已保存。</div>

          <div class="field-row">
            <label class="field-label" for="profile-nickname">昵称 <span class="required">*</span></label>
            <div class="field-control">
              <input
                id="profile-nickname"
                v-model="profile.nickname"
                class="input"
                autocomplete="nickname"
                maxlength="20"
                required
                :disabled="pending"
                :aria-invalid="Boolean(profileErrors.nickname)"
                :aria-describedby="profileErrors.nickname ? 'profile-nickname-error' : 'profile-nickname-help'"
                @input="profileErrors.nickname = ''; profileSaved = false"
              />
              <p v-if="profileErrors.nickname" id="profile-nickname-error" class="field-error">{{ profileErrors.nickname }}</p>
              <p v-else id="profile-nickname-help" class="field-help">2～20 个字符，会显示在页头和账户菜单中。</p>
            </div>
          </div>

          <div class="field-row">
            <span class="field-label">邮箱地址</span>
            <div class="field-control">
              <div class="read-only-value">{{ store.user?.email }}</div>
              <p class="field-help">当前版本中邮箱仅用于查看，暂不支持修改。</p>
            </div>
          </div>

          <div class="field-row">
            <span id="profile-avatar-label" class="field-label">头像</span>
            <div class="field-control">
              <div class="avatar-options" role="group" aria-labelledby="profile-avatar-label">
                <label v-for="avatar in avatars" :key="avatar.id" class="avatar-option" :class="{ selected: profile.avatar === avatar.id }">
                  <input v-model="profile.avatar" type="radio" name="avatar" :value="avatar.id" :disabled="pending" />
                  <span class="avatar-swatch" :style="{ backgroundColor: avatar.color }">{{ avatar.initials }}</span>
                  <span>{{ avatar.label }}</span>
                </label>
              </div>
              <p class="field-help">从预设头像中选择一款。</p>
            </div>
          </div>

          <div class="field-row">
            <label class="field-label" for="profile-bio">个人简介</label>
            <div class="field-control">
              <textarea
                id="profile-bio"
                v-model="profile.bio"
                class="input bio-input"
                rows="5"
                maxlength="300"
                placeholder="简单介绍一下自己…"
                :disabled="pending"
                :aria-invalid="Boolean(profileErrors.bio)"
                :aria-describedby="profileErrors.bio ? 'profile-bio-error' : 'profile-bio-help'"
                @input="profileErrors.bio = ''; profileSaved = false"
              ></textarea>
              <p v-if="profileErrors.bio" id="profile-bio-error" class="field-error">{{ profileErrors.bio }}</p>
              <p v-else id="profile-bio-help" class="field-help">最多 300 个字符，当前 {{ profile.bio.length }} 字。</p>
            </div>
          </div>

          <div class="panel-footer form-actions">
            <button class="button button-primary" type="submit" :disabled="pending">
              <UiIcon name="check" :size="17" />
              {{ pending ? '保存中…' : '保存资料' }}
            </button>
          </div>
        </form>

        <div v-else-if="activeSection === 'favorites'" class="panel">
          <div class="panel-title">我的收藏 <span class="title-count">{{ favoriteFeatures.length }}</span></div>
          <div v-if="favoriteError" class="notice notice-error inline-notice" role="alert">{{ favoriteError }}</div>
          <div v-if="favoriteFeatures.length" class="account-list">
            <article v-for="feature in favoriteFeatures" :key="feature.id" class="account-list-item">
              <div class="account-list-main">
                <div class="list-icon"><UiIcon :name="feature.icon || 'box'" :size="20" /></div>
                <div>
                  <div class="list-title-row">
                    <h2>{{ feature.name }}</h2>
                    <span class="badge">{{ feature.status }}</span>
                  </div>
                  <p class="text-muted">{{ feature.description }}</p>
                </div>
              </div>
              <div class="list-actions">
                <RouterLink class="button button-outline" :to="{ path: '/features', query: { item: feature.id } }">查看详情</RouterLink>
                <button class="button button-quiet" type="button" :disabled="pending" @click="removeFavorite(feature.id)">取消收藏</button>
              </div>
            </article>
          </div>
          <div v-else class="empty-state">
            <UiIcon name="bookmark" :size="28" />
            <h2>还没有收藏功能</h2>
            <p>去功能列表看看感兴趣的演示条目。</p>
            <RouterLink class="button button-primary" to="/features">前往功能列表</RouterLink>
          </div>
        </div>

        <div v-else class="panel">
          <div class="panel-title">我的订单 <span class="title-count">{{ store.orders.length }}</span></div>
          <div v-if="store.orders.length" class="account-list">
            <article v-for="order in store.orders" :key="order.id" class="account-list-item">
              <div class="account-list-main">
                <div class="list-icon"><UiIcon name="box" :size="20" /></div>
                <div>
                  <div class="list-title-row">
                    <h2>{{ order.productName }}</h2>
                    <span class="badge">{{ order.status }}</span>
                  </div>
                  <p class="text-muted">订单 {{ order.id }} · {{ formatDate(order.createdAt) }}</p>
                </div>
              </div>
              <div class="order-side">
                <strong>{{ formatPrice(order.price) }}</strong>
                <button class="button button-outline" type="button" @click="router.push({ path: '/user', query: { tab: 'orders', order: order.id } })">查看详情</button>
              </div>
            </article>
          </div>
          <div v-else class="empty-state">
            <UiIcon name="box" :size="28" />
            <h2>还没有演示订单</h2>
            <p>商城中的商品是示例数据，模拟购买不发生真实付款。</p>
            <RouterLink class="button button-primary" to="/shop">前往商城</RouterLink>
          </div>
        </div>
      </section>
    </div>

    <BaseModal :open="Boolean(selectedOrder)" title="演示订单详情" description="此订单仅用于流程展示，不发生真实付款或资源交付。" @close="closeOrder">
      <dl v-if="selectedOrder" class="order-details">
        <div><dt>订单编号</dt><dd>{{ selectedOrder.id }}</dd></div>
        <div><dt>商品名称</dt><dd>{{ selectedOrder.productName }}</dd></div>
        <div><dt>创建时间</dt><dd>{{ formatDate(selectedOrder.createdAt) }}</dd></div>
        <div><dt>展示金额</dt><dd>{{ formatPrice(selectedOrder.price) }}</dd></div>
        <div><dt>订单状态</dt><dd>{{ selectedOrder.status }}</dd></div>
      </dl>
      <template #footer>
        <button class="button button-primary" type="button" @click="closeOrder">知道了</button>
      </template>
    </BaseModal>
  </div>
</template>

<style scoped>
.account-page { --account-line: #e6dfe8; --account-muted: #817686; display: grid; gap: 30px; padding-bottom: 64px; }
.account-layout { display: grid; grid-template-columns: minmax(210px, 242px) minmax(0, 1fr); align-items: start; gap: 35px; }
.account-aside, .account-content { min-width: 0; }
.account-aside { position: sticky; top: 22px; }
.account-menu { overflow: hidden; border-color: #e4d9e6; background: #fffdfa; }
.account-identity { display: flex; align-items: center; gap: 12px; padding: 21px 18px; border-bottom: 1px solid var(--account-line); background: linear-gradient(135deg, #f4eaf5, #fffdfa); }
.account-avatar, .overview-avatar { display: grid; place-items: center; flex: none; border-radius: 50%; color: #3a2843; font-weight: 700; }
.account-avatar { width: 47px; height: 47px; font-size: 22px; box-shadow: 0 0 0 5px #fff8; }
.account-identity-copy { display: grid; gap: 3px; min-width: 0; }
.account-identity-copy strong { color: #2d2236; font-size: 14px; }
.account-identity-copy small { overflow: hidden; color: var(--account-muted); font-size: 10px; text-overflow: ellipsis; white-space: nowrap; }
.account-nav { display: grid; gap: 3px; padding: 11px 0; }
.account-nav-item { position: relative; display: flex; align-items: center; gap: 10px; min-height: 44px; width: 100%; padding: 7px 17px; border: 0; border-left: 2px solid transparent; background: transparent; color: #4f4654; text-align: left; cursor: pointer; }
.account-nav-item:hover { background: #f8f2f9; color: #6c3a7d; }
.account-nav-item.active { border-left-color: #ae71bd; background: #f3eaf5; color: #713b82; font-weight: 600; }
.account-chevron { margin-left: auto; opacity: .45; }
.account-logout { display: inline-flex; align-items: center; justify-content: center; gap: 8px; width: 100%; margin-top: 14px; padding: 12px 14px; border: 1px solid #dfd4e2; border-radius: 22px; background: transparent; color: #754b80; font-size: 12px; cursor: pointer; }
.account-logout:hover { border-color: #bf8ac8; background: #f7f0f8; }
.account-logout:focus-visible, .account-nav-item:focus-visible, .stat:focus-visible, .avatar-option:focus-within { outline: 3px solid #af72be; outline-offset: 2px; }
.account-content { display: grid; }
.account-content > .panel { border-color: #e5dce6; background: #fffdfa; }
.account-content > .panel > .panel-title { padding: 21px 27px; border-color: var(--account-line); color: #35283c; font-size: 17px; font-weight: 500; }
.overview-profile { position: relative; display: flex; align-items: center; gap: 20px; min-height: 156px; margin: -24px -27px 0; padding: 28px 27px 30px; border-bottom: 1px solid var(--account-line); overflow: hidden; background: radial-gradient(circle at 82% 30%, #fff0dca8, transparent 30%), linear-gradient(135deg, #f4eaf5, #fffdfa 68%); }
.overview-profile::after { content: ''; position: absolute; width: 220px; height: 220px; right: -50px; top: -120px; border: 1px solid #c9a9d05e; border-radius: 50%; box-shadow: 0 0 0 25px #fff3, 0 0 0 26px #c9a9d03b; }
.overview-avatar { z-index: 1; width: 78px; height: 78px; border: 1px solid #c8a2d0; box-shadow: 0 10px 24px #5e3a6a14; font-size: 31px; }
.overview-profile > div:last-child { position: relative; z-index: 1; }
.overview-eyebrow { margin-bottom: 7px; color: #996ca3; font: 600 10px ui-monospace, monospace; letter-spacing: .14em; }
.overview-profile h2 { margin-bottom: 4px; color: #2f2338; font-size: 24px; font-weight: 500; }
.overview-profile p:last-child { color: #7c7180; font-size: 12px; }
.overview-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 13px; padding: 25px 0 21px; }
.stat { display: grid; justify-items: start; gap: 5px; padding: 18px; border: 1px solid #eadfea; border-radius: 6px; background: #fcf8fc; color: #8a6092; cursor: pointer; text-align: left; transition: border-color .2s, transform .2s, box-shadow .2s; }
.stat:hover { border-color: #c9a1d1; box-shadow: 0 10px 24px #65416f10; transform: translateY(-2px); }
.stat strong { color: #302238; font-size: 29px; font-weight: 500; }
.stat span { color: #796d7c; font-size: 11px; }
.overview-meta { color: var(--account-muted); font-size: 11px; }
.profile-panel { overflow: hidden; }
.profile-notice { margin: 14px 20px; }
.read-only-value { padding: 11px 13px; border: 1px solid #e4dbe5; border-radius: 4px; background: #f9f5fa; color: #665b69; font-size: 12px; }
.avatar-options { display: flex; flex-wrap: wrap; gap: 9px; }
.avatar-option { display: grid; justify-items: center; gap: 5px; min-width: 79px; padding: 9px 8px; border: 1px solid #e5dce6; border-radius: 5px; cursor: pointer; color: #756a79; font-size: 11px; transition: border-color .2s, background .2s; }
.avatar-option.selected { border-color: #b981c3; background: #f8eef9; color: #6f3e7b; }
.avatar-option input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.avatar-swatch { display: grid; place-items: center; width: 42px; height: 42px; border-radius: 50%; color: #3d2c44; font-size: 20px; font-weight: 700; }
.bio-input { min-height: 120px; resize: vertical; }
.required { color: #b65d79; }
.title-count { margin-left: 6px; color: #9a8e9d; font: 10px ui-monospace, monospace; }
.inline-notice { margin: 14px 20px; }
.account-list { display: grid; }
.account-list-item { display: flex; align-items: center; justify-content: space-between; gap: 22px; padding: 20px 27px; border-top: 1px solid #eee7ee; }
.account-list-item:first-child { border-top: 0; }
.account-list-main { display: flex; align-items: center; gap: 14px; min-width: 0; }
.list-icon { display: grid; place-items: center; flex: none; width: 42px; height: 42px; border: 1px solid #e2d4e6; border-radius: 6px; background: #f7eff8; color: #89529a; }
.list-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.list-title-row h2 { color: #312438; font-size: 15px; font-weight: 500; }
.account-list-main p { margin-top: 5px; color: #837786; font-size: 11px; }
.list-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.order-side { display: grid; justify-items: end; gap: 8px; white-space: nowrap; }
.order-side strong { color: #4d3159; font-size: 15px; font-weight: 600; }
.empty-state { display: grid; justify-items: center; gap: 10px; padding: 58px 24px; text-align: center; color: #8d7e91; }
.empty-state h2, .empty-state p { margin: 0; }
.empty-state h2 { color: #413148; font-size: 17px; font-weight: 500; }
.empty-state p { color: #817582; font-size: 12px; }
.empty-state .button { margin-top: 7px; }
.order-details { margin: 0; }
.order-details div { display: grid; grid-template-columns: 90px minmax(0, 1fr); gap: 12px; padding: 11px 0; border-bottom: 1px solid #eee7ee; font-size: 12px; }
.order-details div:last-child { border-bottom: 0; }
.order-details dt { color: #938794; }
.order-details dd { margin: 0; color: #47364d; overflow-wrap: anywhere; }
@media (max-width: 900px) { .account-layout { gap: 22px; } .account-aside { position: static; } }
@media (max-width: 760px) { .account-page { gap: 24px; padding-bottom: 44px; } .account-layout { grid-template-columns: 1fr; } .account-nav { grid-template-columns: repeat(4, minmax(0, 1fr)); } .account-nav-item { flex-direction: column; justify-content: center; gap: 5px; padding: 11px 3px; border-left: 0; border-bottom: 2px solid transparent; font-size: 11px; text-align: center; } .account-nav-item.active { border-left: 0; border-bottom-color: #ae71bd; } .account-chevron { display: none; } .account-logout { margin-top: 8px; } }
@media (max-width: 560px) { .overview-profile { margin: -18px -18px 0; padding: 23px 18px 24px; } .account-content > .panel > .panel-title { padding: 18px; } .account-content > .panel > .panel-body { padding: 18px; } .overview-stats { gap: 9px; padding: 19px 0 17px; } .stat { padding: 14px; } .account-list-item { align-items: flex-start; flex-direction: column; padding: 17px 18px; } .list-actions, .order-side { justify-items: start; } .order-side { display: flex; align-items: center; } }
@media (max-width: 380px) { .account-nav-item { font-size: 10px; } .overview-avatar { width: 64px; height: 64px; font-size: 26px; } .overview-profile { gap: 13px; } }
@media (prefers-reduced-motion: reduce) { .stat, .avatar-option { transition: none; } }
</style>
