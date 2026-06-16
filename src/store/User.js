import { loginUser, logoutUser, getCurrentUser } from '@/api';

const user = {
    state() {
        return {
            userObject: null,
            userLoading: false,
        };
    },
    mutations: {
        SET_CURRENT_USER(state, userObject) {
            state.userObject = userObject;
        },
        SET_CURRENT_USER_LOADING(state, newLoading) {
            state.userLoading = newLoading;
        },
    },
    getters: {
        GET_CURRENT_USER(state) {
            return state.userObject;
        },
        GET_CURRENT_USER_LOADING(state) {
            return state.userLoading;
        },
    },
    actions: {
        LOGIN_USER({ commit, dispatch }, { email, password }) {
            commit("SET_CURRENT_USER_LOADING", true);

            return loginUser({ email, password })
                .then((userObject) => {
                    if (userObject.email) {
                        commit("SET_CURRENT_USER", userObject);
                        dispatch("FETCH_CART");
                    }
                })
                .finally(() => {
                    commit("SET_CURRENT_USER_LOADING", false);
                });
        },

        LOGOUT_USER({ commit, dispatch }) {
            commit("SET_CURRENT_USER", null);
            return logoutUser().then(() => dispatch("FETCH_CART"));
        },

        FETCH_CURRENT_USER({ commit, getters, dispatch }) {
            if (getters.GET_CURRENT_USER) {
                return Promise.resolve();
            } else {
                commit("SET_CURRENT_USER_LOADING", true);

                return getCurrentUser()
                    .then((userObject) => {
                        console.log("biorę usera z serwera", userObject);
                        if (userObject && userObject.email) {
                            commit("SET_CURRENT_USER", userObject);
                            dispatch("FETCH_CART");
                        }
                    })
                    .catch(() => {
                        // ignore if server doesn't expose current user (e.g., dev server)
                    })
                    .finally(() => {
                        commit("SET_CURRENT_USER_LOADING", false);
                    });
            }
        }
    },
};

export default user;