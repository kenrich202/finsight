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
"[project]/lib/gemini.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBankSchemeRecommendations",
    ()=>getBankSchemeRecommendations,
    "getChatbotResponse",
    ()=>getChatbotResponse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
;
// Initialize Gemini AI
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY || '');
async function getBankSchemeRecommendations(financialProfile) {
    try {
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash'
        });
        const transactionInfo = financialProfile.transactionData ? `\n\nTransaction Data from Bank Statement/PDF:\n${JSON.stringify(financialProfile.transactionData, null, 2)}\n\nAnalyze this transaction data to understand the user's spending patterns, income sources, and financial behavior. Use this real data to provide more accurate recommendations.` : '';
        const mlxInfo = financialProfile.mlxAnalysis ? `\n\nMLX AI Analysis:\n${financialProfile.mlxAnalysis}\n\nConsider this AI analysis when making your recommendations. Build upon these insights to provide more targeted bank scheme recommendations.` : '';
        const bankFocus = financialProfile.requestedBanks && financialProfile.requestedBanks.length > 0 ? `\n\nIMPORTANT: Focus specifically on schemes and products from these banks: ${financialProfile.requestedBanks.join(', ')}. Prioritize these banks in your recommendations.` : '';
        const prompt = `
You are a financial advisor specializing in Indian banking schemes and investment products. 
Analyze the following financial profile and recommend suitable bank schemes, savings plans, and investment products:

Financial Profile:
- Monthly Income: ${financialProfile.monthlyIncome ? `₹${financialProfile.monthlyIncome}` : 'Not specified'}
- Monthly Savings: ${financialProfile.monthlySavings ? `₹${financialProfile.monthlySavings}` : 'Not specified'}
- Age: ${financialProfile.age || 'Not specified'}
- Employment Status: ${financialProfile.employmentStatus || 'Not specified'}
- Existing Savings: ${financialProfile.existingSavings ? `₹${financialProfile.existingSavings}` : 'Not specified'}
- Number of Dependents: ${financialProfile.dependents || 'Not specified'}
- Financial Goals: ${financialProfile.financialGoals?.join(', ') || 'Not specified'}
- Risk Tolerance: ${financialProfile.riskTolerance || 'Not specified'}${transactionInfo}${mlxInfo}${bankFocus}

Based on this profile, recommend 3-5 suitable banking schemes/products including:
- Savings accounts (high-interest, salary accounts, etc.)
- Fixed deposits and recurring deposits
- Government schemes (PPF, NSC, Sukanya Samriddhi, etc.)
- Tax-saving instruments (ELSS, NPS, etc.)
- Credit facilities (loans, credit cards) if appropriate

For each recommendation, provide:
1. Scheme Name
2. Bank/Institution Name (if applicable)
3. Brief Description
4. Key Benefits (3-5 points)
5. Eligibility Criteria
6. Expected Returns (interest rate or approximate returns)
7. Lock-in Period (if any)
8. Risk Level (low/medium/high)
9. Why this is recommended for this specific profile

Also provide:
- An overall summary of the recommendations
- Additional financial advice tailored to this profile

Format your response as JSON with this structure:
{
  "recommendations": [
    {
      "schemeName": "string",
      "bankName": "string",
      "description": "string",
      "benefits": ["string"],
      "eligibility": ["string"],
      "expectedReturns": "string",
      "lockInPeriod": "string",
      "riskLevel": "low|medium|high",
      "recommendationReason": "string"
    }
  ],
  "summary": "string",
  "additionalAdvice": "string"
}
`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        // Extract JSON from the response
        // Gemini sometimes wraps JSON in markdown code blocks
        let jsonText = text;
        const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/);
        if (jsonMatch) {
            jsonText = jsonMatch[1];
        } else {
            // Try to find JSON object in the text
            const objectMatch = text.match(/\{[\s\S]*\}/);
            if (objectMatch) {
                jsonText = objectMatch[0];
            }
        }
        const parsedResponse = JSON.parse(jsonText);
        return parsedResponse;
    } catch (error) {
        console.error('Error calling Gemini API:', error);
        throw new Error('Failed to get bank scheme recommendations');
    }
}
async function getChatbotResponse(message, conversationHistory = []) {
    try {
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash'
        });
        // Build conversation context
        const context = conversationHistory.map((msg)=>`${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`).join('\n');
        const prompt = context ? `${context}\nUser: ${message}\nAssistant:` : `User: ${message}\nAssistant:`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error('Error calling Gemini API for chat:', error);
        throw new Error('Failed to get chatbot response');
    }
}
}),
"[project]/app/api/bank-schemes/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/gemini.ts [app-route] (ecmascript)");
;
;
async function POST(request) {
    try {
        const body = await request.json();
        const financialProfile = body;
        // Validate that at least some financial information is provided
        if (!financialProfile.monthlyIncome && !financialProfile.monthlySavings && !financialProfile.age && !financialProfile.transactionData && !financialProfile.mlxAnalysis) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Please provide at least some financial information (income, savings, age, transaction data, or MLX analysis)'
            }, {
                status: 400
            });
        }
        const recommendations = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$gemini$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBankSchemeRecommendations"])(financialProfile);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(recommendations);
    } catch (error) {
        console.error('Bank Scheme API Error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: error.message || 'Failed to get bank scheme recommendations'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c668726f._.js.map