<template>
    <div class="product-tile">
        <RouterLink class="category" :to="`/product/${product.id}`">
            {{ product.category }}
        </RouterLink>

        <RouterLink :to="`/product/${product.id}`">
            <div class="image-wrap" :style="imageStyle">
                <ProductLoader v-if="loading" />
            </div>
        </RouterLink>

        <RouterLink class="product-name" :to="`/product/${product.id}`">
            {{ product.name }}
        </RouterLink>

        <AppRating :rating="product.rate" :count="product.ratesNumber" />

        <RouterLink class="product-price" :to="`/product/${product.id}`">
            {{ product.price }} $
        </RouterLink>
    </div>
</template>

<script>
import AppRating from './AppRating.vue'
import ProductLoader from './ProductLoader.vue'

export default {
    name: "ProductTile",
    props: {
        product: {
            type: Object,
            required: true,
        }
    },
    components: { AppRating, ProductLoader },
    data() {
        return {
            loading: true,
            imageLoaded: false,
        }
    },
    computed: {
        imageUrl() {
            return new URL(`../assets/${this.product.image}`, import.meta.url).href
        },
        imageStyle() {
            return this.imageLoaded
                ? { backgroundImage: `url(${this.imageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' }
                : {}
        }
    },
    mounted() {
        setTimeout(() => {
            this.loading = false
            this.imageLoaded = true
        }, 500 + Math.random() * 1500)
    }
}
</script>

<style scoped>
.product-tile {
    width: 180px;
    min-height: 255px;
    border: 1px solid #e5e5e5;
    padding: 10px;
}

.category {
    display: block;
    text-align: right;
    font-size: 12px;
    color: #1d5f9f;
}

.image-wrap {
    width: 100%;
    height: 140px;
    margin: 8px 0;
    position: relative;
    background-color: #f1f1f1;
}

.product-name {
    display: block;
    color: #1d5f9f;
    font-weight: bold;
    margin-bottom: 6px;
}

.product-price {
    display: block;
    color: #1d5f9f;
    text-align: right;
    font-size: 18px;
    margin-top: 6px;
}
</style>
