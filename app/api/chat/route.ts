import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { withRetry } from '@/lib/gemini';
import { parseStatementFallback } from '@/lib/fallback-parser';
import { sanitizeSensitiveData } from '@/lib/sanitizer';

const MLX_SERVER_URL = process.env.MLX_SERVER_URL || 'http://127.0.0.1:8080';
const OLLAMA_SERVER_URL = process.env.OLLAMA_SERVER_URL || 'http://127.0.0.1:11434';
const MODEL_PATH = process.env.MLX_MODEL_PATH || '/Users/rehaanjohn/edop/Coding Projects/SS/lulaby/models/qwen2.5-14b-mlx';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL_NAME || 'qwen2.5:14b';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Add the model path if not specified
    if (!body.model) {
      body.model = MODEL_PATH;
    }

    // Sanitize message content to mask PII before sending it to ANY model (local or cloud)
    if (body.messages && Array.isArray(body.messages)) {
      body.messages = body.messages.map((m: any) => ({
        ...m,
        content: sanitizeSensitiveData(m.content || '')
      }));
    }

    // Tier 1: Try local MLX server (Apple Silicon Mac)
    try {
      console.log('Attempting local MLX completion...');
      const response = await fetch(`${MLX_SERVER_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(3000), // 3s timeout
      });

      if (response.ok) {
        const data = await response.json();
        console.log('MLX completion successful');
        return NextResponse.json(data);
      }
    } catch (e) {
      console.log('MLX server not available, proceeding to Ollama...');
    }

    // Tier 2: Try local Ollama server (Windows/Linux)
    try {
      console.log('Attempting local Ollama completion...');
      const response = await fetch(`${OLLAMA_SERVER_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: OLLAMA_MODEL, // standard fallback model
          messages: body.messages,
          temperature: body.temperature || 0.7,
        }),
        signal: AbortSignal.timeout(3000), // 3s timeout
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Ollama completion successful');
        return NextResponse.json(data);
      }
    } catch (e) {
      console.log('Ollama server not available, proceeding to cloud Gemini...');
    }

    // Tier 3: Try Google Gemini API
    const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      throw new Error('All LLM endpoints (MLX, Ollama) failed, and GEMINI_API_KEY is not configured in .env.local');
    }

    console.log('Falling back to Google Gemini AI API...');
    const genAI = new GoogleGenerativeAI(apiKey);
    
    const messages = body.messages || [];
    
    // Extract system message if present
    const systemMessage = messages.find((m: any) => m.role === 'system');
    const systemInstruction = systemMessage ? systemMessage.content : undefined;
    
    // Filter out system message and map user/assistant messages to user/model roles
    const chatHistory = messages
      .filter((m: any) => m.role !== 'system')
      .map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));

    // The last message is the prompt, history consists of preceding messages
    const lastMessage = chatHistory[chatHistory.length - 1];
    const prompt = lastMessage ? lastMessage.parts[0].text : 'Hello';
    const history = chatHistory.slice(0, -1);

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: systemInstruction,
    });

    const chat = model.startChat({
      history: history,
      generationConfig: {
        temperature: body.temperature || 0.7,
      }
    });

    // Wrapped in retry block
    const replyText = await withRetry(async () => {
      const result = await chat.sendMessage(prompt);
      return result.response.text();
    });

    const openAICompatibleResponse = {
      choices: [
        {
          message: {
            role: 'assistant',
            content: replyText,
          },
        },
      ],
    };

    console.log('Gemini API completion successful');
    return NextResponse.json(openAICompatibleResponse);

  } catch (error: any) {
    console.error('Chat completions error, attempting fallback extraction:', error);
    
    // Try to determine if this was a statement extraction request
    const body = await request.json().catch(() => ({}));
    const messages = body.messages || [];
    const isStatementRequest = messages.some(
      (m: any) => 
        (m.role === 'system' && m.content && m.content.toLowerCase().includes('statement')) ||
        (m.content && m.content.toLowerCase().includes('extract bank statement'))
    );

    if (isStatementRequest) {
      console.log('[Fallback] Detected bank statement extraction request. Using rule-based fallback parser...');
      // Find the user prompt content
      const userMsg = messages.find((m: any) => m.role === 'user');
      const textToParse = userMsg ? userMsg.content : '';
      
      try {
        const parsedData = parseStatementFallback(textToParse);
        return NextResponse.json({
          choices: [
            {
              message: {
                role: 'assistant',
                content: JSON.stringify(parsedData),
              },
            },
          ],
        });
      } catch (fallbackError) {
        console.error('Fallback parser failed:', fallbackError);
      }
    }

    // Generic fallback chat response if not statement extraction
    return NextResponse.json({
      choices: [
        {
          message: {
            role: 'assistant',
            content: "I'm sorry, I am currently experiencing high demand. Please try your request again in a few moments, or check your connection.",
          },
        },
      ],
    });
  }
}
