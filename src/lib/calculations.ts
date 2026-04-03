import type { DadosInput, ResultadoCalculo, StatusOperacao, CustosFixos } from './types';

function sumCustosFixos(cf: CustosFixos): number {
  return cf.salarios_encargos + cf.pro_labore + cf.aluguel_estrutura +
    cf.sistemas_ferramentas + cf.marketing_fixo + cf.parcelas_emprestimos + cf.outros_custos_fixos;
}

function getCustosVariaveisFixosPorPedido(dados: DadosInput): number {
  if (dados.tipo === 'fabricante') {
    const cv = dados.custos_variaveis;
    return cv.materia_prima_por_pedido + cv.mao_obra_producao_por_pedido +
      cv.perdas_refugo_por_pedido + cv.embalagem_por_pedido + cv.frete_subsidiado_por_pedido +
      cv.ads_midia_por_pedido + cv.devolucao_avaria_provisao + cv.outros_variaveis_por_pedido;
  } else {
    const cv = dados.custos_variaveis;
    return cv.cmv_compra_mercadoria + cv.embalagem_por_pedido + cv.frete_subsidiado_por_pedido +
      cv.ads_midia_por_pedido + cv.devolucao_avaria_provisao + cv.outros_variaveis_por_pedido;
  }
}

function getCustosVariaveisPercentuais(dados: DadosInput): number {
  const cv = dados.custos_variaveis;
  return (cv.comissao_marketplace_percentual + cv.antecipacao_recebiveis_percentual +
    cv.impostos_sobre_venda_percentual) / 100;
}

function getStatus(lucro: number): StatusOperacao {
  if (lucro > 0.01) return 'LUCRO';
  if (lucro < -0.01) return 'PREJUIZO';
  return 'EMPATE';
}

export function calcular(dados: DadosInput): ResultadoCalculo {
  const alertas: string[] = [];
  const ticket_medio = dados.comerciais.ticket_medio_atual;
  const pedidos = dados.comerciais.pedidos_atuais_mes;

  if (ticket_medio <= 0) alertas.push('Ticket médio está zerado ou inválido.');
  if (pedidos <= 0) alertas.push('Número de pedidos está zerado.');

  const total_custos_fixos = sumCustosFixos(dados.custos_fixos);
  const custos_variaveis_fixos_por_pedido = getCustosVariaveisFixosPorPedido(dados);
  const custos_variaveis_percentuais = getCustosVariaveisPercentuais(dados);
  const custo_percentual_em_reais_por_pedido = ticket_medio * custos_variaveis_percentuais;
  const custo_variavel_total_por_pedido = custos_variaveis_fixos_por_pedido + custo_percentual_em_reais_por_pedido;
  const margem_contribuicao_por_pedido = ticket_medio - custo_variavel_total_por_pedido;
  const margem_contribuicao_percentual = ticket_medio > 0 ? margem_contribuicao_por_pedido / ticket_medio : 0;

  if (margem_contribuicao_por_pedido <= 0) {
    alertas.push('A margem de contribuição é negativa ou zero. A operação não cobre os custos variáveis.');
  }

  const margemPositiva = margem_contribuicao_por_pedido > 0;
  const ponto_equilibrio_pedidos = margemPositiva ? total_custos_fixos / margem_contribuicao_por_pedido : null;
  const ponto_equilibrio_faturamento = ponto_equilibrio_pedidos !== null ? ponto_equilibrio_pedidos * ticket_medio : null;
  const lucro_atual_estimado = pedidos * margem_contribuicao_por_pedido - total_custos_fixos;
  const status_atual = getStatus(lucro_atual_estimado);
  const pedidos_para_atingir_meta = margemPositiva ? (total_custos_fixos + dados.comerciais.meta_lucro_mensal_desejado) / margem_contribuicao_por_pedido : null;
  const faturamento_para_atingir_meta = pedidos_para_atingir_meta !== null ? pedidos_para_atingir_meta * ticket_medio : null;

  // Simulação
  const sim = dados.simulacao;
  const preco_simulado_por_pedido = ticket_medio * (1 + sim.ajuste_preco_percentual / 100);
  const custos_fixos_simulados = total_custos_fixos * (1 - sim.reducao_custo_fixo_percentual / 100);
  const custo_variavel_total_simulado = custo_variavel_total_por_pedido * (1 - sim.reducao_custo_variavel_percentual / 100);
  const margem_contribuicao_simulada_por_pedido = preco_simulado_por_pedido - custo_variavel_total_simulado;
  const margem_contribuicao_simulada_percentual = preco_simulado_por_pedido > 0 ? margem_contribuicao_simulada_por_pedido / preco_simulado_por_pedido : 0;
  const pedidos_simulados = pedidos * (1 + sim.aumento_pedidos_percentual / 100);
  const lucro_simulado = pedidos_simulados * margem_contribuicao_simulada_por_pedido - custos_fixos_simulados;
  const margemSimPositiva = margem_contribuicao_simulada_por_pedido > 0;
  const ponto_equilibrio_simulado = margemSimPositiva ? custos_fixos_simulados / margem_contribuicao_simulada_por_pedido : null;
  const status_simulado = getStatus(lucro_simulado);

  return {
    ticket_medio, total_custos_fixos, custos_variaveis_fixos_por_pedido,
    custos_variaveis_percentuais, custo_percentual_em_reais_por_pedido,
    custo_variavel_total_por_pedido, margem_contribuicao_por_pedido,
    margem_contribuicao_percentual, ponto_equilibrio_pedidos, ponto_equilibrio_faturamento,
    lucro_atual_estimado, status_atual, pedidos_para_atingir_meta, faturamento_para_atingir_meta,
    preco_simulado_por_pedido, custos_fixos_simulados, custo_variavel_total_simulado,
    margem_contribuicao_simulada_por_pedido, margem_contribuicao_simulada_percentual,
    pedidos_simulados, lucro_simulado, ponto_equilibrio_simulado, status_simulado,
    alertas,
  };
}
