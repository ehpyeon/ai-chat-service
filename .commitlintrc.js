module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Type enum
    'type-enum': [
      2,
      'always',
      [
        'feat',     // 새로운 기능
        'fix',      // 버그 수정
        'docs',     // 문서 변경
        'style',    // 코드 스타일 변경 (포맷팅, 세미콜론 등)
        'refactor', // 코드 리팩토링
        'perf',     // 성능 개선
        'test',     // 테스트 추가/수정
        'chore',    // 빌드, 설정 등 기타 작업
        'ci',       // CI/CD 설정 변경
        'build',    // 빌드 시스템 변경
        'revert',   // 커밋 되돌리기
      ],
    ],
    
    // Subject rules
    'subject-case': [2, 'never', ['sentence-case', 'start-case', 'pascal-case', 'upper-case']],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'subject-max-length': [2, 'always', 100],
    'subject-min-length': [2, 'always', 3],
    
    // Type rules
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    
    // Scope rules
    'scope-case': [2, 'always', 'lower-case'],
    'scope-enum': [
      2,
      'always',
      [
        'auth',      // 인증/인가
        'chat',      // 채팅 기능
        'ui',        // UI 컴포넌트
        'api',       // API 관련
        'db',        // 데이터베이스
        'config',    // 설정 파일
        'deps',      // 의존성
        'security',  // 보안
        'perf',      // 성능
        'a11y',      // 접근성
        'i18n',      // 국제화
        'seo',       // SEO
        'analytics', // 분석
        'monitoring', // 모니터링
        'logging',   // 로깅
        'testing',   // 테스팅
        'docs',      // 문서
        'ci',        // CI/CD
        'deploy',    // 배포
        'infra',     // 인프라
        'web',       // 웹 앱
        'mobile',    // 모바일 앱
        'shared',    // 공유 패키지
        'utils',     // 유틸리티
        'types',     // 타입 정의
        'hooks',     // React Hooks
        'store',     // 상태 관리
        'router',    // 라우팅
        'middleware', // 미들웨어
        'validation', // 유효성 검사
        'error',     // 에러 처리
        'cache',     // 캐싱
        'queue',     // 큐
        'worker',    // 워커
        'cron',      // 크론 작업
        'email',     // 이메일
        'sms',       // SMS
        'push',      // 푸시 알림
        'file',      // 파일 처리
        'image',     // 이미지 처리
        'video',     // 비디오 처리
        'audio',     // 오디오 처리
        'search',    // 검색
        'filter',    // 필터링
        'sort',      // 정렬
        'pagination', // 페이지네이션
        'export',    // 내보내기
        'import',    // 가져오기
        'backup',    // 백업
        'restore',   // 복원
        'migration', // 마이그레이션
        'seed',      // 시드 데이터
        'mock',      // 목 데이터
        'fixture',   // 픽스처
        'storybook', // 스토리북
        'docker',    // Docker
        'k8s',       // Kubernetes
        'aws',       // AWS
        'gcp',       // Google Cloud Platform
        'azure',     // Microsoft Azure
        'vercel',    // Vercel
        'netlify',   // Netlify
        'railway',   // Railway
        'heroku',    // Heroku
      ],
    ],
    
    // Header rules
    'header-max-length': [2, 'always', 100],
    'header-min-length': [2, 'always', 10],
    
    // Body rules
    'body-leading-blank': [2, 'always'],
    'body-max-line-length': [2, 'always', 100],
    
    // Footer rules
    'footer-leading-blank': [2, 'always'],
    'footer-max-line-length': [2, 'always', 100],
  },
};