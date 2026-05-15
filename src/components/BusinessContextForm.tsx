import React, { useState } from "react";
import { motion } from "motion/react";
import { Building2, Target, HelpCircle, Briefcase, ChevronRight } from "lucide-react";

export default function BusinessContextForm({ onComplete, initialData }: any) {
  const [formData, setFormData] = useState(initialData || {
    name: "",
    sector: "",
    type: "",
    problem: "",
    objective: "",
    decisions: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const newData = { ...formData, [name]: value };
    setFormData(newData);
    
    const isComplete = Object.values(newData).every(val => val.length > 0);
    if (isComplete) {
      onComplete(newData);
    } else {
      onComplete(null);
    }
  };

  const sectors = [
    "Retail / Comercio",
    "Servicios Financieros",
    "Manufactura",
    "Tecnología / SaaS",
    "Salud",
    "Educación",
    "Logística",
    "Otro"
  ];

  const companyTypes = [
    "SME / MyPyME",
    "Gran Empresa",
    "Startup",
    "ONG / Sector Público"
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-widest">
          <Briefcase className="w-4 h-4 text-indigo-600" />
          Business Profiling
        </h3>
        <p className="text-slate-500 text-[10px] uppercase font-bold tracking-tight mt-1 opacity-60">Define el contexto estratégico para el análisis</p>
      </div>

      <div className="p-8 grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Business Name</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
              <input 
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ej. Inversiones Alfa S.A."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Sector</label>
              <select 
                name="sector"
                value={formData.sector}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none text-sm"
              >
                <option value="">Select...</option>
                {sectors.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Company Type</label>
              <select 
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all appearance-none text-sm"
              >
                <option value="">Select...</option>
                {companyTypes.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Business Problem</label>
            <div className="relative">
              <HelpCircle className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
              <textarea 
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                rows={3}
                placeholder="¿Cuál es el dolor principal?"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none text-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Primary Objective</label>
            <div className="relative">
              <Target className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
              <textarea 
                name="objective"
                value={formData.objective}
                onChange={handleChange}
                rows={3}
                placeholder="Ej. Segmentar clientes para campañas."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Strategic Decisions</label>
            <div className="relative">
              <ChevronRight className="absolute left-3 top-3 w-4 h-4 text-slate-300" />
              <textarea 
                name="decisions"
                value={formData.decisions}
                onChange={handleChange}
                rows={3}
                placeholder="¿Qué decisiones dependen de esto?"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-md focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all resize-none text-sm"
              />
            </div>
          </div>

          <div className="bg-indigo-900 rounded-lg p-5 text-white text-xs shadow-lg">
            <h4 className="font-bold text-[10px] uppercase tracking-widest text-indigo-400 mb-2">💡 Strategic Insight</h4>
            <p className="opacity-80 leading-relaxed font-sans">
              "Los modelos de clustering alcanzan su máximo potencial cuando las variables estadísticas se alinean con objetivos tácticos claros."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
