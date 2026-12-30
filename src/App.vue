<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useStore } from 'vuex'

const store = useStore()

onMounted(() => {
  requestAnimationFrame(() => {
    store.commit('setLoaded', true)
  })
})
</script>

<template>
  <RouterView />
</template>
