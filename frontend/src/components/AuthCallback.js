import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

function AuthCallback({ onLogin }) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = searchParams.get('token');
    const provider = searchParams.get('provider');

    if (token) {
      try {
        // Decode JWT to get user info
        const decoded = jwtDecode(token);

        // Call onLogin with token and user data
        onLogin(token, decoded);

        // Redirect to dashboard
        navigate('/dashboard');
      } catch (err) {
        console.error('Token decode error:', err);
        setError('로그인 처리 중 오류가 발생했습니다.');
        setTimeout(() => navigate('/login'), 2000);
      }
    } else {
      setError('인증 토큰이 없습니다.');
      setTimeout(() => navigate('/login'), 2000);
    }
  }, [searchParams, navigate, onLogin]);

  if (error) {
    return (
      <div className="loading">
        <p style={{ color: '#ff6b6b' }}>{error}</p>
        <p style={{ marginTop: '10px', fontSize: '14px' }}>로그인 페이지로 이동합니다...</p>
      </div>
    );
  }

  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>로그인 처리 중...</p>
    </div>
  );
}

export default AuthCallback;
