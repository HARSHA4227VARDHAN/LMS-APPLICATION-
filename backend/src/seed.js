// One-off script to create demo accounts (one student, one trainer).
// Run with: npm run seed  (after schema.sql has been applied)
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  const demoUsers = [
    { name: 'Demo Student', email: 'student@demo.com', password: 'password123', role: 'student' },
    { name: 'Demo Trainer', email: 'trainer@demo.com', password: 'password123', role: 'trainer' },
  ];

  for (const u of demoUsers) {
    const existing = await db.query('SELECT id FROM users WHERE email = $1', [u.email]);
    if (existing.rows.length > 0) {
      console.log(`Skipping ${u.email}, already exists`);
      continue;
    }
    const hash = await bcrypt.hash(u.password, 10);
    await db.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [u.name, u.email, hash, u.role]
    );
    console.log(`Created ${u.role}: ${u.email} / ${u.password}`);
  }

  console.log('Seeding complete.');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
