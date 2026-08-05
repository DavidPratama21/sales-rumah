import { Link } from "react-router-dom";
import { ErrorMessage } from "../../components/ui/ErrorMessage";
import { LoadingSkeleton } from "../../components/ui/LoadingSkeleton";
import { useAdminProjects } from "../../hooks/useAdmin";

export default function ProjectListPage() {
  const { data: projects, loading, error } = useAdminProjects();

  if (loading) return <LoadingSkeleton />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-dark">Project</h1>
      <p className="mt-1 text-muted">
        Unit bisnis besar Far Point. Cluster berada di dalam project.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {(projects ?? []).map((p) => (
          <Link
            key={p.id}
            to={`/admin/projects/${p.id}`}
            className="rounded-xl border border-border bg-white p-5 transition-shadow hover:shadow-md"
          >
            <h2 className="font-bold text-dark">{p.nama}</h2>
            <p className="text-sm text-muted">{p.lokasi_nama}</p>
            <p className="mt-2 text-sm text-muted">
              {p.foto_urls.length} foto · {p.fasilitas.length} fasilitas
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
