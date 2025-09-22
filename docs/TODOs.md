# 📋 Restock Alert Service - 구현 단계별 TODO

## 🎯 프로젝트 개요
이메일을 통한 상품 재입고 알림 서비스 구현

---

## 📋 구현 단계

### 1. 프로젝트 기본 구조 설정
- [ ] 프로젝트 루트 디렉토리 구조 생성
- [ ] 백엔드 (Node.js/Express) 디렉토리 생성
- [ ] 프론트엔드 (React) 디렉토리 생성
- [ ] 데이터베이스 스키마 설계
- [ ] 환경 설정 파일 생성 (.env, package.json 등)

### 2. 데이터베이스 설계 및 구현
- [ ] PostgreSQL 데이터베이스 설정
- [ ] 데이터 모델 구현:
  - [ ] Products 테이블 (id, url, name, user_id, is_active, notify_enabled)
  - [ ] ProductStates 테이블 (product_id, state, confidence, checked_at)
  - [ ] Alerts 테이블 (product_id, old_state, new_state, sent_at)
- [ ] 데이터베이스 마이그레이션 스크립트 작성

### 3. 백엔드 API 서비스 구현
- [ ] Express.js 서버 설정
- [ ] 인증/보안 미들웨어 구현
- [ ] API 엔드포인트 구현:
  - [ ] POST /api/products - 상품 등록
  - [ ] GET /api/products - 상품 목록 조회
  - [ ] PUT /api/products/:id - 상품 정보 수정
  - [ ] DELETE /api/products/:id - 상품 삭제
  - [ ] GET /api/products/:id - 상품 상세 조회
  - [ ] POST /api/settings - 이메일 설정
  - [ ] GET /api/settings - 설정 조회
- [ ] 에러 핸들링 및 로깅 구현

### 4. 크롤링 및 재고 감지 시스템 구현
- [ ] Playwright/Puppeteer 설정
- [ ] 다중 신호 감지 로직 구현:
  - [ ] Structured Data 파싱 (schema.org/Product.offers.availability)
  - [ ] 구매 버튼 상태 확인
  - [ ] 텍스트/키워드 신호 감지 (품절, 재고 없음, Sold out 등)
  - [ ] 가격/옵션 정보 확인
  - [ ] 가중치 점수 시스템 구현
- [ ] 상태 전환 감지 로직 (OUT → IN, UNKNOWN → IN)
- [ ] 크롤링 스케줄러 구현 (일일 체크)
- [ ] Rate limiting 및 robots.txt 준수

### 5. 이메일 알림 시스템 구현
- [ ] 이메일 서비스 설정 (SMTP/Nodemailer)
- [ ] 이메일 템플릿 작성
- [ ] 알림 발송 로직 구현
- [ ] 중복 알림 방지 로직
- [ ] 알림 로그 저장

### 6. 프론트엔드 UI 구현
- [ ] React 프로젝트 설정
- [ ] 컴포넌트 구조 설계
- [ ] 페이지 구현:
  - [ ] 홈페이지 (상품 목록)
  - [ ] 상품 등록 페이지
  - [ ] 상품 상세 페이지
  - [ ] 설정 페이지
- [ ] 상태 관리 (Redux/Context API)
- [ ] API 연동
- [ ] 반응형 디자인 구현

### 7. 보안 및 성능 최적화
- [ ] 이메일 주소 암호화 저장
- [ ] Rate limiting 구현
- [ ] CORS 설정
- [ ] 입력 데이터 검증 및 sanitization
- [ ] 로깅 및 모니터링 시스템

### 8. 테스트 및 배포
- [ ] 단위 테스트 작성
- [ ] 통합 테스트 작성
- [ ] E2E 테스트 작성
- [ ] Docker 컨테이너화
- [ ] CI/CD 파이프라인 구축
- [ ] 프로덕션 배포

---

## 🔧 기술 스택

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma/Sequelize
- **Crawling**: Playwright/Puppeteer
- **Email**: Nodemailer
- **Authentication**: JWT

### Frontend
- **Framework**: React
- **State Management**: Redux Toolkit/Context API
- **Styling**: Tailwind CSS/Chakra UI
- **HTTP Client**: Axios
- **Build Tool**: Vite

### DevOps
- **Containerization**: Docker
- **CI/CD**: GitHub Actions
- **Monitoring**: Winston (로깅)
- **Environment**: Node.js 18+

---

## 📝 주요 고려사항

1. **크롤링 정책**: robots.txt 준수, 적절한 딜레이, 사용자 에이전트 설정
2. **확장성**: 1000+ 상품 지원, 다중 이커머스 사이트 지원
3. **신뢰성**: 다중 신호 감지로 정확한 재고 상태 판단
4. **사용자 경험**: 직관적인 UI, 빠른 응답 시간
5. **보안**: 이메일 암호화, 입력 검증, Rate limiting

---

## 🚀 우선순위

1. **High Priority**: 기본 프로젝트 구조, 데이터베이스, 백엔드 API
2. **Medium Priority**: 크롤링 시스템, 이메일 알림
3. **Low Priority**: 프론트엔드 UI, 고급 기능, 최적화

---

*마지막 업데이트: 2025-01-27*