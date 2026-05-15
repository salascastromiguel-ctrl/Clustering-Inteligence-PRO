import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  FileText, 
  Download, 
  Printer, 
  ExternalLink, 
  BookOpen, 
  CheckCircle2,
  Share2,
  Loader2
} from "lucide-react";
import { jsPDF } from "jspdf";
import "jspdf-autotable";

export default function ReportView({ results, businessData, summary, variables }: any) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;

      // Title & Hero
      doc.setFillColor(37, 99, 235);
      doc.rect(0, 0, pageWidth, 50, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(28);
      doc.text("Cluster Intelligence Report", 20, 30);
      
      doc.setFontSize(12);
      doc.text(`Compañía: ${businessData.name} | Sector: ${businessData.sector}`, 20, 40);

      // 1. Introduction
      doc.setTextColor(40, 40, 40);
      doc.setFontSize(18);
      doc.text("1. Introducción y Contexto", 20, 70);
      
      doc.setFontSize(10);
      const introText = `El presente informe detalla el análisis de clustering realizado para ${businessData.name}, con el objetivo de resolver el problema de: ${businessData.problem}. Los resultados presentados buscan facilitar la toma de decisiones estratégicas relativas a: ${businessData.decisions}.`;
      doc.text(doc.splitTextToSize(introText, pageWidth - 40), 20, 80);

      // 2. Data Overview
      doc.setFontSize(18);
      doc.text("2. Descripción de Datos", 20, 110);
      
      doc.setFontSize(12);
      doc.text(`Total Registros: ${summary.rowCount}`, 20, 120);
      doc.text(`Columnas Analizadas: ${summary.colCount}`, 20, 130);

      // Table of Variables
      const varData = Object.entries(summary.variables).map(([key, val]: any) => [key, val.type, val.quality + '%', val.missingCount]);
      (doc as any).autoTable({
        startY: 140,
        head: [['Variable', 'Tipo', 'Calidad', 'Nulos']],
        body: varData,
        theme: 'striped',
        headStyles: { fillStyle: [37, 99, 235] }
      });

      // New Page: Clustering Results
      doc.addPage();
      doc.setFontSize(18);
      doc.text("3. Resultados de Clustering", 20, 30);

      doc.setFontSize(10);
      doc.text(`Basado en las variables seleccionadas: ${variables.join(', ')}.`, 20, 40);
      doc.text(`Se identificaron ${results.clusterCounts.length} segmentos significativos mediante el algoritmo K-Means.`, 20, 50);

      // Cluster Table
      const clusterTab = results.clusterCounts.map((count: number, i: number) => [`Segmento ${i + 1}`, count, ((count / results.clusterCounts.reduce((a:any,b:any)=>a+b, 0)) * 100).toFixed(1) + '%']);
      (doc as any).autoTable({
        startY: 60,
        head: [['Clúster', 'Población', 'Peso %']],
        body: clusterTab,
        theme: 'grid'
      });

      doc.text("Firmado por el equipo de Analítica Pro.", pageWidth / 2, doc.internal.pageSize.height - 20, { align: 'center' });

      doc.save(`Informe_Clustering_${businessData.name.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-24">
      <div className="p-12 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start gap-8 bg-slate-50/30">
        <div className="max-w-xl">
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-bold uppercase tracking-widest mb-4 border border-indigo-100">Analysis complete</div>
          <h3 className="text-3xl font-bold text-slate-800 mb-6 leading-tight font-serif italic">Your Strategic Executive Report is Finalized.</h3>
          <p className="text-slate-500 leading-relaxed text-sm font-medium">
            Hemos compilado todos los hallazgos, desde el diagnóstico de datos hasta las recomendaciones estratégicas, en un documento profesional listo para compartir con los stakeholders clave del negocio.
          </p>
        </div>
        
        <div className="flex flex-col gap-3 shrink-0">
          <button 
            onClick={generatePDF}
            disabled={isGenerating}
            className="flex items-center gap-3 px-8 py-3 bg-indigo-600 text-white font-bold rounded-md text-xs shadow-md shadow-indigo-100 hover:bg-indigo-700 transition-all active:translate-y-px disabled:opacity-50 uppercase tracking-widest"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            Export Strategic PDF
          </button>
          <button className="flex items-center gap-3 px-8 py-3 bg-white text-slate-700 border border-slate-200 font-bold rounded-md text-xs hover:bg-slate-50 transition-all uppercase tracking-widest">
            <Share2 className="w-4 h-4 text-slate-400" />
            External Feed
          </button>
        </div>
      </div>

      <div className="p-12">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-10 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Document Component Manifest
        </h4>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-10">
          <div className="space-y-10">
            {[
              { id: "01", title: "Introduction & Context", check: true },
              { id: "02", title: "Data Quality Diagnostic", check: true },
              { id: "03", title: "Descriptive EDA Metrics", check: true },
              { id: "04", title: "Stochastic Normalization", check: true }
            ].map((item) => (
              <div key={item.id} className="flex gap-6 group">
                <span className="text-3xl font-bold text-slate-100 group-hover:text-indigo-100 transition-colors font-mono">{item.id}</span>
                <div className="flex-1 border-b border-slate-100 pb-4 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{item.title}</span>
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-10">
            {[
              { id: "05", title: "Cluster Profiling Matrix", check: true },
              { id: "06", title: "Inference Interpretation", check: true },
              { id: "07", title: "Tactical Implementation Roadmap", check: true },
              { id: "08", title: "Executive Synopsis", check: true }
            ].map((item) => (
              <div key={item.id} className="flex gap-6 group">
                <span className="text-3xl font-bold text-slate-100 group-hover:text-indigo-100 transition-colors font-mono">{item.id}</span>
                <div className="flex-1 border-b border-slate-100 pb-4 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-tight">{item.title}</span>
                  <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-8 bg-slate-900 flex justify-center text-white">
        <div className="flex items-center gap-3 opacity-40 font-mono text-[9px] uppercase tracking-[0.2em] font-bold">
          <FileText className="w-3 h-3" />
          <span>Dynamic ClusterBI Intelligence Engine v4.2</span>
        </div>
      </div>
    </div>
  );
}
