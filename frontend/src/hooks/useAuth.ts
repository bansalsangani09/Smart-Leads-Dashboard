import { useAuthContext } from '../context/AuthContext';

export const useAuth = () => {
  const context = useAuthContext();
  return {
    user: context.user,
    login: context.login,
    logout: context.logout,
    loading: context.loading,
    isAdmin: context.user?.role === 'Admin',
  };
};
