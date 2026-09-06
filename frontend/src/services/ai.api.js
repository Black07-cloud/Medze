import api from "./api";

export const sendAIMessage = async (message, conversationId = null) => {
  const response = await api.post("/ai/chat", {
    message,
    conversationId,
  });

  return response.data;
};

export const clearAIConversation = async (conversationId) => {
  const response = await api.delete(
    `/ai/conversation/${conversationId}`
  );

  return response.data;
};