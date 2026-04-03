import { ArrowLeft, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Footer from '@/components/Footer';
import { useNavigate } from 'react-router-dom';

const blocos = [
  {
    id: 'objetivo',
    title: '1. Objetivo da ferramenta',
    content: 'Esta ferramenta foi criada para calcular o ponto de equilíbrio da operação, estimar o lucro atual e simular cenários de melhoria com base na estrutura de custos, volume de pedidos, ticket médio e meta financeira do negócio.',
  },
  {
    id: 'interpretacao',
    title: '2. Como o sistema interpreta os dados',
    items: [
      'Custos fixos são somados integralmente no mês.',
      'Custos variáveis por pedido são somados por pedido.',
      'Percentuais sobre venda são convertidos em valor com base no ticket médio.',
      'A margem de contribuição é calculada por pedido.',
      'O ponto de equilíbrio é calculado a partir da margem de contribuição e dos custos fixos.',
      'O cenário simulado ajusta preço, custos e volume para projetar um novo resultado.',
    ],
  },
  {
    id: 'indicadores',
    title: '3. Significado dos indicadores',
    subsections: [
      { title: '3.1 Faturamento mensal atual', text: 'É o valor bruto vendido no período analisado, antes da dedução dos custos e despesas.' },
      { title: '3.2 Ticket médio atual', text: 'É o valor médio faturado por pedido.\nFórmula: Ticket médio = Faturamento mensal atual / Pedidos atuais no mês' },
      { title: '3.3 Pedidos atuais no mês', text: 'É a quantidade total de pedidos realizados no período analisado.' },
      { title: '3.4 Custos fixos mensais', text: 'São os gastos que existem mesmo que a empresa venda pouco ou nada no mês. Exemplos: salários, pró-labore, aluguel, sistemas, marketing fixo, parcelas e estrutura administrativa.' },
      { title: '3.5 Custos variáveis por pedido', text: 'São os custos que aumentam conforme o volume vendido. Exemplos: matéria-prima, CMV, embalagem, frete subsidiado, mídia por pedido, devoluções, perdas e taxas por venda.' },
      { title: '3.6 Margem de contribuição por pedido', text: 'Mostra quanto sobra de cada pedido para pagar os custos fixos e gerar lucro.\nFórmula: Margem de contribuição por pedido = Ticket médio - Custo variável total por pedido' },
      { title: '3.7 Margem de contribuição percentual', text: 'Mostra em percentual quanto da venda sobra após os custos variáveis.\nFórmula: Margem de contribuição % = Margem de contribuição por pedido / Ticket médio' },
      { title: '3.8 Ponto de equilíbrio em pedidos', text: 'É a quantidade mínima de pedidos necessária para cobrir todos os custos fixos.\nFórmula: Ponto de equilíbrio em pedidos = Custos fixos totais / Margem de contribuição por pedido' },
      { title: '3.9 Ponto de equilíbrio em faturamento', text: 'É o faturamento necessário para cobrir todos os custos fixos.\nFórmula: Ponto de equilíbrio em faturamento = Ponto de equilíbrio em pedidos × Ticket médio' },
      { title: '3.10 Lucro atual estimado', text: 'É o resultado operacional estimado do período com base no volume atual.\nFórmula: Lucro atual estimado = Pedidos atuais × Margem de contribuição por pedido - Custos fixos totais' },
      { title: '3.11 Pedidos para atingir a meta', text: 'É a quantidade de pedidos necessária para cobrir os custos fixos e ainda atingir o lucro desejado.\nFórmula: Pedidos para atingir meta = (Custos fixos + Meta de lucro) / Margem de contribuição por pedido' },
      { title: '3.12 Faturamento para atingir a meta', text: 'É o valor de faturamento necessário para atingir a meta financeira desejada.\nFórmula: Faturamento para atingir a meta = Pedidos para atingir meta × Ticket médio' },
      { title: '3.13 Cenário simulado', text: 'É uma projeção baseada em mudanças informadas pelo usuário, como aumento de preço, redução de custo variável, redução de custo fixo e aumento de pedidos. Serve para testar a sensibilidade da operação e entender caminhos de melhoria.' },
    ],
  },
  {
    id: 'resultados',
    title: '4. Como interpretar os resultados',
    items: [
      'Se os pedidos atuais estiverem abaixo do ponto de equilíbrio, a operação ainda não cobre integralmente sua estrutura fixa.',
      'Se os pedidos atuais estiverem acima do ponto de equilíbrio, a operação já cobre seus custos totais e o foco deve ser ampliar a eficiência e o lucro.',
      'Se a margem de contribuição for muito baixa, a operação fica mais vulnerável a oscilações de custo, preço e volume.',
      'Se o lucro atual estimado estiver negativo, a operação está consumindo caixa no cenário atual.',
    ],
  },
  {
    id: 'cuidados',
    title: '5. Cuidados na leitura',
    items: [
      'Os resultados dependem da qualidade dos dados informados.',
      'Valores muito fora da realidade podem distorcer a análise.',
      'A ferramenta ajuda na decisão, mas não substitui análise gerencial completa.',
    ],
  },
];

export default function GuiaInterpretacao() {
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
            <BookOpen className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Guia de Interpretação dos Indicadores</h1>
          </div>
          <p className="text-muted-foreground">Entenda cada métrica, fórmula e resultado apresentado pela ferramenta.</p>
        </div>

        <Accordion type="multiple" defaultValue={['objetivo']} className="space-y-3">
          {blocos.map((bloco) => (
            <AccordionItem key={bloco.id} value={bloco.id} className="rounded-xl border border-border bg-card px-6">
              <AccordionTrigger className="text-base font-semibold text-card-foreground hover:no-underline">
                {bloco.title}
              </AccordionTrigger>
              <AccordionContent>
                {'content' in bloco && bloco.content && (
                  <p className="text-sm text-muted-foreground leading-relaxed">{bloco.content}</p>
                )}
                {'items' in bloco && bloco.items && (
                  <ul className="space-y-2">
                    {bloco.items.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">•</span> {item}
                      </li>
                    ))}
                  </ul>
                )}
                {'subsections' in bloco && bloco.subsections && (
                  <div className="space-y-4">
                    {bloco.subsections.map((sub, i) => (
                      <div key={i}>
                        <h4 className="text-sm font-semibold text-card-foreground mb-1">{sub.title}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{sub.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </main>
      <Footer />
    </div>
  );
}
