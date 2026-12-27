<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeading from '../components/PageHeading.vue'
import UiIcon from '../components/UiIcon.vue'
import { useSiteStore } from '../stores/site'
import AuthScene from '../components/AuthScene.vue'
import '../auth.css'

const route = useRoute()
const router = useRouter()
const store = useSiteStore()

const form = reactive({ nickname: '', email: '', password: '', confirmPassword: '' })
const errors = reactive({ nickname: '', email: '', password: '', confirmPassword: '' })
const showPassword = ref(false)
const showConfirmation = ref(false)
const pending = ref(false)
const message = ref('')

const loginDestination = computed(() => ({
  path: '/login',
  query: typeof route.query.redirect === 'string' ? { redirect: route.query.redirect } : {},
}))

function validate() {
  for (const key of Object.keys(errors)) errors[key] = ''
  const nickname = form.nickname.trim()
  const email = form.email.trim().toLowerCase()

  if (nickname.length < 2 || nickname.length > 20) {
    errors.nickname = '昵称请输入 2～20 个字符。'
  }
  if (!email) {
    errors.email = '请输入邮箱地址。'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = '请输入有效的邮箱地址。'
  }
  if (form.password.length < 8 || form.password.length > 32 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
    errors.password = '密码需为 8～32 个字符，且同时包含字母和数字。'
  }
  if (!form.confirmPassword) {
    errors.confirmPassword = '请再次输入密码。'
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = '两次输入的密码不一致。'
  }
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  if (pending.value || !validate()) return

  pending.value = true
  message.value = ''
  try {
    const registeredEmail = await store.register({
      nickname: form.nickname.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
    })
    const query = { email: registeredEmail, registered: '1' }
    if (typeof route.query.redirect === 'string') query.redirect = route.query.redirect
    await router.push({ path: '/login', query })
  } catch (error) {
    message.value = error instanceof Error ? error.message : '注册失败，请稍后重试。'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <AuthScene number="02" title="开启你的空间" description="创建一个演示账号，收藏感兴趣的功能，体验属于你的个人空间。" />
    <div class="auth-main">
      <PageHeading eyebrow="CREATE ACCOUNT" title="注册账号" description="创建一个演示账号，收藏感兴趣的功能并体验商城流程。" />

      <div v-if="message || store.storageError" class="notice notice-error" role="alert">
      {{ message || store.storageError }}
    </div>

      <form class="panel auth-form" novalidate @submit.prevent="submit">
      <div class="panel-title">账号资料</div>
      <div class="form-rows">
        <div class="field-row">
          <label class="field-label" for="register-nickname">昵称 <span class="required">*</span></label>
          <div class="field-control">
            <input
              id="register-nickname"
              v-model="form.nickname"
              class="input"
              name="nickname"
              autocomplete="nickname"
              maxlength="20"
              placeholder="2～20 个字符"
              required
              :disabled="pending"
              :aria-invalid="Boolean(errors.nickname)"
              :aria-describedby="errors.nickname ? 'register-nickname-error' : 'register-nickname-help'"
              @input="errors.nickname = ''"
            />
            <p v-if="errors.nickname" id="register-nickname-error" class="field-error">{{ errors.nickname }}</p>
            <p v-else id="register-nickname-help" class="field-help">昵称会显示在你的用户中心。</p>
          </div>
        </div>

        <div class="field-row">
          <label class="field-label" for="register-email">邮箱地址 <span class="required">*</span></label>
          <div class="field-control">
            <input
              id="register-email"
              v-model="form.email"
              class="input"
              type="email"
              name="email"
              autocomplete="email"
              placeholder="name@example.com"
              required
              :disabled="pending"
              :aria-invalid="Boolean(errors.email)"
              :aria-describedby="errors.email ? 'register-email-error' : 'register-email-help'"
              @input="errors.email = ''"
            />
            <p v-if="errors.email" id="register-email-error" class="field-error">{{ errors.email }}</p>
            <p v-else id="register-email-help" class="field-help">用于登录演示账号；不会发送真实邮件。</p>
          </div>
        </div>

        <div class="field-row">
          <label class="field-label" for="register-password">密码 <span class="required">*</span></label>
          <div class="field-control">
            <div class="input-action">
              <input
                id="register-password"
                v-model="form.password"
                class="input"
                :type="showPassword ? 'text' : 'password'"
                name="password"
                autocomplete="new-password"
                placeholder="8～32 个字符"
                required
                :disabled="pending"
                :aria-invalid="Boolean(errors.password)"
                :aria-describedby="errors.password ? 'register-password-error' : 'register-password-help'"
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
            <p v-if="errors.password" id="register-password-error" class="field-error">{{ errors.password }}</p>
            <p v-else id="register-password-help" class="field-help">同时包含字母和数字。</p>
          </div>
        </div>

        <div class="field-row">
          <label class="field-label" for="register-confirm">确认密码 <span class="required">*</span></label>
          <div class="field-control">
            <div class="input-action">
              <input
                id="register-confirm"
                v-model="form.confirmPassword"
                class="input"
                :type="showConfirmation ? 'text' : 'password'"
                name="confirmPassword"
                autocomplete="new-password"
                placeholder="再次输入密码"
                required
                :disabled="pending"
                :aria-invalid="Boolean(errors.confirmPassword)"
                :aria-describedby="errors.confirmPassword ? 'register-confirm-error' : undefined"
                @input="errors.confirmPassword = ''"
              />
              <button
                class="show-button"
                type="button"
                :aria-label="showConfirmation ? '隐藏确认密码' : '显示确认密码'"
                :title="showConfirmation ? '隐藏确认密码' : '显示确认密码'"
                :aria-pressed="showConfirmation"
                :disabled="pending"
                @click="showConfirmation = !showConfirmation"
              >
                <UiIcon :name="showConfirmation ? 'eye-off' : 'eye'" :size="17" />
              </button>
            </div>
            <p v-if="errors.confirmPassword" id="register-confirm-error" class="field-error">{{ errors.confirmPassword }}</p>
          </div>
        </div>
      </div>

      <div class="panel-footer form-actions">
        <button class="button button-primary" type="submit" :disabled="pending">
          <UiIcon name="user" :size="17" />
          {{ pending ? '注册中…' : '注册' }}
        </button>
      </div>
      </form>

      <p class="auth-footer">已有账号？ <RouterLink class="text-link" :to="loginDestination">返回登录</RouterLink></p>
      <p class="demo-note">本网站仅供课程演示，请勿使用真实常用密码。</p>
    </div>
  </div>
</template>
