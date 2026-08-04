<script setup>
    defineProps(['carrinho'])
    import { state } from './GlobalStore.vue'
</script>

<template>
    <span>
        <img src="../assets/img/carrinho.png" alt="Carrinho de compras" width="16"/>
        <p>{{ state.carrinho.length }}</p>
    </span>
</template>

<style scoped>
    span {
        display: flex;
        justify-content: space-between;
        min-width: 30px;
        background-color: #fee440;
        margin: 5px;
        padding: 5px 30px;
        border-radius: 150px;
    }

    span > p {
        text-align: center;
        background-color: white;
        min-width: 20px;
        margin-left: 15px;
        border-radius: 150px;
    }
</style>