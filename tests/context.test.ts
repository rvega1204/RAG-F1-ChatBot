/**
 * Test suite for the getContext function.
 * Tests vector search functionality, database integration, and error handling.
 */

import { getContext } from '../app/utils/context';
import { DataAPIClient } from '@datastax/astra-db-ts';
import { HuggingFaceInferenceEmbeddings } from '@langchain/community/embeddings/hf';

// Mock dependencies
jest.mock('@datastax/astra-db-ts');
jest.mock('@langchain/community/embeddings/hf');

describe('getContext', () => {
  const mockEmbedQuery = jest.fn();
  const mockFind = jest.fn();
  const mockToArray = jest.fn();
  const mockCollection = jest.fn();
  const mockDb = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock HuggingFace embeddings
    (HuggingFaceInferenceEmbeddings as jest.Mock).mockImplementation(() => ({
      embedQuery: mockEmbedQuery,
    }));

    // Mock DataAPIClient
    mockToArray.mockResolvedValue([
      {
        text: 'Max Verstappen won the 2024 F1 championship',
        $similarity: 0.95,
      },
      {
        text: 'Red Bull Racing dominated the season',
        $similarity: 0.87,
      },
      {
        text: 'The season had 24 races',
        $similarity: 0.76,
      },
    ]);

    mockFind.mockReturnValue({
      toArray: mockToArray,
    });

    mockCollection.mockReturnValue({
      find: mockFind,
    });

    mockDb.mockReturnValue({
      collection: mockCollection,
    });

    (DataAPIClient as jest.Mock).mockImplementation(() => ({
      db: mockDb,
    }));

    mockEmbedQuery.mockResolvedValue([0.1, 0.2, 0.3, 0.4]);
  });

  /**
   * Tests that context is returned from vector search.
   */
  it('should return context from vector search', async () => {
    const query = 'Who won the 2024 F1 championship?';
    const result = await getContext(query);

    expect(result).toContain('Max Verstappen won the 2024 F1 championship');
    expect(result).toContain('Red Bull Racing dominated the season');
    expect(result).toContain('The season had 24 races');
  });

  /**
   * Tests that embedQuery is called with the correct query.
   */
  it('should call embedQuery with the correct query', async () => {
    const query = 'Tell me about F1';
    await getContext(query);

    expect(mockEmbedQuery).toHaveBeenCalledWith(query);
    expect(mockEmbedQuery).toHaveBeenCalledTimes(1);
  });

  /**
   * Tests that collection.find is called with correct parameters.
   */
  it('should call collection.find with correct parameters', async () => {
    const query = 'Test query';
    await getContext(query);

    expect(mockFind).toHaveBeenCalledWith(
      {},
      {
        sort: { $vector: [0.1, 0.2, 0.3, 0.4] },
        limit: 5,
        includeSimilarity: true,
      }
    );
  });

  /**
   * Tests that documents are joined with double newlines.
   */
  it('should join documents with double newlines', async () => {
    const query = 'Test';
    const result = await getContext(query);

    const expectedContext = [
      'Max Verstappen won the 2024 F1 championship',
      'Red Bull Racing dominated the season',
      'The season had 24 races',
    ].join('\n\n');

    expect(result).toBe(expectedContext);
  });

  /**
   * Tests that empty string is returned on error.
   */
  it('should return empty string on error', async () => {
    mockEmbedQuery.mockRejectedValue(new Error('API Error'));

    const result = await getContext('Test query');

    expect(result).toBe('');
  });

  /**
   * Tests handling of empty search results.
   */
  it('should handle empty results', async () => {
    mockToArray.mockResolvedValue([]);

    const result = await getContext('No results query');

    expect(result).toBe('');
  });

  /**
   * Tests handling of missing environment variables.
   */
  it('should return empty string if environment variables are missing', async () => {
    const originalEnv = process.env;

    process.env = {
      ...originalEnv,
      ASTRA_DB_API_ENDPOINT: undefined,
    };

    const result = await getContext('Test');

    expect(result).toBe('');

    process.env = originalEnv;
  });

  /**
   * Tests that DataAPIClient is initialized with correct parameters.
   */
  it('should initialize DataAPIClient with correct parameters', async () => {
    await getContext('Test');

    expect(DataAPIClient).toHaveBeenCalledWith(process.env.ASTRA_DB_APPLICATION_TOKEN);
    expect(mockDb).toHaveBeenCalledWith(
      process.env.ASTRA_DB_API_ENDPOINT,
      { keyspace: process.env.ASTRA_DB_NAMESPACE }
    );
    expect(mockCollection).toHaveBeenCalledWith(process.env.ASTRA_DB_COLLECTION);
  });

  /**
   * Tests that HuggingFaceInferenceEmbeddings is initialized with correct model.
   */
  it('should initialize HuggingFaceInferenceEmbeddings with correct model', async () => {
    await getContext('Test');

    expect(HuggingFaceInferenceEmbeddings).toHaveBeenCalledWith({
      apiKey: process.env.HUGGINGFACE_API_KEY,
      model: 'sentence-transformers/all-MiniLM-L6-v2',
    });
  });
});
