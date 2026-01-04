<template>
  <div class="min-h-screen">
    <Header />

    <div class="lg:pl-56">
      <main class="container-col">
        <slot />
      </main>

      <div class="lg:pl-0">
        <Footer />
      </div>
    </div>
  </div>
</template>
