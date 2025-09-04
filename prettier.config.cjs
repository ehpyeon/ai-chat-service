/** @type {import('prettier').Config} */
module.exports = {
  // 기본 설정
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  quoteProps: 'as-needed',
  
  // JSX 설정
  jsxSingleQuote: true,
  
  // 후행 쉼표
  trailingComma: 'es5',
  
  // 괄호 설정
  bracketSpacing: true,
  bracketSameLine: false,
  
  // 화살표 함수 괄호
  arrowParens: 'avoid',
  
  // 줄바꿈 설정
  endOfLine: 'lf',
  
  // 임베디드 언어 포맷팅
  embeddedLanguageFormatting: 'auto',
  
  // HTML 공백 민감도
  htmlWhitespaceSensitivity: 'css',
  
  // Vue 파일 스크립트 및 스타일 태그 들여쓰기
  vueIndentScriptAndStyle: false,
  
  // 산문 줄바꿈
  proseWrap: 'preserve',
  
  // 파일별 설정 오버라이드
  overrides: [
    {
      files: '*.json',
      options: {
        printWidth: 200,
      },
    },
    {
      files: '*.md',
      options: {
        proseWrap: 'always',
        printWidth: 80,
      },
    },
    {
      files: '*.{yml,yaml}',
      options: {
        tabWidth: 2,
      },
    },
  ],
};