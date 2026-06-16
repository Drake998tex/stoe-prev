import axios from "axios"

const API_URL = 'http://localhost:3000'

const get = (url, params = {}) => new Promise((resolve, reject) => {
    axios.get(url, { params, withCredentials: true })
        .then(response => {
            resolve(response.data)
        })
        .catch(error => {
            reject(error)
        })
})

const post = (url, object = {}) => new Promise((resolve, reject) => {
    axios.post(url, object, { withCredentials: true })
        .then(response => {
            resolve(response.data)
        })
        .catch(error => {
            reject(error)
        })
})

const getPromotions = () => get(`${API_URL}/promotions`)
const getPromotion = (id) => get(`${API_URL}/promotion/${id}`)

const getProducts = (options = {}) => get(`${API_URL}/products`, options)
const getCategories = () => get(`${API_URL}/categories`)
const getProduct = (id) => get(`${API_URL}/product/${id}`)
const getSimilarProducts = (category) => get(`${API_URL}/similar/${category}`)

const registerUser = (userObject) => post(`${API_URL}/createUser`, userObject)
const loginUser = (userObject) => post(`${API_URL}/loginUser`, userObject)
const logoutUser = () => post(`${API_URL}/logoutUser`)
const getCurrentUser = () => get(`${API_URL}/getCurrentUser`)

const getCart = () => get(`${API_URL}/cart`)
const postCartProduct = (productObject) => post(`${API_URL}/postCartProduct`, productObject)
const deleteCartProduct = (productId) => post(`${API_URL}/deleteCartProduct`, { productId })
const updateCartProduct = (productId, quantity) => post(`${API_URL}/updateCartProduct`, { productId, quantity })
const updateProduct = (id, productObject) => post(`${API_URL}/updateProduct/${id}`, productObject)
const deleteProduct = (id) => post(`${API_URL}/deleteProduct/${id}`)

export {
    getPromotions,
    getPromotion,
    getProducts,
    getCategories,
    getProduct,
    getSimilarProducts,
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser,
    getCart,
    postCartProduct,
    deleteCartProduct,
    updateCartProduct,
    updateProduct,
    deleteProduct
}
