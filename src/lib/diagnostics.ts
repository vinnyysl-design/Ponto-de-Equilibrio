import type { ResultadoCalculo, OperationType } from './types';

export interface Diagnostico {
  resumo: string;
  indicadores: string[];
  recomendacoes: string[];
  comparacao: string;
}

export function gerarDiagnostico(r: ResultadoCalculo, tipo: OperationType): Diagnostico {
  const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const pct = (v: number) => (v * 100).toFixed(1) + '%';

  // Resumo
  let resumo = '';
  if (r.status_atual === 'LUCRO') {
    resumo = `A operação atual está lucrativa, com resultado estimado de ${fmt(r.lucro_atual_estimado)}/mês. `;
  } else if (r.status_atual === 'PREJUIZO') {
    resumo = `A operação atual está em prejuízo de ${fmt(r.lucro_atual_estimado)}/mês. Ação imediata é necessária. `;
  } else {
    resumo = `A operação está no ponto de equilíbrio — não há lucro nem prejuízo. `;
  }
  resumo += `A margem de contribuição por pedido é de ${fmt(r.margem_contribuicao_por_pedido)} (${pct(r.margem_contribuicao_percentual)}).`;

  // Indicadores
  const indicadores = [
    `Margem de contribuição: ${pct(r.margem_contribuicao_percentual)}`,
    `Lucro atual estimado: ${fmt(r.lucro_atual_estimado)}`,
    r.ponto_equilibrio_pedidos !== null ? `Ponto de equilíbrio: ${Math.ceil(r.ponto_equilibrio_pedidos)} pedidos (${fmt(r.ponto_equilibrio_faturamento!)})` : 'Ponto de equilíbrio: incalculável (margem ≤ 0)',
    `Lucro simulado: ${fmt(r.lucro_simulado)}`,
    `Status atual: ${r.status_atual} | Status simulado: ${r.status_simulado}`,
  ];

  // Recomendações
  const recomendacoes: string[] = [];
  if (r.margem_contribuicao_percentual < 0.15) {
    recomendacoes.push('Margem de contribuição abaixo de 15%. Revise preços, mix de produtos, taxas de marketplace e eficiência operacional.');
  }
  if (r.lucro_atual_estimado < 0) {
    recomendacoes.push('Operação em prejuízo. Priorize corte de custos fixos, revisão da estrutura e ação comercial imediata para aumentar volume.');
  }
  if (tipo === 'fabricante') {
    recomendacoes.push('Como fabricante, avalie perdas e refugo, produtividade da mão de obra e composição do custo de produção para encontrar ganhos de margem.');
  } else {
    recomendacoes.push('Como revendedor, foque na negociação de CMV com fornecedores, giro de estoque e otimização do mix de produtos.');
  }
  if (r.lucro_simulado > r.lucro_atual_estimado) {
    recomendacoes.push('O cenário simulado indica viabilidade de melhoria gradual. Implemente as mudanças de forma escalonada e monitore os resultados.');
  }
  if (r.ponto_equilibrio_pedidos !== null) {
    const pedidosAtuais = r.lucro_atual_estimado; // We need pedidos from outside but we can infer
    // Use a proxy: if status is PREJUIZO, volume is below PE
    if (r.status_atual === 'PREJUIZO') {
      recomendacoes.push('O volume atual está abaixo do necessário para cobrir custos. Aumente pedidos ou reduza custos fixos urgentemente.');
    } else if (r.status_atual === 'LUCRO') {
      recomendacoes.push('O volume já cobre os custos totais. O foco deve ser elevar eficiência e maximizar lucro por pedido.');
    }
  }

  // Comparação
  let comparacao = `Cenário atual: ${r.status_atual} (${fmt(r.lucro_atual_estimado)}). `;
  comparacao += `Cenário simulado: ${r.status_simulado} (${fmt(r.lucro_simulado)}). `;
  const diff = r.lucro_simulado - r.lucro_atual_estimado;
  if (diff > 0) {
    comparacao += `A simulação projeta uma melhoria de ${fmt(diff)} no resultado mensal.`;
  } else if (diff < 0) {
    comparacao += `Atenção: a simulação projeta uma piora de ${fmt(Math.abs(diff))} no resultado.`;
  } else {
    comparacao += 'Não há diferença significativa entre os cenários.';
  }

  return { resumo, indicadores, recomendacoes, comparacao };
}
