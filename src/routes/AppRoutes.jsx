import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Folders from "../pages/Folders";
import FolderDetail from "../pages/FolderDetail";
import Files from "../pages/Files";
import Snippets from "../pages/Snippets";
import AIChat from "../pages/AIChat";
import AIExplain from "../pages/AIExplain";
import AIImprove from "../pages/AIImprove";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import MainLayout from "../components/layout/MainLayout";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={
          <ProtectedRoute>
            <MainLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/folders" element={<Folders />} />
                <Route path="/folders/:id" element={<FolderDetail />} />
                <Route path="/files" element={<Files />} />
                <Route path="/snippets" element={<Snippets />} />
                <Route path="/ai" element={<AIChat />} />
                <Route path="/ai/chat" element={<AIChat />} />
                <Route path="/ai/explain" element={<AIExplain />} />
                <Route path="/ai/improve" element={<AIImprove />} />
              </Routes>
            </MainLayout>
          </ProtectedRoute>
        } path="/*" />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
