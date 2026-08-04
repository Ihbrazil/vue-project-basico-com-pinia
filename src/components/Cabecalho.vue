<script setup>
    import Perfil from './Perfil.vue'
    import Menu from './Menu.vue'
</script>

<template>
  <header>
    <h1>Gerenciamento de Estado</h1>
    <section>
        <Menu />
        <Perfil />
    </section>
  </header>
</template>

<style scoped>
    header {
        border-bottom: 1px solid lightgray;
        margin-bottom: 10px;
    }

    section {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
    }
</style>