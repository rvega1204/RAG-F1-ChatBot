/**
 * Database client utility module for AstraDB connections.
 * Provides centralized configuration and connection management for the vector database.
 * @module db-client
 */

import { DataAPIClient } from "@datastax/astra-db-ts";

const {
  ASTRA_DB_API_ENDPOINT,
  ASTRA_DB_NAMESPACE,
  ASTRA_DB_COLLECTION,
  ASTRA_DB_APPLICATION_TOKEN,
} = process.env;

/**
 * Validates that all required database environment variables are set.
 * @throws {Error} If any required environment variable is missing
 */
export function validateDbConfig() {
  if (
    !ASTRA_DB_API_ENDPOINT ||
    !ASTRA_DB_NAMESPACE ||
    !ASTRA_DB_COLLECTION ||
    !ASTRA_DB_APPLICATION_TOKEN
  ) {
    throw new Error("Missing required database environment variables");
  }
}

/**
 * Creates and returns a configured AstraDB client, database, and collection instance.
 * @returns {Object} Object containing client, db, and collection instances
 * @returns {DataAPIClient} client - The AstraDB client
 * @returns {Db} db - The database instance
 * @returns {Collection} collection - The collection instance for vector operations
 * @throws {Error} If database configuration is invalid
 */
export function getDbClient() {
  validateDbConfig();

  const client = new DataAPIClient(ASTRA_DB_APPLICATION_TOKEN!);
  const db = client.db(ASTRA_DB_API_ENDPOINT!, { keyspace: ASTRA_DB_NAMESPACE });
  const collection = db.collection(ASTRA_DB_COLLECTION!);

  return { client, db, collection };
}

/**
 * Database configuration object containing all connection parameters.
 * @type {Object}
 * @property {string | undefined} endpoint - AstraDB API endpoint URL
 * @property {string | undefined} namespace - Database keyspace/namespace
 * @property {string | undefined} collection - Collection name for vector storage
 * @property {string | undefined} token - Authentication token
 */
export const dbConfig = {
  endpoint: ASTRA_DB_API_ENDPOINT,
  namespace: ASTRA_DB_NAMESPACE,
  collection: ASTRA_DB_COLLECTION,
  token: ASTRA_DB_APPLICATION_TOKEN,
};
