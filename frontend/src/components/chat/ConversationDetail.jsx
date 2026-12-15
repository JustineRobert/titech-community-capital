/**
 * TITech Community Capital — canonical conversation detail for TITechChat.
 *
 * This adapter intentionally uses the mounted /api/v1/chat Redux slice and the
 * shared authenticated API transport. It does not call legacy /api/conversations
 * routes and does not make client-side authorization or tenant decisions.
 */
import React, { useCallback, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';

import { useAuth } from '../../context/AuthContext.jsx';
import {
  fetchMessages,
  markConversationRead,
  sendMessage,
  selectMessagesByConversationId,
  selectMessagesLoading,
} from '../../store/chatSlice.js';
import MessagePanel from './MessagePanel.jsx';

const normalizeId = (value) => {
  if (value === null || value === undefined) return '';
  if (typeof value === 'object') {
    return String(value.id ?? value._id ?? value.conversationId ?? '');
  }
  return String(value);
};

function ConversationDetail({ conversationId, conversation }) {
  const dispatch = useDispatch();
  const { user, tenantId } = useAuth();
  const id = normalizeId(conversationId || conversation?.id || conversation?._id);

  const messages = useSelector((state) => selectMessagesByConversationId(state, id));
  const messagesLoading = useSelector((state) => selectMessagesLoading(state, id));
  const messagesSending = useSelector(
    (state) => state?.chat?.sendMessageOperation?.status === 'loading',
  );
  const messagesError = useSelector((state) => state?.chat?.messagesError?.[id] || null);

  const currentUserId = normalizeId(user?.id || user?._id || user?.userId);
  const tenant = useMemo(
    () => (tenantId ? { id: normalizeId(tenantId) } : null),
    [tenantId],
  );

  useEffect(() => {
    if (!id) return undefined;
    let active = true;

    const loadAndAcknowledgeRead = async () => {
      try {
        await dispatch(fetchMessages({ conversationId: id })).unwrap();
      } catch {
        // The Redux slice retains the server error for the visible retry state.
        return;
      }

      if (!active) return;
      try {
        await dispatch(markConversationRead(id)).unwrap();
      } catch {
        // Read-state failure must not erase the loaded conversation history.
      }
    };

    void loadAndAcknowledgeRead();
    return () => {
      active = false;
    };
  }, [dispatch, id]);

  const loadMessages = useCallback(
    (requestedConversationId) => {
      const requestedId = normalizeId(requestedConversationId || id);
      if (!requestedId || requestedId !== id) return Promise.resolve([]);
      return dispatch(fetchMessages({ conversationId: id })).unwrap();
    },
    [dispatch, id],
  );

  const handleMessageSend = useCallback(
    (body, attachments = []) => {
      if (!id) throw new Error('Select an authorized conversation before sending a message.');
      if (Array.isArray(attachments) && attachments.length > 0) {
        throw new Error('Private attachments are not enabled for this release.');
      }
      const normalizedBody = String(body || '').trim();
      if (!normalizedBody) return Promise.resolve(null);
      return dispatch(sendMessage({ conversationId: id, body: normalizedBody })).unwrap();
    },
    [dispatch, id],
  );

  return (
    <MessagePanel
      conversation={conversation}
      activeConversationId={id || null}
      tenant={tenant}
      currentUserId={currentUserId}
      messages={messages}
      messagesLoading={messagesLoading}
      messagesSending={messagesSending}
      messagesError={messagesError}
      onMessagesLoad={loadMessages}
      onMessagesRetry={loadMessages}
      onConversationRefresh={loadMessages}
      onMessageSend={handleMessageSend}
      showConversationHeader={false}
      showConversationActions={false}
      showMessageActions={false}
      showMessageAttachments={false}
      composerAllowAttachments={false}
      composerPlaceholder="Write a message…"
      emptyTitle="No messages yet"
      emptyMessage="Send a message to start this conversation."
      ariaLabel="TITechChat conversation messages"
      testId="titech-chat-conversation-detail"
      disabled={!id}
      composerDisabled={!id}
      className="titech-chat__message-panel"
    />
  );
}

ConversationDetail.propTypes = {
  conversationId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  conversation: PropTypes.object,
};

export default React.memo(ConversationDetail);
