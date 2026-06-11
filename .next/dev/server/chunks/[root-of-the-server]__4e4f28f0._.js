module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
;
const MLX_SERVER_URL = process.env.MLX_SERVER_URL || 'http://127.0.0.1:8080';
const OLLAMA_SERVER_URL = process.env.OLLAMA_SERVER_URL || 'http://127.0.0.1:11434';
const MODEL_PATH = process.env.MLX_MODEL_PATH || '/Users/rehaanjohn/edop/Coding Projects/SS/lulaby/models/qwen2.5-14b-mlx';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL_NAME || 'qwen2.5:14b';
async function POST(request) {
    try {
        const body = await request.json();
        // Add the model path if not specified
        if (!body.model) {
            body.model = MODEL_PATH;
        }
        // Tier 1: Try local MLX server (Apple Silicon Mac)
        try {
            console.log('Attempting local MLX completion...');
            const response = await fetch(`${MLX_SERVER_URL}/v1/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body),
                signal: AbortSignal.timeout(3000)
            });
            if (response.ok) {
                const data = await response.json();
                console.log('MLX completion successful');
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data);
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
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: OLLAMA_MODEL,
                    messages: body.messages,
                    temperature: body.temperature || 0.7
                }),
                signal: AbortSignal.timeout(3000)
            });
            if (response.ok) {
                const data = await response.json();
                console.log('Ollama completion successful');
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data);
            }
        } catch (e) {
            console.log('Ollama server not available, proceeding to cloud Gemini...');
        }
        // Tier 3: Try Google Gemini API
        const apiKey = process.env.GEMINI_API_KEY || ("TURBOPACK compile-time value", "AIzaSyBvkwgXBU84b8z3slDL3M9KGrOMJVuF8Xk");
        if (!apiKey || apiKey === 'your_gemini_api_key_here') {
            throw new Error('All LLM endpoints (MLX, Ollama) failed, and GEMINI_API_KEY is not configured in .env.local');
        }
        console.log('Falling back to Google Gemini AI API...');
        const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](apiKey);
        const messages = body.messages || [];
        // Extract system message if present
        const systemMessage = messages.find((m)=>m.role === 'system');
        const systemInstruction = systemMessage ? systemMessage.content : undefined;
        // Filter out system message and map user/assistant messages to user/model roles
        const chatHistory = messages.filter((m)=>m.role !== 'system').map((m)=>({
                role: m.role === 'assistant' ? 'model' : 'user',
                parts: [
                    {
                        text: m.content
                    }
                ]
            }));
        // The last message is the prompt, history consists of preceding messages
        const lastMessage = chatHistory[chatHistory.length - 1];
        const prompt = lastMessage ? lastMessage.parts[0].text : 'Hello';
        const history = chatHistory.slice(0, -1);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            systemInstruction: systemInstruction
        });
        const chat = model.startChat({
            history: history,
            generationConfig: {
                temperature: body.temperature || 0.7
            }
        });
        const result = await chat.sendMessage(prompt);
        const replyText = result.response.text();
        const openAICompatibleResponse = {
            choices: [
                {
                    message: {
                        role: 'assistant',
                        content: replyText
                    }
                }
            ]
        };
        console.log('Gemini API completion successful');
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(openAICompatibleResponse);
    } catch (error) {
        console.error('Chat completions error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to generate chat completion'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__4e4f28f0._.js.map