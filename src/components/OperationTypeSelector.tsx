import { Factory, ShoppingCart, ArrowRight } from 'lucide-react';
import type { OperationType } from '@/lib/types';

interface Props {
  onSelect: (type: OperationType) => void;
}

export default function OperationTypeSelector({ onSelect }: Props) {
  const cards: { type: OperationType; icon: typeof Factory; title: string; desc: string }[] = [
    { type: 'fabricante', icon: Factory, title: 'Fabricante', desc: 'Você produz seus próprios produtos e vende em marketplaces. Custos incluem matéria-prima, mão de obra e refugo.' },
    { type: 'revendedor', icon: ShoppingCart, title: 'Revendedor', desc: 'Você compra produtos de fornecedores e revende em marketplaces. O principal custo variável é o CMV.' },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
      {cards.map(({ type, icon: Icon, title, desc }) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          className="group relative flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-8 text-left transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
          <div className="mt-auto flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
            Selecionar <ArrowRight className="h-4 w-4" />
          </div>
        </button>
      ))}
    </div>
  );
}
