
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Save, ArrowLeft, Plus, Trash2, Map, Layers, Link as LinkIcon, 
  ChevronRight, Info, MousePointer2, Settings2, Zap,
  GripVertical, Sparkles, GitBranch, GitMerge, Layout
} from 'lucide-react';
import { useApp } from '../App';
import { Roadmap, RoadmapNode, RoadmapConnection } from '../types';

const LEVEL_HEIGHT = 180; 
const CANVAS_PADDING_TOP = 100;
const GRID_SIZE = 40;

const RoadmapEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roadmaps, setRoadmaps, articles, courses, userRole } = useApp();
  const canvasRef = useRef<HTMLDivElement>(null);

  if (userRole !== 'admin') {
    return <div className="py-20 text-center font-black">管理員限定存取</div>;
  }

  const existingRoadmap = id ? roadmaps.find(r => r.id === id) : null;

  const [formData, setFormData] = useState<Partial<Roadmap>>({
    id: id || `rm-${Date.now()}`,
    name: '',
    target: '',
    objective: '',
    level: 'Beginner',
    nodes: [
      { id: 'start', label: '核心起點', description: '所有技術的起源', level: 0, position: 50 }
    ],
    connections: [],
    recommendedCourseIds: []
  });

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('start');
  const [isDragging, setIsDragging] = useState<string | null>(null);

  useEffect(() => {
    if (existingRoadmap) setFormData(existingRoadmap);
  }, [existingRoadmap]);

  const handleMouseDown = (nodeId: string, e: React.MouseEvent) => {
    setIsDragging(nodeId);
    setSelectedNodeId(nodeId);
    e.stopPropagation();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let rawPosition = (x / rect.width) * 100;
    const position = Math.max(5, Math.min(95, Math.round(rawPosition / 5) * 5));
    const level = Math.max(0, Math.round((y - CANVAS_PADDING_TOP) / LEVEL_HEIGHT));

    setFormData(prev => ({
      ...prev,
      nodes: prev.nodes?.map(n => n.id === isDragging ? { ...n, position, level } : n)
    }));
  };

  const handleMouseUp = () => setIsDragging(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRoadmap = formData as Roadmap;
    if (id) setRoadmaps(prev => prev.map(r => r.id === id ? newRoadmap : r));
    else setRoadmaps(prev => [...prev, newRoadmap]);
    navigate('/dashboard');
  };

  const branchFromSelected = () => {
    if (!selectedNodeId) return;
    const parentNode = formData.nodes?.find(n => n.id === selectedNodeId);
    if (!parentNode) return;

    const newNodeId = `node-${Date.now()}`;
    const newNode: RoadmapNode = {
      id: newNodeId,
      label: '新分支節點',
      description: '設定目標內容...',
      level: parentNode.level + 1,
      position: parentNode.position
    };

    setFormData(prev => ({ 
        ...prev, 
        nodes: [...(prev.nodes || []), newNode],
        connections: [...(prev.connections || []), { from: parentNode.id, to: newNodeId }] 
    }));
    setSelectedNodeId(newNodeId);
  };

  const removeNode = (nodeId: string) => {
    if (nodeId === 'start') return alert('起點不可刪除');
    setFormData(prev => ({
      ...prev,
      nodes: prev.nodes?.filter(n => n.id !== nodeId),
      connections: prev.connections?.filter(c => c.from !== nodeId && c.to !== nodeId)
    }));
    setSelectedNodeId('start');
  };

  const selectedNode = formData.nodes?.find(n => n.id === selectedNodeId);
  const maxLevel = Math.max(...(formData.nodes?.map(n => n.level) || [0]), 3);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-indigo-500 flex flex-col overflow-hidden">
      
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-slate-200 bg-white/80 backdrop-blur-xl z-50 shrink-0">
        <div className="flex items-center space-x-6">
          <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-slate-100 rounded-xl transition-all text-slate-400">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight flex items-center space-x-3">
               <GitBranch size={20} className="text-indigo-600" />
               <span className="text-slate-900">技術樹設計師</span>
            </h1>
            <input 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="命名這張技術地圖..."
              className="bg-transparent border-none p-0 text-[10px] text-slate-400 font-bold uppercase tracking-widest focus:ring-0 w-48"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button onClick={handleSubmit} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center space-x-2">
            <Save size={18} /> <span>儲存技術樹</span>
          </button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        
        {/* 交互式樹狀畫布 */}
        <div className="flex-grow relative bg-slate-100 overflow-auto no-scrollbar" onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
          
          {/* 背景格線系統 */}
          <div className="absolute inset-0 opacity-[0.08] pointer-events-none" 
            style={{ 
              backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, 
              backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px` 
            }}
          ></div>

          <div ref={canvasRef} className="relative min-w-[1200px]" style={{ height: `${(maxLevel + 2) * LEVEL_HEIGHT}px` }}>
            
            {/* Tier 標籤 */}
            {Array.from({ length: maxLevel + 2 }).map((_, i) => (
              <div key={i} className="absolute w-full border-t border-slate-200 flex items-center" style={{ top: `${i * LEVEL_HEIGHT + CANVAS_PADDING_TOP}px` }}>
                <span className="ml-8 -mt-3.5 px-3 py-1 bg-white border border-slate-200 rounded-full text-[9px] font-black text-slate-400 uppercase tracking-[0.3em] shadow-sm">Tier {i.toString().padStart(2, '0')}</span>
              </div>
            ))}

            {/* SVG 連線層 */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <marker id="dot-edit" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4"><circle cx="5" cy="5" r="3" fill="#6366f1" /></marker>
              </defs>
              {formData.connections?.map((conn, idx) => {
                const from = formData.nodes?.find(n => n.id === conn.from);
                const to = formData.nodes?.find(n => n.id === conn.to);
                if (!from || !to || !canvasRef.current) return null;
                
                const w = canvasRef.current.clientWidth;
                const x1 = (from.position / 100) * w;
                const y1 = from.level * LEVEL_HEIGHT + CANVAS_PADDING_TOP;
                const x2 = (to.position / 100) * w;
                const y2 = to.level * LEVEL_HEIGHT + CANVAS_PADDING_TOP;

                const cp1y = y1 + (y2 - y1) * 0.5;
                const cp2y = y1 + (y2 - y1) * 0.5;

                const isActive = selectedNodeId === from.id || selectedNodeId === to.id;

                return (
                  <path 
                    key={idx}
                    d={`M ${x1} ${y1} C ${x1} ${cp1y}, ${x2} ${cp2y}, ${x2} ${y2}`}
                    fill="none" 
                    stroke={isActive ? "#6366f1" : "#cbd5e1"} 
                    strokeWidth={isActive ? "3" : "2"} 
                    strokeOpacity={isActive ? "1" : "0.5"}
                    strokeDasharray={isActive ? "none" : "5,5"}
                    className="transition-all duration-300"
                    markerStart="url(#dot-edit)"
                  />
                );
              })}
            </svg>

            {/* 節點 */}
            {formData.nodes?.map((node) => (
              <div
                key={node.id}
                onMouseDown={(e) => handleMouseDown(node.id, e)}
                className={`
                  absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-all cursor-grab active:cursor-grabbing select-none group/node
                  ${selectedNodeId === node.id ? 'scale-110 z-30' : 'hover:scale-105'}
                `}
                style={{ left: `${node.position}%`, top: `${node.level * LEVEL_HEIGHT + CANVAS_PADDING_TOP}px` }}
              >
                <div className={`
                  p-5 rounded-3xl border-2 min-w-[160px] text-center shadow-[0_15px_45px_rgba(0,0,0,0.08)] transition-all
                  ${selectedNodeId === node.id 
                    ? 'bg-white border-indigo-600 ring-8 ring-indigo-50 shadow-indigo-100 shadow-2xl' 
                    : 'bg-white border-transparent group-hover/node:border-indigo-400'}
                `}>
                   <div className={`w-10 h-10 mx-auto rounded-2xl mb-3 flex items-center justify-center transition-colors ${selectedNodeId === node.id ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-400'}`}>
                      {node.id === 'start' ? <Sparkles size={20} /> : <Zap size={20} />}
                   </div>
                   <h4 className="font-black text-slate-900 text-xs tracking-tight mb-1">{node.label}</h4>
                   <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                      {node.articleId ? 'Article' : node.courseId ? 'Course' : 'Concept'}
                   </div>
                </div>

                {/* 快速分支按鈕 */}
                {!isDragging && (
                  <button 
                    onClick={(e) => { e.stopPropagation(); branchFromSelected(); }}
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-xl opacity-0 group-hover/node:opacity-100 hover:bg-indigo-500 transition-all scale-75 group-hover/node:scale-100 z-40"
                  >
                    <Plus size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 右側屬性控制台 */}
        <aside className="w-[400px] bg-white border-l border-slate-200 flex flex-col shrink-0 z-50">
           <div className="p-8 border-b border-slate-200 flex items-center justify-between">
              <div>
                 <h2 className="font-black text-sm uppercase tracking-widest text-indigo-600">節點配置</h2>
                 <p className="text-[10px] text-slate-400 font-bold uppercase">Node Inspector</p>
              </div>
              <div className="p-2 bg-slate-50 rounded-xl"><Settings2 size={16} className="text-slate-400" /></div>
           </div>

           <div className="flex-grow overflow-y-auto p-8 space-y-8 no-scrollbar">
              {selectedNode ? (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">節點標籤</label>
                      <input 
                        type="text" value={selectedNode.label} 
                        onChange={e => setFormData(prev => ({ ...prev, nodes: prev.nodes?.map(n => n.id === selectedNodeId ? { ...n, label: e.target.value } : n) }))}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-indigo-500"
                      />
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">學習內容關聯</label>
                      <select 
                        value={selectedNode.articleId || selectedNode.courseId || ''}
                        onChange={e => {
                          const val = e.target.value;
                          const isArticle = articles.some(a => a.id === val);
                          setFormData(prev => ({
                            ...prev, nodes: prev.nodes?.map(n => n.id === selectedNodeId ? { ...n, articleId: isArticle ? val : undefined, courseId: !isArticle && val ? val : undefined } : n)
                          }));
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs font-bold text-slate-900 appearance-none"
                      >
                        <option value="">純概念節點</option>
                        <optgroup label="教學文章">
                          {articles.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
                        </optgroup>
                        <optgroup label="推薦課程">
                          {courses.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </optgroup>
                      </select>
                   </div>

                   <div className="pt-6 border-t border-slate-100 space-y-4">
                      <div className="flex items-center justify-between">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">連線拓撲</h4>
                        <button onClick={branchFromSelected} className="text-[10px] font-black text-indigo-600 hover:text-indigo-700 flex items-center">
                           <GitBranch size={12} className="mr-1" /> 新增子分支
                        </button>
                      </div>

                      <div className="space-y-2">
                        {formData.connections?.filter(c => c.from === selectedNodeId || c.to === selectedNodeId).map((conn, idx) => {
                          const isFrom = conn.from === selectedNodeId;
                          return (
                            <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group">
                               <div className="flex items-center space-x-2 text-[10px] font-bold">
                                  <span className={isFrom ? 'text-indigo-600' : 'text-slate-400'}>{formData.nodes?.find(n => n.id === conn.from)?.label}</span>
                                  <ChevronRight size={10} className="text-slate-300" />
                                  <span className={!isFrom ? 'text-indigo-600' : 'text-slate-400'}>{formData.nodes?.find(n => n.id === conn.to)?.label}</span>
                               </div>
                               <button onClick={() => setFormData(prev => ({ ...prev, connections: prev.connections?.filter(c => c !== conn) }))} className="opacity-0 group-hover:opacity-100 p-1 text-red-500/50 hover:text-red-500">
                                  <Trash2 size={12} />
                               </button>
                            </div>
                          );
                        })}
                      </div>
                   </div>

                   {selectedNodeId !== 'start' && (
                     <button onClick={() => removeNode(selectedNodeId!)} className="w-full py-4 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                        刪除節點
                     </button>
                   )}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center opacity-40 text-center">
                   <Layout size={48} className="mb-4 text-slate-200" />
                   <p className="text-xs font-bold uppercase tracking-widest text-slate-400">選取節點開始設計</p>
                </div>
              )}
           </div>

           <div className="p-8 bg-slate-50 border-t border-slate-200">
              <div className="flex items-center justify-between mb-2">
                 <span className="text-[10px] font-black text-slate-400 uppercase">路徑分級</span>
                 <div className="px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded text-[8px] font-black uppercase tracking-tighter">{formData.level}</div>
              </div>
              <div className="text-xs font-bold text-slate-600 mb-1">{formData.nodes?.length} 節點 · {formData.connections?.length} 分支</div>
           </div>
        </aside>
      </div>
    </div>
  );
};

export default RoadmapEdit;
