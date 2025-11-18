import React from 'react';
import './Dashboard.css';

function Dashboard({ user, onLogout }) {
  const handleLogout = () => {
    if (window.confirm('로그아웃 하시겠습니까?')) {
      onLogout();
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        <div className="dashboard-header">
          <h1>환영합니다! 👋</h1>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {user.profileImage ? (
              <img src={user.profileImage} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">
                {user.displayName?.charAt(0) || '?'}
              </div>
            )}
          </div>

          <div className="user-details">
            <h2>{user.displayName || '사용자'}</h2>
            <p className="user-email">{user.email || '이메일 정보 없음'}</p>
            <div className="user-provider">
              <span className={`provider-badge ${user.provider}`}>
                {user.provider === 'kakao' ? '카카오' : '네이버'}로 로그인
              </span>
            </div>
          </div>
        </div>

        <div className="user-data">
          <h3>사용자 정보</h3>
          <div className="data-grid">
            <div className="data-item">
              <span className="data-label">ID:</span>
              <span className="data-value">{user.id}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Provider:</span>
              <span className="data-value">{user.provider}</span>
            </div>
            <div className="data-item">
              <span className="data-label">Provider ID:</span>
              <span className="data-value">{user.providerId}</span>
            </div>
          </div>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          로그아웃
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
