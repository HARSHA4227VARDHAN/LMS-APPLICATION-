import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import Navbar from '../components/Navbar';

export default function ModuleContent() {
  const { moduleId } = useParams();
  const [module_, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get(`/modules/${moduleId}`)
      .then(({ data }) => setModule(data))
      .catch((err) => {
        setError(err.response?.data?.message || 'Could not load this module.');
      })
      .finally(() => setLoading(false));
  }, [moduleId]);

  return (
    <div>
      <Navbar />
      <main className="page">
        <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>
          ← Back to modules
        </button>

        {loading && <div>Loading module...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        {module_ && (
          <div className="card module-content">
            <p className="muted">{module_.project_title}</p>
            <h1>{module_.title}</h1>
            <p>{module_.content}</p>
          </div>
        )}
      </main>
    </div>
  );
}
