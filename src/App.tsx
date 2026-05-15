import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BarChart3, 
  Upload, 
  Settings2, 
  PieChart, 
  FileText, 
  ChevronRight, 
  ChevronLeft,
  Database,
  Search,
  CheckCircle2,
  AlertCircle,
  Download,
  BrainCircuit,
  LayoutDashboard
} from "lucide-react";
import BusinessContextForm from "./components/BusinessContextForm";
import FileUpload from "./components/FileUpload";
import DataInspection from "./components/DataInspection";
import VariableSelector from "./components/VariableSelector";
import AnalyticsDashboard from "./components/AnalyticsDashboard";
import ResultProfile from "./components/ResultProfile";
import ReportView from "./components/ReportView";

type Step = 
  | "CONTEXT" 
  | "UPLOAD" 
  | "INSPECTION" 
  | "VARIABLES" 
  | "CLUSTERING" 
  | "RESULTS" 
  | "REPORT";

export default function App() {
  const [currentStep, setCurrentStep] = useState<Step>("CONTEXT");
  const [businessData, setBusinessData] = useState<any>(null);
  const [fileInfo, setFileInfo] = useState<any>(null);
  const [dataSummary, setDataSummary] = useState<any>(null);
  const [selectedVariables, setSelectedVariables] = useState<string[]>([]);
  const [clusteringResults, setClusteringResults] = useState<any>(null);

  const steps: { id: Step; label: string; icon: any }[] = [
    { id: "CONTEXT", label: "Negocio", icon: LayoutDashboard },
    { id: "UPLOAD", label: "Carga", icon: Upload },
    { id: "INSPECTION", label: "Inspección", icon: Search },
    { id: "VARIABLES", label: "Variables", icon: Settings2 },
    { id: "CLUSTERING", label: "Análisis", icon: BrainCircuit },
    { id: "RESULTS", label: "Resultados", icon: PieChart },
    { id: "REPORT", label: "Informe", icon: FileText },
  ];

  const handleNext = () => {
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1].id);
    }
  };

  const handleBack = () => {
    const currentIndex = steps.findIndex(s => s.id === currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 flex flex-col">
      {/* Sidebar Navigation */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 p-6 z-20 hidden lg:block shadow-sm">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center">
            <BarChart3 className="text-white w-5 h-5" />
          </div>
          <h1 className="font-bold text-lg tracking-tight">ClusterBI <span className="text-indigo-600">Expert</span></h1>
        </div>

        <div className="mb-6">
           <h3 className="text-[10px] uppercase font-bold text-slate-400 mb-4 tracking-widest px-2">Workflow Status</h3>
           <nav className="space-y-1">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = step.id === currentStep;
              const isCompleted = steps.findIndex(s => s.id === currentStep) > idx;

              return (
                <button
                  key={step.id}
                  onClick={() => isCompleted && setCurrentStep(step.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md transition-all duration-200 ${
                    isActive 
                      ? "bg-indigo-50 text-indigo-700 font-semibold" 
                      : isCompleted 
                        ? "text-slate-600 hover:bg-slate-50" 
                        : "text-slate-400 cursor-not-allowed"
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${isActive ? "bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.5)]" : isCompleted ? "bg-emerald-500" : "border border-slate-300"}`} />
                  <span>{step.label}</span>
                  {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500 ml-auto" />}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-10 left-6 right-6">
          <div className="bg-slate-900 rounded-lg p-4 text-white text-xs shadow-xl">
            <p className="opacity-60 mb-1 leading-tight uppercase tracking-widest text-[9px] font-bold">Analytic Engine</p>
            <p className="font-mono font-bold text-indigo-400 mb-2">StandardScaler()</p>
            <p className="opacity-50 text-[10px]">Optimizado para variables con media cero y varianza unitaria.</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="lg:ml-64 p-8 flex-1">
        <div className="max-w-6xl mx-auto">
          {/* Header Bar */}
          <header className="flex justify-between items-center mb-8 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex flex-wrap gap-x-12 items-center">
              <div>
                <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                  Step {steps.findIndex(s => s.id === currentStep) + 1} / {steps.length}
                </h2>
                <h3 className="text-xl font-bold text-slate-800 tracking-tight">
                  {steps.find(s => s.id === currentStep)?.label}
                </h3>
              </div>
              
              {businessData && (
                <div className="hidden xl:flex items-center gap-8 pl-8 border-l border-slate-100">
                  <div className="flex flex-col">
                    <label className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Entity</label>
                    <span className="text-xs font-bold text-slate-800">{businessData.name}</span>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Sector</label>
                    <span className="text-xs font-bold text-slate-800">{businessData.sector}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {currentStep !== "CONTEXT" && (
                <button 
                  onClick={handleBack}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 rounded-md transition-colors border border-slate-200"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Back
                </button>
              )}
              {currentStep !== "REPORT" && (
                <button 
                  onClick={handleNext}
                  disabled={
                    (currentStep === "CONTEXT" && !businessData) ||
                    (currentStep === "UPLOAD" && !fileInfo) ||
                    (currentStep === "VARIABLES" && selectedVariables.length === 0)
                  }
                  className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-all shadow-sm shadow-indigo-200"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </header>

          {/* Stepped Content Rendering */}
          <div className="relative overflow-hidden min-h-[600px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="w-full"
              >
                {currentStep === "CONTEXT" && (
                  <BusinessContextForm onComplete={setBusinessData} initialData={businessData} />
                )}
                {currentStep === "UPLOAD" && (
                  <FileUpload 
                    onUploadComplete={(info: any, summary: any) => {
                      setFileInfo(info);
                      setDataSummary(summary);
                    }} 
                    fileInfo={fileInfo}
                  />
                )}
                {currentStep === "INSPECTION" && (
                  <DataInspection summary={dataSummary} />
                )}
                {currentStep === "VARIABLES" && (
                  <VariableSelector 
                    summary={dataSummary} 
                    selected={selectedVariables} 
                    onChange={setSelectedVariables} 
                  />
                )}
                {currentStep === "CLUSTERING" && (
                  <AnalyticsDashboard 
                    businessData={businessData}
                    fileInfo={fileInfo}
                    summary={dataSummary}
                    variables={selectedVariables}
                    onResults={setClusteringResults}
                  />
                )}
                {currentStep === "RESULTS" && (
                  <ResultProfile 
                    results={clusteringResults} 
                    businessData={businessData}
                  />
                )}
                {currentStep === "REPORT" && (
                  <ReportView 
                    results={clusteringResults} 
                    businessData={businessData}
                    summary={dataSummary}
                    variables={selectedVariables}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Global Toast / Feedback */}
      <div className="fixed bottom-8 right-8 z-50">
        {!fileInfo && currentStep === "UPLOAD" && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-amber-50 border border-amber-200 p-4 rounded-xl shadow-xl flex items-start gap-4 max-w-sm"
          >
            <div className="bg-amber-100 p-2 rounded-lg">
              <AlertCircle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="font-bold text-amber-900 text-sm">Carga Necesaria</p>
              <p className="text-amber-800 text-xs mt-1">Por favor, carga un archivo .csv o .xlsx para proceder con el análisis de clustering.</p>
            </div>
          </motion.div>
        )}
      </div>
      {/* Footer Status Bar */}
      <footer className="h-8 border-t bg-white flex items-center justify-between px-6 text-[10px] text-slate-500 shrink-0 font-mono">
        <div className="flex gap-4">
          <span>Backend: Node.js / tsx</span>
          <span>●</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Engine Online
          </span>
        </div>
        <div>
          ClusterBI Dashboard v1.4.2 &copy; 2024 Analytics Solutions
        </div>
      </footer>
    </div>
  );
}
