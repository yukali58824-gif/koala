
import { Article, Roadmap, ExternalCourse, Project } from './types';

export const ARTICLES: Article[] = [
  {
    id: 'ai-agents-complete',
    title: 'AI Agents: Complete Course 2025',
    subtitle: '從初學者到生產環境的完整指南。',
    category: 'AI',
    tags: ['AI', 'Agents', 'Python'],
    summary: 'AI Agent 是 2025 年最重要的技術趨勢，本篇將深入探討如何構建具備自主推理能力的代理系統。',
    content: `<h2>為什麼是 AI Agents？</h2><p>傳統的 AI 是問答式的，而 Agent 是目標導向的...</p><h3>核心組件</h3><ul><li>規劃 (Planning)</li><li>記憶 (Memory)</li><li>工具使用 (Tool Use)</li></ul>`,
    date: 'Dec 6, 2025',
    author: 'Marina Wyss',
    readTime: '30 min read',
    claps: '1.97K',
    comments: 64,
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
  }
];

export const COURSES: ExternalCourse[] = [
  {
    id: 'udemy-python-101',
    title: 'Python 零基礎超強入門實戰',
    description: '專為初學者設計的 Python 課程，從環境架設到基礎語法。',
    platform: 'Udemy',
    difficulty: '新手',
    outcomes: ['掌握 Python 基本語法', '獨立撰寫小腳本'],
    chapters: [
      {
        id: 'ch1',
        title: '動力鏈的基本概念',
        units: [
          { id: 'u1', title: '單元 1 - 動力鏈基本功 - 呼吸法', type: 'video', duration: '11:49' },
          { id: 'u2', title: '單元 2 - 動力鏈介紹', type: 'video', duration: '09:16', isPreview: true, previewUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
          { id: 'u3', title: '作業 1 - 判斷關節卡住可能造成的代價', type: 'assignment', duration: '查看作業' },
          { id: 'u4', title: '單元 3 - 肌骨系統在動力鏈中的角色', type: 'video', duration: '18:21' }
        ]
      },
      {
        id: 'ch2',
        title: '第一道牆：胸椎',
        units: [
          { id: 'u5', title: '單元 4 - 核心上鏈的技巧', type: 'video', duration: '11:41', isPreview: true, previewUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' },
          { id: 'u6', title: '單元 5 - 彈力帶使用示範', type: 'video', duration: '05:03' }
        ]
      }
    ],
    url: 'https://www.udemy.com/',
    hours: 25,
    units: 142,
    students: 1200,
    bookmarks: 450,
    imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
  }
];

export const ROADMAPS: Roadmap[] = [
  {
    id: 'fullstack-python',
    name: 'Python 全棧工程師路徑',
    target: '希望轉職的初學者',
    objective: '從語法入門到後端開發與 AI 整合',
    level: 'Intermediate',
    recommendedCourseIds: ['udemy-python-101'],
    nodes: [
      { id: 'start', label: 'Koala Academy', description: '啟程：核心思維培養', level: 0, position: 50 },
      { id: 'python-base', label: 'Python 入門', description: '基礎運算', level: 1, position: 50, courseId: 'udemy-python-101' }
    ],
    connections: [{ from: 'start', to: 'python-base' }]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: '智能股價預測儀',
    description: '利用深度學習分析歷史股價，並整合 OpenAI API 進行即時新聞情緒分析。',
    techStack: ['Python', 'LSTM', 'OpenAI'],
    learningPoints: ['時序資料預測', 'OpenAI API 整合', 'Streamlit 介面'],
    imageUrl: 'https://images.unsplash.com/photo-1611974714158-f89998605380?auto=format&fit=crop&q=80&w=800',
    author: 'Koala Master',
    authorAvatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=koala_master',
    date: '2025-01-20',
    productionTime: '4 天',
    learningDuration: '18 小時',
    relatedCourseName: 'Python 全棧工程師路徑'
  }
];
