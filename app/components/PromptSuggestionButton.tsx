/**
 * Prompt suggestion button component.
 * Displays a clickable button with a suggested question for users.
 */

/**
 * Renders a clickable prompt suggestion button.
 * @param text - The suggestion text to display
 * @param onClick - Callback function when button is clicked
 * @returns A styled button component
 */
const PromptSuggestionButton = ({ text, onClick }: { text: string; onClick: () => void }) => {
  return (
    <button className="prompt-suggestion-button" onClick={onClick}>
        {text}
    </button>
  );
};

export default PromptSuggestionButton;
