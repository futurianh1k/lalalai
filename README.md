# 🎵 LalaLAI

AI 기반 음악 소스 분리 서비스 - lalal.ai 스타일의 랜딩 페이지

## 📋 프로젝트 소개

LalaLAI는 최첨단 AI 기술을 사용하여 음악에서 보컬, 악기, 드럼, 베이스 등을 분리하는 웹 서비스입니다.
이 프로젝트는 spleeter-web을 기반으로 lalal.ai와 같은 서비스를 구축하기 위한 시작점입니다.

## ✨ 주요 기능

- 🎤 **보컬 분리**: 노래에서 깨끗한 보컬 트랙 추출
- 🎸 **악기 분리**: 기타, 피아노, 베이스 등 개별 악기 분리
- 🥁 **드럼 추출**: 드럼과 퍼커션 별도 분리
- ⚡ **빠른 처리**: 5분 곡을 1분 이내에 처리
- 🎧 **고음질 출력**: 320kbps MP3 또는 무손실 WAV 형식 지원
- 🌐 **다양한 형식**: MP3, WAV, FLAC, OGG 등 모든 주요 오디오 형식 지원

## 🚀 시작하기

### 필요 조건

- Python 3.6 이상
- 웹 브라우저

### 설치 및 실행

1. 저장소 클론

```bash
git clone https://github.com/yourusername/lalalai.git
cd lalalai
```

2. 서버 실행

```bash
python3 server.py
```

3. 브라우저에서 열기

```
http://localhost:8000
```

## 📁 프로젝트 구조

```
lalalai/
├── public/
│   ├── index.html          # 메인 랜딩 페이지
│   ├── css/
│   │   └── style.css       # 스타일시트
│   ├── js/
│   │   └── script.js       # JavaScript 인터랙션
│   └── images/             # 이미지 파일
├── server.py               # 간단한 HTTP 서버
└── README.md               # 프로젝트 문서
```

## 🎨 랜딩 페이지 구성

1. **Hero Section**: 메인 헤드라인과 파일 업로드
2. **Features Section**: 주요 기능 소개
3. **How It Works**: 3단계 사용 방법
4. **Pricing**: 무료/프로/비즈니스 플랜
5. **CTA Section**: 행동 유도
6. **Footer**: 링크 및 정보

## 🛠️ 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Design**: 모던한 그라디언트, 반응형 디자인
- **Server**: Python HTTP Server (개발용)

## 🔮 향후 계획

- [ ] 실제 음원 분리 기능 구현 (Spleeter 통합)
- [ ] 사용자 인증 시스템
- [ ] 파일 업로드 및 처리 백엔드
- [ ] 결제 시스템 통합
- [ ] 사용자 대시보드
- [ ] API 엔드포인트
- [ ] Docker 컨테이너화
- [ ] 프로덕션 배포

## 📝 라이선스

MIT License

## 👥 기여

기여는 언제나 환영합니다! Pull Request를 보내주세요.

## 📧 문의

문제가 있거나 제안사항이 있으시면 Issue를 생성해주세요.

---

Made with ❤️ for music lovers
