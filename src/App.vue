<script setup lang="ts">
  import MainLayout from './components/MainLayout.vue'
  import PhotoGallery from './components/PhotoGallery.vue'
  import { useAuth } from '../../vite-project-photogallery-week13/src/composables/useAuth'
  import { onMounted } from 'vue'
  const { fetchCurrentUser } = useAuth()

  onMounted(async () => {
    await fetchCurrentUser()
  })
</script>

<template>
  <MainLayout>
    <PhotoGallery />
  </MainLayout>
</template>
