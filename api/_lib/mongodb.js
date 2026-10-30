import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns';
import { MongoClient } from 'mongodb';

// Ensure DNS SRV resolution succeeds across all local networks and ISPs
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {
  // Ignore in runtimes where setServers is restricted
}

// Auto-load .env for local testing if not running in production
if (!process.env.MONGODB_URI) {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const content = fs.readFileSync(envPath, 'utf8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#') && trimmed.includes('=')) {
          const [key, ...vals] = trimmed.split('=');
          const val = vals.join('=').replace(/^["']|["']$/g, '');
          const cleanKey = key.trim();
          if (!process.env[cleanKey]) {
            process.env[cleanKey] = val.trim();
          }
        }
      }
    }
  } catch {
    // Ignore error reading .env
  }
}

const uri = process.env.MONGODB_URI;
const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 8000,
  connectTimeoutMS: 10000,
};

let clientPromise = null;

if (uri) {
  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
}

export async function getDatabase() {
  const currentUri = process.env.MONGODB_URI || uri;
  if (!currentUri) {
    return null;
  }

  try {
    if (!clientPromise) {
      if (!global._mongoClientPromise) {
        const client = new MongoClient(currentUri, options);
        global._mongoClientPromise = client.connect();
      }
      clientPromise = global._mongoClientPromise;
    }
    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB_NAME || 'gamedev_grow';
    return client.db(dbName);
  } catch (err) {
    console.warn('[Tracker MongoDB Connection Error]:', err.message);
    return null;
  }
}

export default clientPromise;
