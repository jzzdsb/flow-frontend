import { http } from "@/utils/http";
function stopChat(id) {
  return http.request<any>("get", `/ai/aiassistant/chatStreaming/${id}/stop`);
}

function hotQuestions() {
  return http.request("get", "/ai/aiassistant/conversations");
}

function getHistory() {
  return http.request<any>("get", "/ai/aiassistant/conversations", {
    params: { limit: 100 }
  });
}

function getAiMessages(id: string) {
  return http.request<any>("get", "/ai/aiassistant/messages", {
    params: { limit: 100, conversation_id: id }
  });
}

export { stopChat, hotQuestions, getHistory, getAiMessages };
