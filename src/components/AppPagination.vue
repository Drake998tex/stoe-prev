<template>
    <div class="pagination" v-if="totalPages > 1">
        <RouterLink v-if="currentPage > 1" :to="buildLink(currentPage - 1)">
            Poprzednia
        </RouterLink>

        <span>Strona {{ currentPage }} z {{ totalPages }}</span>

        <RouterLink v-if="currentPage < totalPages" :to="buildLink(currentPage + 1)">
            Następna
        </RouterLink>
    </div>
</template>

<script>
export default {
    name: "AppPagination",
    props: {
        currentPage: {
            type: Number,
            required: true,
        },
        totalItems: {
            type: Number,
            required: true,
        },
        limit: {
            type: Number,
            required: true,
        },
    },
    computed: {
        totalPages() {
            return Math.ceil(this.totalItems / this.limit)
        }
    },
    methods: {
        buildLink(page) {
            return {
                path: this.$route.path,
                query: {
                    ...this.$route.query,
                    _page: page,
                    _limit: this.limit,
                }
            }
        }
    }
}
</script>

<style scoped>
.pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin: 12px 0;
}

.pagination a {
    padding: 4px 10px;
    border: 1px solid #ccc;
    color: #333;
    text-decoration: none;
}
</style>
