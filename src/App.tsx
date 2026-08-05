import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AdminLayout } from "./components/admin/AdminLayout";
import { Layout } from "./components/common/Layout";
import ClusterDetailPage from "./pages/ClusterDetailPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import PropertiesPage from "./pages/PropertiesPage";
import UnitDetailPage from "./pages/UnitDetailPage";
import ClusterEditPage from "./pages/admin/ClusterEditPage";
import ClusterListPage from "./pages/admin/ClusterListPage";
import DashboardPage from "./pages/admin/DashboardPage";
import LoginPage from "./pages/admin/LoginPage";
import ProjectEditPage from "./pages/admin/ProjectEditPage";
import ProjectListPage from "./pages/admin/ProjectListPage";
import UnitEditPage from "./pages/admin/UnitEditPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Website publik --- */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/projects/:slug/:clusterSlug" element={<ClusterDetailPage />} />
          <Route
            path="/projects/:slug/:clusterSlug/:unitSlug"
            element={<UnitDetailPage />}
          />
          {/* 404 ikut Layout supaya navbar & footer tetap tampil */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* --- Panel admin (CMS) --- */}
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="clusters" element={<ClusterListPage />} />
          <Route path="clusters/:id" element={<ClusterEditPage />} />
          <Route path="units/:id" element={<UnitEditPage />} />
          <Route path="projects" element={<ProjectListPage />} />
          <Route path="projects/:id" element={<ProjectEditPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
