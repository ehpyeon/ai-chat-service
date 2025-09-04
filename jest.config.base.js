const path = require('path');

/**
 * 공통 Jest 설정을 생성하는 함수
 * @param {string} dirname - 프로젝트 디렉토리 경로
 * @param {Object} options - 추가 설정 옵션
 * @returns {Object} Jest 설정 객체
 */
function createJestConfig(dirname, options = {}) {
  const {
    displayName,
    testEnvironment = 'node',
    setupFilesAfterEnv = [],
    moduleNameMapping = {},
    transformIgnorePatterns = [],
    collectCoverageFrom = [],
    ...restOptions
  } = options;

  return {
    // 프로젝트 표시명
    displayName: displayName || path.basename(dirname),
    
    // 루트 디렉토리
    rootDir: dirname,
    
    // 테스트 환경
    testEnvironment,
    
    // TypeScript 및 JSX 변환 설정
    preset: 'ts-jest',
    
    // 모듈 파일 확장자
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
    
    // 변환 설정
    transform: {
      '^.+\\.(ts|tsx)$': ['ts-jest', {
        tsconfig: {
          jsx: 'react-jsx',
          esModuleInterop: true,
          allowSyntheticDefaultImports: true,
        },
      }],
      '^.+\\.(js|jsx)$': ['babel-jest', {
        presets: [
          ['@babel/preset-env', { targets: { node: 'current' } }],
          ['@babel/preset-react', { runtime: 'automatic' }],
        ],
      }],
    },
    
    // 변환하지 않을 패턴
    transformIgnorePatterns: [
      'node_modules/(?!(.*\\.mjs$|@testing-library|@babel))',
      ...transformIgnorePatterns,
    ],
    
    // 모듈 이름 매핑 (경로 별칭)
    moduleNameMapping: {
      // CSS 및 스타일 파일 모킹
      '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
      
      // 이미지 및 정적 파일 모킹
      '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': 
        '<rootDir>/__mocks__/fileMock.js',
      
      // 경로 별칭
      '^@/(.*)$': '<rootDir>/src/$1',
      '^@shared/(.*)$': '<rootDir>/../../packages/shared/src/$1',
      '^@ui/(.*)$': '<rootDir>/../../packages/ui/src/$1',
      
      ...moduleNameMapping,
    },
    
    // 테스트 설정 파일
    setupFilesAfterEnv: [
      '<rootDir>/jest.setup.js',
      ...setupFilesAfterEnv,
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
    ],
    
    // 모듈 디렉토리
    moduleDirectories: ['node_modules', '<rootDir>/src'],
    
    // 커버리지 수집 대상
    collectCoverageFrom: [
      'src/**/*.{ts,tsx,js,jsx}',
      '!src/**/*.d.ts',
      '!src/**/*.stories.{ts,tsx,js,jsx}',
      '!src/**/*.config.{ts,tsx,js,jsx}',
      '!src/**/index.{ts,tsx,js,jsx}',
      '!src/**/__tests__/**',
      '!src/**/__mocks__/**',
      '!src/**/types/**',
      ...collectCoverageFrom,
    ],
    
    // 환경 변수
    testEnvironmentOptions: {
      url: 'http://localhost:3000',
    },
    
    // 글로벌 설정
    globals: {
      'ts-jest': {
        isolatedModules: true,
      },
    },
    
    // 추가 옵션
    ...restOptions,
  };
}

module.exports = {
  createJestConfig,
};