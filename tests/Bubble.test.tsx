/**
 * Test suite for the Bubble component.
 * Tests message rendering, markdown processing, and CSS class application.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import Bubble from '../app/components/Bubble';
import { Message } from 'ai';

describe('Bubble Component', () => {
  /**
   * Tests that user messages are rendered correctly with proper styling.
   */
  it('should render user message correctly', () => {
    const message: Message = {
      id: '1',
      role: 'user',
      content: 'Who won the 2024 F1 championship?',
    };

    render(<Bubble message={message} />);

    expect(screen.getByText('Who won the 2024 F1 championship?')).toBeInTheDocument();
    const bubbleElement = screen.getByText('Who won the 2024 F1 championship?').closest('div');
    expect(bubbleElement).toHaveClass('user');
  });

  /**
   * Tests that assistant messages render markdown correctly.
   */
  it('should render assistant message with markdown', () => {
    const message: Message = {
      id: '2',
      role: 'assistant',
      content: '**Max Verstappen** won the championship',
    };

    render(<Bubble message={message} />);

    const bubbleElement = screen.getByText(/Max Verstappen/).closest('.bubble');
    expect(bubbleElement).toHaveClass('assistant');

    // Check that markdown is rendered (ReactMarkdown converts ** to strong)
    const strongElement = screen.getByText('Max Verstappen');
    expect(strongElement.tagName).toBe('STRONG');
  });

  /**
   * Tests that user messages don't process markdown syntax.
   */
  it('should render plain text for user messages without markdown processing', () => {
    const message: Message = {
      id: '3',
      role: 'user',
      content: '**This should not be bold**',
    };

    render(<Bubble message={message} />);

    // For user messages, markdown should NOT be processed
    expect(screen.getByText('**This should not be bold**')).toBeInTheDocument();
  });

  /**
   * Tests that empty content is handled gracefully.
   */
  it('should handle empty content', () => {
    const message: Message = {
      id: '4',
      role: 'assistant',
      content: '',
    };

    render(<Bubble message={message} />);

    const bubble = document.querySelector('.assistant.bubble');
    expect(bubble).toBeInTheDocument();
  });

  /**
   * Tests that CSS classes are applied correctly based on message role.
   */
  it('should apply correct CSS classes based on role', () => {
    const userMessage: Message = {
      id: '5',
      role: 'user',
      content: 'User message',
    };

    const { rerender } = render(<Bubble message={userMessage} />);
    let bubble = screen.getByText('User message').closest('div');
    expect(bubble).toHaveClass('user', 'bubble');

    const assistantMessage: Message = {
      id: '6',
      role: 'assistant',
      content: 'Assistant message',
    };

    rerender(<Bubble message={assistantMessage} />);
    bubble = screen.getByText('Assistant message').closest('.bubble');
    expect(bubble).toHaveClass('assistant', 'bubble');
  });

  /**
   * Tests that markdown lists are rendered correctly for assistant messages.
   */
  it('should render markdown lists for assistant messages', () => {
    const message: Message = {
      id: '7',
      role: 'assistant',
      content: '- Item 1\n- Item 2\n- Item 3',
    };

    render(<Bubble message={message} />);

    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
    expect(listItems[0]).toHaveTextContent('Item 1');
    expect(listItems[1]).toHaveTextContent('Item 2');
    expect(listItems[2]).toHaveTextContent('Item 3');
  });
});
