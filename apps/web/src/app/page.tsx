import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI Chat Service
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            ChatGPT와 유사한 AI 채팅 서비스입니다.
          </p>
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
            <div className="text-left">
              <h2 className="text-2xl font-semibold mb-4">주요 기능</h2>
              <ul className="space-y-2 text-gray-700">
                <li>• 실시간 AI 채팅</li>
                <li>• 채팅 히스토리 관리</li>
                <li>• 사용자 인증 및 프로필</li>
                <li>• 반응형 웹 디자인</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}