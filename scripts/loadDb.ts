/**
 * Database loading script for F1 chatbot.
 * Scrapes Formula 1 data from various sources and loads it into the AstraDB vector database.
 * Run this script once to populate the database with initial data.
 *
 * @module loadDb
 * @example
 * ```bash
 * npm run seed
 * ```
 */

import { CheerioWebBaseLoader } from "@langchain/community/document_loaders/web/cheerio";
import "dotenv/config";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { HuggingFaceInferenceEmbeddings } from "@langchain/community/embeddings/hf";
import { getDbClient, dbConfig } from "../app/utils/db-client";

/** Supported vector similarity metrics for AstraDB */
type SimilarityMetric = "cosine" | "euclidean" | "dot_product";

const { HUGGINGFACE_API_KEY } = process.env;

if (!HUGGINGFACE_API_KEY) {
  throw new Error("Please set the HUGGINGFACE_API_KEY environment variable.");
}

/** HuggingFace embeddings model for vector generation */
const embeddings = new HuggingFaceInferenceEmbeddings({
  apiKey: HUGGINGFACE_API_KEY,
  model: "sentence-transformers/all-MiniLM-L6-v2",
});

/** List of F1 data source URLs to scrape */
const f1Data = [
    "https://en.wikipedia.org/wiki/2025_Formula_One_World_Championship",
    "https://en.wikipedia.org/wiki/2024_Formula_One_World_Championship",
    "https://www.formula1.com/en/racing/2025.html",
    "https://www.motorsport.com/f1/news/f1-2025-season-preview/",
    "https://www.autosport.com/f1/season/2025/",
    "https://www.racefans.net/f1-information/going-to-a-race/f1-calendar/",
    "https://en.wikipedia.org/wiki/Formula_One",
    "https://en.wikipedia.org/wiki/List_of_Formula_One_seasons",
    "https://en.wikipedia.org/wiki/List_of_Formula_One_World_Drivers%27_Champions",
    "https://en.wikipedia.org/wiki/History_of_Formula_One",
    "https://en.wikipedia.org/wiki/List_of_Formula_One_Grands_Prix",
    "https://www.formula1.com/en/latest/tags/stats.52bTOBgQ6AOIEGiQuIcEeI"
];

/** Text splitter for dividing large documents into smaller chunks */
const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 512,
  chunkOverlap: 100,
});

/**
 * Creates the AstraDB collection with vector support if it doesn't exist.
 * @param similarityMetric - The similarity metric to use for vector comparisons (default: "dot_product")
 */
const createCollection = async (similarityMetric: SimilarityMetric = "dot_product") => {
    const { db } = getDbClient();
    try {
        await db.createCollection(dbConfig.collection!, {
            vector: { dimension: 384, metric: similarityMetric},
        });
        console.log("Collection created successfully");
    } catch (error: any) {
        if (error.message?.includes("already exists")) {
            console.log("Collection already exists, skipping creation");
        } else {
            console.error("Error creating collection:", error.message || error);
            throw error;
        }
    }
};

/**
 * Scrapes content from a webpage using Cheerio.
 * @param url - The URL to scrape
 * @returns The page content as a string, or empty string if scraping fails
 */
const scrapePage = async (url: string): Promise<string> => {
    try {
        const loader = new CheerioWebBaseLoader(url);
        const docs = await loader.load();
        return docs.map((doc) => doc.pageContent).join("\n");
    } catch (error) {
        console.error(`Error scraping ${url}:`, error);
        return "";
    }
};

/**
 * Clears all existing data from the collection.
 * Useful for refreshing the database with new data.
 */
const clearCollection = async () => {
    const { collection } = getDbClient();
    try {
        console.log("Clearing existing data...");
        await collection.deleteMany({});
        console.log("Collection cleared successfully\n");
    } catch (error: any) {
        console.error("Error clearing collection:", error.message || error);
    }
};

/**
 * Main data loading function.
 * Scrapes all F1 data sources, splits content into chunks, generates embeddings,
 * and stores them in the vector database.
 */
const loadData = async () => {
    const { collection } = getDbClient();
    console.log("\nStarting data loading process...\n");
    let totalChunks = 0;

    for await (const url of f1Data) {
        try {
            console.log(`\n Loading data from ${url}...`);
            const content = await scrapePage(url);

            if (!content) {
                console.log(`No content scraped from ${url}, skipping...`);
                continue;
            }

            console.log(`Scraped ${content.length} characters`);
            const chunks = await splitter.splitText(content);
            console.log(`Split into ${chunks.length} chunks`);

            for (let i = 0; i < chunks.length; i++) {
                const chunk = chunks[i];

                try {
                    const vector = await embeddings.embedQuery(chunk);

                    await collection.insertOne({
                        $vector: vector,
                        text: chunk,
                        url: url,
                    });

                    if ((i + 1) % 10 === 0 || i === chunks.length - 1) {
                        console.log(`Processed ${i + 1}/${chunks.length} chunks`);
                    }
                } catch (error: any) {
                    console.error(`Error processing chunk ${i + 1}:`, error.message || error);
                }
            }

            totalChunks += chunks.length;
            console.log(`Successfully loaded ${chunks.length} chunks from ${url}`);
        } catch (error: any) {
            console.error(`Error processing ${url}:`, error.message || error);
        }
    }

    console.log(`\nData loading complete! Total chunks inserted: ${totalChunks}\n`);
};

/**
 * Main execution flow:
 * 1. Create the collection (if it doesn't exist)
 * 2. Clear existing data
 * 3. Load and process all F1 data
 */
createCollection()
    .then(() => clearCollection())
    .then(() => loadData());