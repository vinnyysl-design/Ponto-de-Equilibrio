export type OperationType = 'fabricante' | 'revendedor';
export type StatusOperacao = 'LUCRO' | 'PREJUIZO' | 'EMPATE';

export interface InformacoesComerciais {
  faturamento_mensal_atual: number;
  ticket_medio_atual: number;
  pedidos_atuais_mes: number;
  meta_lucro_mensal_desejado: number;
}

export interface CustosFixos {
  salarios_encargos: number;
  pro_labore: number;
  aluguel_estrutura: number;
  sistemas_ferramentas: number;
  marketing_fixo: number;
  parcelas_emprestimos: number;
  outros_custos_fixos: number;
}

export interface CustosVariaveisFabricante {
  materia_prima_por_pedido: number;
  mao_obra_producao_por_pedido: number;
  perdas_refugo_por_pedido: number;
  embalagem_por_pedido: number;
  frete_subsidiado_por_pedido: number;
  comissao_marketplace_percentual: number;
  antecipacao_recebiveis_percentual: number;
  impostos_sobre_venda_percentual: number;
  ads_midia_por_pedido: number;
  devolucao_avaria_provisao: number;
  outros_variaveis_por_pedido: number;
}

export interface CustosVariaveisRevendedor {
  cmv_compra_mercadoria: number;
  embalagem_por_pedido: number;
  frete_subsidiado_por_pedido: number;
  comissao_marketplace_percentual: number;
  antecipacao_recebiveis_percentual: number;
  impostos_sobre_venda_percentual: number;
  ads_midia_por_pedido: number;
  devolucao_avaria_provisao: number;
  outros_variaveis_por_pedido: number;
}

export interface Simulacao {
  ajuste_preco_percentual: number;
  reducao_custo_variavel_percentual: number;
  reducao_custo_fixo_percentual: number;
  aumento_pedidos_percentual: number;
}

export interface DadosFabricante {
  tipo: 'fabricante';
  comerciais: InformacoesComerciais;
  custos_fixos: CustosFixos;
  custos_variaveis: CustosVariaveisFabricante;
  simulacao: Simulacao;
}

export interface DadosRevendedor {
  tipo: 'revendedor';
  comerciais: InformacoesComerciais;
  custos_fixos: CustosFixos;
  custos_variaveis: CustosVariaveisRevendedor;
  simulacao: Simulacao;
}

export type DadosInput = DadosFabricante | DadosRevendedor;

export interface ResultadoCalculo {
  // Base
  ticket_medio: number;
  total_custos_fixos: number;
  custos_variaveis_fixos_por_pedido: number;
  custos_variaveis_percentuais: number;
  custo_percentual_em_reais_por_pedido: number;
  custo_variavel_total_por_pedido: number;
  margem_contribuicao_por_pedido: number;
  margem_contribuicao_percentual: number;
  ponto_equilibrio_pedidos: number | null;
  ponto_equilibrio_faturamento: number | null;
  lucro_atual_estimado: number;
  status_atual: StatusOperacao;
  pedidos_para_atingir_meta: number | null;
  faturamento_para_atingir_meta: number | null;
  // Simulação
  preco_simulado_por_pedido: number;
  custos_fixos_simulados: number;
  custo_variavel_total_simulado: number;
  margem_contribuicao_simulada_por_pedido: number;
  margem_contribuicao_simulada_percentual: number;
  pedidos_simulados: number;
  lucro_simulado: number;
  ponto_equilibrio_simulado: number | null;
  status_simulado: StatusOperacao;
  // Alertas
  alertas: string[];
}

export interface AppState {
  step: 'landing' | 'select-type' | 'input' | 'results';
  operationType: OperationType | null;
  inputMethod: 'form' | 'upload' | null;
  dados: DadosInput | null;
  resultado: ResultadoCalculo | null;
}
