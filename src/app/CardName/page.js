// components/UserAuthStatus.jsx
'use client';

import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../../lib/features/auth/loginAndLogoutSlice';

export default function UserAuthStatus() {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const handleLogin = () => {
    dispatch(login({ name: 'Iron Man', email: 'tony@stark.com' }));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="text-center py-38">
      {isAuthenticated ? (
        <>
          <p className="text-green-600 font-medium mb-2">
            Welcome, {user.name}!
          </p>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </>
      ) : (
        <button
          onClick={handleLogin}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Login as Iron Man
        </button>
      )}
    </div>
  );
}
