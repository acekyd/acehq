<template>
  <footer class="py-12">
    <div class="container-col">
      <div class="hr mb-6"></div>

      <div class="text-center text-sm muted">
        <p>© {{ year }} AceHQ</p>
        <p class="mt-2">
          <a class="link" href="https://discord.gg/acehq" target="_blank" rel="noopener noreferrer">Discord</a>
          <span class="mx-2">·</span>
          <a class="link" href="https://twitter.com/acekyd" target="_blank" rel="noopener noreferrer">Twitter</a>
          <span class="mx-2">·</span>
          <a class="link" href="mailto:hello@acehq.xyz">Email</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()
</script>
