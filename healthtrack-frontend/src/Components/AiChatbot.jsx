import React, { useState, useEffect, useRef } from "react";

function AiChatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  // Cancel pending request when component unmounts
  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Clear conversation
  const clearChat = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    setMessages([]);
    setQuestion("");
    setError("");
    setLoading(false);
  };

  // Send question to Spring Boot
  const sendMessage = async (e) => {
    e.preventDefault();

    const text = question.trim();

    if (!text || loading) return;

    if (text.length > 500) {
      setError("Question cannot exceed 500 characters.");
      return;
    }

    // Capture history before adding current question
    const previousMessages = messages.slice(-10);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setError("");
    setQuestion("");
    setLoading(true);

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: text,
      },
    ]);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8081/api/ai/chat",
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            ...(token
              ? { Authorization: `Bearer ${token}` }
              : {}),
          },
          body: JSON.stringify({
            question: text,
            history: previousMessages.map((message) => ({
              role: message.role,
              content: message.content,
            })),
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const data = await response.json();

      if (controller.signal.aborted) return;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer || "No response available.",
        },
      ]);
    } catch (err) {
      if (err.name !== "AbortError" && !controller.signal.aborted) {
        console.error("AI Chat Error:", err);

        setError(
          "Unable to contact the AI Assistant. Please try again."
        );
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setLoading(false);
      }
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <span>🤖 HTMS AI Assistant</span>

        <div style={styles.headerActions}>
          <span style={styles.onlineStatus}>● Local AI</span>

          <button
            type="button"
            onClick={clearChat}
            style={styles.clearButton}
            disabled={messages.length === 0 && !loading}
          >
            Clear
          </button>
        </div>
      </div>

      {/* Messages */}
      <div style={styles.messages} aria-live="polite">
        {messages.length === 0 && (
          <div style={styles.welcome}>
            👋 Hello! I'm your HTMS AI Assistant.
            <br />
            Ask me about appointments, dashboards,
            and application features.
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            style={{
              ...styles.message,
              ...(message.role === "user"
                ? styles.userMessage
                : styles.aiMessage),
            }}
          >
            <div style={styles.messageRole}>
              {message.role === "user"
                ? "You"
                : "🤖 HTMS Assistant"}
            </div>

            <div style={styles.messageText}>
              {message.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={styles.typing}>
            🤖 AI is typing...
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Error */}
      {error && (
        <div style={styles.error} role="alert">
          {error}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={sendMessage}
        style={styles.inputContainer}
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about HTMS..."
          style={styles.input}
          maxLength={500}
          disabled={loading}
          aria-label="Ask HTMS Assistant"
        />

        <button
          type="submit"
          disabled={loading || !question.trim()}
          style={{
            ...styles.sendButton,
            opacity:
              loading || !question.trim() ? 0.5 : 1,
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default AiChatbot;

// Inline styles
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    height: "100%",
    background: "#ffffff",
    borderRadius: "12px",
    overflow: "hidden",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    padding: "15px",
    background: "linear-gradient(135deg, #43cea2, #185a9d)",
    color: "#ffffff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "10px",
    fontSize: "16px",
    fontWeight: "600",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  onlineStatus: {
    fontSize: "11px",
    color: "#dcfce7",
    whiteSpace: "nowrap",
  },

  clearButton: {
    background: "rgba(255,255,255,0.2)",
    color: "#ffffff",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "6px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "12px",
  },

  messages: {
    flex: 1,
    minHeight: 0,
    overflowY: "auto",
    padding: "15px",
    background: "#f8fafc",
    display: "flex",
    flexDirection: "column",
  },

  welcome: {
    padding: "15px",
    textAlign: "center",
    color: "#64748b",
    fontSize: "14px",
    lineHeight: "1.6",
  },

  message: {
    maxWidth: "85%",
    padding: "10px 14px",
    marginBottom: "12px",
    borderRadius: "12px",
    wordBreak: "break-word",
  },

  userMessage: {
    background: "#dbeafe",
    alignSelf: "flex-end",
    borderBottomRightRadius: "4px",
  },

  aiMessage: {
    background: "#dcfce7",
    alignSelf: "flex-start",
    borderBottomLeftRadius: "4px",
  },

  messageRole: {
    fontSize: "11px",
    fontWeight: "700",
    marginBottom: "5px",
    color: "#334155",
  },

  messageText: {
    fontSize: "14px",
    lineHeight: "1.5",
    color: "#1e293b",
    whiteSpace: "pre-wrap",
  },

  typing: {
    fontSize: "13px",
    color: "#64748b",
    fontStyle: "italic",
    marginBottom: "10px",
  },

  error: {
    padding: "8px 12px",
    background: "#fee2e2",
    color: "#b91c1c",
    fontSize: "12px",
  },

  inputContainer: {
    display: "flex",
    gap: "8px",
    padding: "12px",
    borderTop: "1px solid #e2e8f0",
    background: "#ffffff",
  },

  input: {
    flex: 1,
    minWidth: 0,
    padding: "10px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
  },

  sendButton: {
    padding: "10px 14px",
    background: "#185a9d",
    color: "#ffffff",
    border: "none",
    borderRadius: "6px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};