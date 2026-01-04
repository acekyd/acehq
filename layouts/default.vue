<template>
  <div class="min-h-screen">
    <main class="max-w-6xl mx-auto px-6">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
// No global header/nav: homepage contains its own anchored nav.
</script>
