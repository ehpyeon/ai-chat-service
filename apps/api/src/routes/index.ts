// Basic route definitions for API endpoints
// This file will be expanded with actual route implementations

export interface ApiRoute {
  path: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  handler: string;
  description: string;
}

export const apiRoutes: ApiRoute[] = [
  {
    path: '/api/health',
    method: 'GET',
    handler: 'healthCheck',
    description: 'Health check endpoint'
  },
  {
    path: '/api/auth/login',
    method: 'POST',
    handler: 'authLogin',
    description: 'User login endpoint'
  },
  {
    path: '/api/auth/register',
    method: 'POST',
    handler: 'authRegister',
    description: 'User registration endpoint'
  },
  {
    path: '/api/chats',
    method: 'GET',
    handler: 'getChats',
    description: 'Get user chats'
  },
  {
    path: '/api/chats',
    method: 'POST',
    handler: 'createChat',
    description: 'Create new chat'
  },
  {
    path: '/api/chats/:id/messages',
    method: 'GET',
    handler: 'getChatMessages',
    description: 'Get chat messages'
  },
  {
    path: '/api/chats/:id/messages',
    method: 'POST',
    handler: 'sendMessage',
    description: 'Send message to chat'
  }
];