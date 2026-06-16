import { getSimilarProducts } from "@/api"

const similar = {
  state() {
    return {
      similarProductsList: [],
      similarProductsLoading: false,
      similarProductsError: null
    }
  },
  mutations: {
    SET_SIMILAR_LIST(state, data) { state.similarProductsList = data },
    SET_SIMILAR_LOADING(state, v) { state.similarProductsLoading = v },
    SET_SIMILAR_ERROR(state, e) { state.similarProductsError = e }
  },
  getters: {
    GET_SIMILAR_LIST(state) { return state.similarProductsList },
    GET_SIMILAR_LOADING(state) { return state.similarProductsLoading }
  },
  actions: {
    FETCH_SIMILAR({ commit }, category) {
      commit('SET_SIMILAR_LOADING', true)
      return getSimilarProducts(category)
        .then(data => commit('SET_SIMILAR_LIST', data))
        .catch(() => commit('SET_SIMILAR_ERROR', 'server error'))
        .finally(() => commit('SET_SIMILAR_LOADING', false))
    }
  }
}

export default similar
