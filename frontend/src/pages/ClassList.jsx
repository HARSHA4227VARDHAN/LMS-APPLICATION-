import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import Navbar from '../components/Navbar';

export default function ClassList() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get('/classes')
      .then(({ data }) => setClasses(data))
      .catch(() => setError('Could not load classes.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <Navbar />
      <main className="page">
        <h1>Classes</h1>
        <p className="muted">Pick a class to see its projects.</p>

        {loading && <div>Loading classes...</div>}
        {error && <div className="alert alert-error">{error}</div>}

        <div className="grid">
          {classes.map((c) => (
            <div key={c.id} className="card clickable" onClick={() => navigate(`/classes/${c.id}/projects`)}>
              <h2>{c.name}</h2>
              <p className="muted">5 projects</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
