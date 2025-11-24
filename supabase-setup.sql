-- Supabase Vector Database Setup
-- Run this SQL in your Supabase dashboard

-- Enable vector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- Create submissions table with vector support
CREATE TABLE submissions (
  id BIGSERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  embedding vector(1536),  -- OpenAI text-embedding-3-small produces 1536 dimensions
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create index for vector similarity search
CREATE INDEX submissions_embedding_idx ON submissions USING ivfflat (embedding vector_cosine_ops);

-- Create a function for vector similarity search
CREATE OR REPLACE FUNCTION search_submissions(
  query_embedding vector,
  match_count INT DEFAULT 5
)
RETURNS TABLE (
  id BIGINT,
  text TEXT,
  similarity FLOAT
) AS $$
  SELECT
    id,
    text,
    1 - (embedding <=> query_embedding) AS similarity
  FROM submissions
  ORDER BY embedding <=> query_embedding
  LIMIT match_count;
$$ LANGUAGE SQL;
