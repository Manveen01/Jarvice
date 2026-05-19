const fs = require('fs');
const path = require('path');
require('dotenv').config();

const { pool } = require('../config/database');

const runSqlFile = async (filePath) => {
  const sql = fs.readFileSync(filePath, 'utf8').trim();
  if (!sql) return;

  console.log(`Running migration: ${path.relative(process.cwd(), filePath)}`);
  await pool.query(sql);
};

const main = async () => {
  const rootDir = path.resolve(__dirname, '..');
  const initFile = path.join(rootDir, 'init-db.sql');
  const migrationsDir = path.join(rootDir, 'migrations');

  await runSqlFile(initFile);

  if (fs.existsSync(migrationsDir)) {
    const migrationFiles = fs
      .readdirSync(migrationsDir)
      .filter((file) => file.endsWith('.sql'))
      .sort()
      .map((file) => path.join(migrationsDir, file));

    for (const file of migrationFiles) {
      await runSqlFile(file);
    }
  }

  console.log('Database migrations completed');
};

main()
  .catch((error) => {
    console.error('Database migration failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
