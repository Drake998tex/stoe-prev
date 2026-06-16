<template>
  <span class="dynamic-element" @click="startEdit">
    <template v-if="!editing">
      {{ displayValue }}
    </template>

    <template v-else-if="textarea">
      <textarea
        v-model="componentInternalValue"
        ref="editableInput"
        rows="4"
        @keydown.enter.prevent="finishEdit"
        @blur="finishEdit"
      ></textarea>
    </template>

    <template v-else>
      <input
        v-model="componentInternalValue"
        ref="editableInput"
        :type="type"
        @keydown.enter="finishEdit"
        @blur="finishEdit"
      />
    </template>
  </span>
</template>

<script>
export default {
  name: 'DynamicElement',
  props: {
    modelValue: {
      type: [String, Number],
      default: ''
    },
    type: {
      type: String,
      default: 'text'
    },
    textarea: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      editing: false,
      componentInternalValue: this.modelValue
    }
  },
  computed: {
    displayValue() {
      return this.modelValue === '' || this.modelValue === null || this.modelValue === undefined
        ? 'Kliknij, aby edytowac'
        : this.modelValue
    }
  },
  watch: {
    modelValue(newValue) {
      if (!this.editing) {
        this.componentInternalValue = newValue
      }
    }
  },
  methods: {
    startEdit() {
      if (this.editing) return

      this.editing = true
      this.componentInternalValue = this.modelValue

      this.$nextTick(() => {
        if (this.$refs.editableInput) {
          this.$refs.editableInput.focus()
        }
      })
    },
    finishEdit() {
      if (!this.editing) return

      this.editing = false
      const value = this.type === 'number'
        ? Number(this.componentInternalValue)
        : this.componentInternalValue

      this.$emit('update:modelValue', value)
    }
  }
}
</script>

<style scoped>
.dynamic-element {
  cursor: pointer;
  display: inline-block;
  min-width: 60px;
}

.dynamic-element input,
.dynamic-element textarea {
  width: 100%;
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 8px;
  font: inherit;
}
</style>
