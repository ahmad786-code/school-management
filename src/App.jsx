import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/routing/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import StudentsPage from './pages/StudentsPage';
import StudentProfilePage from './pages/StudentProfilePage';
import TeachersPage from './pages/TeachersPage';
import ClassesPage from './pages/ClassesPage';
import AttendancePage from './pages/AttendancePage';
import FeesPage from './pages/FeesPage';
import ResultsPage from './pages/ResultsPage';
import AnnouncementsPage from './pages/AnnouncementsPage';
import NotFoundPage from './pages/NotFoundPage';
import { ROLES } from './constants/roles';

export default function App() {
  const init = useAuthStore((state) => state.init);

  useEffect(() => {
    const unsubscribe = init();
    return unsubscribe;
  }, [init]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="students/:id" element={<StudentProfilePage />} />
          <Route path="teachers" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}><TeachersPage /></ProtectedRoute>} />
          <Route path="classes" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.TEACHER]}><ClassesPage /></ProtectedRoute>} />
          <Route path="attendance" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.TEACHER]}><AttendancePage /></ProtectedRoute>} />
          <Route path="fees" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]}><FeesPage /></ProtectedRoute>} />
          <Route path="results" element={<ProtectedRoute allowedRoles={[ROLES.ADMIN, ROLES.TEACHER]}><ResultsPage /></ProtectedRoute>} />
          <Route path="announcements" element={<AnnouncementsPage />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
