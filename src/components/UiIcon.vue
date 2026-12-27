<script setup>
defineProps({ name: { type: String, default: 'code' }, size: { type: [Number, String], default: 20 } })
const paths = {
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  user: 'M20 21v-2a7 7 0 0 0-14 0v2M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  lock: 'M5 10h14v11H5zM8 10V6a4 4 0 0 1 8 0v4',
  'arrow-right': 'M4 12h16m-6-6 6 6-6 6',
  'arrow-left': 'M20 12H4m6-6-6 6 6 6',
  'chevron-right': 'm9 5 7 7-7 7',
  'chevron-down': 'm6 9 6 6 6-6',
  eye: 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12m10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  'eye-off': 'm3 3 18 18M10 5c7-2 12 7 12 7a18 18 0 0 1-4 4M6 6a22 22 0 0 0-4 6s3 7 10 7a13 13 0 0 0 5-1',
  check: 'm5 12 4 4L19 6', close: 'm6 6 12 12M6 18 18 6',
  bookmark: 'M6 3h12v18l-6-4-6 4z', box: 'm12 3 9 5v9l-9 5-9-5V8l9-5Zm0 10 9-5M12 13 3 8m9 5v9M7 5l9 5',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  'log-out': 'M9 3H3v18h6m0-9h12m-5-5 5 5-5 5',
  shield: 'm12 3 9 4v5c0 5-9 10-9 10S3 17 3 12V7l9-4Zm-4 9 3 3 5-6',
  file: 'M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 4h6',
  palette: 'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-4h3c2 0 3-1 3-3 0-4-4-7-9-7ZM7 9h.01M10 6h.01M15 7h.01M6 13h.01',
  search: 'M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16m6 14 5 5',
  filter: 'M3 5h18l-7 8v7l-4-2v-5L3 5Z',
  cart: 'M2 3h3l3 13h11l3-9H6M9 20h.01M18 20h.01',
  compass: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m4 6-3 5-5 3 3-5 5-3Z',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 4v6l4 2',
  menu: 'M3 6h18M3 12h18M3 18h18', home: 'm3 10 9-8 9 8v11h-7v-7h-4v7H3V10Z',
  info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20m0 8v7m0-10h.01',
}
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="ui-icon">
    <path :d="paths[name] || paths.code" />
  </svg>
</template>
