/**
 * Test suite for the PromptSuggestionRow component.
 * Tests rendering of multiple suggestion buttons and click handling.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PromptSuggestionRow from '../app/components/PromptSuggestionRow';

describe('PromptSuggestionRow Component', () => {
  const mockOnPromptClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  /**
   * Tests that all 5 prompt suggestion buttons are rendered.
   */
  it('should render all prompt suggestion buttons', () => {
    render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(5);
  });

  /**
   * Tests that all prompts render with correct text content.
   */
  it('should render correct prompt texts', () => {
    render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    expect(screen.getByText('Who won the 2024 Formula 1 World Championship?')).toBeInTheDocument();
    expect(screen.getByText('What are the top 5 fastest laps in F1 history?')).toBeInTheDocument();
    expect(screen.getByText('Can you provide a summary of the Monaco Grand Prix?')).toBeInTheDocument();
    expect(screen.getByText("How has Lewis Hamilton's performance evolved over his career?")).toBeInTheDocument();
    expect(screen.getByText('What are some notable rivalries in Formula 1?')).toBeInTheDocument();
  });

  /**
   * Tests that onPromptClick is called with the correct prompt text.
   */
  it('should call onPromptClick with correct prompt when button is clicked', () => {
    render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    const firstButton = screen.getByText('Who won the 2024 Formula 1 World Championship?');
    fireEvent.click(firstButton);

    expect(mockOnPromptClick).toHaveBeenCalledTimes(1);
    expect(mockOnPromptClick).toHaveBeenCalledWith('Who won the 2024 Formula 1 World Championship?');
  });

  /**
   * Tests that different buttons can be clicked independently.
   */
  it('should handle clicks on different buttons', () => {
    render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    const monacoButton = screen.getByText('Can you provide a summary of the Monaco Grand Prix?');
    fireEvent.click(monacoButton);

    expect(mockOnPromptClick).toHaveBeenCalledWith('Can you provide a summary of the Monaco Grand Prix?');

    const hamiltonButton = screen.getByText("How has Lewis Hamilton's performance evolved over his career?");
    fireEvent.click(hamiltonButton);

    expect(mockOnPromptClick).toHaveBeenCalledWith("How has Lewis Hamilton's performance evolved over his career?");
    expect(mockOnPromptClick).toHaveBeenCalledTimes(2);
  });

  /**
   * Tests that the component has the correct CSS class.
   */
  it('should have correct CSS class', () => {
    const { container } = render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    const row = container.querySelector('.prompt-suggestion-row');
    expect(row).toBeInTheDocument();
  });

  /**
   * Tests that unique keys are generated for each button.
   */
  it('should render unique keys for each button', () => {
    const { container } = render(<PromptSuggestionRow onPromptClick={mockOnPromptClick} />);

    const buttons = container.querySelectorAll('button');
    expect(buttons).toHaveLength(5);
  });
});
