import * as XLSX from 'xlsx';
import type { DadosFabricante, DadosRevendedor, OperationType } from './types';
import { getDefaultFabricante, getDefaultRevendedor } from './defaults';

interface ParseResult {
  success: boolean;
  data?: DadosFabricante | DadosRevendedor;
  errors: string[];
  warnings: string[];
}

function findValueByLabel(sheet: XLSX.WorkSheet, label: string): number {
  const range = XLSX.utils.decode_range(sheet['!ref'] || 'A1');
  for (let r = range.s.r; r <= range.e.r; r++) {
    const cellA = sheet[XLSX.utils.encode_cell({ r, c: 0 })];
    if (cellA && String(cellA.v).trim().toLowerCase() === label.toLowerCase()) {
      const cellB = sheet[XLSX.utils.encode_cell({ r, c: 1 })];
      if (cellB && cellB.v !== undefined && cellB.v !== '') {
        const val = Number(cellB.v);
        return isNaN(val) ? 0 : val;
      }
      return 0;
    }
  }
  return 0;
}

export function parseExcel(buffer: ArrayBuffer): ParseResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  let wb: XLSX.WorkBook;
  try {
    wb = XLSX.read(buffer, { type: 'array' });
  } catch {
    return { success: false, errors: ['Não foi possível ler o arquivo. Verifique se é um .xlsx válido.'], warnings };
  }

  const sheetNames = wb.SheetNames.map(s => s.toLowerCase());
  const hasFabricante = sheetNames.some(s => s.includes('fabricante'));
  const hasRevendedor = sheetNames.some(s => s.includes('revendedor'));

  if (!hasFabricante && !hasRevendedor) {
    return { success: false, errors: ['Nenhuma aba "Fabricante_Input" ou "Revendedor_Input" encontrada no arquivo.'], warnings };
  }

  // Detect type
  let tipo: OperationType;
  let sheetName: string;
  if (hasFabricante && !hasRevendedor) {
    tipo = 'fabricante';
    sheetName = wb.SheetNames.find(s => s.toLowerCase().includes('fabricante'))!;
  } else if (hasRevendedor && !hasFabricante) {
    tipo = 'revendedor';
    sheetName = wb.SheetNames.find(s => s.toLowerCase().includes('revendedor'))!;
  } else {
    // Both present — try fabricante first, check if it has data
    const fabSheet = wb.SheetNames.find(s => s.toLowerCase().includes('fabricante'))!;
    const revSheet = wb.SheetNames.find(s => s.toLowerCase().includes('revendedor'))!;
    const fabVal = findValueByLabel(wb.Sheets[fabSheet], 'faturamento_mensal_atual');
    const revVal = findValueByLabel(wb.Sheets[revSheet], 'faturamento_mensal_atual');
    if (fabVal > 0 && revVal <= 0) { tipo = 'fabricante'; sheetName = fabSheet; }
    else if (revVal > 0 && fabVal <= 0) { tipo = 'revendedor'; sheetName = revSheet; }
    else { tipo = 'fabricante'; sheetName = fabSheet; warnings.push('Ambas as abas possuem dados. Usando Fabricante_Input.'); }
  }

  const ws = wb.Sheets[sheetName];
  const val = (label: string) => findValueByLabel(ws, label);

  const comerciais = {
    faturamento_mensal_atual: val('faturamento_mensal_atual'),
    ticket_medio_atual: val('ticket_medio_atual'),
    pedidos_atuais_mes: val('pedidos_atuais_mes'),
    meta_lucro_mensal_desejado: val('meta_lucro_mensal_desejado'),
  };

  if (comerciais.faturamento_mensal_atual <= 0) errors.push('Faturamento mensal atual está vazio ou zerado.');
  if (comerciais.ticket_medio_atual <= 0 && comerciais.pedidos_atuais_mes > 0 && comerciais.faturamento_mensal_atual > 0) {
    comerciais.ticket_medio_atual = comerciais.faturamento_mensal_atual / comerciais.pedidos_atuais_mes;
    warnings.push('Ticket médio calculado automaticamente a partir do faturamento e pedidos.');
  }
  if (comerciais.pedidos_atuais_mes <= 0 && comerciais.ticket_medio_atual > 0 && comerciais.faturamento_mensal_atual > 0) {
    comerciais.pedidos_atuais_mes = Math.round(comerciais.faturamento_mensal_atual / comerciais.ticket_medio_atual);
    warnings.push('Pedidos calculados automaticamente a partir do faturamento e ticket médio.');
  }

  const custos_fixos = {
    salarios_encargos: val('salarios_encargos'),
    pro_labore: val('pro_labore'),
    aluguel_estrutura: val('aluguel_estrutura'),
    sistemas_ferramentas: val('sistemas_ferramentas'),
    marketing_fixo: val('marketing_fixo'),
    parcelas_emprestimos: val('parcelas_emprestimos'),
    outros_custos_fixos: val('outros_custos_fixos'),
  };

  const simulacao = {
    ajuste_preco_percentual: val('ajuste_preco_percentual'),
    reducao_custo_variavel_percentual: val('reducao_custo_variavel_percentual'),
    reducao_custo_fixo_percentual: val('reducao_custo_fixo_percentual'),
    aumento_pedidos_percentual: val('aumento_pedidos_percentual'),
  };

  if (errors.length > 0) return { success: false, errors, warnings };

  if (tipo === 'fabricante') {
    const data: DadosFabricante = {
      tipo: 'fabricante', comerciais, custos_fixos, simulacao,
      custos_variaveis: {
        materia_prima_por_pedido: val('materia_prima_por_pedido'),
        mao_obra_producao_por_pedido: val('mao_obra_producao_por_pedido'),
        perdas_refugo_por_pedido: val('perdas_refugo_por_pedido'),
        embalagem_por_pedido: val('embalagem_por_pedido'),
        frete_subsidiado_por_pedido: val('frete_subsidiado_por_pedido'),
        comissao_marketplace_percentual: val('comissao_marketplace_percentual'),
        antecipacao_recebiveis_percentual: val('antecipacao_recebiveis_percentual'),
        impostos_sobre_venda_percentual: val('impostos_sobre_venda_percentual'),
        ads_midia_por_pedido: val('ads_midia_por_pedido'),
        devolucao_avaria_provisao: val('devolucao_avaria_provisao'),
        outros_variaveis_por_pedido: val('outros_variaveis_por_pedido'),
      },
    };
    return { success: true, data, errors: [], warnings };
  } else {
    const data: DadosRevendedor = {
      tipo: 'revendedor', comerciais, custos_fixos, simulacao,
      custos_variaveis: {
        cmv_compra_mercadoria: val('cmv_compra_mercadoria'),
        embalagem_por_pedido: val('embalagem_por_pedido'),
        frete_subsidiado_por_pedido: val('frete_subsidiado_por_pedido'),
        comissao_marketplace_percentual: val('comissao_marketplace_percentual'),
        antecipacao_recebiveis_percentual: val('antecipacao_recebiveis_percentual'),
        impostos_sobre_venda_percentual: val('impostos_sobre_venda_percentual'),
        ads_midia_por_pedido: val('ads_midia_por_pedido'),
        devolucao_avaria_provisao: val('devolucao_avaria_provisao'),
        outros_variaveis_por_pedido: val('outros_variaveis_por_pedido'),
      },
    };
    return { success: true, data, errors: [], warnings };
  }
}
