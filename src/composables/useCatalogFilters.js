import { computed, ref } from 'vue'

export function useCatalogFilters(items) {
  const keyword = ref('')
  const category = ref('全部')
  const categories = ['全部', ...new Set(items.map((item) => item.category))]

  const filteredItems = computed(() => {
    const search = keyword.value.trim().toLocaleLowerCase()
    return items.filter((item) => {
      if (category.value !== '全部' && item.category !== category.value) return false
      return !search || `${item.name} ${item.description}`.toLocaleLowerCase().includes(search)
    })
  })

  function resetFilters() {
    keyword.value = ''
    category.value = '全部'
  }

  return { keyword, category, categories, filteredItems, resetFilters }
}
