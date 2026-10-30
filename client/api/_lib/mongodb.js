import fs from 'node:fs';
import path from 'node:path';
import dns from 'node:dns';
import { MongoClient } from 'mongodb';

// Only set public DNS fallback when running in local development on Windows.
// In Vercel / AWS cloud environments, NEVER override the native VPC DNS resolver!
if (!process.env.VERCEL && !process.env.AWS_REGION && !process.env.NOW_REGION) {
  try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  } catch {
    // Ignore in environments where setServers is restricted
  }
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

/**
 * Returns a cleaned, sanitized MongoDB URI, stripping accidental quotes or prefixes
 */
export function getSanitizedUri() {
  let uri = process.env.MONGODB_URI;
  if (!uri) return null;
  uri = uri.trim();
  // Strip accidental MONGODB_URI= prefix if pasted into Vercel value field
  if (uri.startsWith('MONGODB_URI=')) {
    uri = uri.substring('MONGODB_URI='.length).trim();
  }
  // Strip surrounding quotes
  uri = uri.replace(/^["']|["']$/g, '').trim();
  return uri || null;
}

const options = {
  maxPoolSize: 10,
  minPoolSize: 1,
  serverSelectionTimeoutMS: 5000,
  connectTimeoutMS: 5000,
  socketTimeoutMS: 15000,
};

let clientPromise = null;

export async function getDatabase() {
  const uri = getSanitizedUri();
  if (!uri) {
    console.warn('[Tracker] MONGODB_URI environment variable is not defined or empty.');
    return null;
  }

  try {
    if (!clientPromise) {
      if (!global._mongoClientPromise) {
        const client = new MongoClient(uri, options);
        global._mongoClientPromise = client.connect();
      }
      clientPromise = global._mongoClientPromise;
    }

    const client = await clientPromise;
    const dbName = process.env.MONGODB_DB_NAME || 'gamedev_grow';
    return client.db(dbName);
  } catch (err) {
    console.error('[Tracker MongoDB Connection Failed]:', err.message);
    // Reset promise so subsequent requests can retry fresh
    global._mongoClientPromise = null;
    clientPromise = null;
    throw err;
  }
}

export default clientPromise;
