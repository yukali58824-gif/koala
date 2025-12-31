
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, MessageCircle, Heart, Plus, MoreHorizontal } from 'lucide-react';
import { useApp } from '../App';

type TabType = 'For you' | 'Featured' | 'Python' | 'AI Agents';

const ContentHub: React.FC = () => {
  const { articles, userRole } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('For you');

  // 過濾文章邏輯
  const filteredArticles = articles.filter(article => {
    if (activeTab === 'For you') return true;
    if (activeTab === 'Featured') {
      // 假設拍手數超過 1K 的為精選文章
      const claps = article.claps.includes('K') ? parseFloat(article.claps) * 1000 : parseInt(article.claps);
      return claps >= 1000;
    }
    if (activeTab === 'Python') return article.category === 'Python';
    if (activeTab === 'AI Agents') {
      return article.category === 'AI' || article.tags.some(tag => tag.toLowerCase().includes('agent'));
    }
    return true;
  });

  const tabs: TabType[] = ['For you', 'Featured', 'Python', 'AI Agents'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Article Feed */}
        <div className="flex-grow">
          <div className="flex items-center justify-between border-b border-slate-100 mb-8 pb-0.5">
            <div className="flex items-center space-x-6 overflow-x-auto no-scrollbar">
              {tabs.map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 transition-all text-sm whitespace-nowrap ${
                    activeTab === tab 
                      ? 'border-b-2 border-slate-900 font-bold text-slate-900' 
                      : 'text-slate-500 hover:text-slate-900 font-medium'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            {userRole === 'admin' && (
              <Link to="/content/new" className="flex items-center space-x-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-bold text-xs hover:bg-indigo-700 transition-all mb-3 shrink-0 ml-4 shadow-sm shadow-indigo-100">
                <Plus size={14} />
                <span>新增文章</span>
              </Link>
            )}
          </div>

          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article) => {
                const authorAvatarUrl = article.authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=koala_${encodeURIComponent(article.author)}`;
                
                return (
                  <article key={article.id} className="flex flex-col sm:flex-row gap-6 group">
                    <div className="flex-grow">
                      <div className="flex items-center space-x-2 mb-2 text-xs">
                        <img src={authorAvatarUrl} alt="" className="w-5 h-5 rounded-full" />
                        <span className="font-bold text-slate-900">{article.author}</span>
                        <span className="text-slate-400">in</span>
                        <span className="font-medium text-slate-700">{article.category} Collective</span>
                      </div>
                      
                      <Link to={`/content/${article.id}`}>
                        <h2 className="text-xl font-black text-slate-900 mb-1 leading-tight group-hover:underline group-hover:text-indigo-600 transition-colors">
                          {article.title}
                        </h2>
                        <p className="text-slate-500 text-sm mb-4 line-clamp-2 md:line-clamp-3 leading-relaxed font-medium">
                          {article.subtitle || article.summary}
                        </p>
                      </Link>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center space-x-4 text-xs text-slate-500">
                          <span className="flex items-center">
                            <span className="text-orange-400 mr-1">✦</span>
                            {article.date}
                          </span>
                          <span className="flex items-center">
                            <Heart size={14} className="mr-1" />
                            {article.claps}
                          </span>
                          <span className="flex items-center">
                            <MessageCircle size={14} className="mr-1" />
                            {article.comments}
                          </span>
                        </div>
                        <div className="flex items-center space-x-3 text-slate-400">
                           <button className="hover:text-slate-900 transition-colors"><Bookmark size={18} /></button>
                           <button className="hover:text-slate-900 transition-colors"><MoreHorizontal size={18} /></button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="w-full sm:w-32 md:w-48 h-24 sm:h-32 rounded-xl bg-slate-100 overflow-hidden shrink-0 shadow-sm border border-slate-100">
                       <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="py-32 text-center">
                <div className="text-slate-300 mb-4 flex justify-center">
                  <Bookmark size={48} strokeWidth={1} />
                </div>
                <p className="text-slate-400 italic font-medium">
                  此分類下目前沒有相關文章。
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:w-80 shrink-0 space-y-10">
          <section>
            <h3 className="font-bold text-slate-900 mb-4 tracking-tight">Recommended topics</h3>
            <div className="flex flex-wrap gap-2">
              {['Technology', 'Relationships', 'Self Improvement', 'Machine Learning', 'Writing', 'Politics', 'AI Agents'].map(tag => (
                <button 
                  key={tag} 
                  onClick={() => {
                    if(tag === 'AI Agents') setActiveTab('AI Agents');
                    // 其他標籤可以擴展為獨立路由或進階搜尋
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-full text-xs font-semibold transition-colors border border-transparent hover:border-slate-300"
                >
                  {tag}
                </button>
              ))}
            </div>
            <button className="mt-6 text-xs font-bold text-indigo-600 hover:underline flex items-center">
              See more topics
            </button>
          </section>

          <section className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-2">Reading list</h3>
            <p className="text-xs text-slate-500 mb-6 leading-relaxed">Click the bookmark icon on any story to easily add it to your reading list or a custom list.</p>
            <button className="w-full py-3 bg-slate-900 text-white rounded-2xl text-xs font-black hover:bg-slate-800 transition-all shadow-lg active:scale-95">Start reading</button>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default ContentHub;
