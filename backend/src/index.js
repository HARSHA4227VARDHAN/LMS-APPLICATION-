require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const classesRoutes = require('./routes/classes.routes');
const projectsRoutes = require('./routes/projects.routes');
const modulesRoutes = require('./routes/modules.routes');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173').split(',');
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/modules', modulesRoutes);

// Fallback 404
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Unexpected server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`LMS backend running on http://localhost:${PORT}`));
