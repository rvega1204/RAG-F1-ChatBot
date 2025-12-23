/**
 * Chat API route handler.
 * Handles POST requests to the chat endpoint, processing user messages
 * and returning AI-generated responses with RAG (Retrieval-Augmented Generation).
 */

import { ChatOpenAI } from "@langchain/openai";
import { getContext } from "@/app/utils/context";
import { LangChainStream, StreamingTextResponse, Message } from "ai";

/** Configured chat model using Groq's Llama 3.3 70B */
const chatModel = new ChatOpenAI({
    apiKey: process.env.GROQ_API_KEY,
    modelName: "llama-3.3-70b-versatile",
    configuration: {
        baseURL: "https://api.groq.com/openai/v1",
    },
    temperature: 0.2,
    streaming: true,
});

/**
 * Handles chat POST requests.
 * Retrieves relevant context from the vector database and generates streaming responses.
 *
 * @param req - The incoming request containing message history
 * @returns A streaming text response from the AI model
 */
export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const latestMessage = messages[messages.length - 1]?.content;

        const docContext = await getContext(latestMessage);

        const systemPrompt = `You are F1GPT, a large language model to assist users with information about Formula 1. Use the provided context to answer the user's 
        questions accurately and concisely. If the context does not contain the answer, respond based on your existing knowledge and don't mention the source of your 
        information or what the context does or doesn't include. Always respond in a friendly and engaging manner suitable for Formula 1 enthusiasts. Format responses
        using markdown for better readability and don't return images.

        IMPORTANT: Keep your responses concise and to the point. Aim for 2-3 paragraphs maximum (around 100-150 words). Be brief but informative.
        ----------
        START CONTEXT
        ${docContext}
        END CONTEXT
        ----------
        QUESTION: ${latestMessage}
        `;

        const { stream, handlers } = LangChainStream();

        const formattedMessages = [
            { role: "system" as const, content: systemPrompt },
            ...messages,
        ];

        chatModel
            .invoke(formattedMessages, { callbacks: [handlers] })
            .catch((e) => console.error("Model error:", e));

        return new StreamingTextResponse(stream);
    } catch (error) {
        console.error("Error in chat route:", error);
        return new Response(JSON.stringify({ error: "Internal server error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
