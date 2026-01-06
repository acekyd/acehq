<template>
  <header class="lg:fixed lg:inset-y-0 lg:left-0 lg:w-56">
    <div class="h-16 lg:h-full px-6 py-6">
      <div class="flex items-center justify-between lg:block">
        <NuxtLink to="/" class="font-semibold tracking-tight">
          AceHQ
        </NuxtLink>

        <button
          type="button"
          class="lg:hidden text-sm muted hover:opacity-70 transition-opacity"
          @click="open = !open"
          aria-label="Toggle navigation"
        >
          {{ open ? 'Close' : 'Menu' }}
        </button>
      </div>

      <nav :class="open ? 'block' : 'hidden'" class="mt-8 lg:mt-10 lg:block">
        <ul class="space-y-2">
          <li v-for="item in items" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="navlink"
              :class="activeHash === item.hash ? 'navlink-active' : ''"
              @click="open = false"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
const route = useRoute()
const open = ref(false)

const items = [
  { label: 'Projects', to: '/#projects', hash: '#projects' },
  { label: 'About', to: '/#about', hash: '#about' },
  { label: 'Blog', to: '/#blog', hash: '#blog' },
  { label: 'Contact', to: '/#contact', hash: '#contact' }
]

const activeHash = ref<string>('#projects')

const scrollToHash = (hash: string) => {
  if (!hash) return
  const el = document.querySelector(hash)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(() => {
  // Initial scroll if arriving with a hash
  if (route.path === '/' && route.hash) {
    setTimeout(() => scrollToHash(route.hash), 0)
  }

  // Update active on scroll (home only)
  const ids = items.map(i => i.hash.replace('#', ''))
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter(Boolean) as HTMLElement[]

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0]

      if (visible?.target?.id) {
        activeHash.value = `#${visible.target.id}`
      }
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: [0.1, 0.2, 0.4, 0.6] }
  )

  if (route.path === '/' && sections.length) {
    sections.forEach((s) => observer.observe(s))
  }

  onUnmounted(() => observer.disconnect())
})

watch(
  () => route.hash,
  (hash) => {
    // When navigating from /blog/:slug back to /#section
    if (route.path === '/' && hash) {
      scrollToHash(hash)
    }
  }
)

watch(
  () => route.path,
  () => {
    open.value = false
  }
)
</script>
