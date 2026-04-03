import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LandingHero from '@/components/LandingHero';
import OperationTypeSelector from '@/components/OperationTypeSelector';
import InputMethodSelector from '@/components/InputMethodSelector';
import ExcelUploader from '@/components/ExcelUploader';
import ManualForm from '@/components/ManualForm';
import ImportPreview from '@/components/ImportPreview';
import Dashboard from '@/components/Dashboard';
import Footer from '@/components/Footer';
import { calcular } from '@/lib/calculations';
import { getExampleFabricante, getExampleRevendedor } from '@/lib/exampleData';
import type { OperationType, DadosInput, ResultadoCalculo } from '@/lib/types';

type Step = 'landing' | 'select-type' | 'select-method' | 'upload' | 'form' | 'preview' | 'results';

const STORAGE_KEY = 'ponto-equilibrio-state';

function loadSaved(): { dados: DadosInput; resultado: ResultadoCalculo; operationType: OperationType; isExample?: boolean } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch { return null; }
}

function saveState(dados: DadosInput, resultado: ResultadoCalculo, operationType: OperationType, isExample?: boolean) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ dados, resultado, operationType, isExample }));
}

export default function Index() {
  const [step, setStep] = useState<Step>('landing');
  const [operationType, setOperationType] = useState<OperationType | null>(null);
  const [dados, setDados] = useState<DadosInput | null>(null);
  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);
  const [isExample, setIsExample] = useState(false);
  const [previewWarnings, setPreviewWarnings] = useState<string[]>([]);

  useEffect(() => {
    const saved = loadSaved();
    if (saved) {
      setDados(saved.dados);
      setResultado(saved.resultado);
      setOperationType(saved.operationType);
      setIsExample(!!saved.isExample);
      setStep('results');
    }
  }, []);

  const handleSelectType = (type: OperationType) => {
    setOperationType(type);
    setStep('select-method');
  };

  const handleSelectMethod = (method: 'form' | 'upload') => {
    setStep(method);
  };

  const handleParsedExcel = (data: DadosInput) => {
    setDados(data);
    setOperationType(data.tipo);
    setPreviewWarnings([]);
    setStep('preview');
  };

  const handleConfirmPreview = () => {
    if (!dados) return;
    const res = calcular(dados);
    setResultado(res);
    setIsExample(false);
    saveState(dados, res, dados.tipo, false);
    setStep('results');
  };

  const handleFormCalculated = (data: DadosInput, res: ResultadoCalculo) => {
    setDados(data);
    setResultado(res);
    setIsExample(false);
    saveState(data, res, operationType!, false);
    setStep('results');
  };

  const handleLoadExample = (type: OperationType) => {
    const exData = type === 'fabricante' ? getExampleFabricante() : getExampleRevendedor();
    const res = calcular(exData);
    setDados(exData);
    setResultado(res);
    setOperationType(type);
    setIsExample(true);
    saveState(exData, res, type, true);
    setStep('results');
  };

  const handleReset = () => {
    setStep('landing');
    setDados(null);
    setResultado(null);
    setOperationType(null);
    setIsExample(false);
    localStorage.removeItem(STORAGE_KEY);
  };

  const goBack = () => {
    if (step === 'select-type') setStep('landing');
    else if (step === 'select-method') setStep('select-type');
    else if (step === 'upload' || step === 'form') setStep('select-method');
    else if (step === 'preview') setStep('upload');
    else if (step === 'results') setStep('landing');
  };

  if (step === 'landing') {
    return <LandingHero onStart={() => setStep('select-type')} onLoadExample={handleLoadExample} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center gap-4">
          {step !== 'results' && (
            <Button variant="ghost" size="sm" onClick={goBack}>
              <ArrowLeft className="h-4 w-4 mr-1" /> Voltar
            </Button>
          )}
          <span className="text-sm font-semibold text-foreground">Ponto de Equilíbrio</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {step === 'select-type' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">Qual é o tipo da sua operação?</h2>
              <p className="text-muted-foreground mt-1">Selecione para personalizar os campos e cálculos.</p>
            </div>
            <OperationTypeSelector onSelect={handleSelectType} />
          </div>
        )}

        {step === 'select-method' && operationType && (
          <InputMethodSelector operationType={operationType} onNext={handleSelectMethod} />
        )}

        {step === 'upload' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">Upload da Planilha</h2>
              <p className="text-muted-foreground mt-1">Envie o modelo preenchido para gerar o diagnóstico automaticamente.</p>
            </div>
            <ExcelUploader onParsed={handleParsedExcel} />
          </div>
        )}

        {step === 'preview' && dados && (
          <ImportPreview
            dados={dados}
            warnings={previewWarnings}
            onConfirm={handleConfirmPreview}
            onCancel={() => setStep('upload')}
          />
        )}

        {step === 'form' && operationType && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">Preencha os Dados — {operationType === 'fabricante' ? 'Fabricante' : 'Revendedor'}</h2>
              <p className="text-muted-foreground mt-1">Informe os valores para calcular automaticamente seu ponto de equilíbrio.</p>
            </div>
            <ManualForm operationType={operationType} initialData={dados ?? undefined} onCalculated={handleFormCalculated} />
          </div>
        )}

        {step === 'results' && resultado && operationType && (
          <Dashboard resultado={resultado} operationType={operationType} onReset={handleReset} isExample={isExample} />
        )}
      </main>

      <Footer />
    </div>
  );
}
