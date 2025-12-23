/**
 * Prompt suggestions row component.
 * Displays a collection of suggested questions for new users.
 */

import PromptSuggestionButton from "./PromptSuggestionButton";

/**
 * Renders a row of suggested prompts for users to click.
 * @param onPromptClick - Callback function when a suggestion is clicked
 * @returns A row of prompt suggestion buttons
 */
const PromptSuggestionRow = ({ onPromptClick }: { onPromptClick: (prompt: string) => void }) => {
  const prompts = [
    "Who won the 2024 Formula 1 World Championship?",
    "What are the top 5 fastest laps in F1 history?",
    "Can you provide a summary of the Monaco Grand Prix?",
    "How has Lewis Hamilton's performance evolved over his career?",
    "What are some notable rivalries in Formula 1?",
  ];
  return (
    <div className="prompt-suggestion-row">
      {prompts.map((prompt, index) => (
        <PromptSuggestionButton
          key={`suggestion-${index}`}
          text={prompt}
          onClick={() => {
            onPromptClick(prompt);
          }}
        />
      ))}
    </div>
  );
};

export default PromptSuggestionRow;
