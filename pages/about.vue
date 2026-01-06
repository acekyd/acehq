<template>
  <div class="py-16">
    <h1 class="text-3xl font-semibold tracking-tight">About</h1>

    <div class="mt-10 prose prose-gray dark:prose-invert max-w-none">
      <ContentDoc path="/pages/about" />
    </div>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'About — AceHQ',
  description: 'About AceHQ — a minimalist platform for young creatives building interesting projects.'
})
</script>
