import { createStore } from 'vuex'

import promotions from './promotions'
import promotion from './promotion'
import products from './products'
import categories from './categories'
import cart from './cart'
import product from './product'
import similar from './similarProducts'
import user from './User'

const modules = {
    promotions,
    promotion,
    products,
    product,
    similar,
    categories,
    cart,
    user  
}

export default createStore({
    modules,
})
