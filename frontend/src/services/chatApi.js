/**
 * Canonical TITechChat API adapter. Uses the shared authenticated API client;
 * tenant identity and authorization remain server-derived.
 */
import api, { generateIdempotencyKey } from './api';

const path = (value) => encodeURIComponent(String(value));

const chatApi = {
  async getConversations(params = {}, config = {}) {
    const response = await api.get('/api/v1/chat/conversations', { params, ...config });
    return response.data;
  },

  async getConversationById(conversationId, config = {}) {
    const response = await api.get(`/api/v1/chat/conversations/${path(conversationId)}`, config);
    return response.data;
  },

  async getMessages(conversationId, params = {}, config = {}) {
    const response = await api.get(`/api/v1/chat/conversations/${path(conversationId)}/messages`, { params, ...config });
    return {
      messages: response.data?.data ?? [],
      pagination: response.data?.pagination ?? null,
    };
  },

  async sendMessage(conversationId, body, metadata = {}, config = {}) {
    const idempotencyKey = metadata.idempotencyKey || metadata.clientMessageId || generateIdempotencyKey();
    const response = await api.post(
      `/api/v1/chat/conversations/${path(conversationId)}/messages`,
      { body, content: body, clientMessageId: idempotencyKey },
      { ...config, headers: { ...config.headers, 'Idempotency-Key': idempotencyKey } },
    );
    return response.data;
  },

  async markConversationRead(conversationId, config = {}) {
    const response = await api.post(`/api/v1/chat/conversations/${path(conversationId)}/read`, {}, config);
    return response.data;
  },
};

export default chatApi;
