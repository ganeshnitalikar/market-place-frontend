import { useAuthStore } from '../store/authStore';

const useAuth = () => {
  const { user, accessToken, setAuth, logout } = useAuthStore();

  return {
    user,
    accessToken,
    isAuthenticated: !!accessToken,
    isBuyer: user?.role === 'buyer',
    isSeller: user?.role === 'seller',
    isAdmin: user?.role === 'admin',
    setAuth,
    logout,
  };
};

export default useAuth;
