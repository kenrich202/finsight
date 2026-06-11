import { NextRequest, NextResponse } from 'next/server';
import { PDFParse } from 'pdf-parse';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { withRetry } from '@/lib/gemini';
import { parseStatementFallback } from '@/lib/fallback-parser';
import { sanitizeSensitiveData } from '@/lib/sanitizer';

const MLX_SERVER_URL = process.env.MLX_SERVER_URL || 'http://127.0.0.1:8080';
const OLLAMA_SERVER_URL = process.env.OLLAMA_SERVER_URL || 'http://127.0.0.1:11434';
const MODEL_PATH = process.env.MLX_MODEL_PATH || '/Users/rehaanjohn/edop/Coding Projects/SS/lulaby/models/qwen2.5-14b-mlx';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL_NAME || 'qwen2.5:14b';

export async function POST(request: NextRequest) {
  let pdfText = '';
  let filename = 'statement.pdf';
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const password = formData.get('password') as string || '';

    if (!file) {
      return NextResponse.json(
        { error: 'File is required' },
        { status: 400 }
      );
    }

    filename = file.name;

    // Convert file to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const pdfBuffer = Buffer.from(arrayBuffer);

    console.log(`Processing uploaded PDF statement of size ${pdfBuffer.length} bytes...`);
    
    try {
      const parser = new PDFParse({ data: pdfBuffer });
      
      // Try without password first
      try {
        const result = await parser.getText();
        pdfText = result.text;
      } catch (error: any) {
        const errMsg = String(error.message || '').toLowerCase();
        const isPasswordErr = errMsg.includes('password') || errMsg.includes('decrypt') || errMsg.includes('encrypt') || errMsg.includes('owner key');
        
        if (isPasswordErr || !password) {
          if (password) {
            // Try with provided password
            console.log('PDF is password protected, trying with provided password...');
            const parserWithPassword = new PDFParse({ 
              data: pdfBuffer,
              password: password 
            });
            const result = await parserWithPassword.getText();
            pdfText = result.text;
          } else {
            console.log('PDF is password protected and no password was provided.');
            return NextResponse.json(
              { error: 'PDF is password protected. Password required.', code: 'PASSWORD_REQUIRED' },
              { status: 401 }
            );
          }
        } else {
          throw error;
        }
      }
    } catch (error: any) {
      console.error('Failed to parse PDF:', error);
      const errMsg = String(error.message || '').toLowerCase();
      const isPasswordErr = errMsg.includes('password') || errMsg.includes('decrypt') || errMsg.includes('encrypt') || errMsg.includes('owner key');
      if (isPasswordErr) {
        return NextResponse.json(
          { error: 'Invalid password. Decryption failed.', code: 'PASSWORD_REQUIRED' },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: `Failed to process PDF: ${error.message}` },
        { status: 400 }
      );
    }

    if (!pdfText || pdfText.trim().length === 0) {
      return NextResponse.json(
        { error: 'No text could be extracted from the PDF statement' },
        { status: 400 }
      );
    }

    console.log(`Extracted ${pdfText.length} characters from PDF statement`);

    // Sanitize PDF text to mask PII before sending it to ANY model (local or cloud)
    const sanitizedPdfText = sanitizeSensitiveData(pdfText);

    // System instruction for standard schema extraction
    const systemPrompt = `Extract bank statement data as JSON. Include: accountDetails (accountType, accountNumber, holderName, address, branchName, branchCode, micrCode, ifscCode, nomineeRegistered, availableBalance), transactionOverview (openingBalance, openingDate, transactions array with date, description, refNo, credit, debit, balance), summary (totalCredits, totalDebits, closingBalance, transactionCount). Return only valid JSON.`;

    const userPrompt = `Extract bank statement from:\n\n${sanitizedPdfText}`;

    let aiResponse = '';
    let success = false;

    // Tier 1: Try local MLX
    try {
      console.log('Attempting PDF statement structuring with local MLX...');
      const response = await fetch(`${MLX_SERVER_URL}/v1/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL_PATH,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.3,
          max_tokens: 2500,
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
        console.log('Attempting PDF statement structuring with local Ollama...');
        const response = await fetch(`${OLLAMA_SERVER_URL}/v1/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: OLLAMA_MODEL,
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
            temperature: 0.3,
            max_tokens: 2500,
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

      console.log('Falling back to Gemini API for PDF statement structuring...');
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-2.5-flash',
        systemInstruction: systemPrompt
      });
      
      // Wrapped in retry block
      aiResponse = await withRetry(async () => {
        const result = await model.generateContent(userPrompt);
        return result.response.text();
      });
      
      success = true;
      console.log('Gemini API PDF structuring successful');
    }

    // Parse JSON from AI response
    let structuredData = null;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        structuredData = JSON.parse(jsonMatch[0]);
      } else {
        structuredData = JSON.parse(aiResponse);
      }
    } catch (parseError) {
      console.error('Failed to parse JSON from AI response:', parseError);
      return NextResponse.json({
        success: false,
        error: 'AI response was not valid JSON',
        rawResponse: aiResponse
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      filename,
      structuredData
    });

  } catch (error: any) {
    console.error('PDF Statement processing error, attempting fallback parser:', error);
    if (pdfText) {
      try {
        const structuredData = parseStatementFallback(pdfText);
        return NextResponse.json({
          success: true,
          filename,
          structuredData,
          message: 'Parsed via local fallback statement engine due to AI service unavailability.'
        });
      } catch (fallbackError) {
        console.error('Local fallback statement parsing failed:', fallbackError);
      }
    }

    return NextResponse.json(
      { error: error.message || 'Failed to process statement' },
      { status: 500 }
    );
  }
}
