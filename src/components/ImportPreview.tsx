import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { DadosInput } from '@/lib/types';

interface Props {
  dados: DadosInput;
  warnings: string[];
  onConfirm: () => void;
  onCancel: () => void;
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function ImportPreview({ dados, warnings, onConfirm, onCancel }: Props) {
  const tipo = dados.tipo === 'fabricante' ? 'Fabricante' : 'Revendedor';
  const cf = dados.custos_fixos;
  const totalFixos = cf.salarios_encargos + cf.pro_labore + cf.aluguel_estrutura +
    cf.sistemas_ferramentas + cf.marketing_fixo + cf.parcelas_emprestimos + cf.outros_custos_fixos;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">Conferência dos Dados Importados</h2>
        <p className="text-muted-foreground mt-1">Revise os valores antes de calcular.</p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-success" />
          <span className="font-semibold text-card-foreground">Tipo de operação: {tipo}</span>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
          {[
            ['Faturamento mensal', fmt(dados.comerciais.faturamento_mensal_atual)],
            ['Ticket médio', fmt(dados.comerciais.ticket_medio_atual)],
            ['Pedidos/mês', dados.comerciais.pedidos_atuais_mes.toLocaleString('pt-BR')],
            ['Meta de lucro', fmt(dados.comerciais.meta_lucro_mensal_desejado)],
            ['Total custos fixos', fmt(totalFixos)],
          ].map(([label, val]) => (
            <div key={label} className="flex justify-between py-1 border-b border-border/50">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-medium text-card-foreground">{val}</span>
            </div>
          ))}
        </div>
      </div>

      {warnings.length > 0 && (
        <div className="rounded-lg border border-warning/30 bg-warning/5 p-4 space-y-2">
          {warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-warning">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" /> {w}
            </div>
          ))}
        </div>
      )}

      <div className="flex justify-center gap-4">
        <Button variant="outline" onClick={onCancel}>Cancelar</Button>
        <Button onClick={onConfirm}>Confirmar e Calcular</Button>
      </div>
    </div>
  );
}
