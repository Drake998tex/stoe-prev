<template>
    <div :style="contStyle" class="promo">
        <h3>{{ this.promotion.header }}</h3>
        <h2>{{ this.promotion.description }}</h2>
    </div>
</template>


<script>

export default {
    name: "PromotionTile",
    props: { promotion: Object },
    computed: {
        contStyle() {
            const { image } = this.promotion;
            let imageUrl;

            try {
                imageUrl = `/src/assets/${image}`;
            } catch (e) {
                console.log(e);
            }

            return {
                background: `url(${imageUrl})`,
            };
        },
    },
};
</script>

<style>
.promo {
    text-align: center;
    color: white;
    height: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-size: cover;
    background-position: center;
}
</style>