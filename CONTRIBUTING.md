# Contributing to AI Chat Service

우리 프로젝트에 기여해 주셔서 감사합니다! 이 가이드는 효과적인 협업을 위한 규칙과 절차를 설명합니다.

## 📋 목차

- [개발 환경 설정](#개발-환경-설정)
- [브랜치 전략](#브랜치-전략)
- [커밋 규칙](#커밋-규칙)
- [Pull Request 가이드라인](#pull-request-가이드라인)
- [코드 스타일](#코드-스타일)
- [테스트](#테스트)
- [이슈 리포팅](#이슈-리포팅)

## 🛠 개발 환경 설정

### 필수 요구사항

- Node.js 18+
- pnpm 8+
- PostgreSQL 15+
- Git

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/your-username/ai-chat-service.git
cd ai-chat-service

# 의존성 설치
pnpm install

# 환경변수 설정
cp .env.example .env
# .env 파일을 편집하여 필요한 값들을 설정하세요

# 개발 서버 실행
pnpm dev
```

## 🌿 브랜치 전략

우리는 **Trunk-based Development** 전략을 사용합니다:

### 브랜치 종류

- `main`: 프로덕션 배포 브랜치 (보호됨)
- `develop`: 개발 통합 브랜치
- `feature/*`: 새로운 기능 개발
- `bugfix/*`: 버그 수정
- `hotfix/*`: 긴급 수정
- `chore/*`: 빌드, 설정 등 기타 작업

### 브랜치 명명 규칙

```
feature/chat-message-streaming
bugfix/user-authentication-error
hotfix/security-vulnerability-fix
chore/update-dependencies
```

### 워크플로

1. `develop`에서 새 브랜치 생성
2. 작업 완료 후 `develop`으로 PR 생성
3. 코드 리뷰 및 테스트 통과 후 머지
4. 정기적으로 `develop` → `main` 머지

## 📝 커밋 규칙

[Conventional Commits](https://www.conventionalcommits.org/) 규칙을 따릅니다:

### 커밋 메시지 형식

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### 타입 종류

- `feat`: 새로운 기능
- `fix`: 버그 수정
- `docs`: 문서 변경
- `style`: 코드 스타일 변경 (포맷팅, 세미콜론 등)
- `refactor`: 코드 리팩토링
- `perf`: 성능 개선
- `test`: 테스트 추가/수정
- `chore`: 빌드, 설정 등 기타 작업
- `ci`: CI/CD 설정 변경

### 커밋 메시지 예시

```bash
# 좋은 예시
feat(chat): add real-time message streaming
fix(auth): resolve login redirect issue
docs: update API documentation
test(chat): add unit tests for message service

# 나쁜 예시
update code
fix bug
add feature
```

### 스코프 가이드라인

- `auth`: 인증/인가 관련
- `chat`: 채팅 기능
- `ui`: UI 컴포넌트
- `api`: API 관련
- `db`: 데이터베이스
- `config`: 설정 파일

## 🔄 Pull Request 가이드라인

### PR 생성 전 체크리스트

- [ ] 최신 `develop` 브랜치와 동기화
- [ ] 모든 테스트 통과 (`pnpm test`)
- [ ] 린트 검사 통과 (`pnpm lint`)
- [ ] 타입 검사 통과 (`pnpm typecheck`)
- [ ] 빌드 성공 (`pnpm build`)

### PR 제목 규칙

커밋 메시지와 동일한 Conventional Commits 형식을 사용합니다:

```
feat(chat): implement real-time message streaming
fix(auth): resolve OAuth callback handling
```

### PR 템플릿

```markdown
## 📋 변경 사항

- [ ] 새로운 기능 추가
- [ ] 버그 수정
- [ ] 문서 업데이트
- [ ] 리팩토링
- [ ] 테스트 추가

## 🔍 변경 내용 설명

<!-- 변경 사항에 대한 자세한 설명 -->

## 🧪 테스트

- [ ] 단위 테스트 추가/업데이트
- [ ] 통합 테스트 확인
- [ ] 수동 테스트 완료

## 📸 스크린샷 (UI 변경 시)

<!-- Before/After 스크린샷 -->

## 🔗 관련 이슈

Closes #123
```

### 리뷰 가이드라인

#### 리뷰어를 위한 가이드

- 코드 품질, 성능, 보안 관점에서 검토
- 건설적인 피드백 제공
- 승인 전 모든 테스트 통과 확인

#### PR 작성자를 위한 가이드

- 작은 단위로 PR 분할 (500줄 이하 권장)
- 명확한 설명과 컨텍스트 제공
- 피드백에 적극적으로 응답

## 🎨 코드 스타일

### 자동 포맷팅

```bash
# 코드 포맷팅
pnpm format

# 린트 검사
pnpm lint

# 린트 자동 수정
pnpm lint:fix
```

### TypeScript 가이드라인

- 엄격한 타입 검사 사용
- `any` 타입 사용 금지
- 인터페이스와 타입 적절히 활용
- JSDoc 주석으로 복잡한 함수 문서화

### React 가이드라인

- 함수형 컴포넌트 사용
- Custom Hooks로 로직 분리
- Props 인터페이스 정의
- 적절한 메모이제이션 활용

## 🧪 테스트

### 테스트 작성 가이드라인

- 모든 새로운 기능에 대한 테스트 작성
- 최소 80% 코드 커버리지 유지
- 단위 테스트, 통합 테스트, E2E 테스트 적절히 활용

### 테스트 실행

```bash
# 모든 테스트 실행
pnpm test

# 커버리지 포함 테스트
pnpm test:coverage

# 특정 파일 테스트
pnpm test auth.test.ts

# 워치 모드
pnpm test:watch
```

### 테스트 파일 구조

```
src/
  components/
    Button/
      Button.tsx
      Button.test.tsx
      Button.stories.tsx
  utils/
    auth.ts
    auth.test.ts
```

## 🐛 이슈 리포팅

### 버그 리포트

```markdown
**버그 설명**
간단명료한 버그 설명

**재현 단계**
1. '...' 페이지로 이동
2. '...' 버튼 클릭
3. 오류 발생

**예상 동작**
예상했던 동작 설명

**실제 동작**
실제로 발생한 동작 설명

**환경 정보**
- OS: [예: macOS 13.0]
- 브라우저: [예: Chrome 118]
- Node.js: [예: 18.17.0]

**추가 정보**
스크린샷, 로그 등
```

### 기능 요청

```markdown
**기능 설명**
원하는 기능에 대한 명확한 설명

**동기**
이 기능이 필요한 이유

**상세 설명**
기능의 상세한 동작 방식

**대안**
고려해본 다른 해결책들
```

## 🏷 버전 관리

[Semantic Versioning](https://semver.org/)을 따릅니다:

- `MAJOR`: 호환되지 않는 API 변경
- `MINOR`: 하위 호환되는 기능 추가
- `PATCH`: 하위 호환되는 버그 수정

### 릴리스 프로세스

1. `develop` → `main` PR 생성
2. 버전 태그 생성 (`v1.2.3`)
3. GitHub Release 생성
4. 자동 배포 실행

## 📞 도움이 필요한 경우

- GitHub Issues에서 질문
- 팀 Slack 채널 활용
- 코드 리뷰 시 적극적인 소통

## 📜 라이선스

이 프로젝트에 기여함으로써 귀하의 기여가 MIT 라이선스 하에 라이선스됨에 동의합니다.

---

**Happy Coding! 🚀**