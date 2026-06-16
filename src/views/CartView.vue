<template>
    <div class="cart-page">
        <div v-if="!paymentCompleted">
            <p>Step: {{ step }} / 3</p>

            <section v-if="step === 1">
                <h1>Cart</h1>
                <p>Confirm your product list</p>

                <div v-if="loading">Loading cart...</div>
                <div v-if="!loading && cartList.length === 0">Your cart is empty</div>

                <div v-if="!loading && cartList.length > 0" class="cart-list">
                    <div class="cart-item" v-for="item in cartList" :key="item.id">
                        <div class="product-info">
                            <img :src="getImage(item)" alt="" />
                            <RouterLink :to="`/product/${item.id}`">{{ item.name }}</RouterLink>
                            <strong>(x{{ item.quantity }})</strong>
                        </div>

                        <div class="price-info">
                            <strong>Unit price: {{ item.price }} $</strong>
                            <strong>Total: {{ (item.price * item.quantity).toFixed(2) }} $</strong>
                            <button @click="remove(item)">Remove</button>
                        </div>
                    </div>

                    <div class="cart-total">Total: {{ cartTotal }} $</div>
                </div>
            </section>

            <section v-if="step === 2">
                <h1>Delivery</h1>
                <p>Fill delivery data</p>

                <form class="delivery-form">
                    <input v-model="delivery.name" placeholder="Name" />
                    <input v-model="delivery.street" placeholder="Street" />
                    <input v-model="delivery.city" placeholder="City" />
                    <input v-model="delivery.phone" placeholder="Phone" />
                </form>
            </section>

            <section v-if="step === 3">
                <h1>Payment</h1>
                <p>Choose payment methods</p>
                <button @click="paymentCompleted = true">Outside payment</button>
            </section>

            <div class="cart-actions">
                <button @click="previous" :disabled="step === 1">Back</button>
                <button @click="next" :disabled="step === 3">Next</button>
            </div>
        </div>

        <div v-if="paymentCompleted">
            <h1>Thank you</h1>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            step: 1,
            paymentCompleted: false,
            delivery: {
                name: "",
                street: "",
                city: "",
                phone: "",
            }
        }
    },
    computed: {
        cartList() {
            return this.$store.getters.GET_CART_LIST || []
        },
        loading() {
            return this.$store.getters.GET_CART_LOADING
        },
        cartTotal() {
            return this.cartList.reduce((sum, item) => sum + item.price * item.quantity, 0)
        }
    },
    methods: {
        getImage(item) {
            return new URL(`../assets/${item.image}`, import.meta.url).href
        },
        remove(item) {
            this.$store.dispatch("DELETE_CART_PRODUCT", item.id)
        },
        next() {
            if (this.step < 3) this.step++
        },
        previous() {
            if (this.step > 1) this.step--
        }
    },
    created() {
        this.$store.dispatch("FETCH_CART")
    }
}
</script>

<style scoped>
.cart-page {
    max-width: 840px;
    margin: 32px auto;
    padding: 0 16px;
    color: #111;
    text-align: left;
}

.cart-list {
    margin-top: 22px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.cart-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    padding: 16px;
    border: 1px solid #ddd;
    border-radius: 12px;
    background: #fff;
}

.product-info {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1 1 250px;
    min-width: 0;
}

.price-info {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 8px;
    min-width: 180px;
}

.cart-item img {
    width: 64px;
    height: 48px;
    border-radius: 8px;
    object-fit: cover;
}

.cart-item a {
    font-size: 1rem;
    font-weight: 600;
    color: #000;
    text-decoration: none;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
}

.cart-total {
    margin-top: 16px;
    text-align: right;
    font-size: 1.1rem;
    font-weight: 700;
}

.delivery-form {
    width: 100%;
    max-width: 360px;
    margin: 20px auto;
    display: grid;
    gap: 10px;
}

.delivery-form input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 8px;
}

.cart-actions {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 30px;
}

button {
    background: #000;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 10px 20px;
    cursor: pointer;
}

button:disabled {
    opacity: 0.6;
    cursor: default;
}
</style>
