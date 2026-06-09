/**
 * Production Server Entry Point
 *
 * Creates a file-based SQLite database and starts Express.
 */
import { createApp } from './app.js';
import { createDb } from './db/connection.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DB_PATH = join(__dirname, 'db', 'travel.db');

const PORT = process.env.PORT || 3001;

async function main() {
  // Initialize database
  const { db } = await createDb(DB_PATH);

  // Create Express app
  const app = createApp(db);

  // Start server
  app.listen(PORT, () => {
    console.log(`🚀 100种不可思议旅行 API running on http://localhost:${PORT}`);
    console.log(`   GET http://localhost:${PORT}/api/v1/experiences`);
    console.log(`   GET http://localhost:${PORT}/api/v1/emotion-tags`);
  });

  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log('\nShutting down...');
    db.close();
    process.exit(0);
  });
}

main().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
