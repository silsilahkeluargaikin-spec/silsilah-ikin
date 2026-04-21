import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';

const useAuthRedirect = (redirectTo: string = '/login') => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    if (!user) {
      navigate(redirectTo);
    }
  }, [user, navigate, redirectTo]);

  return user;
};

export default useAuthRedirect;
