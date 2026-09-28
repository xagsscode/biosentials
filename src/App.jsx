import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './context/auth-context';

// Public pages
import PublicLayout from './layouts/PublicLayout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import BiofactoryPage from './pages/BiofactoryPage';
import TechnologyPage from './pages/TechnologyPage';
import ProjectsPage from './pages/ProjectsPage';
import PartnersPage from './pages/PartnersPage';
import InsightsPage from './pages/InsightsPage';
import ArticlePage from './pages/ArticlePage';
import ContactPage from './pages/ContactPage';
import TrainingPage from './pages/TrainingPage';
import JoinExpertsPage from './pages/JoinExpertsPage';
import NotFoundPage from './pages/NotFoundPage';

// Admin pages
import AdminLayout from './admin/layouts/AdminLayout';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import AdminArticles from './admin/pages/AdminArticles';
import AdminArticleEditor from './admin/pages/AdminArticleEditor';
import AdminContacts from './admin/pages/AdminContacts';
import AdminMedia from './admin/pages/AdminMedia';
import AdminSettings from './admin/pages/AdminSettings';
import AdminSolutions from './admin/pages/AdminSolutions';
import AdminProjects from './admin/pages/AdminProjects';
import AdminExperts from './admin/pages/AdminExperts';

function ProtectedRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-700 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading…</p>
        </div>
      </div>
    );
  }
  if (!user || !isAdmin) return <Navigate to="/admin/login" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/solutions" element={<SolutionsPage />} />
            <Route path="/biofactory" element={<BiofactoryPage />} />
            <Route path="/technology" element={<TechnologyPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/partners" element={<PartnersPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<ArticlePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/training-human-capital" element={<TrainingPage />} />
            <Route path="/join-our-experts" element={<JoinExpertsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Admin login (no layout) */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected admin routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<AdminDashboard />} />
            <Route path="articles" element={<AdminArticles />} />
            <Route path="articles/new" element={<AdminArticleEditor />} />
            <Route path="articles/:id/edit" element={<AdminArticleEditor />} />
            <Route path="contacts" element={<AdminContacts />} />
            <Route path="media" element={<AdminMedia />} />
            <Route path="solutions" element={<AdminSolutions />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="experts" element={<AdminExperts />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
