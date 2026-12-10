import { expect, test, vi } from 'vitest';
import chatApi from '../../services/chatApi';
import api from '../../services/api';

vi.mock('../../services/api', () => ({
  __esModule: true,
  default: { get: vi.fn(), post: vi.fn() },
  generateIdempotencyKey: vi.fn(() => 'chat-test-key-0001'),
}));

test('fetches conversations from the canonical versioned API', async () => {
  api.get.mockResolvedValue({ data: { success: true, data: [{ id: '1', title: 'Test' }] } });
  const result = await chatApi.getConversations();
  expect(result.data[0].title).toBe('Test');
  expect(api.get).toHaveBeenCalledWith('/api/v1/chat/conversations', { params: {} });
});

test('sends text messages with a stable idempotency key', async () => {
  api.post.mockResolvedValue({ data: { success: true, data: { id: '1', body: 'Hello' } } });
  const result = await chatApi.sendMessage('conversation/1', 'Hello');
  expect(result.data.body).toBe('Hello');
  expect(api.post).toHaveBeenCalledWith(
    '/api/v1/chat/conversations/conversation%2F1/messages',
    { body: 'Hello', content: 'Hello', clientMessageId: 'chat-test-key-0001' },
    { headers: { 'Idempotency-Key': 'chat-test-key-0001' } },
  );
});
