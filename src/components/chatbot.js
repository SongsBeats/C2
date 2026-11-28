"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { StarMascotIcon } from "./chatbot-icons";
import { MINIMUM_AGE, NOTICE_VERSION } from "../lib/privacy-config";
import { ConsentNotice } from "./consent-notice";
import { getConsentId, hasConsent, recordConsent } from "../lib/consent";
import { useConsentSnapshot } from "../lib/use-consent";
import "./chatbot.css";
import "./consent.css";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  // DPDP: messages are sent to Google Gemini only after explicit, unticked-by-default consent.
  const consentSnapshot = useConsentSnapshot();
  const chatConsent = consentSnapshot !== null && hasConsent("chatbot");
  const [consentTicked, setConsentTicked] = useState(false);
  const [ageTicked, setAgeTicked] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && chatConsent && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, chatConsent]);

  const grantChatConsent = () => {
    if (!consentTicked || !ageTicked) return;
    recordConsent("chatbot", "granted", "chatbot");
  };

  const withdrawChatConsent = () => {
    recordConsent("chatbot", "withdrawn", "chatbot");
    setConsentTicked(false);
    setAgeTicked(false);
    setMessages([]);
    setInput("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!input.trim() || isLoading || !chatConsent || !hasConsent("chatbot")) return;

    const userMessage = input.trim();
    setInput("");
    
    // Add user message
    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages,
          consent: {
            purpose: "chatbot",
            granted: true,
            adult: true,
            noticeVersion: NOTICE_VERSION,
            consentId: getConsentId(),
          },
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      // Add assistant message
      setMessages([
        ...newMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            error.message ||
            "I'm having trouble responding right now. Please email us at info@corevolvix.com for assistance.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <>
      {/* Chat Button */}
      <button
        className={`chatbot-button ${isOpen ? "chatbot-button-open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
      >
        <div className="chatbot-button-icon">
          {isOpen ? <X size={28} strokeWidth={2.5} /> : <StarMascotIcon size={40} />}
        </div>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window" role="dialog" aria-label="Chat with Corevolvix">
          <div className="chatbot-header">
            <div className="chatbot-header-content">
              <div className="chatbot-avatar">
                <Image 
                  src="/logo-mark.png" 
                  width={28} 
                  height={28} 
                  alt="Corevolvix" 
                  priority
                />
              </div>
              <div>
                <h3>Chat with Corevolvix</h3>
                <p>Ask about our services and expertise</p>
                {chatConsent && (
                  <button type="button" className="chatbot-withdraw" onClick={withdrawChatConsent}>
                    Withdraw chat consent
                  </button>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="chatbot-close"
            >
              <X size={20} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.length === 0 && (
              <div className="chatbot-welcome">
                <div className="chatbot-welcome-avatar">
                  <Image 
                    src="/logo-mark.png" 
                    width={48} 
                    height={48} 
                    alt="Corevolvix" 
                  />
                </div>
                <p>
                  Hello! I can help you learn about Corevolvix&apos;s services,
                  industries we serve, and how we can support your organization.
                </p>
                <p className="chatbot-contact">
                  For detailed discussions, email{" "}
                  <a href="mailto:info@corevolvix.com">info@corevolvix.com</a>
                </p>
                {!chatConsent && (
                  <div className="chatbot-consent">
                    <ConsentNotice
                      compact
                      data="the messages you type (no account or contact details are requested)"
                      purpose="to generate answers about Corevolvix with Google's Gemini AI"
                      recipients="Google (Gemini API), possibly outside India; we do not store transcripts"
                      retention="not stored by us; Google's own retention applies"
                    />
                    <label className="consent-check">
                      <input
                        type="checkbox"
                        checked={consentTicked}
                        onChange={(e) => setConsentTicked(e.target.checked)}
                      />
                      <span>
                        I agree that the messages I type here will be sent to Google&apos;s Gemini API
                        (which may process them outside India) so the assistant can reply, as described in the{" "}
                        <Link href="/privacy/#chatbot">Privacy Notice</Link>.
                      </span>
                    </label>
                    <label className="consent-check" style={{ marginTop: 10 }}>
                      <input
                        type="checkbox"
                        checked={ageTicked}
                        onChange={(e) => setAgeTicked(e.target.checked)}
                      />
                      <span>I confirm that I am {MINIMUM_AGE} years of age or older.</span>
                    </label>
                    <button
                      type="button"
                      className="consent-button"
                      disabled={!consentTicked || !ageTicked}
                      onClick={grantChatConsent}
                    >
                      Start chat
                    </button>
                    <p className="chatbot-consent-note">
                      Please don&apos;t share personal or confidential details in chat. You can withdraw consent at any time.
                    </p>
                  </div>
                )}
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={`chatbot-message chatbot-message-${message.role}`}
              >
                {message.role === "assistant" && (
                  <div className="chatbot-message-avatar">
                    <Image 
                      src="/logo-mark.png" 
                      width={24} 
                      height={24} 
                      alt="Corevolvix" 
                    />
                  </div>
                )}
                <div className="chatbot-message-content">{message.content}</div>
              </div>
            ))}

            {isLoading && (
              <div className="chatbot-message chatbot-message-assistant">
                <div className="chatbot-message-avatar">
                  <Image 
                    src="/logo-mark.png" 
                    width={24} 
                    height={24} 
                    alt="Corevolvix" 
                  />
                </div>
                <div className="chatbot-message-content chatbot-loading">
                  <Loader2 size={16} className="chatbot-spinner" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chatbot-input"
              placeholder={chatConsent ? "Ask about our services..." : "Agree above to start chatting"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              maxLength={500}
              disabled={isLoading || !chatConsent}
              aria-label="Chat message"
            />
            <button
              type="submit"
              className="chatbot-send"
              disabled={!input.trim() || isLoading || !chatConsent}
              aria-label="Send message"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
