
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronRight, Zap, Clock, BookOpen, GraduationCap, Sparkles, Map, Users, Layout } from 'lucide-react';
import { ROADMAPS } from '../constants';
import { useApp } from '../App';

const Home: React.FC = () => {
  const { articles } = useApp();

  return (
    <div className="bg-white">
      {/* Hero Section - 雙欄式佈局 */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-24 md:pb-32 bg-white">
        {/* 背景裝飾 */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-32 -z-10"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-8">
            
            {/* 左側：文案區塊 */}
            <div className="flex-1 space-y-12 text-center lg:text-left z-10">
              <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-2xl text-[11px] font-black uppercase tracking-widest border border-indigo-100 animate-fade-in shadow-sm">
                <Sparkles size={14} className="fill-current text-indigo-500" />
                <span>AI 世代 · 用程式創作</span>
              </div>
              
              <div className="space-y-6">
                <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter leading-[0.85]">
                  Koala <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Academy</span>
                </h1>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-700 tracking-tight">
                  發揮你的 <span className="text-orange-500">熱情</span> 和 <span className="text-indigo-600">潛力</span><br/>
                  創造屬於自己的作品
                </h2>
              </div>
              
              <div className="space-y-5 max-w-md mx-auto lg:mx-0">
                <div className="flex items-center space-x-4 text-slate-600 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <Clock size={24} />
                  </div>
                  <span className="text-xl font-black">時間性價比高</span>
                </div>
                <div className="flex items-center space-x-4 text-slate-600 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <Zap size={24} />
                  </div>
                  <span className="text-xl font-black">豐富的程式模板</span>
                </div>
                <div className="flex items-center space-x-4 text-slate-600 group">
                  <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <GraduationCap size={24} />
                  </div>
                  <span className="text-xl font-black">終生學習</span>
                </div>
              </div>

              {/* 呼籲按鈕加大 */}
              <div className="pt-6 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
                <Link to="/roadmap" className="relative group w-full sm:w-auto overflow-hidden px-14 py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 active:scale-95 text-center">
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <span>免費課程</span>
                    <ArrowRight size={20} />
                  </span>
                  <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shine" />
                </Link>
                <Link to="/content" className="w-full sm:w-auto px-12 py-6 bg-white text-slate-900 border-2 border-slate-100 rounded-[2rem] font-black text-xl hover:border-indigo-200 hover:bg-slate-50 transition-all text-center">
                  閱讀教學文章
                </Link>
              </div>
            </div>

            {/* 右側：Mockup 視覺區塊 */}
            <div className="flex-1 relative w-full max-w-2xl">
              <div className="relative aspect-[4/3] w-full">
                {/* 底層：筆電開發場景 */}
                <div className="absolute top-10 right-0 w-[95%] h-[90%] rounded-[4rem] overflow-hidden shadow-2xl rotate-2 transition-transform hover:rotate-0 duration-700 border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200" 
                    alt="Code Gym Laptop" 
                    className="w-full h-full object-cover grayscale-[0.2]"
                  />
                  <div className="absolute inset-0 bg-indigo-900/10"></div>
                </div>

                {/* 中層：學院 Dashboard 模擬圖 */}
                <div className="absolute top-0 left-0 w-[75%] bg-white rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-slate-100 p-2 -rotate-3 animate-float-slow">
                  <div className="bg-slate-50 rounded-[2.5rem] overflow-hidden">
                     <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white/50 backdrop-blur-sm">
                        <div className="flex space-x-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
                        </div>
                        <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Koala Academy LMS</div>
                     </div>
                     <div className="p-6 grid grid-cols-2 gap-4">
                        <div className="h-28 bg-indigo-100 rounded-2xl flex flex-col items-center justify-center border border-indigo-200/50">
                           <img src="https://api.dicebear.com/7.x/bottts/svg?seed=py&backgroundColor=f1f5f9" className="w-10 h-10 mb-2" alt="" />
                           <span className="text-[10px] font-black text-indigo-600 uppercase">Python 入門</span>
                        </div>
                        <div className="h-28 bg-white rounded-2xl flex flex-col items-center justify-center border border-slate-200">
                           <img src="https://api.dicebear.com/7.x/bottts/svg?seed=ai&backgroundColor=f1f5f9" className="w-10 h-10 mb-2" alt="" />
                           <span className="text-[10px] font-black text-slate-400 uppercase">AI 實戰</span>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 前層：浮動的小標籤/卡片 */}
                <div className="absolute bottom-10 right-10 p-6 bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white animate-float-fast">
                   <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                         <CheckCircle2 size={24} />
                      </div>
                      <div>
                         <div className="text-xs font-black text-slate-900 uppercase tracking-tight">Project Success</div>
                         <div className="text-[10px] text-slate-500 font-medium">已成功部署 24 個專案</div>
                      </div>
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 新增：大型數據看板區塊 (Stats Section) */}
      <section className="py-32 bg-cyan-50/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <header className="mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
              在無尾熊學院 學習的創作者們
            </h2>
            <p className="text-slate-500 text-lg max-w-3xl mx-auto font-medium leading-relaxed">
              在程式語言教學中，我們將循序漸進地引導你進入不同的主題和概念，<br className="hidden md:block" />
              協助你從初學者蛻變為具備實戰能力的開發者。
            </p>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            <div className="space-y-4 p-8 bg-white/50 rounded-[3rem] border border-white transition-all hover:bg-white hover:shadow-xl group">
               <div className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors">
                  1200 <span className="text-3xl text-slate-400 -ml-4 group-hover:text-indigo-400">+</span>
               </div>
               <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase">程式創作者人數</h3>
            </div>
            
            <div className="space-y-4 p-8 bg-white/50 rounded-[3rem] border border-white transition-all hover:bg-white hover:shadow-xl group">
               <div className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors">
                  100 <span className="text-3xl text-slate-400 -ml-4 group-hover:text-indigo-400">+</span>
               </div>
               <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase">技術教學單元</h3>
            </div>
            
            <div className="space-y-4 p-8 bg-white/50 rounded-[3rem] border border-white transition-all hover:bg-white hover:shadow-xl group">
               <div className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter group-hover:text-indigo-600 transition-colors">
                  20 <span className="text-3xl text-slate-400 -ml-4 group-hover:text-indigo-400">+</span>
               </div>
               <h3 className="text-xl md:text-2xl font-black text-slate-900 uppercase">實戰專案案例</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Concept Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-indigo-600/10 blur-[80px] rounded-full scale-75 animate-pulse"></div>
              <div className="relative z-10 transition-transform hover:scale-105 duration-700">
                <div className="aspect-square w-full max-w-md mx-auto bg-indigo-600 rounded-[4rem] p-10 shadow-2xl shadow-indigo-200 overflow-hidden group">
                  <img 
                    src="https://images.unsplash.com/photo-1549468057-5b7fa1a41d7a?auto=format&fit=crop&q=80&w=800" 
                    alt="Two Koalas" 
                    className="w-full h-full object-cover rounded-[3rem] shadow-inner opacity-90 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-[2rem]">
                     <div className="flex items-center space-x-4">
                        <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-ping"></div>
                        <span className="text-white text-xs font-black uppercase tracking-widest">Master & Student · 陪伴式學習</span>
                     </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex-1 space-y-10 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                為什麼選擇 <span className="text-indigo-600">無尾熊學院</span>？
              </h2>
              <p className="text-slate-500 text-xl leading-relaxed font-medium">
                在這個資訊爆炸的時代，最貴的成本是「時間」。我們發現許多學習者在 Udemy 上買了一堆課，卻不知道該從哪裡開始。
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Zap size={24} />
                  </div>
                  <h4 className="font-black text-xl text-slate-900 mb-3 uppercase tracking-tight">精選導航</h4>
                  <p className="text-slate-500 leading-relaxed font-medium">不賣課，只推薦真正對你有幫助的優質內容。</p>
                </div>
                <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all group">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Map size={24} />
                  </div>
                  <h4 className="font-black text-xl text-slate-900 mb-3 uppercase tracking-tight">系統化路徑</h4>
                  <p className="text-slate-500 leading-relaxed font-medium">從 0 到 1 規劃清楚的學習環節，不再盲目學習。</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roadmaps Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 mb-4">精選學習路徑</h2>
              <p className="text-slate-500 text-lg font-medium">依據你的目標，選擇最適合的啟航方向。</p>
            </div>
            <Link to="/roadmap" className="hidden sm:flex items-center text-indigo-600 font-bold hover:text-indigo-700 transition-colors bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
              查看全部 <ChevronRight size={20} className="ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROADMAPS.map((roadmap) => (
              <div key={roadmap.id} className="group relative bg-white border border-slate-200 p-10 rounded-[3rem] hover:border-indigo-300 transition-all hover:shadow-2xl hover:shadow-indigo-100 overflow-hidden">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
                    <Map size={28} />
                  </div>
                  <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    roadmap.level === 'Beginner' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-orange-50 text-orange-700 border border-orange-100'
                  }`}>
                    {roadmap.level}
                  </span>
                </div>
                <h3 className="text-3xl font-black text-slate-900 mb-4">{roadmap.name}</h3>
                <p className="text-slate-500 mb-8 line-clamp-2 text-lg font-medium">{roadmap.objective}</p>
                <div className="space-y-4 mb-10">
                  {roadmap.nodes.filter(n => n.id !== 'start').slice(0, 3).map((node, idx) => (
                    <div key={idx} className="flex items-center space-x-4 text-slate-600">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400">
                        0{idx + 1}
                      </div>
                      <span className="font-bold">{node.label}</span>
                    </div>
                  ))}
                </div>
                <Link to="/roadmap" className="inline-flex items-center font-black text-indigo-600 hover:text-indigo-700">
                  進入路徑 <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">最新教學文章</h2>
            <p className="text-slate-500 text-lg font-medium">深入淺出的技術剖析，助你掌握核心原理。</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {articles.slice(0, 3).map((article) => (
              <div key={article.id} className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden hover:shadow-2xl transition-all group hover:-translate-y-2 duration-500">
                <div className="aspect-video overflow-hidden">
                  <img src={article.imageUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-8">
                  <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg uppercase mb-5 tracking-widest">
                    {article.category}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mb-4 hover:text-indigo-600 transition-colors leading-tight">
                    <Link to={`/content/${article.id}`}>{article.title}</Link>
                  </h3>
                  <p className="text-slate-500 mb-8 line-clamp-3 leading-relaxed font-medium">
                    {article.summary}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{article.date}</span>
                    <Link to={`/content/${article.id}`} className="text-xs font-black text-slate-900 flex items-center uppercase tracking-widest group/link">
                      Read More <ChevronRight size={14} className="ml-1 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 pb-40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
             <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
             <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">準備好開始你的技術之旅了嗎？</h2>
             <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-xl leading-relaxed font-medium">
               加入無尾熊學院，讓我們引導你從基礎到實戰，一步步建立屬於你的數位競爭力。
             </p>
             <Link to="/dashboard" className="relative group inline-flex px-14 py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-500 transition-all shadow-2xl shadow-indigo-900/60 active:scale-95">
               立即註冊 / 登入
               <div className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:animate-shine" />
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
