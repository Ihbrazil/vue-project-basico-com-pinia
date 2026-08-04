<script setup>
import Detalhes from './Detalhes.vue';
import { useCarrinhoStore } from '@/stores/carrinho';

const carrinhoStore = useCarrinhoStore();

function adicionarProduto(produto) {
  carrinhoStore.adicionarProduto(produto);
}
</script>

<template>
  <section class="produtos">
    <h2>Livros</h2>
    <Detalhes
      v-for="produto in carrinhoStore.produtosComDesconto"
      :key="produto.id"
      :produto="produto"
      @add-product="adicionarProduto"
    />
  </section>
</template>

<style scoped>
.produtos {
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>