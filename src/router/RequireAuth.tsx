import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const { token } = useAuthStore();
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

export default RequireAuth;