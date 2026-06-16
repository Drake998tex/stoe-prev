<template>
    <div class="products-list">
        <ProductTile 
            v-for="product in (promotionObject.items || [])" 
            :key="product.id" 
            :product="product" 
        />
    </div>
</template>

<style scoped>
.products-list {
    display: flex;
    flex-wrap: wrap;
    padding: 20px;
}
</style>
<script>
import ProductTile from '@/components/ProductTile.vue';

    export default {
        created() {
        this.$store.dispatch("FETCH_PROMOTION", this.$route.params.id);
    },
    computed: {
        promotionObject() {
            return this.$store.getters.GET_PROMOTION_OBJECT;
        },

    },
    components: { ProductTile },
    }
</script>

