import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function ProjectList() {
  const { classId } = useParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();
  const isTrainer = user?.role === 'trainer';

  useEffect(() => {
    loadProjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [classId]);

  function loadProjects() {
    setLoading(true);
    apiClient
      .get(`/projects/class/${classId}`)
      .then(({ data }) => setProjects(data))
      .catch(() => setError('Could not load projects.'))
      .finally(() => setLoading(false));
  }

  async function handleToggle(projectId, currentValue) {
    // Optimistic update so the switch feels instant, then reconcile with the server.
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, is_enabled: !currentValue } : p))
    );
    try {
      await apiClient.patch(`/projects/${projectId}/toggle`, { is_enabled: !currentValue });
    } catch {
      setError('Could not update that project. Reloading...');
      loadProjects();
    }
  }

  function openProject(project) {
    if (!project.is_enabled && !isTrainer) return; // locked for students
    navigate(`/projects/${project.id}/modules`);
  }

  return (
    <div>
      <Navbar />
      <main className="page">
        <h1>Projects</h1>
        <p className="muted">
          {isTrainer
            ? 'Toggle a project on to unlock it for every student.'
            : 'Locked projects will open once your trainer enables them.'}
        </p>

        {loading && <div>Loading projects...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="grid">
          {projects.map((p) => {
            const locked = !p.is_enabled;
            const clickable = p.is_enabled || isTrainer;
            return (
              <div
                key={p.id}
                className={`card ${clickable ? 'clickable' : 'locked'}`}
                onClick={() => openProject(p)}
              >
                <div className="card-top-row">
                  <h2>{p.title}</h2>
                  {locked && <span className="lock-icon" title="Locked">🔒</span>}
                </div>
                <p className="muted">10 modules</p>

                {isTrainer && (
                  <label
                    className="switch"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={p.is_enabled}
                      onChange={() => handleToggle(p.id, p.is_enabled)}
                    />
                    <span className="switch-track">
                      <span className="switch-thumb" />
                    </span>
                    <span className="switch-label">{p.is_enabled ? 'Enabled' : 'Disabled'}</span>
                  </label>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
