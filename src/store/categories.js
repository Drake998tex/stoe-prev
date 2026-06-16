import { getCategories } from "@/api"


const categories = {

    //state
    state() {
        return {
            categoriesList: [],
            categoriesLoading: false,
            categoriesError: null

        }
    },

    //mutations czyli setters
    mutations: {
        SET_CATEGORIES_LIST(state, newCategories) {
            state.categoriesList = newCategories
        },
        SET_CATEGORIES_LOADING(state, newLoading) {
            state.categoriesLoading = newLoading
        },
        SET_CATEGORIES_ERROR(state, newError) {
            state.categoriesError = newError
        }
    },

    //getters
    getters: {
        GET_CATEGORIES_LIST(state) {
            return state.categoriesList
        },
        GET_CATEGORIES_LOADING(state) {
            return state.categoriesLoading
        },
        GET_CATEGORIES_ERROR(state) {
            return state.categoriesError
        }

    },

    // tu zapytania do serwera z pomocą naszego api
    actions: {

        FETCH_CATEGORIES({ commit }) {
            commit("SET_CATEGORIES_LOADING", true)
            getCategories()
                .then(data => {
                    commit("SET_CATEGORIES_LIST", data)
                })
                .catch(() => {
                    commit("SET_CATEGORIES_ERROR", "server error!!!")
                })
                .finally(() => {
                    commit("SET_CATEGORIES_LOADING", false)
                })
        }
    }
}







export default categories