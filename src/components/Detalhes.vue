<script setup>
import { computed } from 'vue';

const props = defineProps({
  produto: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['add-product']);

const desconto = computed(() => props.produto.desconto * 100);
const precoFinal = computed(() => props.produto.preco * (1 - props.produto.desconto));

function adicionarProduto() {
  emit('add-product', props.produto);
}
</script>

<template>
  <section>
    <h4>{{ props.produto.nome }}</h4>
    <p>R$ {{ props.produto.preco.toFixed(2) }}</p>
    <p>R$ {{ precoFinal.toFixed(2) }} ({{ desconto }}%)</p>
    <button @click="adicionarProduto">Adicionar</button>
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
  cursor: pointer;
}
</style>