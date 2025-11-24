/**
 * Submit Text Endpoint with Vector Storage
 * POST /api/submit
 */

import { NextRequest, NextResponse } from 'next/server';
import { OpenAI } from 'openai';
import { supabase } from '@/lib/supabase';
import type { ApiResponse, TextSubmission } from '@/types';

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse<TextSubmission>>> {
  try {
    const body = await request.json();
    const { text } = body as { text?: string };

    // Validation
    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        {
          success: false,
          error: 'Text field is required and must be a string',
        },
        { status: 400 }
      );
    }

    if (text.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Text cannot be empty',
        },
        { status: 400 }
      );
    }

    // Call OpenAI API on the backend for embedding
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    // Generate embedding for vector search
    const embeddingResponse = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text.trim(),
    });

    const embedding = embeddingResponse.data[0].embedding;

    // Store in Supabase vector database
    const { data, error } = await supabase
      .from('submissions')
      .insert({
        text: text.trim(),
        embedding: embedding,
        created_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw new Error(`Supabase error: ${error.message}`);

    // Get AI response
    const aiResponse = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: text.trim(),
        },
      ],
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          id: data.id,
          text: data.text,
          timestamp: data.created_at,
          aiResponse: aiResponse.choices[0]?.message?.content,
        },
        message: 'Submission stored and processed successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function GET(): Promise<NextResponse<ApiResponse<TextSubmission[]>>> {
  try {
    const { data, error } = await supabase
      .from('submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Supabase error: ${error.message}`);

    return NextResponse.json(
      {
        success: true,
        data: data || [],
        message: `Retrieved ${data?.length || 0} submissions`,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error',
      },
      { status: 500 }
    );
  }
}
