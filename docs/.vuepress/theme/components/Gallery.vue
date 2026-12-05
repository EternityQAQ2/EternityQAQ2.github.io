<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const frame = ref<HTMLIFrameElement>()
const theme = ref('light')
let observer: MutationObserver | undefined
function syncTheme() {
  theme.value = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  frame.value?.contentWindow?.postMessage(
    { type: 'linxaura:theme', theme: theme.value },
    new URL(frameSrc.value, window.location.href).origin,
  )
}
onMounted(() => {
  syncTheme()
  observer = new MutationObserver(syncTheme)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
})
onUnmounted(() => observer?.disconnect())

const isDev = import.meta.env.DEV
const frameSrc = computed(() =>
  isDev ? 'http://localhost:13333' : '/gallery-app/',
)
</script>

<template>
  <div class="gallery-wrapper">
    <iframe
      ref="frame"
      :src="frameSrc"
      @load="syncTheme"
      class="gallery-frame"
      title="Gallery"
      allowfullscreen
    />
  </div>
</template>

<style scoped>
.gallery-wrapper {
  position: fixed;
  inset: var(--vp-nav-height, 56px) 0 0 0;
  z-index: 0;
  /* The iframe already paints the wallpaper, so keep only a tint fallback here
     to avoid downloading desktop.png a second time. */
  background: linear-gradient(rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.78));
}

:global([data-theme="dark"]) .gallery-wrapper {
  background: linear-gradient(rgba(18, 23, 30, 0.82), rgba(18, 23, 30, 0.82));
}

.gallery-frame {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}
</style>
