<template>
    <div class="loader-wrap">
        <img src="@/assets/131.gif" alt="loading">
    </div>
</template>

<script>
export default {
    name: "ProductLoader",
}
</script>

<style scoped>
.loader-wrap {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f5f5f5;
}
</style>