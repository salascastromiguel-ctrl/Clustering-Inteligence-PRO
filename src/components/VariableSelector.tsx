import React from "react";
import { motion } from "motion/react";
import { Check, Settings2, Info } from "lucide-react";

export default function VariableSelector({ summary, selected, onChange }: any) {
  if (!summary) return null;

  const quantitatives = Object.entries(summary.variables)
    .filter(([_, info]: any) => info.type === "quantitative")
    .map(([name]) => name);

  const categoricals = Object.entries(summary.variables)
    .filter(([_, info]: any) => info.type === "categorical")
    .map(([name]) => name);

  const idVars = Object.entries(summary.variables)
    .filter(([_, info]: any) => info.type === "identification")
    .map(([name]) => name);

  const toggleVar = (name: string) => {
    if (selected.includes(name)) {
      onChange(selected.filter((v: string = "") => v !== name));
    } else {
      onChange([...selected, name]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-slate-900 p-8 rounded-xl text-white shadow-lg overflow-hidden relative">
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2 flex items-center gap-3">
            <Settings2 className="w-6 h-6 text-indigo-400" />
            Clustering Variable Selection
          </h3>
          <p className="text-slate-400 text-xs max-w-2xl leading-relaxed font-medium">
            El clustering se basa principalmente en variables numéricas. Selecciona aquellas que definen el comportamiento que deseas agrupar. Excluiremos automáticamente las variables de identificación para no sesgar el modelo.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 flex items-center gap-2">
            Quantitative Variables (Available)
            <div className="group relative">
              <Info className="w-3.5 h-3.5 text-slate-300 cursor-help" />
              <div className="absolute left-0 bottom-full mb-2 hidden group-hover:block w-48 p-3 bg-slate-900 text-white text-[9px] rounded-lg z-30 shadow-xl leading-relaxed">
                "Estas variables se normalizarán mediante StandardScaler para asegurar pesos equitativos en el cálculo de distancias euclidianas."
              </div>
            </div>
          </h4>
          <div className="grid gap-2">
            {quantitatives.map((name) => (
              <button
                key={name}
                onClick={() => toggleVar(name)}
                className={`p-4 rounded-xl border transition-all text-left flex items-center justify-between ${
                  selected.includes(name)
                    ? "bg-indigo-50 border-indigo-500 shadow-sm"
                    : "bg-white border-slate-200 hover:border-indigo-200"
                }`}
              >
                <div>
                  <p className={`text-sm font-bold transition-colors ${selected.includes(name) ? "text-indigo-700" : "text-slate-800"}`}>
                    {name}
                  </p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Metric Variable</p>
                </div>
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${selected.includes(name) ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-200'}`}>
                  {selected.includes(name) && <Check className="w-3 h-3 text-white" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Categorical (Auxiliary)</h4>
            <div className="flex flex-wrap gap-2">
              {categoricals.map((name) => (
                <span key={name} className="px-3 py-1.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-md border border-slate-200 uppercase tracking-tight">
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Identificators (Excluded)</h4>
            <div className="flex flex-wrap gap-2">
              {idVars.map((name) => (
                <span key={name} className="px-3 py-1.5 bg-slate-50 text-slate-300 text-[10px] font-bold rounded-md border border-slate-100 line-through">
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-xl border border-indigo-100 bg-indigo-50 shadow-sm">
            <h4 className="text-indigo-900 font-bold text-xs mb-2 uppercase tracking-widest">⚖️ Technical Note</h4>
            <p className="text-indigo-800 text-[11px] leading-relaxed font-medium">
              "Para un clustering óptimo, evite variables con correlación {'>'} 0.90 (redundancia) o variables con varianza cercana a cero."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
