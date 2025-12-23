/**
 * Test suite for the chat API route handler.
 * Tests request handling, context retrieval, and error scenarios.
 */

import { POST } from '../app/api/chat/route';
import { getContext } from '@/app/utils/context';
import { ChatOpenAI } from '@langchain/openai';

// Mock dependencies
jest.mock('@/app/utils/context');
jest.mock('@langchain/openai');
jest.mock('ai', () => ({
  LangChainStream: jest.fn(() => ({
    stream: new ReadableStream({
      start(controller) {
        controller.enqueue('Test response');
        controller.close();
      },
    }),
    handlers: {
      handleLLMNewToken: jest.fn(),
      handleLLMStart: jest.fn(),
      handleLLMEnd: jest.fn(),
      handleLLMError: jest.fn(),
    },
  })),
  StreamingTextResponse: jest.fn((stream) => new Response(stream)),
}));

describe('POST /api/chat', () => {
  const mockInvoke = jest.fn().mockResolvedValue('AI response');

  beforeEach(() => {
    jest.clearAllMocks();
    (getContext as jest.Mock).mockResolvedValue('Mocked context about F1');
    (ChatOpenAI as jest.Mock).mockImplementation(() => ({
      invoke: mockInvoke,
    }));
  });

  /**
   * Tests that a valid chat request is handled correctly.
   */
  it('should handle a valid chat request', async () => {
    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'Who won the 2024 F1 championship?' },
        ],
      }),
    });

    const response = await POST(request);

    expect(response).toBeInstanceOf(Response);
    expect(getContext).toHaveBeenCalledWith('Who won the 2024 F1 championship?');
  });

  /**
   * Tests that context is retrieved for the latest message only.
   */
  it('should retrieve context for the latest message', async () => {
    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [
          { role: 'user', content: 'First question' },
          { role: 'assistant', content: 'First answer' },
          { role: 'user', content: 'Latest question' },
        ],
      }),
    });

    await POST(request);

    expect(getContext).toHaveBeenCalledWith('Latest question');
    expect(getContext).toHaveBeenCalledTimes(1);
  });

  /**
   * Tests handling of empty messages array.
   */
  it('should handle empty messages array', async () => {
    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [],
      }),
    });

    await POST(request);

    expect(getContext).toHaveBeenCalledWith(undefined);
  });

  /**
   * Tests that errors are handled gracefully with proper error response.
   */
  it('should handle errors gracefully', async () => {
    (getContext as jest.Mock).mockRejectedValue(new Error('Database error'));

    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Test question' }],
      }),
    });

    const response = await POST(request);

    expect(response.status).toBe(500);
    const data = await response.json();
    expect(data).toEqual({ error: 'Internal server error' });
  });

  /**
   * Tests that ChatOpenAI is invoked with correct system prompt.
   */
  it('should invoke ChatOpenAI with correct system prompt', async () => {
    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Tell me about F1' }],
      }),
    });

    await POST(request);

    expect(mockInvoke).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          role: 'system',
          content: expect.stringContaining('You are F1GPT'),
        }),
      ]),
      expect.any(Object)
    );
  });

  /**
   * Tests that context is included in the system prompt.
   */
  it('should include context in system prompt', async () => {
    (getContext as jest.Mock).mockResolvedValue('Lewis Hamilton won in 2024');

    const request = new Request('http://localhost:3000/api/chat', {
      method: 'POST',
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Who won?' }],
      }),
    });

    await POST(request);

    expect(mockInvoke).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({
          role: 'system',
          content: expect.stringContaining('Lewis Hamilton won in 2024'),
        }),
      ]),
      expect.any(Object)
    );
  });
});
