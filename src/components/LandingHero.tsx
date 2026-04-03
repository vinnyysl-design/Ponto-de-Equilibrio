import { TrendingUp, ArrowRight, Download, Factory, ShoppingCart, BookOpen, Calculator, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Footer from '@/components/Footer';
import { useNavigate } from 'react-router-dom';
import { downloadTemplate } from '@/lib/excelTemplates';
import type { OperationType } from '@/lib/types';

interface Props {
  onStart: () => void;
  onLoadExample: (type: OperationType) => void;
}

export default function LandingHero({ onStart, onLoadExample }: Props) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="gradient-hero py-20 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <TrendingUp className="h-7 w-7" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-foreground tracking-tight">
              Ponto de Equilíbrio
            </h1>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Descubra quanto você precisa vender para cobrir seus custos, alcance sua meta de lucro e simule cenários estratégicos — tudo em minutos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" onClick={onStart} className="px-8 text-base">
              Começar Análise <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Sections grid */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* Ver Exemplo */}
        <div className="rounded-xl border border-border bg-card p-8">
          <div className="flex items-center gap-2 mb-4">
            <Eye className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-card-foreground">Ver Exemplo</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Carregue um dataset fictício completo para explorar o app sem precisar preencher dados.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => onLoadExample('fabricante')}>
              <Factory className="h-4 w-4 mr-2" /> Carregar exemplo Fabricante
            </Button>
            <Button variant="outline" onClick={() => onLoadExample('revendedor')}>
              <ShoppingCart className="h-4 w-4 mr-2" /> Carregar exemplo Revendedor
            </Button>
          </div>
        </div>

        {/* Download Excel */}
        <div className="rounded-xl border border-border bg-card p-8">
          <div className="flex items-center gap-2 mb-4">
            <Download className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bold text-card-foreground">Baixar Modelo Excel</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Baixe a planilha modelo, preencha com seus dados e faça upload para gerar a análise automaticamente.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" onClick={() => downloadTemplate('fabricante')}>
              <Download className="h-4 w-4 mr-2" /> Modelo Fabricante
            </Button>
            <Button variant="outline" size="sm" onClick={() => downloadTemplate('revendedor')}>
              <Download className="h-4 w-4 mr-2" /> Modelo Revendedor
            </Button>
            <Button variant="outline" size="sm" onClick={() => downloadTemplate('unificado')}>
              <Download className="h-4 w-4 mr-2" /> Modelo Unificado
            </Button>
          </div>
        </div>

        {/* Bottom links */}
        <div className="grid sm:grid-cols-2 gap-6">
          <button
            onClick={() => navigate('/guia')}
            className="rounded-xl border border-border bg-card p-8 text-left hover:border-primary hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-card-foreground">Guia de Interpretação</h2>
            </div>
            <p className="text-sm text-muted-foreground">Entenda cada indicador, fórmula e resultado apresentado pela ferramenta.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Acessar <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <button
            onClick={() => navigate('/metodologia')}
            className="rounded-xl border border-border bg-card p-8 text-left hover:border-primary hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-2 mb-2">
              <Calculator className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold text-card-foreground">Metodologia de Cálculo</h2>
            </div>
            <p className="text-sm text-muted-foreground">Veja todas as fórmulas e regras de segurança aplicadas nos cálculos.</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Acessar <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </div>

        {/* Features strip */}
        <div className="grid grid-cols-3 gap-6 pt-4 border-t border-border/50 max-w-md mx-auto">
          {[
            ['Upload Excel', 'Importe sua planilha'],
            ['Cálculo Automático', 'Indicadores em tempo real'],
            ['Diagnóstico', 'Recomendações estratégicas'],
          ].map(([title, desc]) => (
            <div key={title} className="text-center">
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
