import * as XLSX from 'xlsx';

function createGuiaSheet(wb: XLSX.WorkBook) {
  const data = [
    ['PONTO DE EQUILÍBRIO — GUIA DE PREENCHIMENTO'],
    [''],
    ['Este modelo Excel foi gerado pelo app Ponto de Equilíbrio.'],
    ['Preencha as abas correspondentes ao seu tipo de operação (Fabricante ou Revendedor).'],
    [''],
    ['Instruções:'],
    ['1. Vá para a aba Fabricante_Input OU Revendedor_Input conforme seu caso.'],
    ['2. Preencha todos os campos na coluna "Valor".'],
    ['3. Valores monetários devem ser em Reais (R$), sem símbolos.'],
    ['4. Percentuais devem ser preenchidos como números (ex: 12 para 12%).'],
    ['5. Após preencher, salve o arquivo e faça upload no app.'],
    [''],
    ['Dúvidas? Consulte a aba Checklist_Coleta para verificar o que precisa levantar.'],
  ];
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = [{ wch: 80 }];
  XLSX.utils.book_append_sheet(wb, ws, 'Guia');
}

function createChecklistSheet(wb: XLSX.WorkBook) {
  const data = [
    ['CHECKLIST DE COLETA DE DADOS'],
    [''],
    ['Antes de preencher, levante as seguintes informações:'],
    [''],
    ['INFORMAÇÕES COMERCIAIS'],
    ['☐ Faturamento mensal atual'],
    ['☐ Ticket médio atual'],
    ['☐ Quantidade de pedidos no mês'],
    ['☐ Meta de lucro mensal desejado'],
    [''],
    ['CUSTOS FIXOS MENSAIS'],
    ['☐ Salários e encargos'],
    ['☐ Pró-labore'],
    ['☐ Aluguel e estrutura'],
    ['☐ Sistemas e ferramentas'],
    ['☐ Marketing fixo'],
    ['☐ Parcelas de empréstimos'],
    ['☐ Outros custos fixos'],
    [''],
    ['CUSTOS VARIÁVEIS POR PEDIDO (varia conforme tipo de operação)'],
    ['☐ Veja a aba específica do seu tipo de operação'],
    [''],
    ['SIMULAÇÃO (opcional)'],
    ['☐ Ajuste de preço desejado (%)'],
    ['☐ Redução de custo variável possível (%)'],
    ['☐ Redução de custo fixo possível (%)'],
    ['☐ Aumento de pedidos esperado (%)'],
  ];
  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = [{ wch: 60 }];
  XLSX.utils.book_append_sheet(wb, ws, 'Checklist_Coleta');
}

function createInputSheet(wb: XLSX.WorkBook, tipo: 'fabricante' | 'revendedor') {
  const sheetName = tipo === 'fabricante' ? 'Fabricante_Input' : 'Revendedor_Input';
  const rows: (string | number)[][] = [
    [`DADOS DE ENTRADA — ${tipo.toUpperCase()}`],
    [''],
    ['Campo', 'Valor', 'Unidade', 'Observação'],
    [''],
    ['=== INFORMAÇÕES COMERCIAIS ==='],
    ['faturamento_mensal_atual', '', 'R$', 'Faturamento bruto mensal'],
    ['ticket_medio_atual', '', 'R$', 'Receita média por pedido'],
    ['pedidos_atuais_mes', '', 'un', 'Quantidade de pedidos no mês'],
    ['meta_lucro_mensal_desejado', '', 'R$', 'Lucro líquido desejado por mês'],
    [''],
    ['=== CUSTOS FIXOS MENSAIS ==='],
    ['salarios_encargos', '', 'R$', ''],
    ['pro_labore', '', 'R$', ''],
    ['aluguel_estrutura', '', 'R$', ''],
    ['sistemas_ferramentas', '', 'R$', ''],
    ['marketing_fixo', '', 'R$', ''],
    ['parcelas_emprestimos', '', 'R$', ''],
    ['outros_custos_fixos', '', 'R$', ''],
    [''],
    ['=== CUSTOS VARIÁVEIS POR PEDIDO ==='],
  ];

  if (tipo === 'fabricante') {
    rows.push(
      ['materia_prima_por_pedido', '', 'R$', 'Custo de matéria-prima por unidade'],
      ['mao_obra_producao_por_pedido', '', 'R$', 'Mão de obra de produção por pedido'],
      ['perdas_refugo_por_pedido', '', 'R$', 'Provisão de perdas e refugo'],
      ['embalagem_por_pedido', '', 'R$', ''],
      ['frete_subsidiado_por_pedido', '', 'R$', ''],
      ['comissao_marketplace_percentual', '', '%', 'Percentual sobre a venda'],
      ['antecipacao_recebiveis_percentual', '', '%', ''],
      ['impostos_sobre_venda_percentual', '', '%', ''],
      ['ads_midia_por_pedido', '', 'R$', 'Investimento em anúncios por pedido'],
      ['devolucao_avaria_provisao', '', 'R$', 'Provisão para devoluções e avarias'],
      ['outros_variaveis_por_pedido', '', 'R$', ''],
    );
  } else {
    rows.push(
      ['cmv_compra_mercadoria', '', 'R$', 'Custo da mercadoria vendida por pedido'],
      ['embalagem_por_pedido', '', 'R$', ''],
      ['frete_subsidiado_por_pedido', '', 'R$', ''],
      ['comissao_marketplace_percentual', '', '%', 'Percentual sobre a venda'],
      ['antecipacao_recebiveis_percentual', '', '%', ''],
      ['impostos_sobre_venda_percentual', '', '%', ''],
      ['ads_midia_por_pedido', '', 'R$', 'Investimento em anúncios por pedido'],
      ['devolucao_avaria_provisao', '', 'R$', 'Provisão para devoluções e avarias'],
      ['outros_variaveis_por_pedido', '', 'R$', ''],
    );
  }

  rows.push(
    [''],
    ['=== SIMULAÇÃO (preencha se quiser simular cenários) ==='],
    ['ajuste_preco_percentual', 0, '%', 'Ex: 10 para aumento de 10%'],
    ['reducao_custo_variavel_percentual', 0, '%', 'Ex: 5 para redução de 5%'],
    ['reducao_custo_fixo_percentual', 0, '%', ''],
    ['aumento_pedidos_percentual', 0, '%', 'Ex: 20 para 20% mais pedidos'],
  );

  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = [{ wch: 40 }, { wch: 15 }, { wch: 10 }, { wch: 40 }];
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
}

export function downloadTemplate(tipo: 'fabricante' | 'revendedor' | 'unificado') {
  const wb = XLSX.utils.book_new();
  createGuiaSheet(wb);
  createChecklistSheet(wb);

  if (tipo === 'unificado' || tipo === 'fabricante') createInputSheet(wb, 'fabricante');
  if (tipo === 'unificado' || tipo === 'revendedor') createInputSheet(wb, 'revendedor');

  const filename = tipo === 'unificado'
    ? 'Ponto_Equilibrio_Modelo_Unificado.xlsx'
    : `Ponto_Equilibrio_Modelo_${tipo === 'fabricante' ? 'Fabricante' : 'Revendedor'}.xlsx`;

  XLSX.writeFile(wb, filename);
}
