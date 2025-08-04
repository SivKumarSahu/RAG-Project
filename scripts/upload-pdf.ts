import * as dotenv from 'dotenv';
import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config({ path: '.env.local' });

const CHUNK_SIZE = 1000;
const CHUNK_OVERLAP = 200;

async function uploadPDFToPinecone() {
  try {
    console.log('🚀 Starting PDF upload to Pinecone...');

    // Check if PDF exists
    const PDF_PATH = './dsa.pdf';
    if (!fs.existsSync(PDF_PATH)) {
      console.error('❌ PDF file not found at ./dsa.pdf');
      console.log('📝 Please place your DSA PDF file in the project root as "dsa.pdf"');
      return;
    }

    // Step 1: Load the PDF file
    console.log('📖 Loading PDF file...');
    const pdfLoader = new PDFLoader(PDF_PATH);
    const rawDocs = await pdfLoader.load();
    console.log(`✅ Loaded ${rawDocs.length} pages from PDF`);

    // Step 2: Create chunks of the PDF
    console.log('✂️ Creating text chunks...');
    const textSplitter = new RecursiveCharacterTextSplitter({
      chunkSize: CHUNK_SIZE,
      chunkOverlap: CHUNK_OVERLAP,
    });
    const chunkedDocs = await textSplitter.splitDocuments(rawDocs);
    console.log(`✅ Created ${chunkedDocs.length} chunks`);

    // Step 3: Initialize the Embedding model
    console.log('🧠 Initializing embedding model...');
    const embeddings = new GoogleGenerativeAIEmbeddings({
      apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY,
      model: 'text-embedding-004',
    });

    // Step 4: Initialize Pinecone Client
    console.log('🌲 Connecting to Pinecone...');
    const pinecone = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY!,
    });
    const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME!);

    // Step 5: Embed chunks and upload to Pinecone
    console.log('📤 Uploading chunks to Pinecone...');
    await PineconeStore.fromDocuments(chunkedDocs, embeddings, {
      pineconeIndex,
      maxConcurrency: 5,
    });

    console.log('🎉 Successfully uploaded PDF data to Pinecone!');
    console.log(`📊 Total chunks uploaded: ${chunkedDocs.length}`);
    console.log('🔗 Your RAG system is now ready to use!');

  } catch (error) {
    console.error('❌ Error uploading PDF to Pinecone:', error);
    process.exit(1);
  }
}

// Run the upload function
uploadPDFToPinecone(); 