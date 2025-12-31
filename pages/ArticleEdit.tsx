
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, X, ArrowLeft, Image as ImageIcon, Type, Tag, FileText, Sparkles, Loader2 } from 'lucide-react';
import { useApp } from '../App';
import { Article } from '../types';
import { GoogleGenAI } from "@google/genai";

const ArticleEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { articles, setArticles, userRole } = useApp();
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  if (userRole !== 'admin') {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">權限不足</h2>
        <p className="text-slate-500">只有管理員可以進入此頁面。</p>
        <button onClick={() => navigate('/')} className="mt-4 text-indigo-600 font-bold">回首頁</button>
      </div>
    );
  }

  const existingArticle = id ? articles.find(a => a.id === id) : null;

  const [formData, setFormData] = useState<Partial<Article>>({
    id: id || '',
    title: '',
    subtitle: '',
    category: 'Python',
    tags: [],
    summary: '',
    content: '',
    author: 'Koala Admin',
    authorAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=koala_admin&backgroundColor=6366f1',
    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    readTime: '10 min read',
    claps: '0',
    comments: 0,
    imageUrl: ''
  });

  useEffect(() => {
    if (existingArticle) {
      setFormData(existingArticle);
    }
  }, [existingArticle]);

  const handleGenerateImage = async () => {
    if (!formData.title) {
      alert("請先輸入文章標題，AI 將根據標題生成圖片。");
      return;
    }

    setIsGeneratingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `A professional, modern, high-quality 3D digital illustration or clean tech photography for a technical article titled: "${formData.title}". Style: Minimalist, tech-oriented, using a color palette of indigo, blue, and slate. No text in the image.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          imageConfig: {
            aspectRatio: "16:9"
          }
        }
      });

      // Find the image part in the response
      const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
      
      if (imagePart?.inlineData) {
        const base64Data = imagePart.inlineData.data;
        const imageUrl = `data:image/png;base64,${base64Data}`;
        setFormData(prev => ({ ...prev, imageUrl }));
      } else {
        throw new Error("No image data returned from AI");
      }
    } catch (error) {
      console.error("AI Image Generation Error:", error);
      alert("AI 圖片生成失敗，請確認 API Key 是否正確或稍後再試。");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const articleId = formData.id || formData.title?.toLowerCase().replace(/\s+/g, '-') || `art-${Date.now()}`;
    
    const newArticle = { ...formData, id: articleId } as Article;

    if (id) {
      setArticles(prev => prev.map(a => a.id === id ? newArticle : a));
    } else {
      setArticles(prev => [newArticle, ...prev]);
    }

    navigate('/dashboard');
  };

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = e.currentTarget.value.trim();
      if (val && !formData.tags?.includes(val)) {
        setFormData(prev => ({ ...prev, tags: [...(prev.tags || []), val] }));
        e.currentTarget.value = '';
      }
    }
  };

  const removeTag = (tag: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags?.filter(t => t !== tag) }));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-slate-900 font-medium transition-colors">
            <ArrowLeft size={18} className="mr-2" />
            返回
          </button>
          <h1 className="text-2xl font-black text-slate-900">{id ? '編輯文章' : '發佈新文章'}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-4">
              <div>
                <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <Type size={14} className="mr-2" /> 文章標題
                </label>
                <input 
                  required
                  type="text" 
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="輸入引人入勝的標題..."
                  className="w-full text-2xl font-bold border-none focus:ring-0 placeholder-slate-200"
                />
              </div>
              <div>
                <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  副標題
                </label>
                <input 
                  type="text" 
                  value={formData.subtitle}
                  onChange={e => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="簡短描述文章內容..."
                  className="w-full text-lg text-slate-500 border-none focus:ring-0 placeholder-slate-100"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-50">
              <div>
                <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <Tag size={14} className="mr-2" /> 分類
                </label>
                <select 
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-indigo-500"
                >
                  <option value="AI">AI 實戰</option>
                  <option value="Python">Python 開發</option>
                  <option value="Project">專案展示</option>
                  <option value="Theory">理論探究</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                  <ImageIcon size={14} className="mr-2" /> 封面圖連結
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={formData.imageUrl}
                    onChange={e => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="flex-grow bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-indigo-500"
                    placeholder="https://..."
                  />
                  <button
                    type="button"
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-xs font-bold hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-indigo-100 shrink-0"
                  >
                    {isGeneratingImage ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    <span>{isGeneratingImage ? "生成中..." : "AI 生成"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Image Preview */}
            {formData.imageUrl && (
              <div className="relative rounded-2xl overflow-hidden border border-slate-100 aspect-video group">
                <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, imageUrl: '' }))}
                  className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            <div>
              <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                標籤 (按 Enter 新增)
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags?.map(t => (
                  <span key={t} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold flex items-center">
                    {t}
                    <button type="button" onClick={() => removeTag(t)} className="ml-2 hover:text-indigo-900"><X size={12} /></button>
                  </span>
                ))}
              </div>
              <input 
                type="text" 
                onKeyDown={handleTagInput}
                placeholder="例如: Neural Networks..."
                className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                <FileText size={14} className="mr-2" /> 摘要 (用於首頁列表)
              </label>
              <textarea 
                rows={3}
                value={formData.summary}
                onChange={e => setFormData({ ...formData, summary: e.target.value })}
                className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-indigo-500"
                placeholder="寫一段吸引人的摘要..."
              />
            </div>

            <div>
              <label className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                正文內容 (支援 HTML 標籤如 h1~h6, p, pre)
              </label>
              <textarea 
                required
                rows={12}
                value={formData.content}
                onChange={e => setFormData({ ...formData, content: e.target.value })}
                className="w-full bg-slate-50 border-slate-200 rounded-xl text-sm focus:ring-indigo-500 mono"
                placeholder="<h1>大標題</h1><h2>中標題</h2><p>開始寫作吧...</p>"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button 
              type="button" 
              onClick={() => navigate('/dashboard')}
              className="px-8 py-3 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-all"
            >
              取消
            </button>
            <button 
              type="submit"
              className="flex items-center space-x-2 px-10 py-3 bg-slate-900 text-white rounded-2xl font-bold text-sm hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
            >
              <Save size={18} />
              <span>儲存並發佈</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ArticleEdit;
