import { useState, useEffect, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { calcular } from '@/lib/calculations';
import { getDefaultFabricante, getDefaultRevendedor } from '@/lib/defaults';
import type { DadosInput, OperationType, DadosFabricante, DadosRevendedor, ResultadoCalculo } from '@/lib/types';

interface Props {
  operationType: OperationType;
  initialData?: DadosInput;
  onCalculated: (data: DadosInput, resultado: ResultadoCalculo) => void;
}

type FieldDef = { key: string; label: string; unit: string; section: string };

function getFields(tipo: OperationType): FieldDef[] {
  const comerciais: FieldDef[] = [
    { key: 'comerciais.faturamento_mensal_atual', label: 'Faturamento mensal atual', unit: 'R$', section: 'Informações Comerciais' },
    { key: 'comerciais.ticket_medio_atual', label: 'Ticket médio atual', unit: 'R$', section: 'Informações Comerciais' },
    { key: 'comerciais.pedidos_atuais_mes', label: 'Pedidos atuais/mês', unit: 'un', section: 'Informações Comerciais' },
    { key: 'comerciais.meta_lucro_mensal_desejado', label: 'Meta de lucro mensal', unit: 'R$', section: 'Informações Comerciais' },
  ];
  const fixos: FieldDef[] = [
    { key: 'custos_fixos.salarios_encargos', label: 'Salários e encargos', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.pro_labore', label: 'Pró-labore', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.aluguel_estrutura', label: 'Aluguel e estrutura', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.sistemas_ferramentas', label: 'Sistemas e ferramentas', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.marketing_fixo', label: 'Marketing fixo', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.parcelas_emprestimos', label: 'Parcelas de empréstimos', unit: 'R$', section: 'Custos Fixos Mensais' },
    { key: 'custos_fixos.outros_custos_fixos', label: 'Outros custos fixos', unit: 'R$', section: 'Custos Fixos Mensais' },
  ];
  const varFab: FieldDef[] = [
    { key: 'custos_variaveis.materia_prima_por_pedido', label: 'Matéria-prima / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.mao_obra_producao_por_pedido', label: 'Mão de obra produção / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.perdas_refugo_por_pedido', label: 'Perdas e refugo / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.embalagem_por_pedido', label: 'Embalagem / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.frete_subsidiado_por_pedido', label: 'Frete subsidiado / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.comissao_marketplace_percentual', label: 'Comissão marketplace', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.antecipacao_recebiveis_percentual', label: 'Antecipação recebíveis', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.impostos_sobre_venda_percentual', label: 'Impostos sobre venda', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.ads_midia_por_pedido', label: 'Ads / mídia por pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.devolucao_avaria_provisao', label: 'Devolução / avaria (provisão)', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.outros_variaveis_por_pedido', label: 'Outros variáveis / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
  ];
  const varRev: FieldDef[] = [
    { key: 'custos_variaveis.cmv_compra_mercadoria', label: 'CMV (compra mercadoria) / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.embalagem_por_pedido', label: 'Embalagem / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.frete_subsidiado_por_pedido', label: 'Frete subsidiado / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.comissao_marketplace_percentual', label: 'Comissão marketplace', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.antecipacao_recebiveis_percentual', label: 'Antecipação recebíveis', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.impostos_sobre_venda_percentual', label: 'Impostos sobre venda', unit: '%', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.ads_midia_por_pedido', label: 'Ads / mídia por pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.devolucao_avaria_provisao', label: 'Devolução / avaria (provisão)', unit: 'R$', section: 'Custos Variáveis por Pedido' },
    { key: 'custos_variaveis.outros_variaveis_por_pedido', label: 'Outros variáveis / pedido', unit: 'R$', section: 'Custos Variáveis por Pedido' },
  ];
  const sim: FieldDef[] = [
    { key: 'simulacao.ajuste_preco_percentual', label: 'Ajuste de preço', unit: '%', section: 'Simulação de Cenário' },
    { key: 'simulacao.reducao_custo_variavel_percentual', label: 'Redução custo variável', unit: '%', section: 'Simulação de Cenário' },
    { key: 'simulacao.reducao_custo_fixo_percentual', label: 'Redução custo fixo', unit: '%', section: 'Simulação de Cenário' },
    { key: 'simulacao.aumento_pedidos_percentual', label: 'Aumento de pedidos', unit: '%', section: 'Simulação de Cenário' },
  ];
  return [...comerciais, ...fixos, ...(tipo === 'fabricante' ? varFab : varRev), ...sim];
}

function getNestedValue(obj: any, path: string): number {
  const parts = path.split('.');
  let val = obj;
  for (const p of parts) val = val?.[p];
  return typeof val === 'number' ? val : 0;
}

function setNestedValue(obj: any, path: string, value: number): any {
  const clone = JSON.parse(JSON.stringify(obj));
  const parts = path.split('.');
  let cur = clone;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
  cur[parts[parts.length - 1]] = value;
  return clone;
}

export default function ManualForm({ operationType, initialData, onCalculated }: Props) {
  const [data, setData] = useState<DadosInput>(() => {
    if (initialData && initialData.tipo === operationType) return initialData;
    return operationType === 'fabricante' ? getDefaultFabricante() : getDefaultRevendedor();
  });

  const fields = useMemo(() => getFields(operationType), [operationType]);
  const sections = useMemo(() => {
    const map = new Map<string, FieldDef[]>();
    fields.forEach(f => {
      if (!map.has(f.section)) map.set(f.section, []);
      map.get(f.section)!.push(f);
    });
    return map;
  }, [fields]);

  const resultado = useMemo(() => calcular(data), [data]);

  const handleChange = (key: string, rawValue: string) => {
    const v = rawValue === '' ? 0 : parseFloat(rawValue);
    if (isNaN(v)) return;
    setData(prev => setNestedValue(prev, key, v));
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {Array.from(sections.entries()).map(([section, sFields]) => (
        <div key={section} className="rounded-xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">{section}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {sFields.map(f => (
              <div key={f.key}>
                <Label className="text-sm text-muted-foreground">{f.label} ({f.unit})</Label>
                <Input
                  type="number"
                  step="any"
                  value={getNestedValue(data, f.key) || ''}
                  onChange={e => handleChange(f.key, e.target.value)}
                  placeholder="0"
                  className="mt-1"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="flex justify-center">
        <Button size="lg" onClick={() => onCalculated(data, resultado)} className="px-12">
          Calcular Ponto de Equilíbrio
        </Button>
      </div>
    </div>
  );
}
