<template>
  <div>
    <h2>Admin</h2>
    <router-view :key="$route.path" />
  </div>
</template>

<script>
export default {
  name: 'AdminView'
}
</script>

<style scoped>
h2 { margin: 16px 0 }
</style>
