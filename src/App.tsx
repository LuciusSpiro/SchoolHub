import React, { useState, useEffect } from 'react';
import { Printer, RefreshCw, Settings, Calculator } from 'lucide-react';
import { generateProblems, MathProblem } from './utils/mathGenerator';

export default function App() {
  const [problems, setProblems] = useState<MathProblem[]>([]);
  const [type, setType] = useState<'mult' | 'div' | 'mixed'>('mixed');
  const [count, setCount] = useState<number>(12);
  const [showPrintWarning, setShowPrintWarning] = useState(false);

  useEffect(() => {
    handleGenerate();
  }, [type, count]);

  const handleGenerate = () => {
    setProblems(generateProblems(count, type));
  };

  const handlePrint = () => {
    // Check if we are in an iframe
    if (window.self !== window.top) {
      setShowPrintWarning(true);
      setTimeout(() => setShowPrintWarning(false), 8000);
    }
    
    try {
      window.print();
    } catch (e) {
      console.error("Drucken fehlgeschlagen:", e);
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#1a1a1a] font-sans print:bg-white">
      {/* Header & Controls - Hidden on Print */}
      <header className="print:hidden bg-white border-b border-[#e2e8f0] p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-[20px] font-extrabold uppercase tracking-[0.05em] text-[#1a1a1a] mb-6 flex items-center gap-3">
            <Calculator className="w-6 h-6 text-[#3b82f6]" aria-hidden="true" />
            Arbeitsblatt-Generator
          </h1>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleGenerate(); }}
            className="flex flex-wrap gap-6 items-end bg-[#f3f4f6] p-5 rounded border border-[#e2e8f0]"
            aria-label="Einstellungen für das Arbeitsblatt"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="type-select" className="font-bold text-[13px] text-[#1a1a1a]">
                Aufgabenart
              </label>
              <select 
                id="type-select"
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="border border-[#e2e8f0] rounded p-2 bg-white focus:ring-2 focus:ring-[#3b82f6]/30 focus:border-[#3b82f6] outline-none text-[#1a1a1a] text-[13px] transition-all"
              >
                <option value="mixed">Gemischt (Multiplikation & Division)</option>
                <option value="mult">Nur Multiplikation</option>
                <option value="div">Nur Division</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="count-select" className="font-bold text-[13px] text-[#1a1a1a]">
                Anzahl Aufgaben
              </label>
              <select 
                id="count-select"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="border border-[#e2e8f0] rounded p-2 bg-white focus:ring-2 focus:ring-[#3b82f6]/30 focus:border-[#3b82f6] outline-none text-[#1a1a1a] text-[13px] transition-all"
              >
                <option value={8}>8 Aufgaben (Viel Platz)</option>
                <option value={12}>12 Aufgaben (Standard)</option>
                <option value={16}>16 Aufgaben (Wenig Platz)</option>
              </select>
            </div>

            <div className="flex gap-4 ml-auto pt-2 relative">
              <button 
                type="submit"
                className="flex items-center gap-2 bg-[#3b82f6] hover:bg-blue-600 text-white px-4 py-2 rounded font-bold text-[13px] transition-colors outline-none"
                aria-label="Neue Aufgaben generieren"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                Neu generieren
              </button>
              <div className="relative">
                <button 
                  type="button"
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-white border border-[#e2e8f0] hover:bg-gray-50 text-[#1a1a1a] px-4 py-2 rounded font-bold text-[13px] transition-colors outline-none"
                  aria-label="Arbeitsblatt drucken"
                >
                  <Printer className="w-4 h-4" aria-hidden="true" />
                  Drucken
                </button>
                {showPrintWarning && (
                  <div className="absolute top-full right-0 mt-2 bg-gray-800 text-white text-xs p-3 rounded shadow-lg w-64 z-50 animate-in fade-in slide-in-from-top-2">
                    <strong>Hinweis:</strong> In dieser Vorschau ist das Drucken durch den Browser blockiert. Bitte öffne die App über den Button oben rechts in einem <strong>neuen Tab</strong>, um zu drucken.
                  </div>
                )}
              </div>
            </div>
          </form>
        </div>
      </header>

      {/* Printable Area */}
      <main className="max-w-[940px] mx-auto p-8 print:p-0 print:max-w-none">
        
        {/* Worksheet Page */}
        <section 
          className="bg-white p-[30px] shadow-[0_10px_25px_rgba(0,0,0,0.1)] relative flex flex-col print:shadow-none print:p-0 mb-12 print:mb-0 min-h-[720px]"
          aria-label="Arbeitsblatt"
        >
          <header className="mb-6 border-b-2 border-[#1a1a1a] pb-3">
            <h2 className="text-[20px] font-extrabold uppercase tracking-[0.05em] text-[#1a1a1a] mb-2">Schriftliches Rechnen</h2>
            <div className="grid grid-cols-2 text-[11px] text-[#666]">
              <span>Name: ________________________</span>
              <span className="text-right">Datum: __.__.20__</span>
            </div>
          </header>

          <div className="text-[14px] font-bold my-4 flex items-center gap-2 after:content-[''] after:flex-1 after:h-[1px] after:bg-[#e2e8f0]">
            Aufgaben
          </div>

          <div className="grid grid-cols-2 gap-5">
            {problems.map((p, index) => (
              <article key={p.id} className="flex flex-col">
                <div className="text-[13px] font-mono font-bold mb-1 text-[#1a1a1a]">
                  {p.num1} {p.operator === '*' ? '·' : ':'} {p.num2} {p.operator === ':' ? '=' : ''}
                </div>
                <div className={`border border-[#e2e8f0] math-grid-bg p-1 ${count <= 8 ? 'h-32' : count <= 12 ? 'h-24' : 'h-20'} w-full relative`} aria-hidden="true">
                  <div className="absolute top-2 right-2 text-[10px] text-[#999] font-sans">{index + 1}</div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="absolute bottom-5 right-[30px] text-[10px] uppercase text-[#999] print:bottom-0 print:right-0">Blatt 1: Aufgaben</div>
        </section>

        {/* Solutions Page */}
        <section 
          className="page-break bg-white p-[30px] shadow-[0_10px_25px_rgba(0,0,0,0.1)] relative flex flex-col print:shadow-none print:p-0 min-h-[720px]"
          aria-label="Lösungsblatt"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-45 text-[60px] font-black text-black/[0.03] pointer-events-none whitespace-nowrap z-0">LÖSUNGEN</div>
          
          <header className="mb-6 border-b-2 border-[#1a1a1a] pb-3 relative z-10">
            <h2 className="text-[20px] font-extrabold uppercase tracking-[0.05em] text-[#1a1a1a] mb-2">Lösungsblatt</h2>
            <div className="grid grid-cols-2 text-[11px] text-[#666]">
              <span>Klasse 4 | Mathematik</span>
              <span className="text-right">Korrektur-Modus</span>
            </div>
          </header>

          <div className="text-[14px] font-bold my-4 flex items-center gap-2 after:content-[''] after:flex-1 after:h-[1px] after:bg-[#e2e8f0] relative z-10">
            Lösungen
          </div>

          <div className="grid grid-cols-2 gap-5 relative z-10">
            {problems.map((p, index) => (
              <article key={`sol-${p.id}`} className="flex flex-col">
                <div className="text-[13px] font-mono font-bold mb-1 text-[#1a1a1a]">
                  {p.num1} {p.operator === '*' ? '·' : ':'} {p.num2} {p.operator === ':' ? '=' : ''}
                </div>
                <div className="border border-[#e2e8f0] bg-[#fafafa] p-3 relative">
                  <div className="absolute top-2 right-2 text-[10px] text-[#999] font-sans">{index + 1}</div>
                  <div className="font-mono text-[#166534] text-[13px]">
                    {p.num1} {p.operator === '*' ? '·' : ':'} {p.num2} = <strong>{p.solution}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-auto pt-8 text-[11px] italic text-[#888] relative z-10">
            Hinweis: Achte beim schriftlichen Dividieren auf den Rest.
          </div>

          <div className="absolute bottom-5 right-[30px] text-[10px] uppercase text-[#999] print:bottom-0 print:right-0">Blatt 2: Lösungen</div>
        </section>

      </main>
    </div>
  );
}
