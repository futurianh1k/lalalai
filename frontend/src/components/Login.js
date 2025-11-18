import React from 'react';
import './Login.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Login() {
  const handleKakaoLogin = () => {
    window.location.href = `${API_URL}/auth/kakao`;
  };

  const handleNaverLogin = () => {
    window.location.href = `${API_URL}/auth/naver`;
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>랄랄AI</h1>
          <p>소셜 계정으로 간편하게 로그인하세요</p>
        </div>

        <div className="login-buttons">
          <button
            className="social-login-btn kakao-btn"
            onClick={handleKakaoLogin}
          >
            <svg className="btn-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3C6.5 3 2 6.58 2 11c0 2.84 1.88 5.34 4.68 6.84l-1.12 4.12c-.08.3.22.56.48.4l5.16-3.5c.58.08 1.18.14 1.8.14 5.5 0 10-3.58 10-8s-4.5-8-10-8z"/>
            </svg>
            카카오로 시작하기
          </button>

          <button
            className="social-login-btn naver-btn"
            onClick={handleNaverLogin}
          >
            <svg className="btn-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.273 12.845L7.376 0H0v24h7.726V11.156L16.624 24H24V0h-7.727v12.845z"/>
            </svg>
            네이버로 시작하기
          </button>
        </div>

        <div className="login-footer">
          <p>로그인하시면 서비스 이용약관 및 개인정보 처리방침에 동의하게 됩니다.</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
