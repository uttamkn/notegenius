import React from 'react';
import { useAuth } from './AuthContext';
import Login from './Login';

type Props = {
  children: React.ReactNode;
  fallback?: React.ReactNode;
};

export default function ProtectedRoute({ children, fallback }: Props) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center text-gray-600 dark:text-gray-300">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <>{fallback ?? <Login />}</>;
  }

  return <>{children}</>;
}
