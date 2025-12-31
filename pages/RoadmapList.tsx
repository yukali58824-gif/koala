
import React from 'react';
import { useApp } from '../App';
import SkillTree from '../components/SkillTree';
import { Map, Info, MousePointer2 } from 'lucide-react';

const RoadmapList: React.FC = () => {
  const { roadmaps } = useApp();

  return (
    <div className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 text-center">
          <div className="inline-flex p-4 bg-indigo-600 text-white rounded-[2rem] mb-8 shadow-2xl shadow-indigo-100 animate-in zoom-in-50 duration-700">
            <Map size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter">
            技術成長地圖
          </h1>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            我們將龐大的技術體系拆解為可執行的步驟。跟隨導航，每一步都能看見自己的進步。
          </p>
        </header>

        <div className="space-y-32">
          {roadmaps.map((roadmap) => (
            <div key={roadmap.id} className="space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between px-4 gap-4">
                <div className="space-y-2">
                  <div className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest">
                    {roadmap.level} Path
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight">{roadmap.name}</h2>
                  <p className="text-slate-400 text-sm font-medium">{roadmap.objective}</p>
                </div>
                <div className="flex items-center space-x-4 text-slate-400 text-xs font-bold uppercase tracking-widest bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                  <MousePointer2 size={14} className="animate-pulse" />
                  <span>按住 Shift 滾動或滑動以查看完整地圖</span>
                </div>
              </div>

              <SkillTree roadmap={roadmap} />
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 md:p-20 bg-slate-900 rounded-[4rem] text-center relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full group-hover:scale-125 transition-transform duration-1000"></div>
           <div className="relative z-10">
             <h3 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight">迷失在學習汪洋中？</h3>
             <p className="text-slate-400 mb-10 max-w-xl mx-auto text-lg leading-relaxed">
               點擊右下角的 AI 學習助手，告訴我們你的目標，讓我們為你推薦最適合的起點。
             </p>
             <button className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-sm hover:bg-indigo-50 transition-all shadow-2xl active:scale-95">
               獲取 AI 學習建議
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapList;
