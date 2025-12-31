
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Plus, Edit2, Trash2, Code, Shield, User, 
  BookOpen, ExternalLink, Map, Activity, Layers, CheckCircle, Rocket, Settings2
} from 'lucide-react';
import { useApp } from '../App';
import { Roadmap, Article, ExternalCourse, Project } from '../types';

type AdminTab = 'articles' | 'roadmaps' | 'courses' | 'projects';

const Dashboard: React.FC = () => {
  const { 
    userRole, setUserRole, 
    articles, setArticles,
    roadmaps, setRoadmaps,
    courses, setCourses,
    projects, setProjects
  } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('articles');

  const handleDeleteArticle = (id: string) => {
    if (confirm('確定要刪除這篇文章嗎？')) {
      setArticles(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('確定要刪除這門課程嗎？')) {
      setCourses(prev => prev.filter(c => c.id !== id));
    }
  };

  const handleDeleteRoadmap = (id: string) => {
    if (confirm('確定要刪除這個學習路徑嗎？這會移除所有的節點與配置。')) {
      setRoadmaps(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('確定要刪除這個專案展示嗎？')) {
      setProjects(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          <aside className="md:w-64 shrink-0">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 text-center relative overflow-hidden shadow-sm sticky top-24">
              <div className="w-24 h-24 mx-auto bg-indigo-100 rounded-3xl mb-4 flex items-center justify-center border-4 border-white shadow-inner overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=koala_${userRole}&backgroundColor=f1f5f9`} alt="Avatar" />
              </div>
              <h2 className="font-bold text-slate-900 text-lg">{userRole === 'admin' ? 'Koala Admin' : 'Koala Student'}</h2>
              <p className="text-xs text-slate-400 mb-6 uppercase tracking-widest font-bold">已登入身分</p>
              
              <button 
                onClick={() => setUserRole(userRole === 'admin' ? 'student' : 'admin')}
                className="w-full flex items-center justify-center space-x-2 py-2.5 bg-slate-900 text-white text-xs rounded-xl hover:bg-slate-800 transition-all font-bold"
              >
                {userRole === 'admin' ? <User size={14} /> : <Shield size={14} />}
                <span>切換為 {userRole === 'admin' ? '學生' : '管理員'}</span>
              </button>
            </div>
          </aside>

          <main className="flex-grow">
            {userRole === 'admin' ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 bg-white p-1 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
                    {(['articles', 'roadmaps', 'courses', 'projects'] as AdminTab[]).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                          activeTab === tab ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  
                  <Link 
                    to={
                      activeTab === 'articles' ? '/content/new' : 
                      activeTab === 'courses' ? '/courses/new' : 
                      activeTab === 'projects' ? '/projects/new' : 
                      '/roadmap/new'
                    }
                    className="flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 shrink-0 ml-4"
                  >
                    <Plus size={16} />
                    <span>新增 {activeTab.slice(0, -1)}</span>
                  </Link>
                </div>

                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                  {/* Articles Management */}
                  {activeTab === 'articles' && (
                    <div className="divide-y divide-slate-100">
                      {articles.map(article => (
                        <div key={article.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <img src={article.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                            <div>
                              <div className="font-bold text-slate-900">{article.title}</div>
                              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{article.category} · {article.date}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Link to={`/content/edit/${article.id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={18} /></Link>
                            <button onClick={() => handleDeleteArticle(article.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Roadmaps Management */}
                  {activeTab === 'roadmaps' && (
                    <div className="divide-y divide-slate-100">
                      {roadmaps.map(rm => (
                        <div key={rm.id} className="p-6 hover:bg-slate-50 transition-colors">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm">
                                <Map size={24} />
                              </div>
                              <div>
                                <div className="font-bold text-slate-900 text-lg">{rm.name}</div>
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                                  {rm.level} · {rm.nodes.length} 個節點 · {rm.connections.length} 條連線
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Link 
                                to={`/roadmap/edit/${rm.id}`} 
                                className="flex items-center space-x-2 px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg"
                              >
                                <Settings2 size={14} />
                                <span>配置路徑</span>
                              </Link>
                              <button onClick={() => handleDeleteRoadmap(rm.id)} className="p-3 text-slate-400 hover:text-red-600 transition-colors">
                                <Trash2 size={20} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                      {roadmaps.length === 0 && (
                        <div className="p-20 text-center text-slate-400">目前沒有學習路徑</div>
                      )}
                    </div>
                  )}

                  {/* Courses Management */}
                  {activeTab === 'courses' && (
                    <div className="divide-y divide-slate-100">
                      {courses.map(course => (
                        <div key={course.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <img src={course.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                            <div>
                              <div className="font-bold text-slate-900">{course.title}</div>
                              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">{course.platform} · {course.difficulty}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Link to={`/courses/edit/${course.id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={18} /></Link>
                            <button onClick={() => handleDeleteCourse(course.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Projects Management */}
                  {activeTab === 'projects' && (
                    <div className="divide-y divide-slate-100">
                      {projects.map(project => (
                        <div key={project.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                          <div className="flex items-center space-x-4">
                            <img src={project.imageUrl} className="w-12 h-12 rounded-xl object-cover" />
                            <div>
                              <div className="font-bold text-slate-900">{project.title}</div>
                              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">By {project.author} · {project.date}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Link to={`/projects/edit/${project.id}`} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><Edit2 size={18} /></Link>
                            <button onClick={() => handleDeleteProject(project.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={18} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Student Progress View */
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-3 mb-4 text-indigo-600">
                      <Activity size={24} />
                      <h3 className="font-bold text-slate-900">學習進度</h3>
                    </div>
                    <div className="text-3xl font-black text-slate-900 mb-1">12 / 45</div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">已完成單元</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-3 mb-4 text-orange-600">
                      <Rocket size={24} />
                      <h3 className="font-bold text-slate-900">我的專案</h3>
                    </div>
                    <div className="text-3xl font-black text-slate-900 mb-1">
                      {projects.filter(p => p.author === 'Koala Student').length}
                    </div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">已發佈作品</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <div className="flex items-center space-x-3 mb-4 text-green-600">
                      <CheckCircle size={24} />
                      <h3 className="font-bold text-slate-900">完成證書</h3>
                    </div>
                    <div className="text-3xl font-black text-slate-900 mb-1">2</div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">已取得認證</p>
                  </div>
                </div>

                <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-indigo-100">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-xl font-black">準備好展示你的實戰成果了嗎？</h3>
                    <p className="text-indigo-100 text-sm">上傳你的專案，獲取導師反饋並與其他學員交流。</p>
                  </div>
                  <Link to="/projects/new" className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-black text-sm hover:scale-105 transition-all shadow-lg whitespace-nowrap">
                    立即上傳專案成果
                  </Link>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
