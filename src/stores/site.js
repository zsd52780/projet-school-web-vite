import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { avatars, features, products } from '../data/mock'

const KEY = 'era-community-vite-demo-v1'
const emptyData = () => ({ version: 1, users: [], session: null, favorites: {}, orders: [] })
const pause = () => new Promise((resolve) => setTimeout(resolve, 180))
const normalizeEmail = (value) => String(value || '').trim().toLowerCase()
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function normalizeFavoriteRecords(saved) {
  if (!Array.isArray(saved)) return []
  const seen = new Set()
  return saved.flatMap((value) => {
    const featureId = typeof value === 'string' ? value : value?.featureId
    if (typeof featureId !== 'string' || !featureId || seen.has(featureId)) return []
    seen.add(featureId)
    return [{ featureId, createdAt: typeof value === 'string' ? null : typeof value.createdAt === 'string' ? value.createdAt : null }]
  })
}

function normalizeSavedData(saved) {
  return {
    ...saved,
    favorites: Object.fromEntries(Object.entries(saved.favorites).map(([userId, records]) => [userId, normalizeFavoriteRecords(records)])),
  }
}

async function digestPassword(password, salt) {
  if (!globalThis.crypto?.subtle) throw new Error('当前浏览器不支持演示凭据加密，请使用支持 Web Crypto 的浏览器。')
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const result = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, material, 256)
  return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export const useSiteStore = defineStore('site', () => {
  const storageError = ref('')
  const data = ref(emptyData())
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const saved = JSON.parse(raw)
      if (saved.version !== 1 || !Array.isArray(saved.users) || !Array.isArray(saved.orders) || !saved.favorites || typeof saved.favorites !== 'object') throw new Error('invalid')
      data.value = normalizeSavedData(saved)
    }
  } catch { storageError.value = '无法读取本地演示数据。你仍可浏览页面；保存操作将在浏览器允许存储后恢复。' }

  function commit(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
      data.value = next
      storageError.value = ''
    } catch {
      storageError.value = '本地保存失败，请检查浏览器存储权限或可用空间，然后重试。'
      throw new Error(storageError.value)
    }
  }
  const account = computed(() => data.value.users.find((item) => item.id === data.value.session) || null)
  const user = computed(() => {
    if (!account.value) return null
    const { passwordHash, salt, ...publicUser } = account.value
    return publicUser
  })
  const isAuthenticated = computed(() => !!user.value)
  const favorites = computed(() => user.value ? (data.value.favorites[user.value.id] || []).map((record) => record.featureId) : [])
  const orders = computed(() => user.value ? data.value.orders.filter((order) => order.userId === user.value.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)) : [])

  function requireUser() {
    if (!user.value) throw new Error('请先登录，再继续操作。')
    return user.value.id
  }
  async function register({ nickname, email, password }) {
    const name = String(nickname || '').trim()
    const normalized = normalizeEmail(email)
    if (name.length < 2 || name.length > 20) throw new Error('昵称需要为 2～20 个字符。')
    if (!emailPattern.test(normalized)) throw new Error('请输入有效的邮箱地址。')
    if (typeof password !== 'string' || password.length < 8 || password.length > 32 || !/[a-z]/i.test(password) || !/\d/.test(password)) throw new Error('密码需要为 8～32 个字符，且包含字母和数字。')
    if (data.value.users.some((item) => item.email === normalized)) throw new Error('这个邮箱已经注册，请直接登录。')
    const salt = crypto.randomUUID()
    const passwordHash = await digestPassword(password, salt)
    if (data.value.users.some((item) => item.email === normalized)) throw new Error('这个邮箱已经注册，请直接登录。')
    const nextUser = { id: crypto.randomUUID(), nickname: name, email: normalized, avatar: avatars[0].id, bio: '', createdAt: new Date().toISOString(), salt, passwordHash }
    commit({ ...data.value, users: [...data.value.users, nextUser] })
    return normalized
  }
  async function login(email, password) {
    await pause()
    const candidate = data.value.users.find((item) => item.email === normalizeEmail(email))
    if (!candidate?.passwordHash || await digestPassword(password, candidate.salt) !== candidate.passwordHash) throw new Error('邮箱或密码错误。')
    commit({ ...data.value, session: candidate.id })
  }
  async function loginDemo() {
    await pause()
    let demo = data.value.users.find((item) => item.id === 'demo-user')
    const users = [...data.value.users]
    if (!demo) {
      demo = { id: 'demo-user', nickname: '体验访客', email: 'demo@techspace.example', avatar: 'orchid', bio: '这是一个仅保存在当前浏览器的演示账号。', createdAt: new Date().toISOString() }
      users.push(demo)
    }
    commit({ ...data.value, users, session: demo.id })
  }
  function logout() {
    const next = { ...data.value, session: null }
    try { commit(next) } catch {
      data.value = next
      try { localStorage.removeItem(KEY) } catch {}
    }
  }
  async function updateProfile({ nickname, bio, avatar }) {
    const id = requireUser()
    const name = String(nickname || '').trim()
    if (name.length < 2 || name.length > 20) throw new Error('昵称需要为 2～20 个字符。')
    if (String(bio || '').length > 300) throw new Error('个人简介最多填写 300 个字符。')
    if (!avatars.some((item) => item.id === avatar)) throw new Error('请选择一个预设头像。')
    await pause()
    if (requireUser() !== id) throw new Error('登录状态已变化，请重新操作。')
    commit({ ...data.value, users: data.value.users.map((item) => item.id === id ? { ...item, nickname: name, bio: String(bio || '').trim(), avatar } : item) })
  }
  async function toggleFavorite(featureId) {
    const id = requireUser()
    if (!features.some((item) => item.id === featureId)) throw new Error('未找到这个功能条目。')
    await pause()
    if (requireUser() !== id) throw new Error('登录状态已变化，请重新操作。')
    const saved = data.value.favorites[id] || []
    const next = saved.some((record) => record.featureId === featureId)
      ? saved.filter((record) => record.featureId !== featureId)
      : [...saved, { featureId, createdAt: new Date().toISOString() }]
    commit({ ...data.value, favorites: { ...data.value.favorites, [id]: next } })
  }
  async function createOrder(productId) {
    const id = requireUser()
    const product = products.find((item) => item.id === productId)
    if (!product) throw new Error('未找到这个演示商品。')
    await pause()
    if (requireUser() !== id) throw new Error('登录状态已变化，请重新操作。')
    const existing = data.value.orders.find((order) => order.userId === id && order.productId === productId)
    if (existing) return existing
    const order = { id: `TS-${crypto.randomUUID().slice(0, 8).toUpperCase()}`, userId: id, productId, productName: product.name, price: product.price, createdAt: new Date().toISOString(), status: '演示已完成' }
    commit({ ...data.value, orders: [...data.value.orders, order] })
    return order
  }
  function syncFromStorage(event) {
    if (event.key !== KEY) return
    try {
      if (!event.newValue) { data.value = emptyData(); return }
      const next = JSON.parse(event.newValue)
      if (next.version === 1 && Array.isArray(next.users) && Array.isArray(next.orders) && next.favorites && typeof next.favorites === 'object') data.value = normalizeSavedData(next)
    } catch { storageError.value = '其他窗口的演示数据无法读取，请刷新后重试。' }
  }
  if (typeof window !== 'undefined') window.addEventListener('storage', syncFromStorage)
  return { user, isAuthenticated, favorites, orders, storageError, register, login, loginDemo, logout, updateProfile, toggleFavorite, createOrder }
})
