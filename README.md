# 🤖 AI Chat Service

> ChatGPT와 같은 실시간 AI 채팅 서비스

[![CI](https://github.com/yourusername/ai-chat-service/workflows/CI/badge.svg)](https://github.com/yourusername/ai-chat-service/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/%3C%2F%3E-TypeScript-%230074c1.svg)](http://www.typescriptlang.org/)

## ✨ 주요 기능

- 🚀 **실시간 AI 채팅**: OpenAI API를 활용한 자연스러운 대화
- 💬 **대화 히스토리**: 사용자별 채팅 기록 저장 및 관리
- 🔐 **사용자 인증**: NextAuth.js 기반 안전한 로그인 시스템
- 📱 **반응형 UI**: 모바일/데스크톱 최적화된 사용자 경험
- ⚡ **실시간 통신**: Socket.io를 통한 즉시 응답
- 🎨 **모던 UI**: Tailwind CSS 기반 깔끔한 디자인

## 🏗️ 기술 스택

### Frontend
- **Framework**: Next.js 14 + TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **State Management**: Zustand
- **Real-time**: Socket.io Client

### Backend
- **Runtime**: Node.js + Express
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma ORM
- **AI Integration**: OpenAI API
- **Real-time**: Socket.io

### DevOps & Tools
- **Package Manager**: pnpm
- **Build Tool**: Turbo (Monorepo)
- **Linting**: ESLint + Prettier
- **Testing**: Jest + React Testing Library
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (Frontend) + Railway (Backend)

## 🚀 빠른 시작

### 사전 요구사항

- Node.js 18.0.0 이상
- pnpm 8.0.0 이상
- PostgreSQL 데이터베이스
- OpenAI API 키

### 설치 및 실행

1. **저장소 클론**
   ```bash
   git clone https://github.com/yourusername/ai-chat-service.git
   cd ai-chat-service
   ```

2. **의존성 설치**
   ```bash
   pnpm install
   ```

3. **환경변수 설정**
   ```bash
   # 루트 디렉토리에 .env.local 파일 생성
   cp .env.example .env.local
   ```
   
   필수 환경변수:
   ```env
   # OpenAI
   OPENAI_API_KEY=your_openai_api_key
   
   # Database
   DATABASE_URL=postgresql://username:password@localhost:5432/ai_chat_db
   
   # NextAuth
   NEXTAUTH_SECRET=your_nextauth_secret
   NEXTAUTH_URL=http://localhost:3000
   
   # API Server
   API_URL=http://localhost:3001
   ```

4. **데이터베이스 설정**
   ```bash
   cd apps/api
   pnpm db:migrate
   pnpm db:seed
   ```

5. **개발 서버 실행**
   ```bash
   # 루트 디렉토리에서
   pnpm dev
   ```
   
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001

## 📁 프로젝트 구조

```
ai-chat-service/
├── apps/
│   ├── web/                 # Next.js 프론트엔드
│   │   ├── src/
│   │   │   ├── components/   # React 컴포넌트
│   │   │   ├── pages/        # Next.js 페이지
│   │   │   ├── hooks/        # 커스텀 훅
│   │   │   ├── store/        # 상태 관리
│   │   │   └── utils/        # 유틸리티 함수
│   │   └── package.json
│   └── api/                 # Express 백엔드
│       ├── src/
│       │   ├── routes/       # API 라우트
│       │   ├── controllers/  # 컨트롤러
│       │   ├── services/     # 비즈니스 로직
│       │   ├── models/       # 데이터 모델
│       │   └── utils/        # 유틸리티
│       └── package.json
├── packages/
│   ├── shared/              # 공통 타입 및 유틸
│   └── ui/                  # 공통 UI 컴포넌트
├── .github/
│   └── workflows/           # GitHub Actions
├── package.json             # 루트 패키지 설정
├── turbo.json              # Turbo 빌드 설정
└── README.md
```

## 🧪 테스트

```bash
# 전체 테스트 실행
pnpm test

# 커버리지 포함 테스트
pnpm test:coverage

# 특정 앱 테스트
pnpm --filter web test
pnpm --filter api test
```

## 🔧 개발 스크립트

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 린팅
pnpm lint
pnpm lint:fix

# 포맷팅
pnpm format
pnpm format:check

# 타입 체크
pnpm typecheck

# 캐시 정리
pnpm clean
```

## 🚀 배포

### Frontend (Vercel)
1. Vercel에 프로젝트 연결
2. 빌드 설정:
   - Build Command: `cd ../.. && pnpm turbo run build --filter=web`
   - Output Directory: `apps/web/.next`
3. 환경변수 설정

### Backend (Railway)
1. Railway에 프로젝트 연결
2. 빌드 설정:
   - Build Command: `cd apps/api && pnpm build`
   - Start Command: `cd apps/api && pnpm start`
3. PostgreSQL 서비스 추가
4. 환경변수 설정

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### 커밋 규칙

이 프로젝트는 [Conventional Commits](https://www.conventionalcommits.org/) 규칙을 따릅니다:

```
feat: 새로운 기능 추가
fix: 버그 수정
docs: 문서 변경
style: 코드 포맷팅, 세미콜론 누락 등
refactor: 코드 리팩토링
test: 테스트 추가 또는 수정
chore: 빌드 프로세스 또는 보조 도구 변경
```

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙋‍♂️ 지원

문제가 있거나 질문이 있으시면 [Issues](https://github.com/yourusername/ai-chat-service/issues)를 통해 문의해 주세요.

---

⭐ 이 프로젝트가 도움이 되었다면 스타를 눌러주세요!