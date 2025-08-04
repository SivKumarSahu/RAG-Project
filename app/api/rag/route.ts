import { NextRequest, NextResponse } from 'next/server';
import * as dotenv from 'dotenv';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { GoogleGenAI } from '@google/genai';

dotenv.config({ path: '.env.local' });

// Initialize global variables
let embeddings: GoogleGenerativeAIEmbeddings;
let pinecone: Pinecone;
let pineconeIndex: any;
let ai: GoogleGenAI;
let History: any[] = [];

// Initialize the RAG system
function initializeRAG() {
  if (!embeddings) {
    embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GEMINI_API_KEY,
      model: 'text-embedding-004',
    });
  }

  if (!pinecone) {
    pinecone = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY!,
    });
  }

  if (!pineconeIndex) {
    pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME!);
  }

  if (!ai) {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }
}

// Transform query to make it more complete
async function transformQuery(question: string): Promise<string> {
  History.push({
    role: 'user',
    parts: [{ text: question }]
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: History,
    config: {
      systemInstruction: `You are a query rewriting expert. Based on the provided chat history, rephrase the "Follow Up user Question" into a complete, standalone question that can be understood without the chat history.
    Only output the rewritten question and nothing else.`,
    },
  });

  History.pop();
  return response.text;
}

export async function POST(request: NextRequest) {
  try {
    const { question } = await request.json();

    if (!question) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    // Initialize RAG system
    initializeRAG();

    // Transform the query if needed
    const transformedQuestion = await transformQuery(question);

    // Convert user query into embedding
    const queryVector = await embeddings.embedQuery(transformedQuestion);

    // Search relevant documents in vector DB
    const searchResults = await pineconeIndex.query({
      topK: 10,
      vector: queryVector,
      includeMetadata: true,
    });

    // Extract context from search results
    const context = searchResults.matches
      .map((match: any) => match.metadata.text)
      .join("\n\n---\n\n");

    // Add user question to history
    History.push({
      role: 'user',
      parts: [{ text: question }]
    });

    // Generate response using LLM
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: History,
      config: {
        systemInstruction: `You have to behave like a Data Structure and Algorithm Expert.
    You will be given a context of relevant information and a user question.
    Your task is to answer the user's question based ONLY on the provided context.
    If the answer is not in the context, you must say "I could not find the answer in the provided document."
    Keep your answers clear, concise, and educational.
      
      Context: ${context}`,
      },
    });

    // Add model response to history
    History.push({
      role: 'model',
      parts: [{ text: response.text }]
    });

    return NextResponse.json({
      answer: response.text,
      context: context.substring(0, 500) + '...', // Truncated for display
      sources: searchResults.matches.slice(0, 3).map((match: any) => ({
        score: match.score,
        text: match.metadata.text?.substring(0, 200) + '...'
      }))
    });

  } catch (error) {
    console.error('RAG API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process your question. Please try again.' },
      { status: 500 }
    );
  }
}

// Clear chat history
export async function DELETE() {
  History = [];
  return NextResponse.json({ message: 'Chat history cleared' });
} 