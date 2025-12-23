/**
 * Context retrieval module for RAG (Retrieval-Augmented Generation).
 * Uses vector similarity search to find relevant F1 information from the database.
 * @module context
 */

import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";
import { getDbClient } from "./db-client";

const { HUGGINGFACE_API_KEY } = process.env;

/**
 * Retrieves relevant context from the vector database based on a user query.
 * Uses semantic search to find the top 5 most similar documents.
 *
 * @param query - The user's question or search query
 * @returns A string containing concatenated relevant text chunks, or empty string if error occurs
 *
 * @example
 * const context = await getContext("Who won the 2024 championship?");
 * // Returns: "Max Verstappen won the 2024 F1 World Championship..."
 */
export async function getContext(query: string): Promise<string> {
  try {
    if (!HUGGINGFACE_API_KEY) {
      console.error("Missing HUGGINGFACE_API_KEY environment variable");
      return "";
    }

    const embeddings = new HuggingFaceInferenceEmbeddings({
      apiKey: HUGGINGFACE_API_KEY,
      model: "sentence-transformers/all-MiniLM-L6-v2",
    });

    const { collection } = getDbClient();

    const queryVector = await embeddings.embedQuery(query);

    const results = await collection.find({}, {
      sort: { $vector: queryVector },
      limit: 5,
      includeSimilarity: true,
    });

    const documents = await results.toArray();

    const context = documents
      .map((doc: any) => doc.text)
      .join("\n\n");

    return context;
  } catch (error) {
    console.error("Error getting context:", error);
    return "";
  }
}
