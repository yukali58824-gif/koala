
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ExternalLink, Users, Clock, Bookmark, PlayCircle, CheckCircle2, ShoppingCart } from 'lucide-react';
import { useApp } from '../App';

const CourseList: React.FC = () => {
  const { courses, purchasedCourseIds, togglePurchaseCourse } = useApp();
  const navigate = useNavigate();

  return (
    <div className="py-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">精選推薦課程</h1>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed font-medium">
              我們為您篩選出的高品質課程。點擊卡片查看詳細大綱，或標記您已購買的課程。
            </p>
          </div>
          <div className="px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-4">
             <div className="flex flex-col items-center">
                <span className="text-xl font-black text-indigo-600">{purchasedCourseIds.length}</span>
                <span className="text-[9px] font-black text-slate-400 uppercase">已購課程</span>
             </div>
             <div className="w-px h-8 bg-slate-100"></div>
             <div className="flex flex-col items-center">
                <span className="text-xl font-black text-slate-900">{courses.length}</span>
                <span className="text-[9px] font-black text-slate-400 uppercase">全部推薦</span>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {courses.map((course) => {
            const isPurchased = purchasedCourseIds.includes(course.id);
            
            return (
              <div 
                key={course.id} 
                onClick={() => navigate(`/courses/${course.id}`)}
                className={`group bg-white rounded-[2.5rem] border-2 overflow-hidden transition-all duration-500 cursor-pointer ${
                  isPurchased ? 'border-green-500/50 shadow-xl shadow-green-500/5' : 'border-slate-100 hover:border-indigo-200 hover:shadow-2xl hover:-translate-y-1'
                }`}
              >
                <div className="aspect-video relative overflow-hidden">
                  <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Status Badges */}
                  <div className="absolute top-6 left-6 flex space-x-2">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-indigo-600 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">
                      {course.difficulty}
                    </span>
                    {isPurchased && (
                      <span className="px-3 py-1 bg-green-500 text-white rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center animate-in zoom-in-50">
                        <CheckCircle2 size={12} className="mr-1" /> 已購入
                      </span>
                    )}
                  </div>

                  {/* Mark as Purchased Toggle - 阻止事件冒泡 */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation(); // 阻止跳轉到詳情頁
                      togglePurchaseCourse(course.id);
                    }}
                    className={`absolute bottom-6 right-6 p-3 rounded-2xl shadow-xl transition-all active:scale-90 z-10 ${
                      isPurchased 
                        ? 'bg-green-500 text-white hover:bg-green-600' 
                        : 'bg-white/90 backdrop-blur-md text-slate-400 hover:text-indigo-600'
                    }`}
                    title={isPurchased ? "取消標記" : "標記為已購買"}
                  >
                    <ShoppingCart size={20} className={isPurchased ? 'fill-current' : ''} />
                  </button>
                </div>
                
                <div className="p-10">
                  <div className="flex items-center space-x-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
                    <span className="text-indigo-600 font-bold">{course.platform}</span>
                    <span>•</span>
                    <span>{course.units} 單元</span>
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-900 mb-4 leading-[1.2] group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  
                  <p className="text-sm text-slate-500 line-clamp-2 mb-8 leading-relaxed font-medium">
                    {course.description}
                  </p>

                  <div className="grid grid-cols-3 gap-4 border-t border-slate-50 pt-8 mb-10">
                    <div className="text-center">
                      <Clock size={16} className="text-slate-300 mx-auto mb-2" />
                      <div className="text-xs font-black text-slate-900">{course.hours}h</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">時長</div>
                    </div>
                    <div className="text-center">
                      <Users size={16} className="text-slate-300 mx-auto mb-2" />
                      <div className="text-xs font-black text-slate-900">{course.students}</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">學員</div>
                    </div>
                    <div className="text-center">
                      <Bookmark size={16} className="text-slate-300 mx-auto mb-2" />
                      <div className="text-xs font-black text-slate-900">{course.bookmarks}</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">收藏</div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="flex-grow flex items-center justify-center space-x-2 py-4 bg-slate-900 text-white rounded-2xl font-black text-sm group-hover:bg-indigo-600 transition-all shadow-xl">
                      <PlayCircle size={20} />
                      <span>查看單元細節</span>
                    </div>
                    <a 
                      href={course.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()} // 阻止跳轉到詳情頁
                      className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all border border-indigo-100 shrink-0"
                    >
                      <ExternalLink size={20} />
                    </a>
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

export default CourseList;
