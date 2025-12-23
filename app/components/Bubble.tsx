/**
 * Chat message bubble component.
 * Displays user and assistant messages with appropriate styling.
 * Assistant messages are rendered with Markdown support.
 */

import type { Message } from "ai";
import ReactMarkdown from "react-markdown";

/**
 * Renders a chat message bubble.
 * @param message - The message object containing role and content
 * @returns A styled message bubble component
 */
const Bubble = ({ message }: { message: Message }) => {
  const { role, content } = message;

  return (
    <div className={`${role} bubble`}>
      <div className="message-content">
        {role === "assistant" ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : (
          content
        )}
      </div>
    </div>
  );
};

export default Bubble;
