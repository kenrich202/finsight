import { NextRequest, NextResponse } from 'next/server';
import { getAttachment } from '@/lib/gmail';
import { PDFParse } from 'pdf-parse';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { cookies } from 'next/headers';
import { withRetry } from '@/lib/gemini';
import { parseStatementFallback } from '@/lib/fallback-parser';
import { sanitizeSensitiveData } from '@/lib/sanitizer';

const MLX_SERVER_URL = process.env.MLX_SERVER_URL || 'http://127.0.0.1:8080';
const OLLAMA_SERVER_URL = process.env.OLLAMA_SERVER_URL || 'http://127.0.0.1:11434';
const MODEL_PATH = process.env.MLX_MODEL_PATH || '/Users/rehaanjohn/edop/Coding Projects/SS/lulaby/models/qwen2.5-14b-mlx';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL_NAME || 'qwen2.5:14b';
const PDF_PASSWORD = process.env.PDF_PASSWORD || '55027020706';

export async function POST(request: NextRequest) {
  let pdfText = '';
  let filename = 'statement.pdf';
  try {
    const body = await request.json();
    const { messageId, attachmentId } = body;
    filename = body.filename || 'statement.pdf';
    let { accessToken } = body;

    // Retrieve or refresh token
    const cookieStore = await cookies();
    if (!accessToken) {
      const { getValidAccessToken } = await import('@/lib/gmail');
      accessToken = await getValidAccessToken(cookieStore) || undefined;
    }

    if (!accessToken || !messageId || !attachmentId) {
      return NextResponse.json(
        { error: 'Access token/cookie, messageId, and attachmentId are required' },
        { status: 400 }
      );
    }

    // Step 1: Download attachment from Gmail
    console.log('Downloading PDF attachment...');
    const attachmentData = await getAttachment(accessToken, messageId, attachmentId);
    
    // Step 2: Convert base64 to buffer
    const pdfBuffer = Buffer.from(attachmentData, 'base64');
    
    // Step 3: Extract text from PDF (with password support)
    console.log('Extracting text from PDF...');
    
    try {
      // Create parser with buffer
      const parser = new PDFParse({ data: pdfBuffer });
      
      // Try without password first
      try {
        const result = await parser.getText();
        pdfText = result.text;
      } catch (error: any) {
        // If fails, try with password
        console.log('PDF is password protected, trying with password...');
        const parserWithPassword = new PDFParse({ 
          data: pdfBuffer,
          password: PDF_PASSWORD 
        });
        const result = await parserWithPassword.getText();
        pdfText = result.text;
      }
    } catch (error: any) {
      console.error('Failed to process PDF:', error);
      return NextResponse.json(
        { error: `Failed to process PDF: ${error.message}` },
        { status: 400 }
      );
    }

    if (!pdfText || pdfText.trim().length === 0) {
      return NextResponse.json(
        { error: 'No text could be extracted from the PDF' },
        { status: 400 }
      );
    }

    console.log(`Extracted ${pdfText.length} characters from PDF`);

    // Sanitize PDF Text before sending it to the AI model
    const sanitizedPdfText = sanitizeSensitiveData(pdfText);

    // Step 4: Send to local LLM or cloud Gemini for JSON structuring
    console.log('Processing and structuring PDF data...');
    const mlxPrompt = `You are a data extraction assistant. Extract all important information from the following PDF text and return it as a valid JSON object. Include fields like: sender, recipient, date, amount, transaction_id, description, and any other relevant information you find.

PDF Text:
${sanitizedPdfText}

Return ONLY valid JSON, no additional text:`;

    let aiResponse = '';
    let success = false;

    // Tier 1: Try local MLX
    try {
      console.log('Attempting PDF structuring with local MLX...');
      const response = await fetch(`${MLX_SERVER_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL_PATH,
          messages: [
            {
              role: 'user',
              content: mlxPrompt,
            },
          ],
          temperature: 0.3,
          max_tokens: 2000,
        }),
        signal: AbortSignal.timeout(3000),
      });

      if (response.ok) {
        const mlxData = await response.json();
        aiResponse = mlxData.choices?.[0]?.message?.content || '';
        success = true;
        console.log('MLX PDF structuring successful');
      }
    } catch (e) {
      console.log('MLX not available for PDF processing, trying Ollama...');
    }

    // Tier 2: Try local Ollama
    if (!success) {
      try {
        console.log('Attempting PDF structuring with local Ollama...');
        const response = await fetch(`${OLLAMA_SERVER_URL}/v1/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: OLLAMA_MODEL,
            messages: [
              {
                role: 'user',
                content: mlxPrompt,
              },
            ],
            temperature: 0.3,
            max_tokens: 2000,
          }),
          signal: AbortSignal.timeout(3000),
        });

        if (response.ok) {
          const ollamaData = await response.json();
          aiResponse = ollamaData.choices?.[0]?.message?.content || '';
          success = true;
          console.log('Ollama PDF structuring successful');
        }
      } catch (e) {
        console.log('Ollama not available for PDF processing, trying Gemini...');
      }
    }

    // Tier 3: Try Google Gemini API
    if (!success) {
      const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      if (!apiKey || apiKey === 'your_gemini_api_key_here') {
        throw new Error('All LLM endpoints (MLX, Ollama) failed, and GEMINI_API_KEY is not configured in .env.local');
      }

      console.log('Falling back to Gemini API for PDF structuring...');
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      
      // Wrapped in retry block
      aiResponse = await withRetry(async () => {
        const result = await model.generateContent(mlxPrompt);
        return result.response.text();
      });
      
      success = true;
      console.log('Gemini API PDF structuring successful');
    }

    // Step 5: Parse JSON from AI response
    let structuredData;
    try {
      // Try to extract JSON from the response (in case AI adds extra text)
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        structuredData = JSON.parse(jsonMatch[0]);
      } else {
        structuredData = JSON.parse(aiResponse);
      }
    } catch (parseError) {
      console.error('Failed to parse JSON from AI response:', parseError);
      return NextResponse.json(
        {
          success: true,
          extractedText: pdfText,
          aiResponse,
          structuredData: null,
          message: 'PDF text extracted but AI response is not valid JSON',
        }
      );
    }

    return NextResponse.json({
      success: true,
      filename,
      extractedText: pdfText.substring(0, 500) + '...', // Preview
      structuredData,
      fullText: pdfText,
    });

  } catch (error: any) {
    console.error('PDF Processing Error, attempting fallback parser:', error);
    if (pdfText) {
      try {
        const structuredData = parseStatementFallback(pdfText);
        return NextResponse.json({
          success: true,
          filename,
          extractedText: pdfText.substring(0, 500) + '...',
          structuredData,
          fullText: pdfText,
          message: 'Parsed via local fallback statement engine due to AI service unavailability.'
        });
      } catch (fallbackError) {
        console.error('Local fallback statement parsing failed:', fallbackError);
      }
    }
    
    return NextResponse.json(
      { error: error.message || 'Failed to process PDF' },
      { status: 500 }
    );
  }
}
