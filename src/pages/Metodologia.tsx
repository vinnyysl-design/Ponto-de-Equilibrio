import { ArrowLeft, Calculator } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Footer from '@/components/Footer';

interface FormulaBlock {
  title: string;
  formulas: string[];
}

const blocos: FormulaBlock[] = [
  {
    title: '1. Base dos cálculos',
    formulas: [
      'ticket_medio = faturamento_mensal_atual / pedidos_atuais_mes',
      'total_custos_fixos = soma de todos os custos fixos mensais',
      'custos_variaveis_fixos_por_pedido = soma dos custos variáveis em valor absoluto por pedido',
      'custos_variaveis_percentuais = soma dos percentuais sobre a venda convertidos para decimal',
      'custo_percentual_em_reais_por_pedido = ticket_medio_atual × custos_variaveis_percentuais',
      'custo_variavel_total_por_pedido = custos_variaveis_fixos_por_pedido + custo_percentual_em_reais_por_pedido',
    ],
  },
  {
    title: '2. Rentabilidade atual',
    formulas: [
      'margem_contribuicao_por_pedido = ticket_medio_atual − custo_variavel_total_por_pedido',
      'margem_contribuicao_percentual = margem_contribuicao_por_pedido / ticket_medio_atual',
      'lucro_atual_estimado = pedidos_atuais_mes × margem_contribuicao_por_pedido − total_custos_fixos',
    ],
  },
  {
    title: '3. Ponto de equilíbrio',
    formulas: [
      'ponto_equilibrio_pedidos = total_custos_fixos / margem_contribuicao_por_pedido',
      'ponto_equilibrio_faturamento = ponto_equilibrio_pedidos × ticket_medio_atual',
    ],
  },
  {
    title: '4. Meta financeira',
    formulas: [
      'pedidos_para_atingir_meta = (total_custos_fixos + meta_lucro_mensal_desejado) / margem_contribuicao_por_pedido',
      'faturamento_para_atingir_meta = pedidos_para_atingir_meta × ticket_medio_atual',
    ],
  },
  {
    title: '5. Simulação',
    formulas: [
      'preco_simulado_por_pedido = ticket_medio_atual × (1 + ajuste_preco_percentual)',
      'custos_fixos_simulados = total_custos_fixos × (1 − reducao_custo_fixo_percentual)',
      'custo_variavel_total_simulado = custo_variavel_total_por_pedido × (1 − reducao_custo_variavel_percentual)',
      'margem_contribuicao_simulada_por_pedido = preco_simulado_por_pedido − custo_variavel_total_simulado',
      'margem_contribuicao_simulada_percentual = margem_contribuicao_simulada_por_pedido / preco_simulado_por_pedido',
      'pedidos_simulados = pedidos_atuais_mes × (1 + aumento_pedidos_percentual)',
      'lucro_simulado = pedidos_simulados × margem_contribuicao_simulada_por_pedido − custos_fixos_simulados',
      'ponto_equilibrio_simulado = custos_fixos_simulados / margem_contribuicao_simulada_por_pedido',
    ],
  },
  {
    title: '6. Regras de segurança',
    formulas: [
      'Se ticket médio for zero ou inválido, exibir alerta.',
      'Se pedidos for zero, permitir preenchimento manual ou alertar inconsistência.',
      'Se margem de contribuição for menor ou igual a zero, informar que a operação não cobre o custo variável.',
      'Nunca quebrar a interface com divisão por zero.',
      'Campos numéricos vazios opcionais devem ser tratados como zero quando aplicável.',
    ],
  },
];

export default function Metodologia() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/')}>
            <ArrowLeft className="h-4 w-4 mr-1" /> Voltar
          </Button>
          <span className="text-sm font-semibold text-foreground">Ponto de Equilíbrio</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Calculator className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Metodologia de Cálculo</h1>
          </div>
          <p className="text-muted-foreground">Todas as fórmulas e regras aplicadas pela ferramenta.</p>
        </div>

        <div className="space-y-6">
          {blocos.map((bloco, idx) => (
            <div key={idx} className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-semibold text-card-foreground mb-4">{bloco.title}</h3>
              <div className="space-y-2">
                {bloco.formulas.map((formula, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-primary font-mono mt-0.5">→</span>
                    <code className="text-muted-foreground font-mono text-xs leading-relaxed break-all">{formula}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
