
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Clock, Map, ExternalLink, ChevronDown, ChevronUp, 
  PlayCircle, FileText, CheckCircle2, Video, ClipboardList, Zap, Play
} from 'lucide-react';
import { useApp } from '../App';

const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, roadmaps } = useApp();
  const course = courses.find(c => c.id === id);
  
  // 追蹤哪些章節是展開的
  const [expandedChapters, setExpandedChapters] = useState<string[]>(course ? [course.chapters[0]?.id] : []);

  if (!course) return <div className="py-20 text-center">找不到該課程</div>;

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters(prev => 
      prev.includes(chapterId) ? prev.filter(id => id !== chapterId) : [...prev, chapterId]
    );
  };

  const expandAll = () => setExpandedChapters(course.chapters.map(c => c.id));
  const collapseAll = () => setExpandedChapters([]);

  const linkedRoadmaps = roadmaps.filter(r => r.recommendedCourseIds.includes(course.id));

  return (
    <div className="bg-white min-h-screen selection:bg-indigo-500 selection:text-white">
      {/* Hero Section */}
      <section className="bg-slate-900 pt-24 pb-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button onClick={() => navigate('/courses')} className="flex items-center text-slate-400 hover:text-white mb-10 transition-colors font-bold group">
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 返回課程列表
          </button>
          
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-grow">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-indigo-600 text-white rounded-lg text-[10px] font-black uppercase tracking-widest mb-8 shadow-lg shadow-indigo-900/20">
                <Zap size={14} className="fill-current" />
                <span>{course.difficulty} 推薦課程</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
                {course.title}
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                {course.description}
              </p>
            </div>
            <div className="w-full lg:w-96 shrink-0">
               <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-slate-800/50">
                  <div className="aspect-video rounded-2xl overflow-hidden mb-8 shadow-inner bg-slate-100">
                    <img src={course.imageUrl} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="space-y-4">
                    <a 
                      href={course.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black flex items-center justify-center space-x-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
                    >
                      <span>前往平台學習</span>
                      <ExternalLink size={20} />
                    </a>
                    <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      此連結將帶您前往第三方平台
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Syllabus Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Syllabus Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b-2 border-slate-100 gap-4">
             <div>
               <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">單元大綱</h2>
               <div className="flex items-center space-x-3 text-sm font-bold text-slate-400">
                 <span className="text-indigo-600">{course.chapters.length}</span> 章 
                 <span className="text-indigo-600">{course.chapters.reduce((acc, c) => acc + c.units.length, 0)}</span> 單元 
                 <span className="w-1 h-1 bg-slate-200 rounded-full"></span>
                 總時長 {course.hours} 小時
               </div>
             </div>
             <button 
                onClick={expandedChapters.length === course.chapters.length ? collapseAll : expandAll}
                className="text-indigo-600 font-black text-xs uppercase tracking-widest hover:text-indigo-800 transition-colors py-2 px-4 bg-white rounded-xl border border-slate-100 shadow-sm"
             >
                {expandedChapters.length === course.chapters.length ? '全部收合' : '全部展開'}
             </button>
          </div>

          {/* Chapters List */}
          <div className="space-y-6">
            {course.chapters.map((chapter, idx) => {
              const isExpanded = expandedChapters.includes(chapter.id);
              return (
                <div key={chapter.id} className={`bg-white rounded-[2rem] overflow-hidden border transition-all duration-500 ${isExpanded ? 'border-indigo-200 shadow-xl shadow-indigo-500/5' : 'border-slate-100 hover:border-indigo-100'}`}>
                  {/* Chapter Header */}
                  <button 
                    onClick={() => toggleChapter(chapter.id)}
                    className={`w-full flex items-center justify-between p-6 md:p-8 transition-all ${isExpanded ? 'bg-indigo-50/50' : 'hover:bg-slate-50'}`}
                  >
                    <div className="flex items-center space-x-5">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black transition-all ${isExpanded ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-slate-100 text-slate-400'}`}>
                        {idx + 1}
                      </div>
                      <span className={`font-black text-xl tracking-tight transition-colors ${isExpanded ? 'text-indigo-900' : 'text-slate-700'}`}>
                        {chapter.title}
                      </span>
                    </div>
                    <div className={`p-2 rounded-lg transition-all ${isExpanded ? 'bg-indigo-100 text-indigo-600 rotate-180' : 'text-slate-300'}`}>
                      <ChevronDown size={20} />
                    </div>
                  </button>

                  {/* Units Content */}
                  <div className={`transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1500px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="bg-white p-4 md:p-8 pt-0 space-y-2">
                       {chapter.units.map((unit) => (
                         <div key={unit.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-indigo-50/30 group cursor-pointer transition-all border border-transparent hover:border-indigo-50">
                            <div className="flex items-center space-x-5">
                               <div className="text-slate-300 group-hover:text-indigo-600 transition-colors">
                                  {unit.type === 'video' ? <Video size={20} /> : <ClipboardList size={20} />}
                               </div>
                               <div className="flex flex-col md:flex-row md:items-center md:space-x-4 gap-1">
                                  <span className="text-sm font-bold text-slate-600 group-hover:text-indigo-900 transition-colors leading-tight">
                                    {unit.title}
                                  </span>
                               </div>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                              {unit.isPreview && unit.previewUrl && (
                                <a 
                                  href={unit.previewUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center px-3 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-lg shadow-sm hover:bg-indigo-700 transition-all uppercase tracking-tighter"
                                >
                                  <Play size={10} className="mr-1 fill-current" /> 試看單元
                                </a>
                              )}
                              <div className="text-[11px] text-slate-400 font-black mono group-hover:text-indigo-400 transition-colors shrink-0">
                                {unit.duration}
                              </div>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Linked Roadmaps */}
          <div className="mt-24 pt-20 border-t border-slate-100">
             <div className="bg-indigo-900 p-10 md:p-14 rounded-[3.5rem] border border-indigo-800 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/3 group-hover:scale-125 transition-transform duration-1000"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center space-x-4 mb-8">
                    <div className="p-4 bg-indigo-800/50 backdrop-blur-md rounded-2xl text-white shadow-lg border border-indigo-700">
                      <Map size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white tracking-tight">整合學習路徑</h3>
                      <p className="text-indigo-300 text-sm font-medium">完成此課程後，您可以繼續在以下路徑深造</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {linkedRoadmaps.map(rm => (
                       <button 
                        key={rm.id} 
                        onClick={() => navigate('/roadmap')} 
                        className="p-6 bg-white/5 backdrop-blur-md rounded-2xl border border-indigo-700/50 hover:bg-white/10 hover:border-indigo-400 transition-all text-left group/card"
                       >
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1 group-hover/card:text-indigo-300">Recommended Path</p>
                          <div className="flex items-center justify-between">
                            <p className="font-black text-lg text-white group-hover/card:translate-x-1 transition-transform">{rm.name}</p>
                            <ArrowLeft className="rotate-180 text-indigo-500 group-hover/card:text-white" size={20} />
                          </div>
                       </button>
                     ))}
                  </div>
                </div>
             </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default CourseDetail;
