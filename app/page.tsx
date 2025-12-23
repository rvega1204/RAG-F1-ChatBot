"use client";
import Image from "next/image";
import F1 from "./assets/F1.png";
import { useChat } from "ai/react";
import PromptSuggestionRow from "./components/PromptSuggestionRow";
import LoadingBubble from "./components/LoadingBubble";
import Bubble from "./components/Bubble";

/**
 * F1GPT Home Page Component
 *
 * Main chat interface for the F1 chatbot application.
 * Features include:
 * - Real-time chat with AI about Formula 1
 * - Prompt suggestions for new users
 * - Message history display
 * - Loading states and error handling
 *
 * @returns The main home page component
 */
export default function Home() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    append,
    isLoading,
    error,
  } = useChat({ api: "/api/chat" });

  const noMessages = !messages || messages.length === 0;

  /**
   * Handles clicking on a suggested prompt.
   * @param prompt - The suggested prompt text to send
   */
  const handlePrompt = (prompt: string) => {
    append({
      role: "user",
      content: prompt,
    });
  };

  /**
   * Reloads the page to start a new chat session.
   */
  const handleReload = () => {
    window.location.reload();
  };

  return (
    <main>
      <div
        className="wrapper"
      >
        <Image src={F1} alt="F1 Logo" width={100} height={100} />
        {!noMessages && (
          <button
            onClick={handleReload}
            className="reload-button"
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 6px 16px rgba(225, 6, 0, 0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 12px rgba(225, 6, 0, 0.3)";
            }}
          >
            <span className="span-reload">↻</span>
            New Chat
          </button>
        )}
      </div>

      <section className={noMessages ? "" : "populated"}>
        {noMessages ? (
          <>
            <p className="starter-text">
              The Ultimate place for Fourmula One super fans! Ask F1GPT anything
              about Formula 1, from race results to driver stats and historical
              data. We hope you enjoy using F1GPT as much as we enjoyed building
              it!
            </p>
            <br />
            <PromptSuggestionRow onPromptClick={handlePrompt} />
          </>
        ) : (
          <>
            {messages.map((message, index) => (
              <Bubble key={`message-${index}`} message={message} />
            ))}
            {isLoading && <LoadingBubble />}
          </>
        )}
      </section>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="question-box"
          onChange={handleInputChange}
          value={input}
          name="message"
          placeholder="Ask F1GPT anything about Formula 1..."
          required
        />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}
