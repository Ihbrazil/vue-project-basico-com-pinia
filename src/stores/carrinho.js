import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';

const STORAGE_KEY = 'pinia-carrinho';

export const useCarrinhoStore = defineStore('carrinho', () => {
  const catalogo = ref([
    {
      id: 1,
      nome: 'Como Programar sem medo!',
      preco: 156.62,
      desconto: 0,
    },
    { id: 2, nome: 'Como Programar hoje!', preco: 556.62, desconto: 0.1 },
    { id: 3, nome: 'Como Programar para ontem!', preco: 756.62, desconto: 0.15 },
    { id: 4, nome: 'Como Programar: o guia definitivo!', preco: 956.62, desconto: 0 },
  ]);

  const itens = ref([]);

  function carregarEstadoSalvo() {
    if (typeof window === 'undefined') {
      return;
    }

    const dadosSalvos = window.localStorage.getItem(STORAGE_KEY);

    if (!dadosSalvos) {
      return;
    }

    try {
      const estado = JSON.parse(dadosSalvos);
      if (Array.isArray(estado)) {
        itens.value = estado;
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }

  function persistirEstado() {
    if (typeof window === 'undefined') {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(itens.value));
  }

  carregarEstadoSalvo();

  watch(itens, () => {
    persistirEstado();
  }, { deep: true });

  const produtosComDesconto = computed(() =>
    catalogo.value.filter((produto) => produto.desconto > 0)
  );

  const count = computed(() =>
    itens.value.reduce((total, item) => total + item.quantidade, 0)
  );

  const valorTotal = computed(() =>
    itens.value.reduce((total, item) => total + item.preco * item.quantidade, 0)
  );

  function adicionarProduto(produto) {
    const itemExistente = itens.value.find((item) => item.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade += 1;
      return;
    }

    itens.value.push({ ...produto, quantidade: 1 });
  }

  function removerProduto(produtoId) {
    itens.value = itens.value.filter((item) => item.id !== produtoId);
  }

  function limparCarrinho() {
    itens.value = [];
  }

  return {
    catalogo,
    itens,
    produtosComDesconto,
    count,
    valorTotal,
    adicionarProduto,
    removerProduto,
    limparCarrinho,
  };
});