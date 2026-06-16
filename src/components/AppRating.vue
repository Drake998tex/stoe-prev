<template>
    <div class="rating">
        <span 
            v-for="star in 5" 
            :key="star" 
            class="star"
            :class="{ filled: star <= roundedRating }"
        >★</span>
        <span class="count">({{ count }})</span>
    </div>
</template>

<script>
export default {
    name: "AppRating",
    props: {
        rating: Number,
        count: Number,
    },
    computed: {
        roundedRating() {
            return Math.round(this.rating)
        }
    }
}
</script>

<style scoped>
.rating {
    display: flex;
    align-items: center;
    gap: 2px;
}
.star {
    color: #ccc;
    font-size: 18px;
}
.star.filled {
    color: orange;
}
.count {
    font-size: 13px;
    color: #888;
    margin-left: 4px;
}
</style>