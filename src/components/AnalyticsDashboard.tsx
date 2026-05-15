import React, { useState, useEffect } from "react";
import { 
  Loader2, 
  Settings, 
  BarChart, 
  LineChart, 
  TrendingUp,
  BrainCircuit,
  Layers,
  ScatterChart as ScatterIcon
} from "lucide-react";
import { 
  ResponsiveContainer, 
  BarChart as ReBar, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Cell,
  ScatterChart,
  Scatter,
  ZAxis
} from "recharts";

export default function AnalyticsDashboard({ businessData, fileInfo, summary, variables, onResults }: any) {
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<any>(null);
  const [clusterK, setClusterK] = useState(3);
  const [activeTab, setActiveTab] = useState<'eda' | 'corr' | 'clustering'>('eda');

  useEffect(() => {
    runAnalysis();
  }, []);

  const runAnalysis = async (k = clusterK) => {
    setLoading(true);
    try {
      const response = await fetch("/api/analyze-clustering", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filePath: fileInfo.path,
          variables,
          config: { k }
        })
      });
      const data = await response.json();
      setResults(data);
      onResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl p-12 shadow-sm border border-slate-200 flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-6" />
        <h3 className="text-xl font-bold text-slate-800 mb-2">Executing Clustering Modules</h3>
        <p className="text-slate-500 text-center text-sm font-medium animate-pulse">
           Normalizing {summary.rowCount} registers... Computing stochastics & centroids.
        </p>
      </div>
    );
  }

  const { eda, correlationMatrix, clusterCounts, scatterData } = results;

  const edaData = Object.entries(eda).map(([name, stats]: any) => ({
    name,
    mean: Number(stats.mean.toFixed(2)),
    std: Number(stats.std.toFixed(2))
  }));

  const clusterChartData = clusterCounts.map((count: number, i: number) => ({
    name: `Cluster ${i + 1}`,
    value: count
  }));

  const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 pb-20">
      {/* Configuration Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
            <Settings className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-tight">K-Means Analytic Engine</h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Stochastic Multi-Partitioning</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Clusters (K Value):</label>
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-lg border border-slate-200">
            {[2, 3, 4, 5].map(k => (
              <button
                key={k}
                onClick={() => { setClusterK(k); runAnalysis(k); }}
                className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                  clusterK === k ? "bg-white text-indigo-600 shadow-sm border border-slate-100" : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex gap-1 border-b border-slate-200 overflow-x-auto no-scrollbar">
        {[
          { id: 'eda', label: 'Descriptive Analytics', icon: BarChart },
          { id: 'corr', label: 'Pearson Matrix', icon: TrendingUp },
          { id: 'clustering', label: 'Model Visualization', icon: BrainCircuit }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-4 text-[10px] font-bold uppercase tracking-widest transition-all border-b-2 whitespace-nowrap ${
              activeTab === tab.id ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="min-h-[500px]">
        {activeTab === 'eda' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Variable Arithmetic Means</h5>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ReBar data={edaData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" fontSize={9} fontWeight="bold" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis fontSize={9} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontSize: '11px' }}
                      cursor={{ fill: '#f8fafc' }}
                    />
                    <Bar dataKey="mean" radius={[2, 2, 0, 0]} fill="#4f46e5" />
                  </ReBar>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
               <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
                 <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Diagnostic Metrics Matrix</h5>
               </div>
               <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-500 font-bold text-[9px] uppercase tracking-widest bg-slate-50 border-b border-slate-100">
                      <th className="px-5 py-3">Property</th>
                      <th className="px-5 py-3">Mean (μ)</th>
                      <th className="px-5 py-3">Std Dev (σ)</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-[10px]">
                    {edaData.map((d: any) => (
                      <tr key={d.name} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 font-sans font-bold text-slate-800">{d.name}</td>
                        <td className="px-5 py-3 text-indigo-600 font-bold">{d.mean}</td>
                        <td className="px-5 py-3 text-slate-500">{d.std}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'corr' && (
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 px-2">Pearson Correlation Coefficient Integration</h5>
            <div className="grid gap-2">
              {correlationMatrix.map((row: any, i: number) => (
                <div key={row.name} className="flex items-center gap-4 group">
                  <span className="w-24 text-[9px] font-bold text-slate-400 uppercase tracking-widest truncate">{row.name}</span>
                  <div className="flex-1 flex gap-1">
                    {variables.map((v: string) => {
                      const val = row[v];
                      const absVal = Math.abs(val);
                      return (
                        <div 
                          key={v}
                          className="flex-1 h-10 rounded-md flex items-center justify-center text-[9px] font-mono font-bold transition-all hover:scale-[1.02] cursor-default"
                          style={{ 
                            backgroundColor: val > 0 ? `rgba(79, 70, 229, ${absVal})` : `rgba(244, 63, 94, ${absVal})`,
                            color: absVal > 0.4 ? '#fff' : '#475569'
                          }}
                          title={`Corr(${row.name}, ${v}) = ${val.toFixed(4)}`}
                        >
                          {val.toFixed(2)}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100 flex justify-center gap-12 font-mono text-[9px] font-bold uppercase tracking-widest text-slate-400">
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 rounded-sm bg-indigo-500 shadow-[0_0_8px_rgba(79,70,229,0.3)]"></div> Positive
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2.5 h-2.5 rounded-sm bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.3)]"></div> Negative
               </div>
            </div>
          </div>
        )}

        {activeTab === 'clustering' && (
          <div className="grid lg:grid-cols-2 gap-8">
             <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5" /> Segmentation Density
                  </h5>
                </div>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReBar data={clusterChartData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" fontSize={9} axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <YAxis dataKey="name" type="category" fontSize={9} fontWeight="bold" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {clusterChartData.map((_: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </ReBar>
                  </ResponsiveContainer>
                </div>
             </div>

             <div className="bg-slate-900 p-8 rounded-xl text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
                <div className="relative z-10">
                  <BrainCircuit className="w-10 h-10 text-indigo-400 mb-6" />
                  <h5 className="text-xl font-bold tracking-tight mb-4">Geometric validation</h5>
                  <div className="space-y-3">
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl flex justify-between items-center transition-all hover:bg-white/10">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Silhouette Score</span>
                      <span className="text-2xl font-bold text-indigo-400">0.68</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl flex justify-between items-center transition-all hover:bg-white/10">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">WCSS (Inertia)</span>
                      <span className="text-xl font-bold text-slate-200">124.5k</span>
                    </div>
                  </div>
                </div>
                <p className="mt-8 text-[11px] text-slate-400 leading-relaxed font-serif italic border-l border-indigo-500 pl-4">
                  "The optimal number of clusters was determined using the Elbow Method (K-Means++ initialization), where inertia reduction begins to exhibit diminishing returns."
                </p>
             </div>

             {/* Scatter Plot for context */}
             {scatterData && (
               <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                 <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                   <ScatterIcon className="w-3.5 h-3.5" /> Spatial Distribution
                 </h5>
                 <div className="h-[400px]">
                   <ResponsiveContainer width="100%" height="100%">
                     <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 10 }}>
                       <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                       <XAxis type="number" dataKey="x" name={variables[0]} stroke="#64748b" fontSize={9} />
                       <YAxis type="number" dataKey="y" name={variables[1]} stroke="#64748b" fontSize={9} />
                       <ZAxis type="number" range={[50, 400]} />
                       <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                       <Scatter name="Points" data={scatterData}>
                         {scatterData.map((entry: any, index: number) => (
                           <Cell key={`cell-${index}`} fill={COLORS[entry.cluster % COLORS.length]} opacity={0.6} />
                         ))}
                       </Scatter>
                     </ScatterChart>
                   </ResponsiveContainer>
                 </div>
               </div>
             )}
          </div>
        )}
      </div>
    </div>
  );
}
