<template>
    <aside>
        <a>Informática</a>
        <a>Livros</a>
        <a>Papelaria</a>
        <a>Suprimentos</a>
    </aside>
</template>

<style scoped>
    aside {
        text-align: right;
        display: flex;
        flex-direction: column;
        border-right: 1px solid lightgray;
        padding-right: 10px;
    }

    aside > a {
        margin: 5px;
        text-decoration: none;
        color: green;
    }
</style>