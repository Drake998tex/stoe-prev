<template>
    <div class="loader-overlay">
        <img src="@/assets/131.gif" alt="Opis animacji">
    </div>
</template>

<script>
export default {
    name: "AppLoader",
}
</script>

<style scoped>
.loader-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999;
}
</style>