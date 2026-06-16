import { getProducts } from "@/api"


const products = {

    //state
    state() {
        return {
            productsList: [],
            productsLoading: false,
            productsError: null,
            totalProducts: 0
        }
    },

    //mutations czyli setters
    mutations: {
        SET_PRODUCTS_LIST(state, newProducts) {
            state.productsList = newProducts
        },
        SET_PRODUCTS_LOADING(state, newLoading) {
            state.productsLoading = newLoading
        },
        SET_PRODUCTS_ERROR(state, newError) {
            state.productsError = newError
        },
        SET_TOTAL_PRODUCTS(state, total) {
            state.totalProducts = total
        }
    },

    //getters
    getters: {
        GET_PRODUCTS_LIST(state) {
            return state.productsList
        },
        GET_PRODUCTS_LOADING(state) {
            return state.productsLoading
        },
        GET_PRODUCTS_ERROR(state) {
            return state.productsError
        },
        GET_TOTAL_PRODUCTS(state) {
            return state.totalProducts
        }

    },

    // tu zapytania do serwera z pomocą naszego api
    actions: {

        FETCH_PRODUCTS({ state, commit }, options = {}) {

            // najpierw ustawiamy stan ładowania na true (czyli dane się ładują, teraz mógłby się pokazywać loader)

            commit("SET_PRODUCTS_LOADING", true)

            // potem wywołujemy funkcję z api, która
            // odbiera dane z serwera (poprzez axios) i ustawia listę promocji w store
            // w razie błędu ustawia error w store (catch)
            // niezależnie od błędu lub jego braku (finally), kończy loading

            return getProducts(options)
                .then(response => {
                    // server returns { data: [...], total: N } or plain array
                    if (response && response.data !== undefined && response.total !== undefined) {
                        commit("SET_PRODUCTS_LIST", response.data)
                        commit("SET_TOTAL_PRODUCTS", response.total)
                    } else if (Array.isArray(response)) {
                        commit("SET_PRODUCTS_LIST", response)
                        commit("SET_TOTAL_PRODUCTS", response.length)
                    } else {
                        commit("SET_PRODUCTS_LIST", response)
                        commit("SET_TOTAL_PRODUCTS", 0)
                    }
                })
                .catch(error => {
                    commit("SET_PRODUCTS_ERROR", "server error!!!")
                })
                .finally(() => {
                    commit("SET_PRODUCTS_LOADING", false)
                })
        }
    }
}







export default products
