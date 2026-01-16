import React from 'react';
import { useAuth } from './AuthContext';

type Props = {
  className?: string;
};

export default function LogoutButton({ className }: Props) {
  const { logout } = useAuth();

  return (
    <button
      onClick={() => logout()}
      className={
        className ??
        'px-3 py-2 rounded-lg text-sm font-semibold bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90'
      }
    >
      Logout
    </button>
  );
}
