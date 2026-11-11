import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { sendChatMessage, type ResponseType, type ChatSource } from '../../services/chatApi';

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  sources?: ChatSource[];
  isLoading?: boolean;
  error?: string;
}

const RESPONSE_TYPES: { value: ResponseType; label: string; description: string }[] = [
  { value: 'brief', label: 'Brief', description: '2-3 sentences' },
  { value: 'detailed', label: 'Detailed', description: 'Full explanation' },
  { value: 'comprehensive', label: 'Deep Dive', description: 'Multiple sources' },
];

export function AIChatPanel() {
  const { languageCode } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [responseType, setResponseType] = useState<ResponseType>('detailed');
  const [isLoading, setIsLoading] = useState(false);
  const [expandedSources, setExpandedSources] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const toggleSources = (messageId: string) => {
    setExpandedSources((prev) => {
      const next = new Set(prev);
      if (next.has(messageId)) {
        next.delete(messageId);
      } else {
        next.add(messageId);
      }
      return next;
    });
  };

  const handleSendMessage = async () => {
    if (!message.trim() || isLoading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      content: message.trim(),
      role: 'user',
      timestamp: new Date(),
    };

    // Add user message and loading placeholder
    const loadingId = crypto.randomUUID();
    setMessages((prev) => [
      ...prev,
      userMessage,
      {
        id: loadingId,
        content: '',
        role: 'assistant',
        timestamp: new Date(),
        isLoading: true,
      },
    ]);
    setMessage('');
    setIsLoading(true);

    try {
      const response = await sendChatMessage(
        userMessage.content,
        languageCode,
        responseType
      );

      // Replace loading message with actual response
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === loadingId
            ? {
                id: loadingId,
                content: response.response,
                role: 'assistant' as const,
                timestamp: new Date(),
                sources: response.sources,
                isLoading: false,
              }
            : msg
        )
      );
    } catch (error) {
      // Replace loading message with error
      const errorMessage = error instanceof Error ? error.message : 'Failed to get response';
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === loadingId
            ? {
                id: loadingId,
                content: 'Sorry, I encountered an error. Please try again.',
                role: 'assistant' as const,
                timestamp: new Date(),
                isLoading: false,
                error: errorMessage,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getSourceIcon = (type: ChatSource['type']) => {
    switch (type) {
      case 'video':
        return (
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'book':
        return (
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
      default:
        return (
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        );
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={handleToggle}
        className={`
          fixed bottom-6 right-6 z-50
          w-14 h-14 rounded-full
          bg-[#e67e22] hover:bg-[#d35400]
          text-white shadow-lg
          flex items-center justify-center
          transition-all duration-300 ease-out
          hover:scale-110 hover:shadow-[0_0_25px_rgba(230,126,34,0.5)]
          ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}
        `}
        aria-label="Open Health Knowledge Assistant"
        aria-expanded={isOpen}
      >
        {/* Pulse animation ring */}
        <span className="absolute inset-0 rounded-full bg-[#e67e22] animate-ping opacity-30" />

        {/* Chat/Mic Icon */}
        <svg
          className="w-6 h-6 relative z-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </button>

      {/* Chat Panel */}
      <div
        className={`
          fixed z-50 bg-[#1a1a2e] border border-white/10 shadow-2xl
          transition-all duration-300 ease-out
          flex flex-col
          ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}

          /* Mobile: Full screen */
          inset-0
          md:inset-auto

          /* Desktop: Panel in corner */
          md:bottom-6 md:right-6
          md:w-[400px] md:h-[600px] md:max-h-[80vh]
          md:rounded-2xl
          ${isOpen ? 'md:translate-y-0' : 'md:translate-y-4'}
        `}
        role="dialog"
        aria-label="Health Knowledge Assistant"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#0d0d1a] md:rounded-t-2xl">
          <div className="flex items-center gap-3">
            {/* AI Avatar */}
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#e67e22] to-[#d35400] flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h2 className="font-semibold text-white text-sm">Health Knowledge Assistant</h2>
              <p className="text-xs text-white/50">Powered by AI</p>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close chat"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {/* Welcome Message */}
          {messages.length === 0 && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#e67e22] to-[#d35400] flex-shrink-0 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="bg-white/5 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[85%]">
                <p className="text-white/90 text-sm leading-relaxed">
                  Ask me anything about metabolic health, nutrition, or the teachings of Dr. Lustig, Dr. Bikman, Dr. Hyman, and more.
                </p>
                <p className="text-white/50 text-xs mt-2">
                  Try: "What is insulin resistance?" or "Why is sugar harmful?"
                </p>
              </div>
            </div>
          )}

          {/* Message History */}
          {messages.map((msg) => (
            <div key={msg.id} className="space-y-2">
              <div
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                    msg.role === 'user'
                      ? 'bg-white/10'
                      : 'bg-gradient-to-br from-[#e67e22] to-[#d35400]'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <svg className="w-4 h-4 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                    msg.role === 'user'
                      ? 'bg-[#e67e22] text-white rounded-tr-sm'
                      : 'bg-white/5 text-white/90 rounded-tl-sm'
                  }`}
                >
                  {msg.isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-sm text-white/50">Thinking...</span>
                    </div>
                  ) : (
                    <>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      {msg.error && (
                        <p className="text-xs text-red-400 mt-2">Error: {msg.error}</p>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Sources (collapsible) */}
              {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                <div className="ml-11">
                  <button
                    onClick={() => toggleSources(msg.id)}
                    className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white/70 transition-colors"
                  >
                    <svg
                      className={`w-3 h-3 transition-transform ${expandedSources.has(msg.id) ? 'rotate-90' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    <span>{msg.sources.length} source{msg.sources.length > 1 ? 's' : ''}</span>
                  </button>

                  {expandedSources.has(msg.id) && (
                    <div className="mt-2 space-y-1.5 pl-4 border-l border-white/10">
                      {msg.sources.map((source, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs">
                          <span className="text-[#e67e22] mt-0.5">{getSourceIcon(source.type)}</span>
                          <div className="flex-1">
                            {source.url ? (
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/70 hover:text-[#e67e22] transition-colors"
                              >
                                {source.title}
                                {source.timestamp && (
                                  <span className="text-white/40 ml-1">@ {source.timestamp}</span>
                                )}
                              </a>
                            ) : (
                              <span className="text-white/70">
                                {source.title}
                                {source.chapter && (
                                  <span className="text-white/40 ml-1">- {source.chapter}</span>
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Medical Disclaimer */}
        <div className="px-4 py-2 border-t border-white/5">
          <p className="text-[10px] text-white/40 text-center">
            Educational content only. Not medical advice. Consult a healthcare provider.
          </p>
        </div>

        {/* Response Type Selector */}
        <div className="px-4 py-2 border-t border-white/10 bg-[#0d0d1a]/50">
          <div className="flex items-center gap-1">
            {RESPONSE_TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => setResponseType(type.value)}
                className={`
                  flex-1 px-2 py-1.5 rounded-lg text-xs font-medium transition-all
                  ${
                    responseType === type.value
                      ? 'bg-[#e67e22] text-white'
                      : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
                  }
                `}
                title={type.description}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-[#0d0d1a] md:rounded-b-2xl">
          <div className="flex items-center gap-2 bg-white/5 rounded-xl px-3 py-2">
            {/* Mic Button (placeholder) */}
            <button
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white/70 hover:bg-white/5 transition-colors"
              aria-label="Voice input (coming soon)"
              title="Voice input coming soon"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </button>

            {/* Text Input */}
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a health question..."
              disabled={isLoading}
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none disabled:opacity-50"
            />

            {/* Send Button */}
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || isLoading}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                message.trim() && !isLoading
                  ? 'bg-[#e67e22] text-white hover:bg-[#d35400]'
                  : 'text-white/20 cursor-not-allowed'
              }`}
              aria-label="Send message"
            >
              {isLoading ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={handleClose}
          aria-hidden="true"
        />
      )}
    </>
  );
}
