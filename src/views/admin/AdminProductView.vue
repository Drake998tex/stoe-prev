<template>
  <div class="admin-product">
    <div class="admin-product-header">
      <h3>Admin page</h3>
    </div>

    <div v-if="loading" class="status">Loading product...</div>
    <div v-else-if="error" class="status">{{ error }}</div>
    <div v-else-if="!product" class="status">Product data is not available.</div>

    <div v-else>
      <div v-if="validationErrors.length" class="validation">
        <ul>
          <li v-for="(msg, idx) in validationErrors" :key="idx">{{ msg }}</li>
        </ul>
      </div>

      <ProductTileBigAdmin v-model="product" />

      <div class="action-buttons">
        <button @click="removeProduct" class="btn danger">Delete</button>
        <button @click="discardChanges" class="btn">Discard</button>
        <button @click="saveProduct" class="btn" :disabled="saving || !isValid">{{ saving ? 'Saving...' : 'Save' }}</button>
      </div>
    </div>
  </div>
</template>

<script>
import { getProduct, updateProduct, deleteProduct } from '@/api'
import ProductTileBigAdmin from '@/components/ProductTileBigAdmin.vue'

export default {
  name: 'AdminProductView',
  data() {
    return {
      product: null,
      original: null,
      loading: false,
      saving: false,
      error: null,
      validationErrors: []
    }
  },
  computed: {
    isValid() {
      if (!this.product) return false
      const nameOk = !!(this.product.name && String(this.product.name).trim())
      const priceOk = typeof this.product.price === 'number' && this.product.price > 0
      return nameOk && priceOk
    }
  },
  methods: {
    async loadProduct() {
      this.loading = true
      this.error = null
      try {
        const response = await getProduct(this.$route.params.id)
        this.product = { ...response }
        this.original = JSON.parse(JSON.stringify(response))
      } catch (error) {
        this.error = 'Unable to load product.'
      } finally {
        this.loading = false
      }
    },
    discardChanges() {
      if (this.original) {
        this.product = JSON.parse(JSON.stringify(this.original))
      }
    },
    async saveProduct() {
      if (!this.product) {
        return
      }
      // validate (only name and price per spec)
      this.validationErrors = []
      if (!this.product.name || !String(this.product.name).trim()) this.validationErrors.push('Name is required.')
      if (typeof this.product.price !== 'number' || this.product.price <= 0) this.validationErrors.push('Price must be greater than 0.')
      if (this.validationErrors.length) {
        return
      }
      this.saving = true
      this.error = null
      try {
        await updateProduct(this.product.id, {
          name: this.product.name,
          category: this.product.category,
          price: this.product.price,
          description: this.product.description
        })
        this.original = JSON.parse(JSON.stringify(this.product))
        await this.$store.dispatch('FETCH_PRODUCTS', { _page: 1, _limit: 1000 })
        this.$router.push({ name: 'admin' })
      } catch (error) {
        this.error = 'Unable to save product.'
      } finally {
        this.saving = false
      }
    },
    async removeProduct() {
      if (!confirm('Delete this product?')) {
        return
      }
      this.saving = true
      this.error = null
      try {
        await deleteProduct(this.$route.params.id)
        await this.$store.dispatch('FETCH_PRODUCTS', { _page: 1, _limit: 1000 })
        this.$router.push({ name: 'admin' })
      } catch (error) {
        this.error = 'Unable to delete product.'
      } finally {
        this.saving = false
      }
    },
  },
  watch: {
    '$route.params.id'() {
      this.loadProduct()
    }
  },
  mounted() {
    this.loadProduct()
  },
  components: {
    ProductTileBigAdmin
  },
}
</script>

<style scoped>
.admin-product {
  padding: 18px;
}
.admin-product-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}
.controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.btn {
  background: #111;
  color: #fff;
  border: 1px solid #333;
  border-radius: 8px;
  padding: 10px 14px;
  cursor: pointer;
}
.danger {
  background: #8b1a1a;
}
.status {
  padding: 18px;
  color: #b00;
}
.action-buttons {
  display: flex;
  gap: 8px;
  margin-top: 14px;
}
</style>
