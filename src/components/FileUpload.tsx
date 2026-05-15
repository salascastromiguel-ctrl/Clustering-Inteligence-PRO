import React, { useState, useCallback } from "react";
import { motion } from "motion/react";
import { Upload, FileType, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export default function FileUpload({ onUploadComplete, fileInfo }: any) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      "text/csv", 
      "application/vnd.ms-excel", 
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ];
    if (!validTypes.includes(file.type) && !file.name.endsWith('.csv')) {
      setError("Formato no soportado. Por favor sube .csv o .xlsx");
      return;
    }

    setIsUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Error en la carga");

      const info = await response.json();
      
      const processResponse = await fetch("/api/process-metadata", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath: info.path })
      });

      if (!processResponse.ok) throw new Error("Error procesando metadatos");
      
      const summary = await processResponse.json();
      
      onUploadComplete(info, summary);
    } catch (err) {
      setError("No pudimos procesar el archivo. Revisa el formato y contenido.");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-12 flex flex-col items-center justify-center text-center">
      {!fileInfo ? (
        <>
          <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 relative border border-slate-100">
            {isUploading ? (
              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
            ) : (
              <Upload className="w-8 h-8 text-indigo-600" />
            )}
            <motion.div 
              animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.2, 0.1] }} 
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute inset-0 bg-indigo-600 rounded-2xl"
            />
          </div>
          
          <h3 className="text-lg font-bold text-slate-800 mb-2">Ingesta de Datos</h3>
          <p className="text-slate-500 text-xs max-w-xs mb-8 font-medium">
            Sube tu base de datos en formato Excel (.xlsx) o CSV. Máximo 50MB.
          </p>

          <label className="relative cursor-pointer group">
            <input 
              type="file" 
              className="hidden" 
              accept=".csv, .xlsx"
              onChange={handleFileUpload}
              disabled={isUploading}
            />
            <div className="bg-indigo-600 text-white px-8 py-2.5 rounded-md text-sm font-semibold hover:bg-indigo-700 transition-all flex items-center gap-2 group-hover:translate-y-[-2px] active:translate-y-0 shadow-sm shadow-indigo-200">
              Select Data File
              <FileType className="w-3.5 h-3.5" />
            </div>
          </label>

          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 flex items-center gap-2 text-rose-600 font-bold text-[10px] uppercase tracking-widest bg-rose-50 px-4 py-2 rounded-md border border-rose-100"
            >
              <AlertCircle className="w-3.5 h-3.5" />
              {error}
            </motion.div>
          )}

          <div className="mt-12 flex gap-12 border-t border-slate-50 pt-8 w-full justify-center">
            <div className="text-center opacity-40">
              <p className="text-xl font-bold text-slate-600">CSV</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">UTF-8 SUPPORT</p>
            </div>
            <div className="text-center opacity-40">
              <p className="text-xl font-bold text-slate-600">XLSX</p>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">NATIVE MS EXCEL</p>
            </div>
          </div>
        </>
      ) : (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
            <CheckCircle2 className="w-8 h-8 text-emerald-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-1">{fileInfo.filename}</h3>
          <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-widest mb-6">File Verified & Indexed</p>
          
          <button 
            onClick={() => onUploadComplete(null, null)}
            className="text-slate-400 hover:text-slate-600 text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest border-b border-dashed border-slate-200 pb-0.5"
          >
            Switch Dataset
          </button>
        </motion.div>
      )}
    </div>
  );
}
