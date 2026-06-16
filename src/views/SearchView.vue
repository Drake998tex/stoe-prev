<template>
    <div>
        <form @submit.prevent="onSubmit" class="search-form">
            <label for="name">Search by name:</label>
            <input id="name" v-model="name" placeholder="Search by name" />

            <label for="category">Category:</label>
            <select id="category" v-model="category">
                <option value="">All</option>
                <option v-for="item in categories" :key="categoryValue(item)" :value="categoryValue(item)">
                    {{ categoryLabel(item) }}
                </option>
            </select>

            <label for="sort">Sort by:</label>
            <select id="sort" v-model="sort">
                <option v-for="item in sortOptions" :key="item.value" :value="item.value">
                    {{ item.label }}
                </option>
            </select>

            <button type="submit">Search</button>
        </form>

        <AppPagination :currentPage="currentPage" :totalItems="totalProducts" :limit="limit" />

        <div class="products-list">
            <ProductTile v-for="product in products" :key="product.id" :product="product" />
        </div>

        <AppPagination :currentPage="currentPage" :totalItems="totalProducts" :limit="limit" />
    </div>
</template>

<script>
import ProductTile from '@/components/ProductTile.vue'
import AppPagination from '@/components/AppPagination.vue'

export default {
    components: { ProductTile, AppPagination },
    data() {
        return {
            name: "",
            category: "",
            sort: "name_asc",
            currentPage: 1,
            limit: 10,
            sortOptions: [
                { label: "Name asc", value: "name_asc" },
                { label: "Name desc", value: "name_desc" },
                { label: "Price asc", value: "price_asc" },
                { label: "Price desc", value: "price_desc" },
            ]
        }
    },
    computed: {
        products() {
            return this.$store.getters.GET_PRODUCTS_LIST || []
        },
        categories() {
            return this.$store.getters.GET_CATEGORIES_LIST || []
        },
        totalProducts() {
            return this.$store.getters.GET_TOTAL_PRODUCTS || 0
        },
        sortName() {
            return this.sort.split("_")[0]
        },
        sortDirection() {
            return this.sort.split("_")[1]
        }
    },
    watch: {
        '$route.query': {
            immediate: true,
            handler() {
                this.syncParamsFromUrl()
                this.fetchProducts()
            }
        }
    },
    created() {
        this.$store.dispatch("FETCH_CATEGORIES")
    },
    methods: {
        categoryValue(item) {
            return typeof item === "object" ? item.id || item.name : item
        },
        categoryLabel(item) {
            const value = typeof item === "object" ? item.name || item.id : item
            return value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : value
        },
        syncParamsFromUrl() {
            const query = this.$route.query
            this.name = query.name || ""
            this.category = query.category || ""
            this.currentPage = Number(query._page) || 1
            this.limit = Number(query._limit) || 10

            const sort = query._sort || "name"
            const order = query._order || "asc"
            this.sort = `${sort}_${order}`
        },
        fetchProducts() {
            const options = {
                name: this.name,
                category: this.category,
                _sort: this.sortName,
                _order: this.sortDirection,
                _page: this.currentPage,
                _limit: this.limit,
            }

            this.$store.dispatch("FETCH_PRODUCTS", options)
        },
        onSubmit() {
            this.$router.push({
                path: this.$route.path,
                query: {
                    name: this.name,
                    category: this.category,
                    _sort: this.sortName,
                    _order: this.sortDirection,
                    _page: 1,
                    _limit: this.limit,
                }
            })
        }
    }
}
</script>

<style scoped>
.search-form {
    margin-top: 20px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    gap: 8px;
}

.search-form label {
    display: block;
}

.search-form input,
.search-form select {
    height: 28px;
}

.search-form input {
    width: 260px;
}

.search-form button {
    height: 30px;
    padding: 0 16px;
}

.products-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 18px;
    padding: 20px;
}
</style>
