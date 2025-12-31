
import React, { useState, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import RoadmapList from './pages/RoadmapList';
import RoadmapEdit from './pages/RoadmapEdit';
import Dashboard from './pages/Dashboard';
import ContentHub from './pages/ContentHub';
import ArticleDetail from './pages/ArticleDetail';
import ArticleEdit from './pages/ArticleEdit';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import CourseEdit from './pages/CourseEdit';
import ProjectList from './pages/ProjectList';
import ProjectEdit from './pages/ProjectEdit';
import AIChat from './components/AIChat';
import { ARTICLES as INITIAL_ARTICLES, ROADMAPS as INITIAL_ROADMAPS, COURSES as INITIAL_COURSES, PROJECTS as INITIAL_PROJECTS } from './constants';
import { Article, Roadmap, ExternalCourse, Project, UserRole, AppState } from './types';

export const AppContext = createContext<AppState | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

const App: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>(INITIAL_ROADMAPS);
  const [courses, setCourses] = useState<ExternalCourse[]>(INITIAL_COURSES);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [userRole, setUserRole] = useState<UserRole>('student');
  const [purchasedCourseIds, setPurchasedCourseIds] = useState<string[]>([]);

  const togglePurchaseCourse = (courseId: string) => {
    setPurchasedCourseIds(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId) 
        : [...prev, courseId]
    );
  };

  return (
    <AppContext.Provider value={{ 
      articles, setArticles, 
      roadmaps, setRoadmaps, 
      courses, setCourses, 
      projects, setProjects, 
      userRole, setUserRole,
      purchasedCourseIds,
      togglePurchaseCourse
    }}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmap" element={<RoadmapList />} />
            <Route path="/roadmap/new" element={<RoadmapEdit />} />
            <Route path="/roadmap/edit/:id" element={<RoadmapEdit />} />
            <Route path="/content" element={<ContentHub />} />
            <Route path="/content/:id" element={<ArticleDetail />} />
            <Route path="/content/edit/:id" element={<ArticleEdit />} />
            <Route path="/content/new" element={<ArticleEdit />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/courses/edit/:id" element={<CourseEdit />} />
            <Route path="/courses/new" element={<CourseEdit />} />
            <Route path="/projects" element={<ProjectList />} />
            <Route path="/projects/new" element={<ProjectEdit />} />
            <Route path="/projects/edit/:id" element={<ProjectEdit />} />
          </Routes>
        </Layout>
        <AIChat />
      </Router>
    </AppContext.Provider>
  );
};

export default App;
