import { getCart, postCartProduct, deleteCartProduct, updateCartProduct } from "@/api"

const cart = {

    //state
    state() {
        return {
            cartList: [],
            cartLoading: false,
            cartError: null

        }
    },

    //mutations czyli setters
    mutations: {
        SET_CART_LIST(state, newCart) {
            state.cartList = newCart
        },
        SET_CART_LOADING(state, newLoading) {
            state.cartLoading = newLoading
        },
        SET_CART_ERROR(state, newError) {
            state.cartError = newError
        }
    },

    //getters
    getters: {
        GET_CART_LIST(state) {
            return state.cartList
        },
        GET_CART_LOADING(state) {
            return state.cartLoading
        },
        GET_CART_ERROR(state) {
            return state.cartError
        },


    },

    // tu zapytania do serwera z pomocą naszego api
    actions: {

        FETCH_CART({ commit }) {
            commit("SET_CART_LOADING", true)
            commit("SET_CART_ERROR", null)
            return getCart()
                .then(data => {
                    const list = data && data.products ? data.products : data
                    commit("SET_CART_LIST", list)
                })
                .catch(() => {
                    commit("SET_CART_ERROR", "server error!!!")
                })
                .finally(() => {
                    commit("SET_CART_LOADING", false)
                })
        },

        ADD_CART_PRODUCT({ commit }, productObject) {
            commit("SET_CART_LOADING", true)
            commit("SET_CART_ERROR", null)
            return postCartProduct(productObject)
                .then(response => {
                    const list = response && response.products ? response.products : []
                    commit("SET_CART_LIST", list)
                })
                .catch(error => {
                    commit("SET_CART_ERROR", "server error!!!")
                    throw error
                })
                .finally(() => {
                    commit("SET_CART_LOADING", false)
                })
        },

        UPDATE_CART_PRODUCT({ commit }, { productId, quantity }) {
            commit("SET_CART_LOADING", true)
            commit("SET_CART_ERROR", null)
            return updateCartProduct(productId, quantity)
                .then(response => {
                    const list = response && response.products ? response.products : []
                    commit("SET_CART_LIST", list)
                })
                .catch(error => {
                    commit("SET_CART_ERROR", "server error!!!")
                    throw error
                })
                .finally(() => {
                    commit("SET_CART_LOADING", false)
                })
        },

        DELETE_CART_PRODUCT({ commit }, productId) {
            commit("SET_CART_LOADING", true)
            commit("SET_CART_ERROR", null)
            return deleteCartProduct(productId)
                .then(response => {
                    const list = response && response.products ? response.products : []
                    commit("SET_CART_LIST", list)
                })
                .catch(error => {
                    commit("SET_CART_ERROR", "server error!!!")
                    throw error
                })
                .finally(() => {
                    commit("SET_CART_LOADING", false)
                })
        }
    }
}

export default cart
