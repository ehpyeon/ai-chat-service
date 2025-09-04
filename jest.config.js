const { createJestConfig } = require('./jest.config.base.js');

// 루트 레벨 Jest 설정 (모든 워크스페이스 프로젝트를 포함)
module.exports = {
  // 프로젝트 설정 - 각 워크스페이스를 개별 프로젝트로 처리
  projects: [
    '<rootDir>/apps/web',
    '<rootDir>/apps/api',
    '<rootDir>/packages/shared',
    '<rootDir>/packages/ui',
  ],
  
  // 커버리지 설정
  collectCoverage: true,
  coverageDirectory: '<rootDir>/coverage',
  coverageReporters: ['text', 'lcov', 'html', 'json'],
  
  // 커버리지 임계값
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  
  // 커버리지에서 제외할 파일들
  coveragePathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/build/',
    '/.next/',
    '/coverage/',
    '/storybook-static/',
    '\\.stories\\.',
    '\\.config\\.',
    '\\.setup\\.',
    '/types/',
    '/mocks/',
    '/fixtures/',
  ],
  
  // 테스트 파일 패턴
  testMatch: [
    '<rootDir>/**/__tests__/**/*.(ts|tsx|js|jsx)',
    '<rootDir>/**/*.(test|spec).(ts|tsx|js|jsx)',
  ],
  
  // 테스트에서 제외할 패턴
  testPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/build/',
    '/.next/',
    '/storybook-static/',
  ],
  
  // 워치 모드에서 무시할 패턴
  watchPathIgnorePatterns: [
    '/node_modules/',
    '/dist/',
    '/build/',
    '/.next/',
    '/coverage/',
  ],
  
  // 최대 워커 수 (CI 환경에서는 제한)
  maxWorkers: process.env.CI ? 2 : '50%',
  
  // 테스트 타임아웃 (30초)
  testTimeout: 30000,
  
  // 상세한 출력
  verbose: true,
  
  // 실패한 테스트만 다시 실행
  onlyFailures: false,
  
  // 테스트 실행 전 정리
  clearMocks: true,
  restoreMocks: true,
  resetMocks: true,
};