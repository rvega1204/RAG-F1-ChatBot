# F1GPT - Formula 1 AI Chatbot 🏎️

An intelligent chatbot powered by RAG (Retrieval-Augmented Generation) that provides accurate, context-aware answers about Formula 1 racing, drivers, statistics, and history.

![F1GPT Home](imgs/home.png)

## 🌟 Features

- **Real-time AI Chat**: Powered by Groq's Llama 3.3 70B model for fast, intelligent responses
- **RAG Architecture**: Uses vector similarity search with AstraDB for accurate, context-aware answers
- **Semantic Search**: HuggingFace embeddings for finding relevant F1 information
- **Markdown Support**: Rich formatted responses with markdown rendering
- **Prompt Suggestions**: Pre-built questions to help users get started
- **Responsive Design**: Beautiful UI optimized for all devices
- **Streaming Responses**: Real-time streaming of AI-generated answers

![F1GPT Chat](imgs/chat.png)

## 🏗️ Architecture

### Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **AI/LLM**: Groq (Llama 3.3 70B), LangChain
- **Vector Database**: DataStax AstraDB
- **Embeddings**: HuggingFace Inference (sentence-transformers/all-MiniLM-L6-v2)
- **Styling**: CSS Modules with custom F1-themed design
- **Testing**: Jest, React Testing Library

### Data Flow

1. **User Query** → Frontend
2. **Vector Embedding** → HuggingFace API converts query to vector
3. **Similarity Search** → AstraDB finds top 5 most relevant documents
4. **Context Retrieval** → Relevant F1 information extracted
5. **LLM Processing** → Groq's Llama model generates response with context
6. **Streaming Response** → Answer streamed back to user in real-time

## 📁 Project Structure

```
f1chatbot/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Chat API endpoint (RAG implementation)
│   ├── components/
│   │   ├── Bubble.tsx             # Message bubble component
│   │   ├── LoadingBubble.tsx      # Loading animation
│   │   ├── PromptSuggestionButton.tsx
│   │   └── PromptSuggestionRow.tsx
│   ├── utils/
│   │   ├── context.ts             # Vector search & context retrieval
│   │   └── db-client.ts           # AstraDB client configuration
│   ├── assets/                    # Images and static assets
│   ├── global.css                 # Global styles
│   └── page.tsx                   # Main chat interface
├── scripts/
│   └── loadDb.ts                  # Database seeding script
├── tests/                         # Jest test suites
├── imgs/                          # Screenshots
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- AstraDB account (free tier available)
- Groq API key (free tier available)
- HuggingFace API key (free tier available)

### Environment Variables

Create a `.env.local` file in the root directory:

```env
# AstraDB Configuration
ASTRA_DB_API_ENDPOINT=your_astra_db_endpoint
ASTRA_DB_NAMESPACE=your_namespace
ASTRA_DB_COLLECTION=your_collection_name
ASTRA_DB_APPLICATION_TOKEN=your_application_token

# AI/LLM Configuration
GROQ_API_KEY=your_groq_api_key
HUGGINGFACE_API_KEY=your_huggingface_api_key
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rvega1204/RAG-F1-ChatBot.git
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local.example` to `.env.local` (if provided)
   - Fill in your API keys and database credentials

4. **Seed the database** (first time only)
   ```bash
   npm run seed
   ```
   This will scrape F1 data from Wikipedia and other sources, create vector embeddings, and store them in AstraDB.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🧪 Testing

The project includes comprehensive test coverage with Jest and React Testing Library.

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm test -- --watch
```

### Test coverage
```bash
npm test -- --coverage
```

### Test Suites

- **Component Tests**: Bubble, LoadingBubble, PromptSuggestionButton, PromptSuggestionRow
- **API Tests**: Chat route handler, context retrieval
- **Integration Tests**: Vector search, database operations

## 📚 Data Sources

The chatbot uses scraped data from:

- Wikipedia (Formula 1 seasons, championships, history)
- Formula1.com (official statistics and news)
- Motorsport.com (race previews and analysis)
- Autosport.com (season information)
- RaceFans.net (calendar and schedules)

Data is processed into ~512 character chunks with 100 character overlap for optimal retrieval.

## 🎨 Features in Detail

### RAG Implementation

The chatbot uses a sophisticated RAG pipeline:

1. **Document Loading**: Web scraping with CheerioWebBaseLoader
2. **Text Splitting**: RecursiveCharacterTextSplitter (512 chars, 100 overlap)
3. **Embedding**: HuggingFace sentence-transformers model (384 dimensions)
4. **Storage**: AstraDB vector collection with dot product similarity
5. **Retrieval**: Top-5 similarity search with scores
6. **Generation**: Llama 3.3 70B with context-enriched prompts

### Chat Interface

- **Auto-scrolling messages**
- **Loading states** with animated bubbles
- **Error handling** with user-friendly messages
- **Responsive design** from mobile to desktop
- **New chat button** to start fresh conversations

### Performance Optimizations

- **Streaming responses** for faster perceived performance
- **Vector search caching** at database level
- **Efficient chunk sizes** for optimal retrieval
- **Lazy loading** of components
- **Memoization** where appropriate

## 🔧 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run seed` - Populate database with F1 data
- `npm run lint` - Run ESLint

## 📝 Documentation

All code is fully documented with JSDoc comments:

- Module descriptions
- Function parameters and return types
- Usage examples
- Component props documentation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is for educational purposes only.

You may use, modify, and study this code for learning and educational purposes. Commercial use is not permitted.

## 🙏 Acknowledgments

- **Groq** for fast LLM inference
- **DataStax** for AstraDB vector database
- **HuggingFace** for embeddings API
- **LangChain** for RAG framework
- **Next.js** for the awesome framework

## 🐛 Known Issues

- Some tests may fail due to external API mocking complexity
- Initial database seeding can take 5-10 minutes depending on network speed


## Author

Ricardo Vega 2025
