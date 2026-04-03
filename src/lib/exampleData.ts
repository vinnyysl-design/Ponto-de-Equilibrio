import type { DadosFabricante, DadosRevendedor } from './types';

export function getExampleFabricante(): DadosFabricante {
  return {
    tipo: 'fabricante',
    comerciais: {
      faturamento_mensal_atual: 120000,
      ticket_medio_atual: 240,
      pedidos_atuais_mes: 500,
      meta_lucro_mensal_desejado: 20000,
    },
    custos_fixos: {
      salarios_encargos: 18000,
      pro_labore: 6000,
      aluguel_estrutura: 4500,
      sistemas_ferramentas: 1200,
      marketing_fixo: 2500,
      parcelas_emprestimos: 1800,
      outros_custos_fixos: 1000,
    },
    custos_variaveis: {
      materia_prima_por_pedido: 62,
      mao_obra_producao_por_pedido: 18,
      perdas_refugo_por_pedido: 6,
      embalagem_por_pedido: 4,
      frete_subsidiado_por_pedido: 9,
      comissao_marketplace_percentual: 16,
      antecipacao_recebiveis_percentual: 2,
      impostos_sobre_venda_percentual: 6,
      ads_midia_por_pedido: 8,
      devolucao_avaria_provisao: 3,
      outros_variaveis_por_pedido: 2,
    },
    simulacao: {
      ajuste_preco_percentual: 5,
      reducao_custo_variavel_percentual: 3,
      reducao_custo_fixo_percentual: 2,
      aumento_pedidos_percentual: 10,
    },
  };
}

export function getExampleRevendedor(): DadosRevendedor {
  return {
    tipo: 'revendedor',
    comerciais: {
      faturamento_mensal_atual: 180000,
      ticket_medio_atual: 300,
      pedidos_atuais_mes: 600,
      meta_lucro_mensal_desejado: 30000,
    },
    custos_fixos: {
      salarios_encargos: 14000,
      pro_labore: 7000,
      aluguel_estrutura: 5000,
      sistemas_ferramentas: 1500,
      marketing_fixo: 3500,
      parcelas_emprestimos: 2200,
      outros_custos_fixos: 1800,
    },
    custos_variaveis: {
      cmv_compra_mercadoria: 155,
      embalagem_por_pedido: 4,
      frete_subsidiado_por_pedido: 12,
      comissao_marketplace_percentual: 16,
      antecipacao_recebiveis_percentual: 2,
      impostos_sobre_venda_percentual: 7,
      ads_midia_por_pedido: 10,
      devolucao_avaria_provisao: 4,
      outros_variaveis_por_pedido: 3,
    },
    simulacao: {
      ajuste_preco_percentual: 4,
      reducao_custo_variavel_percentual: 3,
      reducao_custo_fixo_percentual: 1,
      aumento_pedidos_percentual: 8,
    },
  };
}
