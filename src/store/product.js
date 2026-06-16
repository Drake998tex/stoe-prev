import { getProduct } from "@/api"

const product = {
  state() {
    return {
      productObject: {},
      productLoading: false,
      productError: null
    }
  },
  mutations: {
    SET_PRODUCT_OBJECT(state, obj) {
      state.productObject = obj
    },
    SET_PRODUCT_LOADING(state, val) {
      state.productLoading = val
    },
    SET_PRODUCT_ERROR(state, err) {
      state.productError = err
    }
  },
  getters: {
    GET_PRODUCT_OBJECT(state) {
      return state.productObject
    },
    GET_PRODUCT_LOADING(state) {
      return state.productLoading
    }
  },
  actions: {
    FETCH_PRODUCT({ commit }, id) {
      commit('SET_PRODUCT_LOADING', true)
      return getProduct(id)
        .then(data => {
          commit('SET_PRODUCT_OBJECT', data)
        })
        .catch(() => commit('SET_PRODUCT_ERROR', 'server error'))
        .finally(() => commit('SET_PRODUCT_LOADING', false))
    }
  }
}

export default product
