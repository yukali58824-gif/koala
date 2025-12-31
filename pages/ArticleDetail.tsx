
import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Bookmark, Share2, ChevronRight, ArrowDown, Send, List, Edit2, Trash2, Clock, Link as LinkIcon, Facebook, Twitter } from 'lucide-react';
import { useApp } from '../App';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  date: string;
  text: string;
  likes: number;
  isLiked?: boolean;
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

const ArticleDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { articles, setArticles, userRole } = useApp();
  const article = articles.find(a => a.id === id);
  
  const contentRef = useRef<HTMLDivElement>(null);
  const commentInputRef = useRef<HTMLTextAreaElement>(null);
  const [showSkipButton, setShowSkipButton] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  
  // Interactive States
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowed, setIsFollowed] = useState(false);
  const [isClapped, setIsClapped] = useState(false);
  const [clapsCount, setClapsCount] = useState(0);
  const [copySuccess, setCopySuccess] = useState(false);

  // Comment Section State
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'Howard Chen',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=koala_howard',
      date: '2 days ago',
      text: '這篇關於 AI Agents 的介紹非常及時！我正想了解如何將 LLM 整合到現有的自動化流程中。',
      likes: 42,
      isLiked: false
    },
    {
      id: '2',
      author: 'Alice Wang',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=koala_alice',
      date: '1 day ago',
      text: 'Level 2 的編排 (Orchestration) 是最難的部分，希望能有更多關於錯誤處理的範例。',
      likes: 12,
      isLiked: false
    }
  ]);
  const [newCommentText, setNewCommentText] = useState('');
  const [replyTo, setReplyTo] = useState<string | null>(null);

  useEffect(() => {
    if (article) {
      const numericClaps = article.claps.includes('K') 
        ? parseFloat(article.claps.replace('K', '')) * 1000 
        : parseInt(article.claps);
      setClapsCount(numericClaps);
    }
  }, [article]);

  useEffect(() => {
    if (!contentRef.current || !article) return;

    const headings = contentRef.current.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const tocItems: TocItem[] = [];

    headings.forEach((heading, index) => {
      const text = heading.textContent || '';
      const id = `heading-${index}`;
      heading.id = id;
      heading.classList.add('scroll-mt-32');
      tocItems.push({
        id,
        text,
        level: parseInt(heading.tagName.substring(1))
      });
    });

    setToc(tocItems);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-100px 0px -70% 0px' }
    );

    headings.forEach((heading) => observer.observe(heading));

    const preTags = contentRef.current.querySelectorAll('pre');
    preTags.forEach((pre) => {
      if (pre.querySelector('.copy-btn')) return;

      pre.style.position = 'relative';
      const button = document.createElement('button');
      button.className = 'copy-btn absolute top-3 right-3 p-2 bg-slate-800/50 hover:bg-indigo-600 text-white rounded-lg transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 flex items-center space-x-1 backdrop-blur-sm border border-slate-700/50';
      button.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        <span class="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Copy</span>
      `;

      pre.classList.add('group');

      button.onclick = async () => {
        const codeText = pre.innerText.replace('Copy', '').trim();
        try {
          await navigator.clipboard.writeText(codeText);
          const originalHTML = button.innerHTML;
          button.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[10px] font-bold uppercase tracking-widest hidden sm:inline">Copied!</span>
          `;
          button.classList.add('bg-green-600');
          button.classList.remove('bg-slate-800/50');
          
          setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('bg-green-600');
            button.classList.add('bg-slate-800/50');
          }, 2000);
        } catch (err) {
          console.error('Failed to copy text: ', err);
        }
      };

      pre.appendChild(button);
    });

    return () => observer.disconnect();
  }, [article?.content]);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;
      const scrollPosition = window.scrollY;
      const contentTop = contentRef.current.offsetTop;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollPosition / totalHeight) * 100;
      setReadingProgress(progress);
      if (scrollPosition > 300 && scrollPosition < contentTop - 150) {
        setShowSkipButton(true);
      } else {
        setShowSkipButton(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContent = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    const comment: Comment = {
      id: Date.now().toString(),
      author: userRole === 'admin' ? 'Koala Admin' : 'Koala Student',
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=koala_${userRole}&backgroundColor=6366f1`,
      date: 'Just now',
      text: newCommentText.trim(),
      likes: 0,
      isLiked: false
    };
    setComments([comment, ...comments]);
    setNewCommentText('');
    setReplyTo(null);
  };

  const handleLikeComment = (commentId: string) => {
    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        const newIsLiked = !c.isLiked;
        return {
          ...c,
          isLiked: newIsLiked,
          likes: newIsLiked ? c.likes + 1 : c.likes - 1
        };
      }
      return c;
    }));
  };

  const handleReplyComment = (author: string) => {
    setReplyTo(author);
    setNewCommentText(`@${author} `);
    commentInputRef.current?.focus();
    commentInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const shareToPlatform = (platform: 'fb' | 'line' | 'twitter' | 'copy') => {
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const text = article ? `${article.title} - ${article.subtitle}` : '無尾熊學院優質文章';
    const encodedText = encodeURIComponent(text);

    switch (platform) {
      case 'fb':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`, '_blank');
        break;
      case 'line':
        window.open(`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`, '_blank');
        break;
      case 'copy':
        handleCopyLink();
        break;
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article?.title,
          text: article?.subtitle,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Native share failed', err);
        handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  const toggleClap = () => {
    if (isClapped) {
      setClapsCount(prev => prev - 1);
    } else {
      setClapsCount(prev => prev + 1);
    }
    setIsClapped(!isClapped);
  };

  const handleDelete = () => {
    if (window.confirm("確定要刪除這篇文章嗎？")) {
      setArticles(prev => prev.filter(a => a.id !== id));
      navigate('/content');
    }
  };

  const relatedArticles = articles
    .filter(a => a.id !== id)
    .filter(a => a.category === article?.category || a.tags.some(t => article?.tags.includes(t)))
    .slice(0, 3);

  if (!article) return <div className="py-20 text-center text-slate-500 font-medium">文章不存在</div>;

  const authorAvatarUrl = article.authorAvatar || `https://api.dicebear.com/7.x/bottts/svg?seed=koala_${encodeURIComponent(article.author)}`;

  const formatClaps = (count: number) => {
    if (count >= 1000) return (count / 1000).toFixed(2) + 'K';
    return count.toString();
  };

  return (
    <div className="bg-white min-h-screen relative">
      <div className="fixed top-16 left-0 w-full h-1 z-50 bg-slate-100">
        <div 
          className="h-full bg-indigo-600 transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <div 
        className={`fixed top-24 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 transform ${
          showSkipButton ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-12 opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <button 
          onClick={scrollToContent}
          className="bg-indigo-600 text-white shadow-2xl px-6 py-3 rounded-full flex items-center space-x-3 text-sm font-black hover:bg-indigo-700 transition-all ring-4 ring-indigo-50"
        >
          <ArrowDown size={18} className="animate-bounce" />
          <span>直接進入正文內容</span>
        </button>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-12">
          
          <aside className="hidden xl:block w-48 shrink-0">
             <div className="sticky top-28 space-y-8">
                <div className="space-y-4">
                  <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md">K</div>
                  <h4 className="text-xs font-bold text-slate-900 leading-tight tracking-tight uppercase">Koala Technical Insights</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed">提供最紮實的 Python 與 AI 實戰教學，陪你一起成長。</p>
                  <button className="text-xs text-indigo-600 font-bold hover:underline">訂閱最新文章</button>
                </div>
             </div>
          </aside>

          <main className="flex-grow max-w-3xl">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <span className="text-indigo-500 font-bold">#</span>
                <span className="bg-slate-50 px-2 py-0.5 rounded border border-slate-100 font-bold text-slate-700 uppercase tracking-tighter">{article.category}</span>
                <span className="text-slate-300">|</span>
                <span>{article.readTime}</span>
              </div>
              
              {userRole === 'admin' && (
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => navigate(`/content/edit/${article.id}`)}
                    className="flex items-center space-x-1 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-100 transition-all"
                  >
                    <Edit2 size={12} />
                    <span>編輯</span>
                  </button>
                  <button 
                    onClick={handleDelete}
                    className="flex items-center space-x-1 px-3 py-1 bg-red-50 text-red-600 rounded-lg text-xs font-bold hover:bg-red-100 transition-all"
                  >
                    <Trash2 size={12} />
                    <span>刪除</span>
                  </button>
                </div>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight leading-[1.15]">
              {article.title}
            </h1>
            <p className="text-xl md:text-2xl text-slate-500 font-medium mb-8 leading-relaxed italic border-l-4 border-indigo-100 pl-6">
              {article.subtitle}
            </p>

            <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-100">
               <div className="flex items-center space-x-4">
                  <img src={authorAvatarUrl} alt={article.author} className="w-12 h-12 rounded-2xl border-2 border-white shadow-sm ring-1 ring-slate-100" />
                  <div>
                    <div className="flex items-center space-x-2">
                       <span className="font-black text-slate-900">{article.author}</span>
                       <span className="text-slate-300">·</span>
                       <button 
                        onClick={() => setIsFollowed(!isFollowed)}
                        className={`text-sm font-bold transition-colors ${isFollowed ? 'text-slate-400 hover:text-slate-600' : 'text-indigo-600 hover:text-indigo-700 underline underline-offset-4'}`}
                       >
                         {isFollowed ? '正在追蹤' : '追蹤作者'}
                       </button>
                    </div>
                    <div className="text-xs text-slate-400 font-medium">
                       發佈於 {article.date} · 學院技術導師
                    </div>
                  </div>
               </div>
            </div>

            <div className="sticky top-16 z-30 bg-white/95 backdrop-blur-sm flex items-center justify-between py-4 mb-10 border-b border-slate-100 text-slate-500 -mx-4 px-4 sm:-mx-0 sm:px-0 shadow-sm sm:shadow-none">
               <div className="flex items-center space-x-6">
                  <button 
                    onClick={toggleClap}
                    className={`flex items-center space-x-2 transition-colors group ${isClapped ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
                  >
                     <Heart size={20} className={`transition-transform ${isClapped ? 'fill-current scale-110' : 'group-active:scale-125'}`} />
                     <span className="text-sm font-bold">{formatClaps(clapsCount)}</span>
                  </button>
                  <button 
                    onClick={() => commentInputRef.current?.focus()}
                    className="flex items-center space-x-2 hover:text-indigo-600 transition-colors"
                  >
                     <MessageCircle size={20} />
                     <span className="text-sm font-bold">{comments.length}</span>
                  </button>
               </div>
               <div className="flex items-center space-x-4 relative">
                  <button 
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className={`transition-colors ${isBookmarked ? 'text-indigo-600' : 'hover:text-indigo-600'}`}
                    title="收藏文章"
                  >
                    <Bookmark size={20} className={isBookmarked ? 'fill-current' : ''} />
                  </button>
                  <button 
                    onClick={handleNativeShare}
                    className="hover:text-indigo-600 transition-colors relative"
                    title="分享文章"
                  >
                    <Share2 size={20} />
                    {copySuccess && (
                      <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
                        已複製連結
                      </span>
                    )}
                  </button>
               </div>
            </div>

            <div className="mb-12 relative group">
               <img src={article.imageUrl} alt="Featured" className="w-full aspect-[16/9] object-cover rounded-3xl mb-2 shadow-2xl group-hover:brightness-95 transition-all" />
               <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white/80 font-medium">
                 {article.category} Showcase
               </div>
            </div>

            <div 
              id="main-content"
              ref={contentRef}
              className="prose prose-slate max-w-none text-slate-800 leading-relaxed text-lg scroll-mt-24 selection:bg-indigo-100 selection:text-indigo-900"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            <div className="mt-16 flex flex-wrap gap-2 pt-10 border-t border-slate-100">
               {article.tags.map(tag => (
                 <span key={tag} className="px-4 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-bold hover:bg-indigo-50 hover:text-indigo-600 transition-all cursor-pointer">#{tag}</span>
               ))}
            </div>

            <div className="mt-20 bg-gradient-to-br from-indigo-600 to-indigo-800 p-10 rounded-[2.5rem] border border-indigo-500 shadow-2xl shadow-indigo-200 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
               <div className="relative z-10">
                 <h3 className="text-2xl font-black text-white mb-3 tracking-tight">想要有系統地學習？</h3>
                 <p className="text-indigo-100 text-sm mb-8 leading-relaxed max-w-md">這篇文章是「AI 實戰應用工程師」學習路徑的一部分。點擊下方連結查看完整地圖，從零開始建構你的技術體系。</p>
                 <Link to="/roadmap" className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 rounded-2xl font-black text-sm shadow-xl hover:scale-105 transition-all active:scale-95">
                    查看完整學習路徑 <ChevronRight size={20} className="ml-2" />
                 </Link>
               </div>
            </div>

            <section className="mt-20 pt-20 border-t border-slate-100">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">社群回應 ({comments.length})</h3>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 shadow-inner mb-12 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 border-2 border-white shadow-sm">
                      <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=koala_${userRole}&backgroundColor=6366f1`} alt="User" />
                    </div>
                    <div>
                      <span className="text-sm font-black text-slate-900 uppercase tracking-tight">{userRole === 'admin' ? 'Koala Admin' : 'Koala Student'}</span>
                      {replyTo && (
                        <div className="text-[10px] text-indigo-600 font-bold mt-0.5">回覆給: @{replyTo}</div>
                      )}
                    </div>
                  </div>
                  {replyTo && (
                    <button onClick={() => {setReplyTo(null); setNewCommentText('');}} className="text-[10px] font-black text-slate-400 hover:text-slate-600 uppercase">取消回覆</button>
                  )}
                </div>
                <form onSubmit={handleAddComment}>
                  <textarea 
                    ref={commentInputRef}
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    placeholder="分享你的見解或提出問題..."
                    className="w-full border-none bg-transparent focus:ring-0 text-slate-800 placeholder-slate-400 resize-none min-h-[120px] mb-4 text-base leading-relaxed"
                  />
                  <div className="flex justify-end">
                    <button 
                      type="submit"
                      disabled={!newCommentText.trim()}
                      className="flex items-center space-x-2 px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-sm hover:bg-slate-800 disabled:bg-slate-200 disabled:text-slate-400 transition-all shadow-lg active:scale-95"
                    >
                      <Send size={18} />
                      <span>發佈回應</span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="space-y-12">
                {comments.map((comment) => (
                  <div key={comment.id} className="group">
                    <div className="flex items-center space-x-4 mb-4">
                      <img src={comment.avatar} alt={comment.author} className="w-12 h-12 rounded-xl border-2 border-white shadow-sm ring-1 ring-slate-100" />
                      <div>
                        <div className="text-sm font-black text-slate-900">{comment.author}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{comment.date}</div>
                      </div>
                    </div>
                    <div className="text-slate-700 leading-relaxed mb-6 pl-1 pt-1 text-base md:text-lg">
                      {comment.text}
                    </div>
                    <div className="flex items-center space-x-6 text-slate-400 pl-1">
                      <button 
                        onClick={() => handleLikeComment(comment.id)}
                        className={`flex items-center space-x-2 transition-colors group/heart ${comment.isLiked ? 'text-pink-600' : 'hover:text-pink-600'}`}
                      >
                        <Heart size={18} className={`transition-transform ${comment.isLiked ? 'fill-current scale-110' : 'group-active/heart:scale-125'}`} />
                        <span className="text-xs font-bold uppercase">{comment.likes > 0 ? comment.likes : '贊同'}</span>
                      </button>
                      <button 
                        onClick={() => handleReplyComment(comment.author)}
                        className="flex items-center space-x-2 hover:text-indigo-600 transition-colors"
                      >
                        <MessageCircle size={18} />
                        <span className="text-xs font-bold uppercase">回覆</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {relatedArticles.length > 0 && (
              <section className="mt-20 pt-20 border-t border-slate-100 pb-12">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">延伸閱讀</h3>
                  <Link to="/content" className="text-indigo-600 font-black text-sm hover:underline flex items-center uppercase tracking-tighter">
                    查看全部文章 <ChevronRight size={18} className="ml-1" />
                  </Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {relatedArticles.map((rel) => (
                    <Link 
                      key={rel.id} 
                      to={`/content/${rel.id}`} 
                      className="group flex flex-col bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-50 hover:-translate-y-2 transition-all duration-500"
                    >
                      <div className="aspect-[16/9] overflow-hidden relative">
                        <img src={rel.imageUrl} alt={rel.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-black text-indigo-600 uppercase tracking-tighter">{rel.category}</div>
                      </div>
                      <div className="p-6 flex flex-col flex-grow">
                        <h4 className="text-base font-black text-slate-900 mb-6 line-clamp-2 leading-tight group-hover:text-indigo-600 transition-colors">{rel.title}</h4>
                        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
                          <div className="flex items-center text-slate-400 text-[10px] font-bold uppercase"><Clock size={12} className="mr-1" />{rel.readTime}</div>
                          <div className="text-slate-400 text-[10px] font-bold">{rel.date}</div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </main>

          <aside className="hidden lg:block w-72 shrink-0">
             <div className="sticky top-28 space-y-10">
                <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100">
                  <div className="flex items-center space-x-3 text-slate-900 mb-6">
                    <List size={20} className="text-indigo-600" />
                    <h3 className="font-black text-sm uppercase tracking-widest">文章目錄</h3>
                  </div>
                  <nav className="space-y-1">
                    {toc.length > 0 ? (
                      toc.map((item) => {
                        const indent = (item.level - 1) * 1;
                        const fontSize = Math.max(0.75, 1.1 - (item.level - 1) * 0.1);
                        const weight = item.level <= 2 ? 900 : item.level === 3 ? 700 : 500;
                        const opacity = Math.max(0.4, 1 - (item.level - 1) * 0.15);
                        return (
                          <a
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className={`block py-2 transition-all border-l-4 ${activeId === item.id ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50 translate-x-1' : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'} transition-all duration-300`}
                            style={{ paddingLeft: `${indent + 1}rem`, fontSize: `${fontSize}rem`, fontWeight: weight, opacity: activeId === item.id ? 1 : opacity }}
                          >
                            {item.text}
                          </a>
                        );
                      })
                    ) : (
                      <p className="text-xs text-slate-400 italic">正在生成目錄...</p>
                    )}
                  </nav>
                </div>

                <div className="px-6 pt-10 border-t border-slate-100">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">分享這篇教學</h4>
                   <div className="grid grid-cols-4 gap-2">
                      <button onClick={() => shareToPlatform('fb')} title="分享到 Facebook" className="aspect-square bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 hover:bg-[#1877F2] hover:text-white transition-all">
                        <Facebook size={18} />
                      </button>
                      <button onClick={() => shareToPlatform('line')} title="分享到 LINE" className="aspect-square bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 hover:bg-[#00B900] hover:text-white transition-all">
                        <div className="text-[10px] font-black">LINE</div>
                      </button>
                      <button onClick={() => shareToPlatform('twitter')} title="分享到 Twitter" className="aspect-square bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 hover:bg-black hover:text-white transition-all">
                        <Twitter size={18} />
                      </button>
                      <button onClick={() => shareToPlatform('copy')} title="複製連結" className="aspect-square bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white transition-all">
                        <LinkIcon size={18} />
                      </button>
                   </div>
                </div>
             </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
