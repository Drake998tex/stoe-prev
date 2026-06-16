<template>
  <div class="product-main">
    <div class="left">
      <img v-if="imageUrl" :src="imageUrl" alt="" />
      <div v-else class="no-image">No image available</div>
    </div>

    <div class="right">
      <div class="id">{{ product.id }}</div>

      <h1>
        <DynamicElement :model-value="product.name" @update:model-value="updateField('name', $event)" />
      </h1>

      <div class="rating-row">
        <AppRating :rating="product.rate" :count="product.ratesNumber" />
      </div>

      <p class="field-label">Description:</p>
      <div class="desc">
        <DynamicElement
          textarea
          :model-value="product.description"
          @update:model-value="updateField('description', $event)"
        />
      </div>

      <h2>Specification:</h2>
      <div class="spec">
        <p><strong>size:</strong> {{ product.specification && product.specification.size }}</p>
        <p><strong>weight:</strong> {{ product.specification && product.specification.weight }}</p>
        <p><strong>battery:</strong> {{ product.specification && product.specification.battery }}</p>
        <p><strong>colors:</strong> {{ colors }}</p>
      </div>

      <h2>Category:</h2>
      <p>
        <DynamicElement :model-value="product.category" @update:model-value="updateField('category', $event)" />
      </p>

      <h2>Price:</h2>
      <p>
        <DynamicElement
          type="number"
          :model-value="product.price"
          @update:model-value="updateField('price', $event)"
        />
        $
      </p>
    </div>
  </div>
</template>

<script>
import AppRating from './AppRating.vue'
import DynamicElement from './DynamicElement.vue'

export default {
  name: 'ProductTileBigAdmin',
  components: { AppRating, DynamicElement },
  props: {
    modelValue: {
      type: Object,
      required: true
    }
  },
  emits: ['update:modelValue'],
  computed: {
    product() {
      return this.modelValue || {}
    },
    imageUrl() {
      if (!this.product.image) return ''
      try {
        return new URL(`../assets/${this.product.image}`, import.meta.url).href
      } catch (error) {
        return ''
      }
    },
    colors() {
      const colors = this.product.specification && this.product.specification.colors
      return Array.isArray(colors) ? colors.join(', ') : ''
    }
  },
  methods: {
    updateField(field, value) {
      this.$emit('update:modelValue', {
        ...this.product,
        [field]: value
      })
    }
  }
}
</script>

<style scoped>
.product-main {
  display: flex;
  gap: 20px;
  background: #f1f1f1;
  padding: 12px;
}

.left,
.right {
  width: 50%;
}

.left img,
.no-image {
  width: 100%;
  height: 420px;
  object-fit: contain;
  background: #fff;
}

.no-image {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
}

.right {
  padding: 10px;
}

.right h1 {
  margin-bottom: 8px;
}

.right h2 {
  margin-top: 12px;
}

.field-label {
  margin: 12px 0 6px;
  font-weight: 700;
}

.desc {
  width: 100%;
}

.rating-row {
  margin: 6px 0 12px 0;
}
</style>
