
export type UserRole = 'admin' | 'student';

export interface Article {
  id: string;
  title: string;
  subtitle?: string;
  category: 'AI' | 'Python' | 'Project' | 'Theory';
  tags: string[];
  summary: string;
  content: string;
  date: string;
  author: string;
  authorAvatar?: string;
  readTime: string;
  claps: string;
  comments: number;
  imageUrl: string;
}

export interface RoadmapNode {
  id: string;
  label: string;
  description: string;
  level: number;
  position: number;
  courseId?: string;
  articleId?: string;
}

export interface RoadmapConnection {
  from: string;
  to: string;
}

export interface SyllabusUnit {
  id: string;
  title: string;
  type: 'video' | 'assignment';
  duration?: string;
  isPreview?: boolean;
  previewUrl?: string; // 新增：試看連結
}

export interface SyllabusChapter {
  id: string;
  title: string;
  units: SyllabusUnit[];
}

export interface ExternalCourse {
  id: string;
  title: string;
  description: string;
  platform: 'Udemy' | 'Other';
  difficulty: '新手' | '中階' | '進階';
  outcomes: string[];
  chapters: SyllabusChapter[];
  url: string;
  hours: number;
  units: number;
  students: number;
  bookmarks: number;
  imageUrl: string;
}

export interface Roadmap {
  id: string;
  name: string;
  target: string;
  objective: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  nodes: RoadmapNode[];
  connections: RoadmapConnection[];
  recommendedCourseIds: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  roadmapId?: string;
  learningPoints: string[];
  imageUrl: string;
  author: string;
  authorAvatar?: string;
  date: string;
  productionTime: string;
  learningDuration: string;
  relatedCourseName: string;
}

export interface AppState {
  articles: Article[];
  roadmaps: Roadmap[];
  courses: ExternalCourse[];
  projects: Project[];
  userRole: UserRole;
  purchasedCourseIds: string[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  setRoadmaps: React.Dispatch<React.SetStateAction<Roadmap[]>>;
  setCourses: React.Dispatch<React.SetStateAction<ExternalCourse[]>>;
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setUserRole: (role: UserRole) => void;
  togglePurchaseCourse: (courseId: string) => void;
}
