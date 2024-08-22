import { Navigate, useLocation, useNavigate } from 'react-router-dom';

export default function AuthWrapper({ children }: any) {
  const navigate = useNavigate();
  const location = useLocation();

  // return <>{children}</>;

  const accessToken = localStorage.getItem('access_token');

  if (!accessToken) {
    navigate('/auth/signin');
  }

  return accessToken ? (
    <>{children}</>
  ) : (
    <Navigate to="/auth/signin" replace state={{ from: location }} />
  );
}
