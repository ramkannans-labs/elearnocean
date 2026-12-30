-- Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create a sample table for storing vector documents (you can expand this later)
CREATE TABLE vector_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_text TEXT NOT NULL,
    embedding vector(1536) NOT NULL,  -- 1536 is the dimension of OpenAI's embeddings
    created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);