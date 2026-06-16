<template>
  <div class="admin-search">
    <div class="admin-header">
      <h3>Admin - Search</h3>
      <div class="filters">
        <input
          type="text"
          v-model="search"
          placeholder="Search by id, name, price"
        />
        <select v-model="category">
          <option value="">All categories</option>
          <option v-for="categoryItem in categories" :key="categoryItem" :value="categoryItem">
            {{ categoryItem }}
          </option>
        </select>
      </div>
    </div>

    <div v-if="loading" class="status">Loading products...</div>
    <div v-else>
      <div class="table-wrapper">
          <template v-if="filteredProducts.length">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in filteredProducts" :key="product.id" class="clickable-row" @click="goToProduct(product.id)">
                  <td>{{ product.id }}</td>
                  <td>{{ product.name }}</td>
                  <td>{{ product.price }} $</td>
                </tr>
              </tbody>
            </table>
          </template>
          <template v-else>
            <div class="status">No products found.</div>
          </template>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { getCategories } from '@/api'

export default {
  name: 'AdminSearchView',
  data() {
    return {
      search: '',
      category: '',
      categories: [],
      loading: false,
    }
  },
  computed: {
    ...mapGetters({
      products: 'GET_PRODUCTS_LIST'
    }),
    filteredProducts() {
      const search = String(this.search || '').toLowerCase().trim()
      const category = String(this.category || '').toLowerCase().trim()

      return this.products.filter(product => {
        const matchesSearch = search
          ? [product.id, product.name, product.price]
              .map(value => String(value || '').toLowerCase())
              .some(value => value.includes(search))
          : true

        const matchesCategory = category
          ? String(product.category || '').toLowerCase() === category
          : true

        return matchesSearch && matchesCategory
      })
    }
  },
  methods: {
    async loadProducts() {
      this.loading = true
      try {
        await this.$store.dispatch('FETCH_PRODUCTS', {
          _page: 1,
          _limit: 1000,
          _sort: 'name',
          _order: 'asc'
        })
      } finally {
        this.loading = false
      }
    },
      goToProduct(productId) {
        this.$router.push({ name: 'admin-product', params: { id: productId } })
      },
    async loadCategories() {
      try {
        this.categories = await getCategories()
      } catch (error) {
        this.categories = []
      }
    },
    getImage(product) {
      return new URL(`../assets/${product.image}`, import.meta.url).href
    }
  },
  mounted() {
    this.loadProducts()
    this.loadCategories()
  },
}
</script>

<style scoped>
.admin-search {
  padding: 18px;
}
.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 22px;
}
.filters {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
.filters input,
.filters select {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid #ccc;
  background: #fff;
  color: #111;
  min-width: 220px;
  transition: border-color 0.2s ease;
}
.filters input:focus,
.filters select:focus {
  outline: none;
  border-color: #333;
}
.table-wrapper {
  overflow-x: auto;
  border: 1px solid #ddd;
  border-radius: 14px;
  background: #fff;
}
.admin-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 840px;
}
.admin-table thead {
  background: #111;
  color: #fff;
}
.admin-table th,
.admin-table td {
  padding: 16px 14px;
  border-bottom: 1px solid #eee;
}
.admin-table th {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  font-size: 0.92rem;
}
.admin-table td {
  color: #333;
  vertical-align: middle;
}
.admin-table tbody tr:nth-child(odd) {
  background: #fafafa;
}
.admin-table tbody tr:hover {
  background: #f3f3f3;
}
.clickable-row {
  cursor: pointer;
}
.admin-table img {
  width: 100px;
  height: 60px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 0 0 1px #ececec;
}
.status {
  padding: 24px;
  color: #555;
}
.btn {
  background: #111;
  color: #fff;
  padding: 8px 12px;
  border-radius: 8px;
  text-decoration: none;
}
</style>
