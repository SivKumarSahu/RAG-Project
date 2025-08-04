# DSA Expert AI - RAG-Powered Q&A System

A modern, intelligent Q&A system for Data Structures and Algorithms powered by RAG (Retrieval-Augmented Generation) technology. Built with Next.js, LangChain, Pinecone, and Google's Gemini AI.

## 🚀 Features

- **Intelligent Q&A**: Ask questions about DSA concepts and get accurate, context-aware answers
- **PDF Knowledge Base**: Upload your DSA PDFs and create a personalized knowledge base
- **Real-time Chat**: Interactive chat interface with conversation history
- **Source Citations**: See which parts of your documents were used to generate answers
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Vector Search**: Advanced semantic search using Pinecone vector database
- **Context-Aware**: Maintains conversation context for follow-up questions

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **AI/ML**: Google Gemini AI, LangChain
- **Vector Database**: Pinecone
- **Document Processing**: PDF parsing, text chunking
- **Icons**: Lucide React

## 📋 Prerequisites

Before you begin, ensure you have:

- Node.js 18+ installed
- A Google Gemini API key
- A Pinecone account and API key
- A Pinecone index created

## 🔧 Setup Instructions

### 1. Clone and Install Dependencies

```bash
cd my-app
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the project root with your API keys:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PINECONE_API_KEY=your_pinecone_api_key_here
PINECONE_ENVIRONMENT=your_pinecone_environment
PINECONE_INDEX_NAME=your_pinecone_index_name
```

### 3. Pinecone Setup

1. Create a Pinecone account at [pinecone.io](https://pinecone.io)
2. Create a new index with:
   - Dimensions: 768 (for text-embedding-004 model)
   - Metric: Cosine
   - Cloud: AWS (us-east-1 recommended)

### 4. Upload Your DSA PDF

Place your DSA PDF file in the project root as `dsa.pdf`, then run:

```bash
npm run upload-pdf
```

Alternatively, you can upload PDFs through the web interface once the app is running.

### 5. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📖 Usage

### Asking Questions

1. Type your DSA question in the chat input
2. Press Enter or click Send
3. Get instant, accurate answers with source citations

### Example Questions

- "Explain binary search algorithm"
- "How does a hash table work?"
- "What's the time complexity of quicksort?"
- "Explain dynamic programming concepts"
- "Compare arrays vs linked lists"
- "How does BFS differ from DFS?"

### Uploading New PDFs

1. Click the "Upload PDF" button in the header
2. Select your DSA PDF file
3. Wait for processing to complete
4. Start asking questions about the new content

### Managing Chat

- Use "Clear Chat" to reset conversation history
- View source citations for each answer
- See confidence scores for retrieved information

## 🏗️ Project Structure

```
my-app/
├── app/
│   ├── api/
│   │   ├── rag/           # Main RAG API endpoint
│   │   └── upload-pdf/    # PDF upload endpoint
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main chat interface
├── scripts/
│   └── upload-pdf.ts      # PDF processing script
├── .env.local             # Environment variables
└── package.json           # Dependencies and scripts
```

## 🔍 How It Works

### RAG Pipeline

1. **Document Processing**: PDFs are loaded and split into chunks
2. **Embedding Generation**: Text chunks are converted to vectors using Gemini embeddings
3. **Vector Storage**: Embeddings are stored in Pinecone vector database
4. **Query Processing**: User questions are embedded and used to search similar content
5. **Context Retrieval**: Most relevant chunks are retrieved from the database
6. **Answer Generation**: Gemini AI generates answers using retrieved context
7. **Response Delivery**: Answers are returned with source citations

### Key Components

- **Text Splitting**: Recursive character text splitter with configurable chunk size
- **Semantic Search**: Vector similarity search in Pinecone
- **Context Enhancement**: Query transformation for better retrieval
- **Conversation Memory**: Maintains chat history for context

## 🎨 Customization

### Styling

The UI is built with Tailwind CSS. You can customize:
- Colors in `tailwind.config.js`
- Components in `app/page.tsx`
- Global styles in `app/globals.css`

### RAG Configuration

Adjust these parameters in the API routes:
- `CHUNK_SIZE`: Size of text chunks (default: 1000)
- `CHUNK_OVERLAP`: Overlap between chunks (default: 200)
- `topK`: Number of similar documents to retrieve (default: 10)

### Model Configuration

- **Embedding Model**: `text-embedding-004` (Gemini)
- **LLM Model**: `gemini-2.0-flash` (Gemini)
- **System Prompt**: Customizable in the RAG API

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔧 Troubleshooting

### Common Issues

1. **API Key Errors**: Ensure all environment variables are set correctly
2. **Pinecone Connection**: Verify your Pinecone index exists and is accessible
3. **PDF Upload Failures**: Check file size and format (PDF only)
4. **Memory Issues**: Reduce chunk size for large documents

### Debug Mode

Enable debug logging by adding to `.env.local`:
```env
DEBUG=true
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you encounter any issues or have questions:
1. Check the troubleshooting section
2. Review the console logs for error messages
3. Ensure all dependencies are properly installed
4. Verify your API keys and Pinecone configuration

---

**Happy Learning! 🎓**
