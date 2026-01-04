<template>
  <div class="py-16">
    <h1 class="text-3xl font-semibold tracking-tight">Blog</h1>
    <p class="mt-4 muted">Updates and community stories.</p>

    <div v-if="posts?.length" class="mt-10 space-y-8">
      <article v-for="post in posts" :key="post._path">
        <NuxtLink :to="post._path" class="link text-[15px] font-medium">
          {{ post.title }}
        </NuxtLink>

        <p class="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {{ post.author }} · {{ formatDate(post.date) }}
        </p>

        <p class="mt-2 text-sm muted">
          {{ post.description }}
        </p>
      </article>
    </div>

    <p v-else class="mt-10 text-sm muted">No posts yet.</p>
  </div>
</template>

<script setup lang="ts">
const { data: posts } = await useAsyncData('blog-index', () =>
  queryContent('blog').sort({ date: -1 }).find()
)

const formatDate = (value: string) => {
  try {
    return new Intl.DateTimeFormat('en-GB', { year: 'numeric', month: 'short', day: '2-digit' }).format(new Date(value))
  } catch {
    return value
  }
}

useSeoMeta({
  title: 'Blog — AceHQ',
  description: 'Updates and community stories from AceHQ.'
})
</script>
