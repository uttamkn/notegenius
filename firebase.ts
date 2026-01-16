import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const env = (import.meta as any).env as Record<string, string | undefined>;

const getRequiredEnv = (key: string) => {
  const value = env[key];
  if (!value) {
    throw new Error(
      `Missing ${key}. Add it to your Vite env file (example: .env.local).`
    );
  }
  return value;
};

const firebaseConfig = {
  apiKey: getRequiredEnv('VITE_FIREBASE_API_KEY'),
  authDomain: getRequiredEnv('VITE_FIREBASE_AUTH_DOMAIN'),
  projectId: getRequiredEnv('VITE_FIREBASE_PROJECT_ID'),
  appId: getRequiredEnv('VITE_FIREBASE_APP_ID'),
};

export const firebaseApp = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);

