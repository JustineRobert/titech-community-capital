/**
 * Canonical TITechChat transport adapter.
 * All HTTP requests use the platform API client for its configured API origin,
 * in-memory bearer token, refresh handling and shared security headers.
 */
import api, { generateIdempotencyKey } from './api';

const chatPath = (suffix = '') => `/api/v1/chat${suffix}`;
const segment = (value) => encodeURIComponent(String(value));
const resultData = (response) => response?.data?.data ?? null;

// Collapse simultaneous availability checks from Dashboard and the Chat page
// into one authenticated request. Do not retain a result across requests: a
// user/tenant switch or a release-policy change must be observed on the next
// check. Caller-controlled AbortSignals are not shared between components.
let availabilityRequest = null;

export function fetchChatAvailability(options = {}) {
  if (options?.signal) {
    return api.get(chatPath('/status'), options).then(resultData);
  }

  if (!availabilityRequest) {
    availabilityRequest = api
      .get(chatPath('/status'), options)
      .then(resultData)
      .finally(() => {
        availabilityRequest = null;
      });
  }

  return availabilityRequest;
}

export async function fetchConversations(options = {}) {
  const response = await api.get(chatPath('/conversations'), options);
  return Array.isArray(response?.data?.data) ? response.data.data : [];
}

export async function fetchConversation(conversationId, options = {}) {
  const id = segment(conversationId);
  const [conversationResponse, messagesResponse] = await Promise.all([
    api.get(chatPath(`/conversations/${id}`), options),
    api.get(chatPath(`/conversations/${id}/messages`), {
      ...options,
      params: { limit: 50, ...(options.params || {}) },
    }),
  ]);
  const conversation = resultData(conversationResponse);
  if (!conversation) return null;
  return {
    ...conversation,
    messages: Array.isArray(messagesResponse?.data?.data)
      ? messagesResponse.data.data
      : [],
    pagination: messagesResponse?.data?.pagination ?? null,
  };
}

export async function postMessage(payload = {}) {
  if (!payload.conversationId) throw new TypeError('Conversation ID is required.');
  const idempotencyKey = payload.idempotencyKey
    || payload.clientMessageId
    || generateIdempotencyKey();
  const response = await api.post(
    chatPath(`/conversations/${segment(payload.conversationId)}/messages`),
    {
      body: payload.body ?? payload.content,
      content: payload.body ?? payload.content,
      clientMessageId: idempotencyKey,
      attachments: Array.isArray(payload.attachments) ? payload.attachments : [],
    },
    { headers: { 'Idempotency-Key': idempotencyKey } },
  );
  return resultData(response);
}

export async function editMessage(messageId, body) {
  const response = await api.patch(
    chatPath(`/messages/${segment(messageId)}`),
    { body },
  );
  return resultData(response);
}

export async function deleteMessage(messageId) {
  const response = await api.delete(chatPath(`/messages/${segment(messageId)}`));
  return resultData(response);
}

export async function searchMessages(conversationId, query, options = {}) {
  const response = await api.get(
    chatPath(`/conversations/${segment(conversationId)}/search`),
    { params: { q: query, ...options } },
  );
  return Array.isArray(response?.data?.data) ? response.data.data : [];
}

// These legacy routes are retained as explicit API boundaries, but are not
// presented as available until the corresponding server capabilities exist.
export async function exportConversation(conversationId) {
  const response = await api.post(chatPath(`/conversations/${segment(conversationId)}/export`));
  return response.data;
}

export async function getExport(exportId) {
  const response = await api.get(chatPath(`/exports/${segment(exportId)}`));
  return response.data;
}

export async function createSupportThread(payload) {
  const response = await api.post(chatPath('/support/threads'), payload);
  return response.data;
}

export default {
  fetchChatAvailability,
  fetchConversations,
  fetchConversation,
  postMessage,
  editMessage,
  deleteMessage,
  exportConversation,
  getExport,
  searchMessages,
  createSupportThread,
};
