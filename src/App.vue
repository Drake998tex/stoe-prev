<script>
import AppLoader from './components/AppLoader.vue';
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';

export default {
    components: { Header, Footer, AppLoader },
    beforeCreate() {
        this.$store.dispatch("FETCH_CURRENT_USER");
    },
    computed: {
        promotionLoading() {
            return this.$store.getters.GET_PROMOTION_LOADING ||
                   this.$store.getters.GET_PROMOTIONS_LOADING
        }
    }
}
</script>

<template>
  
  <div>
    <Header></Header>
    <AppLoader v-show="promotionLoading" />
    <RouterView :key="$route.path" />
    <Footer></Footer>

    
   
    
  </div>
  
 
 </template>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
body {
    min-height: 100vh;
}
#app {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}
</style>
