<template>
    <div class="product-view">
        <div v-if="productLoading">Loading...</div>

        <div v-else>
            <div class="product-main">
                <div class="left">
                    <img :src="imageUrl" alt="" />
                </div>

                <div class="right">
                    <h1>{{ product.name }}</h1>
                    <AppRating :rating="product.rate" :count="product.ratesNumber" />

                    <p>{{ product.description }}</p>

                    <h2>Specification:</h2>
                    <p><strong>size:</strong> {{ product.specification && product.specification.size }}</p>
                    <p><strong>weight:</strong> {{ product.specification && product.specification.weight }}</p>
                    <p><strong>battery:</strong> {{ product.specification && product.specification.battery }}</p>
                    <p><strong>colors:</strong> {{ colors }}</p>

                    <h2>Category:</h2>
                    <p>{{ product.category }}</p>

                    <h2>Price:</h2>
                    <p>{{ product.price }}$</p>

                    <button @click="buyNow">Buy now</button>
                </div>
            </div>

            <div class="similar">
                <h2>You may also like:</h2>
                <div class="similar-list">
                    <ProductTile v-for="item in similarProducts" :key="item.id" :product="item" />
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import AppRating from '@/components/AppRating.vue'
import ProductTile from '@/components/ProductTile.vue'

export default {
    components: { AppRating, ProductTile },
    computed: {
        product() {
            return this.$store.getters.GET_PRODUCT_OBJECT || {}
        },
        productLoading() {
            return this.$store.getters.GET_PRODUCT_LOADING
        },
        similarProducts() {
            const list = this.$store.getters.GET_SIMILAR_LIST || []
            return list.filter(item => item.id !== this.product.id)
        },
        currentUser() {
            return this.$store.getters.GET_CURRENT_USER
        },
        imageUrl() {
            if (!this.product.image) return ""
            return new URL(`../assets/${this.product.image}`, import.meta.url).href
        },
        colors() {
            const colors = this.product.specification && this.product.specification.colors
            return Array.isArray(colors) ? colors.join(", ") : ""
        }
    },
    methods: {
        fetchProduct() {
            const id = this.$route.params.id

            this.$store.dispatch("FETCH_PRODUCT", id)
                .then(() => {
                    if (this.product.category) {
                        this.$store.dispatch("FETCH_SIMILAR", this.product.category)
                    }
                })
        },
        buyNow() {
            if (!this.currentUser) {
                this.$router.push({ name: "LoginView", query: { redirect: this.$route.fullPath } })
                return
            }

            this.$store.dispatch("ADD_CART_PRODUCT", this.product)
                .catch(error => {
                    if (error && error.response && error.response.status === 401) {
                        this.$router.push({ name: "LoginView", query: { redirect: this.$route.fullPath } })
                    }
                })
        }
    },
    created() {
        this.fetchProduct()
    }
}
</script>

<style scoped>
.product-view {
    margin: 20px auto;
    width: 1180px;
    max-width: 95%;
}

.product-main {
    display: flex;
    gap: 20px;
    background: #f1f1f1;
}

.left,
.right {
    width: 50%;
}

.left img {
    width: 100%;
    height: 420px;
    object-fit: contain;
    background: #fff;
}

.right {
    padding: 20px;
}

.right h1 {
    margin-bottom: 8px;
}

.right h2 {
    margin-top: 12px;
}

.right button {
    width: 100%;
    margin-top: 14px;
    padding: 10px;
}

.similar {
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #e5e5e5;
}

.similar-list {
    display: flex;
    justify-content: space-around;
    gap: 18px;
    flex-wrap: wrap;
    margin-top: 16px;
}
</style>
