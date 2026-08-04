<script setup>
    import { state } from './GlobalStore.vue'
    const add = (prod) => state.carrinho.push(prod)
</script>

<template>
    <section>
        <h4>Como Programar sem medo!</h4>
        <button @click="add('Como Programar sem medo!')">Add</button>
    </section>
</template>

<style scoped>
    section {
        border: 1px solid rgb(218, 216, 216);
        margin: 10px;
        padding: 10px;
        border-radius: 10px;
    }
    button {
        background-color: #c6c9c6;
        border: none;
        padding: 5px 10px;
        border-radius: 5px;
    }
</style>