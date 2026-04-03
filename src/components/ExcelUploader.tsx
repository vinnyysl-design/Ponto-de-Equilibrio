import { useCallback, useState } from 'react';
import { Upload, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { parseExcel } from '@/lib/excelParser';
import type { DadosFabricante, DadosRevendedor } from '@/lib/types';

interface Props {
  onParsed: (data: DadosFabricante | DadosRevendedor) => void;
}

export default function ExcelUploader({ onParsed }: Props) {
  const [dragging, setDragging] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [warnings, setWarnings] = useState<string[]>([]);

  const handleFile = useCallback(async (file: File) => {
    setErrors([]);
    setWarnings([]);
    if (!file.name.endsWith('.xlsx')) {
      setErrors(['Por favor, envie um arquivo .xlsx']);
      return;
    }
    const buffer = await file.arrayBuffer();
    const result = parseExcel(buffer);
    if (!result.success) {
      setErrors(result.errors);
      setWarnings(result.warnings);
    } else {
      setWarnings(result.warnings);
      onParsed(result.data!);
    }
  }, [onParsed]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div className="max-w-xl mx-auto space-y-4">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex flex-col items-center justify-center gap-4 rounded-xl border-2 border-dashed p-12 transition-colors ${dragging ? 'border-primary bg-primary/5' : 'border-border bg-card'}`}
      >
        <Upload className="h-10 w-10 text-muted-foreground" />
        <div className="text-center">
          <p className="font-medium text-card-foreground">Arraste o arquivo .xlsx aqui</p>
          <p className="text-sm text-muted-foreground mt-1">ou clique para selecionar</p>
        </div>
        <label>
          <Button variant="outline" asChild>
            <span>Selecionar arquivo</span>
          </Button>
          <input type="file" accept=".xlsx" className="hidden" onChange={onFileSelect} />
        </label>
      </div>

      {errors.length > 0 && (
        <div className="rounded-lg border border-danger/30 bg-danger/5 p-4 space-y-2">
          {errors.map((e, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-danger">
              <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" /> {e}
            </div>
          ))}
        </div>
      )}

      {warnings.length > 0 && (
        <div className="rounded-lg border border-warning/30 bg-warning/5 p-4 space-y-2">
          {warnings.map((w, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-warning">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" /> {w}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
