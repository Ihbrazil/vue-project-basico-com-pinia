<script setup>
import { useCarrinhoStore } from '@/stores/carrinho';

const carrinhoStore = useCarrinhoStore();
</script>

<template>
  <section class="carrinho">
    <div class="carrinho__resumo">
      <img src="../assets/img/carrinho.png" alt="Carrinho de compras" width="16" />
      <span>{{ carrinhoStore.count }}</span>
    </div>

    <div v-if="carrinhoStore.itens.length" class="carrinho__lista">
      <p v-for="item in carrinhoStore.itens" :key="item.id">
        {{ item.nome }} × {{ item.quantidade }}
      </p>
      <p class="carrinho__total">Total: R$ {{ carrinhoStore.valorTotal.toFixed(2) }}</p>
    </div>

    <p v-else class="carrinho__vazio">Seu carrinho está vazio.</p>
  </section>
</template>

<style scoped>
.carrinho {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.carrinho__resumo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-width: 30px;
  background-color: #fee440;
  margin: 5px;
  padding: 5px 30px;
  border-radius: 150px;
}

.carrinho__resumo > span {
  text-align: center;
  background-color: white;
  min-width: 20px;
  margin-left: 15px;
  padding: 0 6px;
  border-radius: 150px;
}

.carrinho__lista {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0 5px;
}

.carrinho__total {
  font-weight: 700;
}

.carrinho__vazio {
  margin: 0 5px;
  color: #666;
}
</style>