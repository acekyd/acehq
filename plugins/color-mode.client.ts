export default defineNuxtPlugin(() => {
  // System-only color scheme (no manual toggle)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

  const apply = () => {
    document.documentElement.classList.toggle('dark', prefersDark.matches)
  }

  apply()
  prefersDark.addEventListener('change', apply)
})
