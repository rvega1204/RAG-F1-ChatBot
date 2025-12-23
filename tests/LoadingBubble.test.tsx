/**
 * Test suite for the LoadingBubble component.
 * Tests rendering and display of the loading animation.
 */

import React from 'react';
import { render, screen } from '@testing-library/react';
import LoadingBubble from '../app/components/LoadingBubble';

describe('LoadingBubble Component', () => {
  /**
   * Tests that the loading animation renders correctly.
   */
  it('should render loading animation', () => {
    const { container } = render(<LoadingBubble />);

    const loader = container.querySelector('.loader');
    expect(loader).toBeInTheDocument();
  });

  /**
   * Tests that the loader element has the correct CSS class.
   */
  it('should have correct class name', () => {
    const { container } = render(<LoadingBubble />);

    const loader = container.querySelector('.loader');
    expect(loader).toHaveClass('loader');
  });

  /**
   * Tests that the component renders without errors.
   */
  it('should render without crashing', () => {
    expect(() => render(<LoadingBubble />)).not.toThrow();
  });
});
