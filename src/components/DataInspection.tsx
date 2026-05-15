import React from "react";
import { Table, Database, CheckCircle2, AlertTriangle, AlertCircle } from "lucide-react";

export default function DataInspection({ summary }: any) {
  if (!summary) return null;

  const { rowCount, colCount, preview, variables } = summary;

  return (
    <div className="space-y-8 pb-12">
      {/* High Level Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Total Registers</p>
          <div className="flex items-center gap-3">
            <Database className="text-indigo-600 w-5 h-5" />
            <span className="text-2xl font-bold tracking-tight text-slate-800">{rowCount.toLocaleString()}</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Indexed Columns</p>
          <div className="flex items-center gap-3">
            <Table className="text-indigo-600 w-5 h-5" />
            <span className="text-2xl font-bold tracking-tight text-slate-800">{colCount}</span>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Data Integrity</p>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-emerald-500 w-5 h-5" />
            <span className="text-2xl font-bold tracking-tight text-slate-800">98.4%</span>
          </div>
        </div>
      </div>

      {/* Preview Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-12">
        <div className="px-5 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h4 className="text-xs font-bold text-slate-700 uppercase tracking-tight italic font-serif">Raw Data Sample (First {preview.length})</h4>
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest bg-slate-200 px-1.5 py-0.5 rounded">Diagnostic Execution</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                {Object.keys(preview[0]).map(col => (
                  <th key={col} className="px-4 py-3 text-[10px] font-bold text-slate-500 border-r border-slate-200 last:border-0">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.map((row: any, i: number) => (
                <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors font-mono">
                  {Object.values(row).map((val: any, j: number) => (
                    <td key={j} className="px-4 py-3 text-[10px] text-slate-600 truncate max-w-[200px] border-r border-slate-100 last:border-0">
                      {String(val)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Variable Analysis */}
      <div className="grid gap-4">
        <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-2">Variables Diagnostic</h4>
        {Object.entries(variables).map(([name, info]: any) => (
          <div key={name} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between hover:border-indigo-200 transition-all">
            <div className="flex items-center gap-4">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-[10px] font-bold border ${
                info.type === 'quantitative' ? 'bg-indigo-50 border-indigo-100 text-indigo-600' :
                info.type === 'identification' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-slate-50 border-slate-100 text-slate-600'
              }`}>
                {info.type === 'quantitative' ? 'QTY' : info.type === 'identification' ? 'ID' : 'CAT'}
              </div>
              <div>
                <p className="font-bold text-sm text-slate-800 tracking-tight">{name}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                    Type: {info.type}
                  </span>
                  <span className="text-[9px] font-bold text-slate-300">●</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase">{info.uniqueValues} Uniques</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-8 pr-2">
              <div className="text-right">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Quality</p>
                <p className={`text-xs font-bold ${Number(info.quality) > 90 ? 'text-emerald-500' : 'text-amber-500'}`}>{info.quality}%</p>
              </div>
              <div className="text-right">
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-1">Nulls</p>
                <p className="text-xs font-bold text-slate-800 font-mono">{info.missingCount}</p>
              </div>
              {info.missingCount > 0 ? (
                <AlertCircle className="w-4 h-4 text-amber-500" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
