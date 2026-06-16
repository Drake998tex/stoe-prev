<template>
    <div id="head">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/search">Search</RouterLink>
        <RouterLink to="/not-found">Not found</RouterLink>

        <div class="spacer"></div>

        <RouterLink to="/login" v-show="!user" class="btn">Login</RouterLink>
        <RouterLink to="/register" v-show="!user" class="btn">Register</RouterLink>

        <span v-show="user">{{ user && user.email }}</span>
        <RouterLink v-if="user && user.role === 'admin'" to="/admin" class="btn">Admin</RouterLink>
        <button v-show="user" @click="logout" class="btn">Logout</button>

        <button @click="toggleSidebar" class="btn">{{ cartCount }} items</button>

        <div v-if="isVisible" class="sidebar">
            <div class="cart-item" v-for="item in cartList" :key="item.id">
                <img :src="getImage(item)" alt="" />
                <RouterLink :to="`/product/${item.id}`">{{ item.name }}</RouterLink>
                <RouterLink :to="`/product/${item.id}`">{{ item.price }}$</RouterLink>
                <button @click="decrease(item)">-</button>
                <span>{{ item.quantity }}</span>
                <button @click="increase(item)">+</button>
                <button @click="remove(item)">Remove</button>
            </div>

            <div class="total">Total sum: {{ cartTotal }}$</div>
            <RouterLink to="/cart" class="checkout" @click="toggleSidebar">Checkout</RouterLink>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            isVisible: false
        }
    },
    computed: {
        user() {
            return this.$store.getters.GET_CURRENT_USER
        },
        cartList() {
            return this.$store.getters.GET_CART_LIST || []
        },
        cartCount() {
            return this.cartList.reduce((sum, item) => sum + (item.quantity || 0), 0)
        },
        cartTotal() {
            return this.cartList.reduce((sum, item) => sum + item.price * item.quantity, 0)
        }
    },
    methods: {
        toggleSidebar() {
            this.isVisible = !this.isVisible
        },
        logout() {
            this.$store.dispatch("LOGOUT_USER")
                .then(() => {
                    this.$router.push("/login")
                })
        },
        getImage(item) {
            return new URL(`../assets/${item.image}`, import.meta.url).href
        },
        increase(item) {
            this.$store.dispatch("UPDATE_CART_PRODUCT", { productId: item.id, quantity: item.quantity + 1 })
        },
        decrease(item) {
            if (item.quantity <= 1) {
                this.remove(item)
                return
            }

            this.$store.dispatch("UPDATE_CART_PRODUCT", { productId: item.id, quantity: item.quantity - 1 })
        },
        remove(item) {
            this.$store.dispatch("DELETE_CART_PRODUCT", item.id)
        }
    },
    created() {
        this.$store.dispatch("FETCH_CART")
    }
}
</script>

<style>
#head {
    background: #111;
    color: white;
    width: 100%;
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 14px;
    position: relative;
}

#head a {
    color: white;
    text-decoration: none;
    font-size: 0.95rem;
}

.spacer {
    flex: 1;
}

.btn {
    background: #000;
    color: #fff;
    border: 1px solid #333;
    border-radius: 6px;
    padding: 8px 14px;
    text-decoration: none;
    cursor: pointer;
    font-size: 0.9rem;
}

.checkout {
    background: #000;
    color: #fff;
    border: 1px solid #333;
}

.sidebar {
    position: absolute;
    top: 60px;
    right: 24px;
    width: min(380px, calc(100vw - 40px));
    background: #111;
    color: white;
    padding: 18px;
    border: 1px solid #333;
    border-radius: 12px;
    z-index: 1000;
    box-sizing: border-box;
    overflow-x: hidden;
}

.cart-item {
    display: grid;
    grid-template-columns: 50px minmax(0, 1fr) 70px 36px 30px 36px auto;
    gap: 10px;
    align-items: center;
    border-bottom: 1px solid #555;
    padding: 12px 0;
}

.cart-item img {
    width: 50px;
    height: 40px;
    object-fit: cover;
}

.cart-item button {
    background: #000;
    color: #fff;
    border: none;
    border-radius: 6px;
    padding: 8px 10px;
    cursor: pointer;
}

.total {
    margin: 20px 0 0;
    text-align: center;
    font-weight: 600;
}

.checkout {
    display: block;
    width: 100%;
    margin: 16px 0 0;
    text-align: center;
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #333;
}
</style>
