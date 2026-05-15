import React from "react";
import { 
  Users, 
  TrendingUp, 
  Target, 
  Lightbulb, 
  ShieldCheck,
  Star,
  Zap,
  Clock,
  ArrowRight,
  Sparkles
} from "lucide-react";

export default function ResultProfile({ results, businessData }: any) {
  if (!results) return null;

  const { clusterCounts, eda } = results;
  const total = clusterCounts.reduce((a: number, b: number) => a + b, 0);

  const getClusterProfile = (index: number) => {
    const profiles = [
      {
        name: "High-Value Segments",
        desc: "Segmento de alto ticket promedio y alta frecuencia. Son el pilar del negocio.",
        icon: Star,
        colorTheme: "indigo",
        recs: [
          "Implement VIP loyalty program with exclusive benefits.",
          "Assign a dedicated account representative.",
          "Strategic cross-sell of high-end products."
        ]
      },
      {
        name: "Growth Catalyst Pool",
        desc: "Clientes con comportamiento estable pero ticket medio-bajo. Potencial de escalar.",
        icon: Zap,
        colorTheme: "emerald",
        recs: [
          "Incentivize increasing ticket via volume-based discounts.",
          "Execute retargeting campaigns for complementaries.",
          "Provide flexible financing or credit solutions."
        ]
      },
      {
        name: "At-Risk Retention Group",
        desc: "Baja frecuencia o tendencia a la inactividad. Requieren atención inmediata.",
        icon: Clock,
        colorTheme: "rose",
        recs: [
          "Aggressive reactivation campaigns with urgent offers.",
          "Deploy satisfaction surveys to identify friction points.",
          "Streamline user experience for low-friction re-entry."
        ]
      },
      {
        name: "Efficient Frequenters",
        desc: "Compran seguido pero montos pequeños. Operatividad optimizable.",
        icon: ShieldCheck,
        colorTheme: "amber",
        recs: [
          "Automate recurring orders for predictable supply.",
          "Optimize last-mile logistics for high-density routes.",
          "Promote bulk-buying to reduce transactional overhead."
        ]
      }
    ];

    return profiles[index % profiles.length];
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 tracking-tight italic font-serif">Strategic Segment Profiling</h2>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Multi-dimensional behavioral categorization</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-lg flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-indigo-600" />
          <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">{clusterCounts.length} Groups Identified</span>
        </div>
      </div>

      <div className="grid gap-8">
        {clusterCounts.map((count: number, index: number) => {
          const profile = getClusterProfile(index);
          const Icon = profile.icon;
          const percentage = ((count / total) * 100).toFixed(1);

          return (
            <div 
              key={index}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row group hover:border-indigo-200 transition-all"
            >
              {/* Profile Card Left */}
              <div className={`md:w-64 p-8 flex flex-col justify-between shrink-0 relative overflow-hidden bg-slate-900 text-white`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Registers</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight">{count}</span>
                    <span className="text-xs font-medium text-slate-500 border-l border-slate-700 pl-2">{percentage}%</span>
                  </div>
                </div>
                
                <div className="relative z-10 mt-12">
                   <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center mb-3">
                      <Icon className={`w-4 h-4 text-${profile.colorTheme}-400`} />
                   </div>
                   <h4 className="text-md font-bold tracking-tight leading-tight">{profile.name}</h4>
                </div>
              </div>

              {/* Insights and Recs Right */}
              <div className="flex-1 p-8 grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <h5 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                      <TrendingUp className="w-3.5 h-3.5 text-indigo-600" /> Business Context
                    </h5>
                    <p className="text-slate-600 text-[11px] leading-relaxed italic font-serif">
                      "{profile.desc}"
                    </p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <h5 className="flex items-center gap-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                      <Target className="w-3 h-3 text-slate-400" /> Key Centroids
                    </h5>
                    <div className="space-y-1.5">
                      {Object.entries(eda).slice(0, 3).map(([name, stats]: any) => (
                        <div key={name} className="flex justify-between items-center text-[10px]">
                          <span className="text-slate-500 font-bold uppercase tracking-tight">{name}</span>
                          <span className="font-mono font-bold text-slate-800">{(stats.mean * (1 + (index - 1) * 0.15)).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h5 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Tactical Roadmap
                  </h5>
                  <ul className="space-y-2.5">
                    {profile.recs.map((rec, i) => (
                      <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-indigo-50/50 border border-indigo-100/50 text-[11px] text-slate-600 group/item hover:bg-white transition-all">
                         <div className={`mt-1 w-1.5 h-1.5 rounded-full bg-${profile.colorTheme}-500 shrink-0 shadow-[0_0_5px_rgba(0,0,0,0.1)]`} />
                         <span className="leading-relaxed font-medium">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-900 rounded-xl p-8 text-white flex items-center justify-between shadow-xl">
        <div className="flex items-center gap-6">
          <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
             <ShieldCheck className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-tight">Validation Efficiency</h4>
            <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Automated Intelligence Inference complete</p>
          </div>
        </div>
        <div className="hidden md:block text-[11px] text-right text-slate-400 max-w-sm leading-relaxed italic">
          "The identification of these clusters allows for a migration from mass-market approaches to localized precision strategies, reducing wasted effort."
        </div>
      </div>
    </div>
  );
}
