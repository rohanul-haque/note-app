import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { AppLayout } from "@/components/layout/AppLayout";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminInterestsPage } from "@/pages/admin/AdminInterestsPage";
import { AdminNoteDetailPage } from "@/pages/admin/AdminNoteDetailPage";
import { AdminNotesPage } from "@/pages/admin/AdminNotesPage";
import { AdminOverviewPage } from "@/pages/admin/AdminOverviewPage";
import { AdminUsersPage } from "@/pages/admin/AdminUsersPage";
import { LoginPage } from "@/pages/auth/LoginPage";
import { RegisterPage } from "@/pages/auth/RegisterPage";
import { PostsPage } from "@/pages/posts/PostsPage";
import { UserPostsPage } from "@/pages/posts/UserPostsPage";
import { DashboardOverviewPage } from "@/pages/user/DashboardOverviewPage";
import { NoteDetailPage } from "@/pages/user/NoteDetailPage";
import { NotesPage } from "@/pages/user/NotesPage";
import { AdminRoute } from "./AdminRoute";
import { ProtectedRoute } from "./ProtectedRoute";

export function AppRoutes() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/posts" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/posts" element={<PostsPage />} />
            <Route path="/users/:id/posts" element={<UserPostsPage />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminOverviewPage />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
              <Route path="/admin/notes" element={<AdminNotesPage />} />
              <Route path="/admin/notes/:id" element={<AdminNoteDetailPage />} />
              <Route path="/admin/interests" element={<AdminInterestsPage />} />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route path="/notes" element={<Navigate to="/dashboard/notes" replace />} />
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardOverviewPage />} />
              <Route path="/dashboard/notes" element={<NotesPage />} />
              <Route path="/dashboard/notes/:id" element={<NoteDetailPage />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
