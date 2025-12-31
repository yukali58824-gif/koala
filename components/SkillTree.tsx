
import React, { useRef, useEffect, useState } from 'react';
import { Roadmap } from '../types';
import { ChevronRight, Zap, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface SkillTreeProps {
  roadmap: Roadmap;
}

const SkillTree: React.FC<SkillTreeProps> = ({ roadmap }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const navigate = useNavigate();

  const LEVEL_SPACING = 180;
  const TOP_OFFSET = 100;

  const updatePaths = () => {
    if (!contentRef.current) return;
    const { width } = contentRef.current.getBoundingClientRect();
    if (width === 0) return;

    const newPaths: string[] = [];

    roadmap.connections.forEach(conn => {
      const fromNode = roadmap.nodes.find(n => n.id === conn.from);
      const toNode = roadmap.nodes.find(n => n.id === conn.to);
      
      if (fromNode && toNode) {
        const x1 = (fromNode.position / 100) * width;
        const y1 = fromNode.level * LEVEL_SPACING + TOP_OFFSET;
        const x2 = (toNode.position / 100) * width;
        const y2 = toNode.level * LEVEL_SPACING + TOP_OFFSET;
        
        // 樹狀分支路徑 (S-Curve) - 終點連入底部中心
        const cp1y = y1 + (y2 - y1) * 0.5;
        const cp2y = y1 + (y2 - y1) * 0.5;
        
        newPaths.push(`M ${x1} ${y1} C ${x1} ${cp1y}, ${x2} ${cp2y}, ${x2} ${y2}`);
      }
    });
    setPaths(newPaths);
  };

  useEffect(() => {
    // 延遲更新以確保 DOM 已經渲染完成
    const timer = setTimeout(updatePaths, 100);
    window.addEventListener('resize', updatePaths);
    return () => {
      window.removeEventListener('resize', updatePaths);
      clearTimeout(timer);
    };
  }, [roadmap, roadmap.nodes.length, roadmap.connections.length]);

  const maxLevel = Math.max(...roadmap.nodes.map(n => n.level), 3);

  return (
    <div className="w-full overflow-x-auto bg-slate-50 rounded-[3rem] border border-slate-200 p-8 min-h-[700px] no-scrollbar shadow-inner relative">
      {/* 背景格線系統 */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, 
          backgroundSize: `40px 40px` 
        }}
      ></div>
      
      <div 
        ref={contentRef}
        className="relative mx-auto" 
        style={{ minWidth: '1000px', height: `${(maxLevel + 1) * LEVEL_SPACING + 100}px` }}
      >
        {/* 背景層級標籤 */}
        {Array.from({ length: maxLevel + 1 }).map((_, i) => (
          <div key={i} className="absolute w-full border-t border-slate-200" style={{ top: `${i * LEVEL_SPACING + TOP_OFFSET}px` }}>
            <span className="absolute -top-6 left-4 text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">Tier {i.toString().padStart(2, '0')}</span>
          </div>
        ))}

        {/* SVG 連線層 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3">
              <circle cx="5" cy="5" r="4" fill="#6366f1" fillOpacity="0.3" />
            </marker>
          </defs>
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#6366f1"
              strokeWidth="2"
              strokeOpacity="0.2"
              fill="none"
              markerStart="url(#dot)"
              className="animate-in fade-in duration-500"
            />
          ))}
        </svg>

        {/* 技術節點 */}
        {roadmap.nodes.map((node) => (
          <div
            key={node.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
            style={{ left: `${node.position}%`, top: `${node.level * LEVEL_SPACING + TOP_OFFSET}px` }}
            onClick={() => {
              if (node.courseId) navigate(`/courses/${node.courseId}`);
              else if (node.articleId) navigate(`/content/${node.articleId}`);
            }}
          >
            <div className={`
              w-[180px] p-6 bg-white rounded-[2rem] border-2 transition-all cursor-pointer shadow-[0_15px_30px_rgba(0,0,0,0.06)] text-center
              ${node.id === 'start' 
                ? 'border-indigo-600 ring-8 ring-indigo-50 shadow-indigo-100 shadow-xl' 
                : 'border-slate-100 hover:border-indigo-400 group-hover:-translate-y-1 hover:shadow-2xl'}
            `}>
              <div className={`w-10 h-10 mx-auto rounded-2xl mb-3 flex items-center justify-center transition-colors ${node.id === 'start' ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white'}`}>
                 {node.id === 'start' ? <Sparkles size={20} /> : <Zap size={20} />}
              </div>
              <h4 className="font-black text-slate-900 text-xs tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">
                {node.label}
              </h4>
              <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest line-clamp-1">
                {node.description}
              </p>
              
              {(node.courseId || node.articleId) && (
                <div className="mt-4 flex items-center justify-center space-x-2">
                   <div className="px-2 py-0.5 bg-slate-50 text-slate-400 rounded text-[7px] font-black uppercase tracking-tighter group-hover:bg-indigo-50 group-hover:text-indigo-600">
                      {node.courseId ? 'Full Course' : 'Technical Post'}
                   </div>
                   <ChevronRight size={10} className="text-slate-300 group-hover:translate-x-1 transition-transform group-hover:text-indigo-600" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillTree;
