import { TrendingUp, TrendingDown, Target, DollarSign, ShoppingCart, AlertTriangle, Info, Presentation } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell } from 'recharts';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { gerarDiagnostico } from '@/lib/diagnostics';
import type { ResultadoCalculo, OperationType } from '@/lib/types';
import { useState } from 'react';

interface Props {
  resultado: ResultadoCalculo;
  operationType: OperationType;
  onReset: () => void;
  isExample?: boolean;
}

const fmt = (v: number | null) => v !== null ? v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '—';
const pct = (v: number) => (v * 100).toFixed(1) + '%';
const num = (v: number | null) => v !== null ? Math.ceil(v).toLocaleString('pt-BR') : '—';

const tooltipTexts: Record<string, string> = {
  'Margem / Pedido': 'Quanto sobra de cada pedido para pagar custos fixos e gerar lucro. Quanto maior, melhor a saúde da operação.',
  'Margem Contribuição %': 'Percentual da venda que sobra após os custos variáveis.',
  'PE em Pedidos': 'Quantidade mínima de pedidos necessária para cobrir todos os custos fixos.',
  'PE em Faturamento': 'Faturamento necessário para cobrir todos os custos fixos.',
  'Lucro Atual': 'Resultado operacional estimado do período com base no volume atual de pedidos.',
  'Pedidos p/ Meta': 'Quantidade de pedidos necessária para cobrir custos fixos e atingir o lucro desejado.',
  'Fat. p/ Meta': 'Faturamento necessário para atingir a meta financeira desejada.',
  'Margem Simulada / Pedido': 'Margem por pedido considerando os ajustes do cenário simulado.',
  'PE Simulado (pedidos)': 'Ponto de equilíbrio em pedidos considerando o cenário simulado.',
  'Lucro Simulado': 'Lucro projetado com base nos ajustes simulados de preço, custos e volume.',
  'Variação Lucro': 'Diferença entre o lucro simulado e o lucro atual estimado.',
};

function StatusBadge({ status }: { status: string }) {
  const cls = status === 'LUCRO' ? 'bg-success/10 text-success' : status === 'PREJUIZO' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning';
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>{status}</span>;
}

function MetricCard({ label, value, sub, icon: Icon, status, tooltip }: { label: string; value: string; sub?: string; icon: any; status?: string; tooltip?: string }) {
  const color = status === 'LUCRO' ? 'text-success' : status === 'PREJUIZO' ? 'text-danger' : status === 'EMPATE' ? 'text-warning' : 'text-primary';
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
        <Icon className="h-4 w-4" /> {label}
        {tooltip && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground/60 cursor-help" />
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-xs text-xs">
              {tooltip}
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
    </div>
  );
}

