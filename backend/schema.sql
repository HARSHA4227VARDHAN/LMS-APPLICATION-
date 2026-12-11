-- =====================================================
-- LMS schema: users, classes, projects, modules
-- =====================================================

DROP TABLE IF EXISTS modules CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS classes CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'trainer')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE classes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  sort_order INT DEFAULT 0
);

CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  class_id INT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  title VARCHAR(150) NOT NULL,
  sort_order INT DEFAULT 0,
  is_enabled BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE modules (
  id SERIAL PRIMARY KEY,
  project_id INT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(150) NOT NULL,
  content TEXT DEFAULT '',
  sort_order INT DEFAULT 0
);

-- =====================================================
-- Seed: Class 6 with 5 projects x 10 modules each
-- (Project 1 enabled by default so there is something
--  to explore right after setup. Toggle the rest from
--  the trainer view.)
-- =====================================================

INSERT INTO classes (name, sort_order) VALUES ('Class 6', 1);

INSERT INTO projects (class_id, title, sort_order, is_enabled) VALUES
  (1, 'Project 1: Intro to Numbers', 1, TRUE),
  (1, 'Project 2: Basic Geometry', 2, FALSE),
  (1, 'Project 3: Simple Science', 3, FALSE),
  (1, 'Project 4: Grammar Basics', 4, FALSE),
  (1, 'Project 5: Mini Coding', 5, FALSE);

DO $$
DECLARE
  proj RECORD;
  i INT;
BEGIN
  FOR proj IN SELECT id, title FROM projects LOOP
    FOR i IN 1..10 LOOP
      INSERT INTO modules (project_id, title, content, sort_order)
      VALUES (
        proj.id,
        'Module ' || i,
        'Placeholder content for ' || proj.title || ' - Module ' || i || '. Real content coming soon.',
        i
      );
    END LOOP;
  END LOOP;
END $$;
