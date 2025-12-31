
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Plus, Trash2, List, Clock, AlignLeft, Video, ClipboardList, Link as LinkIcon } from 'lucide-react';
import { useApp } from '../App';
import { ExternalCourse, SyllabusChapter, SyllabusUnit } from '../types';

const CourseEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, setCourses, userRole } = useApp();

  if (userRole !== 'admin') return <div className="py-20 text-center font-bold">管理員限定</div>;

  const existingCourse = id ? courses.find(c => c.id === id) : null;

  const [formData, setFormData] = useState<Partial<ExternalCourse>>({
    id: id || '',
    title: '',
    description: '',
    platform: 'Udemy',
    difficulty: '新手',
    chapters: [],
    url: '',
    hours: 0,
    units: 0,
    students: 0,
    bookmarks: 0,
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800'
  });

  useEffect(() => {
    if (existingCourse) setFormData(existingCourse);
  }, [existingCourse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseId = formData.id || `course-${Date.now()}`;
    const totalUnitsCount = (formData.chapters || []).reduce((acc, c) => acc + c.units.length, 0);
    const newCourse = { ...formData, id: courseId, units: totalUnitsCount } as ExternalCourse;

    if (id) setCourses(prev => prev.map(c => c.id === id ? newCourse : c));
    else setCourses(prev => [...prev, newCourse]);

    navigate('/dashboard');
  };

  const addChapter = () => {
    const newChapter: SyllabusChapter = { id: `ch-${Date.now()}`, title: '', units: [] };
    setFormData(prev => ({ ...prev, chapters: [...(prev.chapters || []), newChapter] }));
  };

  const addUnit = (chapterIndex: number) => {
    const newUnit: SyllabusUnit = { id: `u-${Date.now()}`, title: '', type: 'video', duration: '', isPreview: false, previewUrl: '' };
    const newChapters = [...(formData.chapters || [])];
    newChapters[chapterIndex].units.push(newUnit);
    setFormData(prev => ({ ...prev, chapters: newChapters }));
  };

  const updateChapterTitle = (index: number, val: string) => {
    const newChapters = [...(formData.chapters || [])];
    newChapters[index].title = val;
    setFormData(prev => ({ ...prev, chapters: newChapters }));
  };

  const removeChapter = (index: number) => {
    setFormData(prev => ({ ...prev, chapters: (prev.chapters || []).filter((_, i) => i !== index) }));
  };

  const updateUnit = (chIdx: number, uIdx: number, field: keyof SyllabusUnit, val: any) => {
    const newChapters = [...(formData.chapters || [])];
    newChapters[chIdx].units[uIdx] = { ...newChapters[chIdx].units[uIdx], [field]: val };
    setFormData(prev => ({ ...prev, chapters: newChapters }));
  };

  const removeUnit = (chIdx: number, uIdx: number) => {
    const newChapters = [...(formData.chapters || [])];
    newChapters[chIdx].units = newChapters[chIdx].units.filter((_, i) => i !== uIdx);
    setFormData(prev => ({ ...prev, chapters: newChapters }));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate(-1)} className="flex items-center text-slate-500 hover:text-slate-900 font-bold">
            <ArrowLeft size={18} className="mr-2" /> 返回
          </button>
          <h1 className="text-2xl font-black text-slate-900 uppercase">
            {id ? '編輯課程' : '新增課程'}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10 pb-20">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">課程標題</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4 font-bold" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">總時數 (小時)</label>
                <input type="number" value={formData.hours} onChange={e => setFormData({ ...formData, hours: Number(e.target.value) })} className="w-full bg-slate-50 border-none rounded-xl p-4" />
              </div>
            </div>
            <div className="space-y-3">
               <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">課程封面連結</label>
               <input type="text" value={formData.imageUrl} onChange={e => setFormData({ ...formData, imageUrl: e.target.value })} className="w-full bg-slate-50 border-none rounded-xl p-4" />
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">章節大綱管理</h3>
              <button type="button" onClick={addChapter} className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-700">
                <Plus size={14} /> <span>新增章節</span>
              </button>
            </div>

            {formData.chapters?.map((chapter, chIdx) => (
              <div key={chapter.id} className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
                 <div className="p-6 bg-slate-50 flex items-center justify-between border-b border-slate-100">
                    <div className="flex items-center space-x-4 flex-grow">
                       <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">{chIdx+1}</span>
                       <input 
                        type="text" value={chapter.title} onChange={e => updateChapterTitle(chIdx, e.target.value)}
                        placeholder="輸入章節標題..." className="bg-transparent border-none focus:ring-0 font-bold text-slate-800 flex-grow"
                       />
                    </div>
                    <button type="button" onClick={() => removeChapter(chIdx)} className="text-slate-300 hover:text-red-500"><Trash2 size={18} /></button>
                 </div>
                 
                 <div className="p-6 space-y-6">
                    {chapter.units.map((unit, uIdx) => (
                      <div key={unit.id} className="space-y-4 bg-slate-50/50 p-6 rounded-2xl border border-slate-100 transition-all focus-within:border-indigo-200">
                        <div className="grid grid-cols-12 gap-4 items-center">
                          <div className="col-span-1">
                            <select 
                              value={unit.type} onChange={e => updateUnit(chIdx, uIdx, 'type', e.target.value)}
                              className="bg-white border-slate-200 rounded-lg text-xs w-full"
                            >
                              <option value="video">🎥</option>
                              <option value="assignment">📝</option>
                            </select>
                          </div>
                          <div className="col-span-5">
                            <input 
                              type="text" value={unit.title} onChange={e => updateUnit(chIdx, uIdx, 'title', e.target.value)}
                              placeholder="單元標題..." className="w-full bg-white border-slate-200 rounded-lg text-xs p-2"
                            />
                          </div>
                          <div className="col-span-2">
                             <input 
                              type="text" value={unit.duration} onChange={e => updateUnit(chIdx, uIdx, 'duration', e.target.value)}
                              placeholder="時長 (11:49)" className="w-full bg-white border-slate-200 rounded-lg text-xs p-2"
                             />
                          </div>
                          <div className="col-span-2 flex items-center space-x-2">
                             <label className="text-[10px] font-black text-slate-400 uppercase tracking-tight">試看</label>
                             <input 
                              type="checkbox" checked={unit.isPreview} onChange={e => updateUnit(chIdx, uIdx, 'isPreview', e.target.checked)}
                              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                             />
                          </div>
                          <div className="col-span-2 text-right">
                            <button type="button" onClick={() => removeUnit(chIdx, uIdx)} className="p-2 text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                          </div>
                        </div>

                        {/* 試看連結輸入框 - 當勾選試看時顯示 */}
                        {unit.isPreview && (
                          <div className="flex items-center space-x-3 px-1 animate-in slide-in-from-top-1">
                             <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><LinkIcon size={14} /></div>
                             <input 
                               type="url" 
                               value={unit.previewUrl || ''} 
                               onChange={e => updateUnit(chIdx, uIdx, 'previewUrl', e.target.value)}
                               placeholder="輸入試看影片連結 (e.g. https://youtube.com/...)" 
                               className="flex-grow bg-white border-slate-200 rounded-lg text-xs p-2 focus:ring-indigo-500"
                             />
                          </div>
                        )}
                      </div>
                    ))}
                    <button 
                      type="button" onClick={() => addUnit(chIdx)}
                      className="w-full py-3 border-2 border-dashed border-slate-100 rounded-2xl text-slate-300 text-xs font-black hover:bg-slate-50 hover:border-indigo-100 hover:text-indigo-400 transition-all flex items-center justify-center space-x-2"
                    >
                      <Plus size={14} />
                      <span>新增單元</span>
                    </button>
                 </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end space-x-4">
             <button type="button" onClick={() => navigate('/dashboard')} className="px-8 py-4 bg-white text-slate-500 font-bold rounded-2xl border border-slate-200">取消</button>
             <button type="submit" className="px-12 py-4 bg-indigo-600 text-white font-black rounded-2xl shadow-xl shadow-indigo-100 flex items-center space-x-2">
               <Save size={18} /> <span>儲存課程內容</span>
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CourseEdit;
