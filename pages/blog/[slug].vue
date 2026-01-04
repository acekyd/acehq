<template>
  <div class="py-16">
    <NuxtLink to="/blog" class="text-sm muted hover:opacity-70 transition-opacity">
      ← Back to blog
    </NuxtLink>

    <div v-if="post" class="mt-10">
      <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">
        {{ post.title }}
      </h1>

      <p class="mt-3 text-xs text-gray-500 dark:text-gray-400">
        {{ post.author }} · {{ formatDate(post.date) }} · {{ readingTime(post) }} min read
      </p>

      <div class="mt-10 prose prose-gray dark:prose-invert max-w-none">
        <ContentRenderer :value="post" />
      </div>
    </div>

    <div v-else class="mt-10 text-sm muted">
      Post not found.
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const slug = computed(() => String(route.params.slug || ''))

const { data: post } = await useAsyncData(`blog-${slug.value}`, () =>
  queryContent('blog', slug.value).findOne()
)

const formatDate = (value: string) => {
  try {
    return new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'short', day: '2-digit' }).format(new Date(value))
  } catch {
    return value
  }
}

const readingTime = (doc: any) => {
  const text = JSON.stringify(doc.body || '')
  const words = text.split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

useSeoMeta({
  title: () => (post.value?.title ? `${post.value.title} — AceHQ` : 'Blog — AceHQ'),
  description: () => post.value?.description || 'AceHQ blog post.'
})
</script>