export default function Dashboard({ resultado: r, operationType, onReset, isExample }: Props) {
  const [view, setView] = useState<'resumo' | 'detalhado'>('resumo');
  const [presentationMode, setPresentationMode] = useState(false);
  const diag = gerarDiagnostico(r, operationType);

  const chartData = [
    { name: 'Lucro Atual', value: r.lucro_atual_estimado },
    { name: 'Lucro Simulado', value: r.lucro_simulado },
    { name: 'PE Atual (fat.)', value: r.ponto_equilibrio_faturamento ?? 0 },
    { name: 'PE Simulado (fat.)', value: r.ponto_equilibrio_simulado ? r.ponto_equilibrio_simulado * r.preco_simulado_por_pedido : 0 },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Resultado — {operationType === 'fabricante' ? 'Fabricante' : 'Revendedor'}
            {isExample && <span className="ml-2 text-sm font-normal text-muted-foreground">(exemplo)</span>}
          </h2>
          <div className="flex gap-2 mt-2">
            <StatusBadge status={r.status_atual} />
            {r.alertas.length > 0 && <span className="inline-flex items-center gap-1 text-xs text-warning"><AlertTriangle className="h-3 w-3" /> {r.alertas.length} alerta(s)</span>}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setPresentationMode(!presentationMode)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${presentationMode ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
            <Presentation className="h-4 w-4" /> {presentationMode ? 'Modo Completo' : 'Modo Apresentação'}
          </button>
          {!presentationMode && (
            <>
              <button onClick={() => setView('resumo')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'resumo' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>Resumo</button>
              <button onClick={() => setView('detalhado')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'detalhado' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>Detalhado</button>
            </>
          )}
          <button onClick={onReset} className="px-4 py-2 rounded-lg text-sm font-medium bg-secondary text-secondary-foreground hover:bg-accent transition-colors">
            {isExample ? 'Limpar Exemplo' : 'Nova Análise'}
          </button>
        </div>
      </div>

      {/* Alertas */}
      {!presentationMode && r.alertas.length > 0 && (
        <div className="rounded-lg border border-warning/30 bg-warning/5 p-4 space-y-1">
          {r.alertas.map((a, i) => <p key={i} className="text-sm text-warning flex items-start gap-2"><AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />{a}</p>)}
        </div>
      )}

      {/* Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={DollarSign} label="Margem / Pedido" value={fmt(r.margem_contribuicao_por_pedido)} sub={pct(r.margem_contribuicao_percentual)} status={r.margem_contribuicao_percentual >= 0.15 ? 'LUCRO' : 'PREJUIZO'} tooltip={tooltipTexts['Margem / Pedido']} />
        <MetricCard icon={Target} label="PE em Pedidos" value={num(r.ponto_equilibrio_pedidos)} sub={`Faturamento: ${fmt(r.ponto_equilibrio_faturamento)}`} tooltip={tooltipTexts['PE em Pedidos']} />
        <MetricCard icon={TrendingUp} label="Lucro Atual" value={fmt(r.lucro_atual_estimado)} status={r.status_atual} tooltip={tooltipTexts['Lucro Atual']} />
        <MetricCard icon={ShoppingCart} label="Pedidos p/ Meta" value={num(r.pedidos_para_atingir_meta)} sub={`Faturamento: ${fmt(r.faturamento_para_atingir_meta)}`} tooltip={tooltipTexts['Pedidos p/ Meta']} />
      </div>

      {/* Simulação cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={DollarSign} label="Margem Simulada / Pedido" value={fmt(r.margem_contribuicao_simulada_por_pedido)} sub={pct(r.margem_contribuicao_simulada_percentual)} tooltip={tooltipTexts['Margem Simulada / Pedido']} />
        <MetricCard icon={Target} label="PE Simulado (pedidos)" value={num(r.ponto_equilibrio_simulado)} tooltip={tooltipTexts['PE Simulado (pedidos)']} />
        <MetricCard icon={TrendingUp} label="Lucro Simulado" value={fmt(r.lucro_simulado)} status={r.status_simulado} tooltip={tooltipTexts['Lucro Simulado']} />
        <MetricCard icon={TrendingDown} label="Variação Lucro" value={fmt(r.lucro_simulado - r.lucro_atual_estimado)} status={r.lucro_simulado > r.lucro_atual_estimado ? 'LUCRO' : r.lucro_simulado < r.lucro_atual_estimado ? 'PREJUIZO' : 'EMPATE'} tooltip={tooltipTexts['Variação Lucro']} />
      </div>

      {/* Chart */}
      <div className="rounded-xl border border-border bg-card p-6">
        <h3 className="font-semibold text-card-foreground mb-4">Comparação: Atual vs Simulado</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
              <YAxis tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} tickFormatter={v => `R$ ${(v / 1000).toFixed(0)}k`} />
              <RechartsTooltip formatter={(v: number) => fmt(v)} contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.value >= 0 ? 'hsl(var(--success))' : 'hsl(var(--danger))'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detalhado */}
      {!presentationMode && view === 'detalhado' && (
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h3 className="font-semibold text-card-foreground">Detalhamento Completo</h3>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {[
              ['Ticket Médio', fmt(r.ticket_medio)],
              ['Total Custos Fixos', fmt(r.total_custos_fixos)],
              ['Custos Var. Fixos / Pedido', fmt(r.custos_variaveis_fixos_por_pedido)],
              ['Custos Var. Percentuais', pct(r.custos_variaveis_percentuais)],
              ['Custo % em R$ / Pedido', fmt(r.custo_percentual_em_reais_por_pedido)],
              ['Custo Var. Total / Pedido', fmt(r.custo_variavel_total_por_pedido)],
              ['Preço Simulado / Pedido', fmt(r.preco_simulado_por_pedido)],
              ['Custos Fixos Simulados', fmt(r.custos_fixos_simulados)],
              ['Custo Var. Simulado / Pedido', fmt(r.custo_variavel_total_simulado)],
              ['Pedidos Simulados', num(r.pedidos_simulados)],
            ].map(([label, val]) => (
              <div key={label} className="flex justify-between py-1 border-b border-border/50">
                <span className="text-muted-foreground">{label}</span>
                <span className="font-medium text-card-foreground">{val}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Diagnóstico */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-6">
        <h3 className="text-lg font-semibold text-card-foreground">📋 Diagnóstico Estratégico</h3>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Resumo Executivo</h4>
          <p className="text-sm text-card-foreground leading-relaxed">{diag.resumo}</p>
        </div>
        {!presentationMode && (
          <div>
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Indicadores-Chave</h4>
            <ul className="space-y-1">
              {diag.indicadores.map((ind, i) => <li key={i} className="text-sm text-card-foreground">• {ind}</li>)}
            </ul>
          </div>
        )}
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Recomendações Estratégicas</h4>
          <ul className="space-y-2">
            {diag.recomendacoes.map((rec, i) => (
              <li key={i} className="text-sm text-card-foreground flex items-start gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0">{i + 1}</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Comparação de Cenários</h4>
          <p className="text-sm text-card-foreground leading-relaxed">{diag.comparacao}</p>
        </div>
      </div>
    </div>
  );
}
