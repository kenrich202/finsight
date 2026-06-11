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
"[project]/lib/fallback-recommender.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBankSchemeRecommendationsFallback",
    ()=>getBankSchemeRecommendationsFallback
]);
function getBankSchemeRecommendationsFallback(profile) {
    console.log('[Fallback Recommender] Generating bank schemes using rule-based recommendation engine...');
    const risk = profile.riskTolerance || 'medium';
    const age = profile.age || 30;
    const income = profile.monthlyIncome || 50000;
    const savings = profile.monthlySavings || 15000;
    const recommendations = [];
    // 1. Recommendation 1: High Interest Savings / FD Account
    const focusBanks = profile.requestedBanks && profile.requestedBanks.length > 0 ? profile.requestedBanks : [
        'SBI',
        'ICICI Bank',
        'HDFC Bank'
    ];
    const primaryBank = focusBanks[0];
    recommendations.push({
        schemeName: `${primaryBank} High-Yield Fixed Deposit`,
        bankName: primaryBank,
        description: `A secure term deposit offering assured returns and high liquidity, tailored for stable wealth accumulation.`,
        benefits: [
            'Flexible tenure options ranging from 7 days to 10 years.',
            'Loan/Overdraft facility available up to 90% of the deposit amount.',
            'Additional 0.50% interest rate benefit for Senior Citizens (above 60 years).'
        ],
        eligibility: [
            'All resident individuals, HUFs, and partnership firms.',
            'Minimum deposit amount of ₹1,000.'
        ],
        expectedReturns: age >= 60 ? '7.50% p.a.' : '7.00% p.a.',
        lockInPeriod: 'None (Premature withdrawal allowed with minor penalty)',
        riskLevel: 'low',
        recommendationReason: `Since you have a ${risk} risk tolerance, having a portion of your monthly savings of ₹${savings} in an assured term deposit provides a solid risk-free foundation.`
    });
    // 2. Recommendation 2: Government Tax-Saving / Wealth Scheme
    if (age < 50) {
        recommendations.push({
            schemeName: 'Public Provident Fund (PPF)',
            bankName: 'Government of India (via ' + primaryBank + ')',
            description: 'A long-term, government-backed savings scheme offering excellent tax benefits and guaranteed returns.',
            benefits: [
                'Tax-free returns: Interest earned and maturity amount are completely exempt from tax (E-E-E status).',
                'Tax deduction up to ₹1.5 Lakhs per annum under Section 80C.',
                'Extremely safe investment backed by the Central Government.'
            ],
            eligibility: [
                'Resident Indian citizens.',
                'One account per individual (minimum deposit ₹500/year, max ₹1.5 Lakhs/year).'
            ],
            expectedReturns: '7.1% p.a. (compounded annually)',
            lockInPeriod: '15 Years (Partial withdrawals allowed after 5 years)',
            riskLevel: 'low',
            recommendationReason: 'Excellent fit for your long-term wealth goal. The Triple Tax-Exempt status will optimize your net returns on your monthly income of ₹' + income + '.'
        });
    } else {
        recommendations.push({
            schemeName: 'Senior Citizens Savings Scheme (SCSS)',
            bankName: 'Government of India (via ' + primaryBank + ')',
            description: 'A government-sponsored savings program offering high regular income and absolute safety for retirees.',
            benefits: [
                'Quarterly interest payouts to provide regular income flow.',
                'Tax benefit under Section 80C on the invested amount.',
                'Maximum investment limit of ₹30 Lakhs.'
            ],
            eligibility: [
                'Individuals aged 60 years or above.',
                'Retirees aged 55-60 years under special retirement rules.'
            ],
            expectedReturns: '8.2% p.a. (payable quarterly)',
            lockInPeriod: '5 Years (Extendable by 3 years)',
            riskLevel: 'low',
            recommendationReason: 'Given your age of ' + age + ', prioritizing capital protection and high quarterly interest payouts is the optimal strategy.'
        });
    }
    // 3. Recommendation 3: Risk-aligned investment
    if (risk === 'low') {
        recommendations.push({
            schemeName: `${primaryBank} Recurring Deposit (RD)`,
            bankName: primaryBank,
            description: 'A monthly investment plan that allows you to build savings systematically by investing a fixed amount every month.',
            benefits: [
                'Encourages disciplined savings habit with monthly contributions.',
                'Interest rate locked in for the entire tenure of the deposit.',
                'Nomination facility and joint account options available.'
            ],
            eligibility: [
                'Resident individuals and minors (via guardians).',
                'Minimum monthly installment of ₹100.'
            ],
            expectedReturns: '6.85% p.a.',
            lockInPeriod: 'Minimum 12 Months',
            riskLevel: 'low',
            recommendationReason: `Allows you to systematically invest ₹${Math.floor(savings * 0.4)} of your ₹${savings} monthly savings without exposing your capital to any market volatility.`
        });
    } else if (risk === 'medium') {
        recommendations.push({
            schemeName: 'SBI Equity Hybrid Fund (Direct Growth)',
            bankName: 'SBI Mutual Fund',
            description: 'An open-ended hybrid scheme investing in both equity and debt instruments to deliver steady growth with lower volatility.',
            benefits: [
                'Balanced asset allocation: ~65-80% in equities and ~20-35% in debt/fixed income.',
                'Professional management by fund managers to optimize risk-adjusted returns.',
                'Lower downside risk compared to pure equity mutual funds.'
            ],
            eligibility: [
                'Resident individuals, NRIs, and institutional investors.',
                'Minimum SIP of ₹500 or one-time lump sum of ₹5,000.'
            ],
            expectedReturns: '11.5% - 13.0% p.a. (projected / historical)',
            lockInPeriod: 'None (Exit load of 1% applies if redeemed within 1 year)',
            riskLevel: 'medium',
            recommendationReason: `Matches your medium risk profile perfectly. It provides equity exposure for wealth growth while keeping a debt cushion to control volatility.`
        });
    } else {
        // High risk
        recommendations.push({
            schemeName: 'ICICI Prudential Bluechip Fund (Direct Growth)',
            bankName: 'ICICI Prudential Mutual Fund',
            description: 'A diversified equity mutual fund investing primarily in large-cap companies with a track record of stable performance.',
            benefits: [
                'Exposure to India\'s top 100 bluechip companies by market capitalization.',
                'High growth potential over a long-term horizon (5+ years).',
                'High liquidity with daily NAV publishing.'
            ],
            eligibility: [
                'Resident individuals, NRIs, and institutional investors.',
                'Minimum SIP of ₹100.'
            ],
            expectedReturns: '14.0% - 16.5% p.a. (projected / historical)',
            lockInPeriod: 'None',
            riskLevel: 'high',
            recommendationReason: `Since you indicated a high risk tolerance and have a healthy monthly savings margin of ₹${savings}, this fund is designed to compound your wealth rapidly by investing in market leaders.`
        });
    }
    // Summary and Advice
    const summary = `Based on your profile (Age: ${age}, Income: ₹${income}, Savings: ₹${savings}, Risk: ${risk.toUpperCase()}), we recommend a diversified portfolio. We suggest allocating ~40% to secure term deposits (e.g., FDs) for liquidity and safety, ~40% to tax-advantaged accounts (e.g., PPF or SCSS), and the remaining ~20% to risk-aligned mutual funds for wealth growth.`;
    const additionalAdvice = `1. Ensure you have an emergency fund covering at least 6 months of expenses (approx. ₹${Math.floor((income - savings) * 6)}) in a highly liquid savings account.
2. Consider purchasing comprehensive Health Insurance and Term Life Insurance if you have dependents.
3. Review your portfolio every 6 months to rebalance back to your target asset allocation as market values change.`;
    return {
        recommendations,
        summary,
        additionalAdvice
    };
}
}),
"[project]/lib/gemini.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBankSchemeRecommendations",
    ()=>getBankSchemeRecommendations,
    "getChatbotResponse",
    ()=>getChatbotResponse,
    "withRetry",
    ()=>withRetry
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@google/generative-ai/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fallback$2d$recommender$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fallback-recommender.ts [app-route] (ecmascript)");
;
;
// Initialize Gemini AI
const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](process.env.GEMINI_API_KEY || '');
async function withRetry(fn, retries = 3, initialDelay = 1000) {
    let delay = initialDelay;
    for(let i = 0; i < retries; i++){
        try {
            return await fn();
        } catch (error) {
            const isStatus503 = error?.status === 503 || error?.message?.includes('503') || error?.message?.includes('Service Unavailable');
            const isStatus429 = error?.status === 429 || error?.message?.includes('429') || error?.message?.includes('Too Many Requests') || error?.message?.includes('quota');
            const isOverloaded = error?.message?.includes('overloaded') || error?.message?.includes('demand') || error?.message?.includes('busy');
            const shouldRetry = isStatus503 || isStatus429 || isOverloaded;
            if (shouldRetry && i < retries - 1) {
                console.warn(`[Gemini API] Failed (503/429/overloaded). Retrying in ${delay}ms... (Attempt ${i + 1}/${retries})`);
                await new Promise((resolve)=>setTimeout(resolve, delay));
                delay *= 2;
            } else {
                throw error;
            }
        }
    }
    throw new Error('All retries failed');
}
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
        // Wrapped in retry block
        const text = await withRetry(async ()=>{
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        });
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
        console.error('Error calling Gemini API, falling back to local recommendation generator:', error);
        try {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fallback$2d$recommender$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBankSchemeRecommendationsFallback"])(financialProfile);
        } catch (fallbackErr) {
            console.error('Fallback recommendation generator failed:', fallbackErr);
            throw new Error('Failed to get bank scheme recommendations');
        }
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
        // Wrapped in retry block
        return await withRetry(async ()=>{
            const result = await model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        });
    } catch (error) {
        console.error('Error calling Gemini API for chat, returning friendly default assistant message:', error);
        return "I'm sorry, my AI processing engine is currently overloaded or experiencing high demand. However, I can still assist you! You can connect your Gmail account, upload a PDF bank statement, or view your current scheme recommendations. Let me know how you'd like to proceed.";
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

//# sourceMappingURL=%5Broot-of-the-server%5D__fb85c534._.js.map