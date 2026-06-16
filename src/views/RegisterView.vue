<template>
    <div class="register-wrap">
        <form @submit="onSubmit" v-show="!exists && !registered">
            <h1>Rejestracja</h1>
            <div v-show="error" class="error">{{ error }}</div>
            <input v-model="email" placeholder="Email" />
            <input type="password" v-model="password" placeholder="Hasło" />
            <input type="password" v-model="rpassword" placeholder="Powtórz hasło" />
            <button type="submit" :disabled="disabled">register</button>
        </form>
        <div v-show="exists">
            <h1>Info</h1>
            <p>User już istnieje</p>
            <RouterLink to="/">Promotions</RouterLink>
        </div>
        <div v-show="registered">
            <h1>Dziękujemy!</h1>
            <p>Pomyślnie zarejestrowano</p>
            <RouterLink to="/">Promotions</RouterLink>
        </div>
    </div>
</template>

<script>
import { registerUser } from "@/api";
export default {
    computed: {
        same() {
            return this.password === this.rpassword;
        },
        disabled() {
            return this.email.length < 5;
        },
    },
    data() {
        return {
            error: "",
            email: "",
            password: "",
            rpassword: "",
            exists: false,
            loading: false,
            registered: false,
        };
    },
    methods: {
        onSubmit(e) {
            e.preventDefault();
            this.error = "";
            if (this.email.length < 5) {
                this.error = "email jest za krótki";
                return;
            }
            if (!/\S+@\S+\.\S+/.test(this.email)) {
                this.error = "nieprawidłowy format emaila";
                return;
            }
            if (this.password.length < 10) {
                this.error = "hasło musi mieć minimum 10 znaków";
                return;
            }
            if (!this.same) {
                this.error = "hasła nie są identyczne";
                return;
            }
            this.loading = true;
            registerUser({ email: this.email, password: this.password })
                .then((data) => {
                    if (data.status === "registered") {
                        this.exists = false;
                        this.registered = true;
                    } else if (data.status === "already_exists") {
                        this.exists = true;
                    }
                })
                .catch(() => {
                    this.error = "błąd serwera";
                })
                .finally(() => {
                    this.loading = false;
                });
        }
    },
}
</script>

<style scoped>
.register-wrap {
    display: flex;
    justify-content: center;
    padding-top: 80px;
}
form {
    background: white;
    padding: 40px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 15px;
    width: 300px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}
input {
    padding: 10px;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 15px;
}
button {
    padding: 10px;
    background: #06446d;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 15px;
    cursor: pointer;
}
button:disabled {
    opacity: 0.5;
}
.error {
    color: red;
    border: 2px solid rgb(102, 8, 8);
    padding: 8px;
    border-radius: 4px;
    font-size: 14px;
}
</style>