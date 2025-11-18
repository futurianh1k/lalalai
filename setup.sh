#!/bin/bash

echo "========================================="
echo "  랄랄AI 소셜 로그인 설정 스크립트"
echo "========================================="
echo ""

# Backend 설정
echo "📦 Backend 의존성 설치 중..."
cd backend
npm install

if [ ! -f .env ]; then
    echo "🔧 Backend .env 파일 생성 중..."
    cp .env.example .env
    echo "✅ Backend .env 파일이 생성되었습니다."
    echo "⚠️  backend/.env 파일을 열어 OAuth 설정을 완료해주세요!"
else
    echo "ℹ️  Backend .env 파일이 이미 존재합니다."
fi

cd ..

# Frontend 설정
echo ""
echo "📦 Frontend 의존성 설치 중..."
cd frontend
npm install

if [ ! -f .env ]; then
    echo "🔧 Frontend .env 파일 생성 중..."
    cp .env.example .env
    echo "✅ Frontend .env 파일이 생성되었습니다."
else
    echo "ℹ️  Frontend .env 파일이 이미 존재합니다."
fi

cd ..

echo ""
echo "========================================="
echo "  ✅ 설치 완료!"
echo "========================================="
echo ""
echo "다음 단계:"
echo "1. backend/.env 파일에 Kakao와 Naver OAuth 정보를 입력하세요"
echo "2. 터미널 1: cd backend && npm start"
echo "3. 터미널 2: cd frontend && npm start"
echo "4. 브라우저에서 http://localhost:3000 접속"
echo ""
echo "자세한 내용은 README.md를 참고하세요."
echo ""
