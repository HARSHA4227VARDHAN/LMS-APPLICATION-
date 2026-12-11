import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import Navbar from '../components/Navbar';

export default function ModuleList() {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [modules, setModules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get(`/modules/project/${projectId}`)
      .then(({ data }) => {
        setProject(data.project);
        setModules(data.modules);
      })
      .catch((err) => {
        setError(err.response?.data?.message || 'Could not load modules.');
      })
      .finally(() => setLoading(false));
  }, [projectId]);

  return (
    <div>
      <Navbar />
      <main className="page">
        <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>
          ← Back to projects
        </button>

        {loading && <div>Loading modules...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {project && (
          <>
            <h1>{project.title}</h1>
            <p className="muted">10 modules</p>

            <div className="grid">
              {modules.map((m) => (
                <div key={m.id} className="card clickable" onClick={() => navigate(`/modules/${m.id}`)}>
                  <h2>{m.title}</h2>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
