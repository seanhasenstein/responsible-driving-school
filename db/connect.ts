// This approach is taken from https://github.com/vercel/next.js/tree/canary/examples/with-mongodb
import { MongoClient } from 'mongodb';

let mongoClientPromise: Promise<MongoClient> | undefined;

function getMongoClientPromise(): Promise<MongoClient> {
  if (mongoClientPromise) return mongoClientPromise;

  if (!process.env.MONGODB_URI) {
    throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
  }

  const uri = process.env.MONGODB_URI;
  // The default is 30 seconds, which is too long to keep someone waiting on the contact form.
  const options = { serverSelectionTimeoutMS: 5000 };

  // In development mode, use a global variable so that the value
  // is preserved across module reloads caused by HMR (Hot Module Replacement).
  // In production mode, it's best to not use a global variable.
  const globalClientPromise = global as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
  };
  const isDevelopment = process.env.NODE_ENV === 'development';

  const clientPromise =
    (isDevelopment && globalClientPromise._mongoClientPromise) ||
    new MongoClient(uri, options).connect();

  mongoClientPromise = clientPromise;
  if (isDevelopment) globalClientPromise._mongoClientPromise = clientPromise;

  // Forget a failed connection, so that the next request tries again.
  clientPromise.catch(() => {
    if (mongoClientPromise === clientPromise) mongoClientPromise = undefined;
    if (globalClientPromise._mongoClientPromise === clientPromise) {
      globalClientPromise._mongoClientPromise = undefined;
    }
  });

  return clientPromise;
}

export { getMongoClientPromise };
