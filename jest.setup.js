import '@testing-library/jest-dom'
import { TextEncoder, TextDecoder } from 'util'
import { ReadableStream } from 'stream/web'
import { Request, Response } from 'node-fetch'

// Add polyfills for Node environment
global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder
global.ReadableStream = ReadableStream
global.Request = Request
global.Response = Response

// Mock react-markdown to avoid ESM issues
jest.mock('react-markdown', () => {
  return ({ children }) => children
})

// Mock environment variables
process.env.ASTRA_DB_API_ENDPOINT = 'https://test.astra.datastax.com'
process.env.ASTRA_DB_NAMESPACE = 'test_namespace'
process.env.ASTRA_DB_COLLECTION = 'test_collection'
process.env.ASTRA_DB_APPLICATION_TOKEN = 'test_token'
process.env.GROQ_API_KEY = 'test_groq_key'
process.env.HUGGINGFACE_API_KEY = 'test_hf_key'
