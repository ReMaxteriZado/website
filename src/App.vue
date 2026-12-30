<script setup>
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import { useStore } from 'vuex'

const store = useStore()

onMounted(() => {
  setTimeout(() => {
    store.commit('setLoaded', true)
  }, 1000)
})
</script>

<template>
  <RouterView />
</template>
