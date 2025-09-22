# 🛒 Restock Alert Service

자동 상품 재입고 알림 서비스입니다. 이커머스 사이트의 상품이 품절에서 재입고로 변경될 때 이메일로 알림을 받을 수 있습니다.

## 🚀 주요 기능

- **상품 등록**: URL을 통한 간편한 상품 등록
- **자동 모니터링**: 일일 상품 상태 체크
- **다중 신호 감지**: 정확한 재고 상태 판단
- **이메일 알림**: 재입고 시 즉시 알림
- **직관적 UI**: 상품 관리 및 설정

## 🏗️ 프로젝트 구조

```
restock-service/
├── backend/          # Node.js/Express API 서버
├── frontend/         # React 웹 애플리케이션
├── shared/           # 공통 타입 및 유틸리티
├── docker/           # Docker 설정 파일
├── scripts/          # 배포 및 유틸리티 스크립트
├── docs/             # 문서
└── package.json      # 루트 패키지 설정
```

## 🛠️ 기술 스택

### Backend
- Node.js + Express.js
- PostgreSQL + Prisma
- Playwright (크롤링)
- Nodemailer (이메일)

### Frontend
- React + TypeScript
- Tailwind CSS
- Axios

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm run setup
```

### 2. 환경 변수 설정
```bash
cp backend/.env.example backend/.env
# .env 파일을 편집하여 필요한 값들을 설정
```

### 3. 데이터베이스 설정
```bash
cd backend
npm run db:migrate
npm run db:seed
```

### 4. 개발 서버 실행
```bash
npm run dev
```

- Backend: http://localhost:3001
- Frontend: http://localhost:3000

## 📋 구현 단계

자세한 구현 단계는 [docs/TODOs.md](docs/TODOs.md)를 참조하세요.

## 🔧 Docker 실행

```bash
npm run docker:build
npm run docker:up
```

## 📝 라이선스

MIT License