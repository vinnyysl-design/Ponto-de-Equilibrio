import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { downloadTemplate } from '@/lib/excelTemplates';
import type { OperationType } from '@/lib/types';

interface Props {
  operationType: OperationType;
  onNext: (method: 'form' | 'upload') => void;
}

export default function InputMethodSelector({ operationType, onNext }: Props) {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">
          {operationType === 'fabricante' ? 'Fabricante' : 'Revendedor'} — Como deseja informar os dados?
        </h2>
        <p className="mt-2 text-muted-foreground">Baixe o modelo Excel para preencher offline ou preencha diretamente no app.</p>
      </div>

      {/* Download templates */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h3 className="font-semibold text-card-foreground">Baixar Modelo Excel</h3>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={() => downloadTemplate(operationType)}>
            <Download className="h-4 w-4 mr-2" /> Modelo {operationType === 'fabricante' ? 'Fabricante' : 'Revendedor'}
          </Button>
          <Button variant="outline" size="sm" onClick={() => downloadTemplate('unificado')}>
            <Download className="h-4 w-4 mr-2" /> Modelo Unificado
          </Button>
        </div>
      </div>

      {/* Choose method */}
      <div className="grid sm:grid-cols-2 gap-4">
        <button
          onClick={() => onNext('upload')}
          className="rounded-xl border border-border bg-card p-6 text-left hover:border-primary hover:shadow-md transition-all"
        >
          <h3 className="font-semibold text-card-foreground">📄 Upload do Excel</h3>
          <p className="mt-2 text-sm text-muted-foreground">Já preencheu o modelo? Faça upload aqui.</p>
        </button>
        <button
          onClick={() => onNext('form')}
          className="rounded-xl border border-border bg-card p-6 text-left hover:border-primary hover:shadow-md transition-all"
        >
          <h3 className="font-semibold text-card-foreground">✏️ Preencher no App</h3>
          <p className="mt-2 text-sm text-muted-foreground">Preencha os dados diretamente e veja os cálculos em tempo real.</p>
        </button>
      </div>
    </div>
  );
}
