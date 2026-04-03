import type { DadosFabricante, DadosRevendedor, InformacoesComerciais, CustosFixos, Simulacao } from './types';

const comerciaisDefault: InformacoesComerciais = {
  faturamento_mensal_atual: 0, ticket_medio_atual: 0, pedidos_atuais_mes: 0, meta_lucro_mensal_desejado: 0,
};

const custosFixosDefault: CustosFixos = {
  salarios_encargos: 0, pro_labore: 0, aluguel_estrutura: 0, sistemas_ferramentas: 0,
  marketing_fixo: 0, parcelas_emprestimos: 0, outros_custos_fixos: 0,
};

const simulacaoDefault: Simulacao = {
  ajuste_preco_percentual: 0, reducao_custo_variavel_percentual: 0,
  reducao_custo_fixo_percentual: 0, aumento_pedidos_percentual: 0,
};

export function getDefaultFabricante(): DadosFabricante {
  return {
    tipo: 'fabricante', comerciais: { ...comerciaisDefault }, custos_fixos: { ...custosFixosDefault },
    custos_variaveis: {
      materia_prima_por_pedido: 0, mao_obra_producao_por_pedido: 0, perdas_refugo_por_pedido: 0,
      embalagem_por_pedido: 0, frete_subsidiado_por_pedido: 0, comissao_marketplace_percentual: 0,
      antecipacao_recebiveis_percentual: 0, impostos_sobre_venda_percentual: 0, ads_midia_por_pedido: 0,
      devolucao_avaria_provisao: 0, outros_variaveis_por_pedido: 0,
    },
    simulacao: { ...simulacaoDefault },
  };
}

export function getDefaultRevendedor(): DadosRevendedor {
  return {
    tipo: 'revendedor', comerciais: { ...comerciaisDefault }, custos_fixos: { ...custosFixosDefault },
    custos_variaveis: {
      cmv_compra_mercadoria: 0, embalagem_por_pedido: 0, frete_subsidiado_por_pedido: 0,
      comissao_marketplace_percentual: 0, antecipacao_recebiveis_percentual: 0,
      impostos_sobre_venda_percentual: 0, ads_midia_por_pedido: 0, devolucao_avaria_provisao: 0,
      outros_variaveis_por_pedido: 0,
    },
    simulacao: { ...simulacaoDefault },
  };
}
