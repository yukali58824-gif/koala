
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, Clock, BookOpen, 
  Cpu, Search, Calendar,
  Edit3, Trash2, Zap, CheckCircle2,
  Lock, Unlock, ArrowUpRight
} from 'lucide-react';
import { useApp } from '../App';

const ProjectList: React.FC = () => {
  const { projects, setProjects, userRole, roadmaps, purchasedCourseIds } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const canEdit = (projectAuthor: string) => {
    if (userRole === 'admin') return true;
    const currentUser = 'Koala Student';
    return projectAuthor === currentUser;
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('確定要刪除這個專案嗎？')) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  };

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.techStack.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50/50 py-16 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6 shadow-sm border border-slate-100">
               <Zap size={14} className="fill-current" />
               <span>Student Showcase 2025</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
              實戰成果 <br/> <span className="text-indigo-600">展示牆</span>
            </h1>
            <p className="text-slate-500 text-lg font-medium border-l-4 border-indigo-200 pl-6">
              數據化呈現學習歷程：每一項專案都對應了真實的製作時間與課程投入。
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={18} />
              <input 
                type="text"
                placeholder="搜尋技能或專案..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-6 py-4 bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-600 focus:ring-0 w-full md:w-80 font-bold transition-all shadow-sm"
              />
            </div>
            <button 
              onClick={() => navigate('/projects/new')}
              className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-black shadow-xl hover:bg-indigo-600 transition-all active:scale-95 flex items-center space-x-2 shrink-0"
            >
              <Plus size={20} />
              <span>發布作品</span>
            </button>
          </div>
        </header>

        {/* Project Bento List */}
        <div className="space-y-16">
          {filteredProjects.map((project, idx) => {
            const hasEditPermission = canEdit(project.author);
            // 找出關聯課程的 ID 來檢查是否已購買
            const relatedRoadmap = roadmaps.find(r => r.name === project.relatedCourseName);
            const isCoursePurchased = relatedRoadmap?.recommendedCourseIds.some(id => purchasedCourseIds.includes(id));

            return (
              <div 
                key={project.id} 
                className="group relative bg-white rounded-[3rem] overflow-hidden border border-slate-100 flex flex-col lg:flex-row hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700 ease-in-out"
              >
                {/* Image Section */}
                <div className="lg:w-2/5 relative h-72 lg:h-auto overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2000ms]" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent"></div>
                  
                  {/* Status Overlay */}
                  <div className="absolute top-8 left-8">
                    {isCoursePurchased ? (
                      <div className="flex items-center space-x-2 px-3 py-1.5 bg-green-500/90 backdrop-blur-md text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg">
                        <Unlock size={12} />
                        <span>課程已購買 & 掌握</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2 px-3 py-1.5 bg-slate-800/80 backdrop-blur-md text-white/70 rounded-xl text-[10px] font-black uppercase tracking-widest">
                        <Lock size={12} />
                        <span>學習中專案</span>
                      </div>
                    )}
                  </div>

                  {hasEditPermission && (
                    <div className="absolute top-8 right-8 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-500">
                      <button 
                        onClick={() => navigate(`/projects/edit/${project.id}`)}
                        className="p-3 bg-white/90 rounded-xl shadow-lg text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={(e) => handleDelete(project.id, e)}
                        className="p-3 bg-white/90 rounded-xl shadow-lg text-red-500 hover:bg-red-600 hover:text-white transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  )}
                </div>

                {/* Content Panel */}
                <div className="lg:w-3/5 p-10 lg:p-14 flex flex-col justify-center bg-white relative">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-3 text-slate-400">
                      <Calendar size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{project.date}</span>
                    </div>
                    <div className="flex -space-x-2">
                      {project.techStack.slice(0, 3).map((tech, i) => (
                        <div key={i} className="w-8 h-8 rounded-lg bg-indigo-50 border-2 border-white flex items-center justify-center text-[10px] font-black text-indigo-600 uppercase shadow-sm">
                          {tech[0]}
                        </div>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-4xl font-black text-slate-900 mb-6 group-hover:text-indigo-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-500 text-lg font-medium mb-10 leading-relaxed max-w-xl">
                    {project.description}
                  </p>

                  {/* Data Bento Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center space-x-2 text-indigo-600 mb-1">
                        <Clock size={14} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">製作時間</span>
                      </div>
                      <p className="text-lg font-black text-slate-900 mono">{project.productionTime}</p>
                    </div>
                    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                      <div className="flex items-center space-x-2 text-indigo-600 mb-1">
                        <BookOpen size={14} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">學習時長</span>
                      </div>
                      <p className="text-lg font-black text-slate-900 mono">{project.learningDuration}</p>
                    </div>
                    <div className="col-span-2 p-5 bg-indigo-50/30 rounded-2xl border border-indigo-100/50">
                      <div className="flex items-center space-x-2 text-indigo-600 mb-1">
                        <Zap size={14} />
                        <span className="text-[9px] font-black uppercase tracking-widest text-indigo-400">關聯核心課程</span>
                      </div>
                      <p className="text-sm font-black text-indigo-600 truncate">{project.relatedCourseName}</p>
                    </div>
                  </div>

                  {/* Learning Points Icons */}
                  <div className="flex flex-wrap gap-4 mb-10">
                    {project.learningPoints.map((point, i) => (
                      <div key={i} className="flex items-center space-x-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm">
                        <CheckCircle2 size={16} className="text-indigo-500" />
                        <span className="text-xs font-bold text-slate-700">{point}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto pt-8 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={project.authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=${project.author}`} 
                        className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200" 
                        alt=""
                      />
                      <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Developer</p>
                        <p className="text-sm font-black text-slate-900">{project.author}</p>
                      </div>
                    </div>
                    <button className="flex items-center space-x-2 text-indigo-600 font-black text-sm group/btn hover:underline decoration-2 underline-offset-8">
                       <span>查看技術原始碼</span>
                       <ArrowUpRight size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProjectList;
