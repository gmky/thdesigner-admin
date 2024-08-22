import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyHome() {
  const accessToken = localStorage.getItem('access_token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!accessToken) {
      navigate('/auth/signin');
    } else {
      navigate('/products');
    }
  }, [accessToken]);

  return <></>;
}
