import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {
  maxPoolSize: 10,
  serverSelectionTimeoutMS: 5000,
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
  if (!process.env.MONGODB_URI) {
    return null;
  }

  try {
    if (!clientPromise) {
      if (!global._mongoClientPromise) {
        const client = new MongoClient(process.env.MONGODB_URI, options);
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
