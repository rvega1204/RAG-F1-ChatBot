/**
 * Test suite for the PromptSuggestionButton component.
 * Tests button rendering, click handling, and styling.
 */

import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PromptSuggestionButton from '../app/components/PromptSuggestionButton';

describe('PromptSuggestionButton Component', () => {
  /**
   * Tests that the button renders with the provided text.
   */
  it('should render button with text', () => {
    const mockOnClick = jest.fn();
    render(<PromptSuggestionButton text="Test Prompt" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: 'Test Prompt' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Test Prompt');
  });

  /**
   * Tests that the onClick handler is called when the button is clicked.
   */
  it('should call onClick when clicked', () => {
    const mockOnClick = jest.fn();
    render(<PromptSuggestionButton text="Click me" onClick={mockOnClick} />);

    const button = screen.getByRole('button', { name: 'Click me' });
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });

  /**
   * Tests that the button has the correct CSS class applied.
   */
  it('should have correct CSS class', () => {
    const mockOnClick = jest.fn();
    render(<PromptSuggestionButton text="Test" onClick={mockOnClick} />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('prompt-suggestion-button');
  });

  /**
   * Tests that the button handles multiple clicks correctly.
   */
  it('should handle multiple clicks', () => {
    const mockOnClick = jest.fn();
    render(<PromptSuggestionButton text="Multi-click" onClick={mockOnClick} />);

    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.click(button);
    fireEvent.click(button);

    expect(mockOnClick).toHaveBeenCalledTimes(3);
  });
});
