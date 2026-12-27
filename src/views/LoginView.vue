<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'
import { safeRedirect } from '../router/redirect'
import { useSiteStore } from '../stores/site'
import AuthScene from '../components/AuthScene.vue'
import '../auth.css'

const route = useRoute()
const router = useRouter()
const store = useSiteStore()

const email = ref(typeof route.query.email === 'string' ? route.query.email : '')
const password = ref('')
const showPassword = ref(false)
const pending = ref(false)
const message = ref('')
const errors = reactive({ email: '', password: '' })

const registerDestination = computed(() => ({
  path: '/register',
  query: typeof route.query.redirect === 'string' ? { redirect: route.query.redirect } : {},
}))

function validate() {
  errors.email = ''
  errors.password = ''
  const normalizedEmail = email.value.trim().toLowerCase()

  if (!normalizedEmail) {
    errors.email = '请输入邮箱地址。'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    errors.email = '请输入有效的邮箱地址。'
  }

  if (!password.value) errors.password = '请输入密码。'
  return !errors.email && !errors.password
}

async function completeLogin() {
  await router.push(safeRedirect(route.query.redirect))
}

async function submit() {
  if (pending.value || !validate()) return

  pending.value = true
  message.value = ''
  try {
    await store.login(email.value.trim().toLowerCase(), password.value)
    await completeLogin()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '登录失败，请稍后重试。'
  } finally {
    pending.value = false
  }
}

async function useDemoAccount() {
  if (pending.value) return

  pending.value = true
  message.value = ''
  try {
    await store.loginDemo()
    await completeLogin()
  } catch (error) {
    message.value = error instanceof Error ? error.message : '演示账号登录失败，请稍后重试。'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <AuthScene number="01" title="欢迎回来" description="登录后继续探索你的个人技术空间。收藏灵感，整理正在发生的可能。" />
    <div class="auth-main">
      <PageHeading eyebrow="ACCOUNT ACCESS" title="登录账号" description="登录后即可收藏功能、查看演示订单，并继续刚才的操作。" />

      <div v-if="route.query.required === '1'" class="notice notice-error" role="status">
      请先登录，再继续操作。
    </div>
      <div v-if="route.query.registered === '1'" class="notice notice-success" role="status">
      注册成功。请使用刚才填写的邮箱和密码登录。
    </div>
      <div v-if="message || store.storageError" class="notice notice-error" role="alert">
      {{ message || store.storageError }}
    </div>

      <form class="panel auth-form" novalidate @submit.prevent="submit">
      <div class="panel-title">欢迎回来</div>
      <div class="form-rows">
        <div class="field-row">
          <label class="field-label" for="login-email">邮箱地址 <span class="required">*</span></label>
          <div class="field-control">
            <input
              id="login-email"
              v-model="email"
              class="input"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="name@example.com"
              required
              :disabled="pending"
              :aria-invalid="Boolean(errors.email)"
              :aria-describedby="errors.email ? 'login-email-error' : undefined"
              @input="errors.email = ''"
            />
            <p v-if="errors.email" id="login-email-error" class="field-error">{{ errors.email }}</p>
            <p v-else class="field-help">使用注册时填写的邮箱地址。</p>
          </div>
        </div>

        <div class="field-row">
          <label class="field-label" for="login-password">密码 <span class="required">*</span></label>
          <div class="field-control">
            <div class="input-action">
              <input
                id="login-password"
                v-model="password"
                class="input"
                :type="showPassword ? 'text' : 'password'"
                name="password"
                autocomplete="current-password"
                placeholder="请输入密码"
                required
                :disabled="pending"
                :aria-invalid="Boolean(errors.password)"
                :aria-describedby="errors.password ? 'login-password-error' : undefined"
                @input="errors.password = ''"
              />
              <button
                class="show-button"
                type="button"
                :aria-label="showPassword ? '隐藏密码' : '显示密码'"
                :title="showPassword ? '隐藏密码' : '显示密码'"
                :aria-pressed="showPassword"
                :disabled="pending"
                @click="showPassword = !showPassword"
              >
                <UiIcon :name="showPassword ? 'eye-off' : 'eye'" :size="17" />
              </button>
            </div>
            <p v-if="errors.password" id="login-password-error" class="field-error">{{ errors.password }}</p>
          </div>
        </div>
      </div>

      <div class="panel-footer form-actions">
        <button class="button button-primary" type="submit" :disabled="pending">
          <UiIcon name="lock" :size="17" />
          {{ pending ? '登录中…' : '登录' }}
        </button>
      </div>
      </form>

      <div class="auth-auxiliary">
      <p>还没有账号？ <RouterLink class="text-link" :to="registerDestination">立即注册</RouterLink></p>
      <div class="demo-login">
        <div>
          <strong>先体验一下</strong>
          <p class="text-muted">演示账号仅用于浏览和体验站内流程。</p>
        </div>
        <button class="button button-outline" type="button" :disabled="pending" @click="useDemoAccount">
          使用演示账号
          <UiIcon name="arrow-right" :size="16" />
        </button>
      </div>
      </div>
    </div>
  </div>
</template>
