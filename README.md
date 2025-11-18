# 랄랄AI - 소셜 로그인 데모

React + Node.js/Express를 사용한 Kakao 및 Naver 소셜 로그인 구현

## 🚀 기능

- ✅ Kakao 소셜 로그인
- ✅ Naver 소셜 로그인
- ✅ JWT 기반 인증
- ✅ 사용자 프로필 표시
- ✅ 반응형 UI

## 📁 프로젝트 구조

```
lalalai/
├── backend/              # Node.js + Express 서버
│   ├── config/          # Passport 설정
│   ├── routes/          # API 라우트
│   ├── server.js        # 서버 진입점
│   └── .env.example     # 환경 변수 예제
├── frontend/            # React 애플리케이션
│   ├── src/
│   │   ├── components/  # React 컴포넌트
│   │   └── App.js       # 메인 앱
│   └── .env.example     # 환경 변수 예제
└── README.md
```

## 🛠️ 설치 및 실행

### 1. 사전 요구사항

- Node.js 16+ 설치
- Kakao Developers 계정 (https://developers.kakao.com)
- Naver Developers 계정 (https://developers.naver.com)

### 2. OAuth 애플리케이션 등록

#### Kakao 설정
1. [Kakao Developers](https://developers.kakao.com)에 로그인
2. "내 애플리케이션" → "애플리케이션 추가하기"
3. 앱 이름 입력 후 저장
4. "앱 키" → "REST API 키" 복사
5. "플랫폼" → "Web 플랫폼 등록" → `http://localhost:3000` 추가
6. "카카오 로그인" 활성화
7. "Redirect URI" 등록: `http://localhost:5000/auth/kakao/callback`
8. "동의 항목" 설정 (프로필 정보, 카카오계정(이메일))

#### Naver 설정
1. [Naver Developers](https://developers.naver.com/apps/)에 로그인
2. "Application" → "애플리케이션 등록"
3. 애플리케이션 이름 입력
4. 사용 API: "네이버 로그인" 선택
5. 제공 정보: 회원이름, 이메일, 프로필 사진 선택
6. 서비스 URL: `http://localhost:3000`
7. Callback URL: `http://localhost:5000/auth/naver/callback`
8. "Client ID"와 "Client Secret" 복사

### 3. Backend 설정

```bash
cd backend

# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
```

`.env` 파일을 열고 다음 값을 입력하세요:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

JWT_SECRET=your-super-secret-jwt-key-change-this

KAKAO_CLIENT_ID=your-kakao-rest-api-key
KAKAO_CALLBACK_URL=http://localhost:5000/auth/kakao/callback

NAVER_CLIENT_ID=your-naver-client-id
NAVER_CLIENT_SECRET=your-naver-client-secret
NAVER_CALLBACK_URL=http://localhost:5000/auth/naver/callback
```

```bash
# 서버 실행
npm start

# 또는 개발 모드 (nodemon)
npm run dev
```

### 4. Frontend 설정

새 터미널을 열고:

```bash
cd frontend

# 의존성 설치
npm install

# 환경 변수 설정
cp .env.example .env
```

`.env` 파일 (필요시 수정):

```env
REACT_APP_API_URL=http://localhost:5000
```

```bash
# React 앱 실행
npm start
```

브라우저에서 `http://localhost:3000` 접속

## 🎯 사용 방법

1. 브라우저에서 `http://localhost:3000`에 접속
2. "카카오로 시작하기" 또는 "네이버로 시작하기" 버튼 클릭
3. 소셜 로그인 진행
4. 로그인 성공 후 대시보드에서 사용자 정보 확인

## 🔒 보안 참고사항

⚠️ **주의**: 이 프로젝트는 데모 목적입니다. 프로덕션 환경에서 사용하려면 다음을 추가하세요:

- 데이터베이스 연동 (현재는 메모리 저장)
- HTTPS 사용
- 환경 변수 보안 강화
- CSRF 보호
- Rate limiting
- 세션 스토어 (Redis 등)

## 📝 API 엔드포인트

### 인증
- `GET /auth/kakao` - Kakao 로그인 시작
- `GET /auth/kakao/callback` - Kakao 콜백
- `GET /auth/naver` - Naver 로그인 시작
- `GET /auth/naver/callback` - Naver 콜백
- `GET /auth/me` - 현재 사용자 정보 (JWT 필요)
- `POST /auth/logout` - 로그아웃

## 🛠️ 기술 스택

### Backend
- Node.js
- Express
- Passport.js
- passport-kakao
- passport-naver-v2
- JWT (jsonwebtoken)

### Frontend
- React
- React Router
- JWT Decode
- CSS3

## 📄 라이선스

MIT License

## 🤝 기여

이슈 및 풀 리퀘스트를 환영합니다!

## 📞 문의

문제가 발생하면 이슈를 등록해주세요.
