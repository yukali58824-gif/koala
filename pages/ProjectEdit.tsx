
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2, List, Sparkles, Loader2, Image as ImageIcon, Type, Code, BookOpen, X, Upload, ShieldAlert, Eye, CheckCircle2, User, Calendar, Clock, Zap } from 'lucide-react';
import { useApp } from '../App';
import { Project } from '../types';
import { GoogleGenAI } from "@google/genai";

const ProjectEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, setProjects, userRole, roadmaps } = useApp();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const existingProject = id ? projects.find(p => p.id === id) : null;
  const currentUser = userRole === 'admin' ? 'Koala Admin' : 'Koala Student';

  const isNew = !id;
  const isReadOnly = !isNew && (userRole !== 'admin' && existingProject?.author !== currentUser);

  const [formData, setFormData] = useState<Partial<Project>>({
    id: id || '',
    title: '',
    description: '',
    techStack: [],
    learningPoints: [],
    imageUrl: '',
    author: currentUser,
    date: new Date().toISOString().split('T')[0],
    productionTime: '',
    learningDuration: '',
    relatedCourseName: ''
  });

  useEffect(() => {
    if (existingProject) setFormData(existingProject);
  }, [existingProject]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImage = async () => {
    if (!formData.title) {
      alert("請先輸入專案名稱。");
      return;
    }
    setIsGeneratingImage(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = `A professional 3D isometric digital artwork for a tech project: "${formData.title}". Minimalism style.`;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: prompt }] }],
        config: { imageConfig: { aspectRatio: "16:9" } }
      });
      const imagePart = response.candidates?.[0]?.content?.parts.find(part => part.inlineData);
      if (imagePart?.inlineData) {
        setFormData(prev => ({ ...prev, imageUrl: `data:image/png;base64,${imagePart.inlineData.data}` }));
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isReadOnly) return;
    const projId = formData.id || `proj-${Date.now()}`;
    const newProj = { ...formData, id: projId } as Project;
    if (id) setProjects(prev => prev.map(p => p.id === id ? newProj : p));
    else setProjects(prev => [newProj, ...prev]);
    navigate('/projects');
  };

  const addItem = (field: 'techStack' | 'learningPoints', value: string) => {
    if (isReadOnly || !value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [field]: [...(prev[field] || []), value.trim()]
    }));
  };

  const removeItem = (field: 'techStack' | 'learningPoints', index: number) => {
    if (isReadOnly) return;
    setFormData(prev => ({
      ...prev,
      [field]: (prev[field] || []).filter((_, i) => i !== index)
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-slate-900 font-bold">
            <ArrowLeft size={18} className="mr-2" /> 返回
          </button>
          <h1 className="text-2xl font-black text-slate-900 uppercase">
            {isReadOnly ? '專案詳情' : (id ? '編輯專案' : '上傳專案')}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 基本資訊 */}
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block">專案名稱</label>
                  <input 
                    required readOnly={isReadOnly} type="text" 
                    value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block flex items-center"><Clock size={12} className="mr-1"/> 製作時間</label>
                    <input 
                      readOnly={isReadOnly} type="text" placeholder="e.g. 3 天"
                      value={formData.productionTime} onChange={e => setFormData({ ...formData, productionTime: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block flex items-center"><BookOpen size={12} className="mr-1"/> 學習時長</label>
                    <input 
                      readOnly={isReadOnly} type="text" placeholder="e.g. 10 小時"
                      value={formData.learningDuration} onChange={e => setFormData({ ...formData, learningDuration: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block flex items-center"><Zap size={12} className="mr-1"/> 關聯學院課程</label>
                  <select 
                    disabled={isReadOnly}
                    value={formData.relatedCourseName}
                    onChange={e => setFormData({ ...formData, relatedCourseName: e.target.value })}
                    className="w-full bg-slate-50 border-none rounded-xl p-4 text-sm"
                  >
                    <option value="">選擇課程...</option>
                    {roadmaps.map(r => <option key={r.id} value={r.name}>{r.name}</option>)}
                    <option value="自主研究專案">自主研究專案</option>
                  </select>
                </div>
              </div>

              {/* 圖片上傳 */}
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block">專案視覺</label>
                {formData.imageUrl ? (
                  <div className="aspect-video rounded-2xl overflow-hidden relative group">
                    <img src={formData.imageUrl} className="w-full h-full object-cover" alt="" />
                    {!isReadOnly && (
                      <button onClick={() => setFormData({ ...formData, imageUrl: '' })} className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <button type="button" onClick={() => fileInputRef.current?.click()} className="p-8 border-2 border-dashed border-slate-100 rounded-2xl flex flex-col items-center text-slate-400 hover:bg-slate-50">
                      <Upload size={24} className="mb-2"/>
                      <span className="text-xs font-bold">上傳圖片</span>
                      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                    </button>
                    <button type="button" onClick={handleGenerateImage} disabled={isGeneratingImage} className="py-3 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold flex items-center justify-center">
                      {isGeneratingImage ? <Loader2 size={14} className="animate-spin mr-2"/> : <Sparkles size={14} className="mr-2"/>}
                      AI 生成視覺
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-50">
               <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-4 block">用到哪些技能 (Enter 新增)</label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {formData.techStack?.map((t, i) => (
                      <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black flex items-center uppercase">
                        {t}
                        {!isReadOnly && <button type="button" onClick={() => removeItem('techStack', i)} className="ml-2 hover:text-indigo-900"><X size={10} /></button>}
                      </span>
                    ))}
                  </div>
                  {!isReadOnly && <input type="text" onKeyDown={e => { if(e.key==='Enter'){ e.preventDefault(); addItem('techStack', e.currentTarget.value); e.currentTarget.value=''; } }} className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm" placeholder="e.g. FastAPI" />}
               </div>
               <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-4 block">學習成果點</label>
                  <div className="space-y-2 mb-4">
                    {formData.learningPoints?.map((p, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                        <span className="text-xs font-bold text-slate-700">{p}</span>
                        {!isReadOnly && <button type="button" onClick={() => removeItem('learningPoints', i)} className="text-slate-300 hover:text-red-500"><Trash2 size={12}/></button>}
                      </div>
                    ))}
                  </div>
                  {!isReadOnly && <input type="text" onKeyDown={e => { if(e.key==='Enter'){ e.preventDefault(); addItem('learningPoints', e.currentTarget.value); e.currentTarget.value=''; } }} className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm" placeholder="學到了什麼？" />}
               </div>
            </div>
          </div>

          {!isReadOnly && (
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={() => navigate('/projects')} className="px-8 py-3 bg-white text-slate-600 rounded-xl font-bold border border-slate-200">取消</button>
              <button type="submit" className="px-12 py-3 bg-indigo-600 text-white rounded-xl font-black shadow-xl shadow-indigo-100 flex items-center space-x-2">
                <Save size={18} />
                <span>儲存專案</span>
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProjectEdit;
