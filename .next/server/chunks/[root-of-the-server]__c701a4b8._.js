module.exports=[93695,(e,t,n)=>{t.exports=e.x("next/dist/shared/lib/no-fallback-error.external.js",()=>require("next/dist/shared/lib/no-fallback-error.external.js"))},70406,(e,t,n)=>{t.exports=e.x("next/dist/compiled/@opentelemetry/api",()=>require("next/dist/compiled/@opentelemetry/api"))},18622,(e,t,n)=>{t.exports=e.x("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js",()=>require("next/dist/compiled/next-server/app-page-turbo.runtime.prod.js"))},56704,(e,t,n)=>{t.exports=e.x("next/dist/server/app-render/work-async-storage.external.js",()=>require("next/dist/server/app-render/work-async-storage.external.js"))},32319,(e,t,n)=>{t.exports=e.x("next/dist/server/app-render/work-unit-async-storage.external.js",()=>require("next/dist/server/app-render/work-unit-async-storage.external.js"))},24725,(e,t,n)=>{t.exports=e.x("next/dist/server/app-render/after-task-async-storage.external.js",()=>require("next/dist/server/app-render/after-task-async-storage.external.js"))},88129,e=>{"use strict";var t=e.i(47909),n=e.i(74017),a=e.i(96250),r=e.i(59756),i=e.i(61916),s=e.i(74677),o=e.i(69741),l=e.i(16795),d=e.i(87718),c=e.i(95169),u=e.i(47587),p=e.i(66012),m=e.i(70101),h=e.i(26937),g=e.i(10372),f=e.i(93695);e.i(52474);var v=e.i(220),x=e.i(89171);let y=new(e.i(29642)).GoogleGenerativeAI(process.env.GEMINI_API_KEY||"");async function R(e){try{let t=y.getGenerativeModel({model:"gemini-1.5-flash"}),n=e.transactionData?`

Transaction Data from Bank Statement/PDF:
${JSON.stringify(e.transactionData,null,2)}

Analyze this transaction data to understand the user's spending patterns, income sources, and financial behavior. Use this real data to provide more accurate recommendations.`:"",a=e.mlxAnalysis?`

MLX AI Analysis:
${e.mlxAnalysis}

Consider this AI analysis when making your recommendations. Build upon these insights to provide more targeted bank scheme recommendations.`:"",r=e.requestedBanks&&e.requestedBanks.length>0?`

IMPORTANT: Focus specifically on schemes and products from these banks: ${e.requestedBanks.join(", ")}. Prioritize these banks in your recommendations.`:"",i=`
You are a financial advisor specializing in Indian banking schemes and investment products. 
Analyze the following financial profile and recommend suitable bank schemes, savings plans, and investment products:

Financial Profile:
- Monthly Income: ${e.monthlyIncome?`₹${e.monthlyIncome}`:"Not specified"}
- Monthly Savings: ${e.monthlySavings?`₹${e.monthlySavings}`:"Not specified"}
- Age: ${e.age||"Not specified"}
- Employment Status: ${e.employmentStatus||"Not specified"}
- Existing Savings: ${e.existingSavings?`₹${e.existingSavings}`:"Not specified"}
- Number of Dependents: ${e.dependents||"Not specified"}
- Financial Goals: ${e.financialGoals?.join(", ")||"Not specified"}
- Risk Tolerance: ${e.riskTolerance||"Not specified"}${n}${a}${r}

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
`,s=await t.generateContent(i),o=(await s.response).text(),l=o,d=o.match(/```json\n?([\s\S]*?)\n?```/);if(d)l=d[1];else{let e=o.match(/\{[\s\S]*\}/);e&&(l=e[0])}return JSON.parse(l)}catch(e){throw console.error("Error calling Gemini API:",e),Error("Failed to get bank scheme recommendations")}}async function w(e){try{let t=await e.json();if(!t.monthlyIncome&&!t.monthlySavings&&!t.age&&!t.transactionData&&!t.mlxAnalysis)return x.NextResponse.json({error:"Please provide at least some financial information (income, savings, age, transaction data, or MLX analysis)"},{status:400});let n=await R(t);return x.NextResponse.json(n)}catch(e){return console.error("Bank Scheme API Error:",e),x.NextResponse.json({error:e.message||"Failed to get bank scheme recommendations"},{status:500})}}e.s(["POST",()=>w],97839);var E=e.i(97839);let b=new t.AppRouteRouteModule({definition:{kind:n.RouteKind.APP_ROUTE,page:"/api/bank-schemes/route",pathname:"/api/bank-schemes",filename:"route",bundlePath:""},distDir:".next",relativeProjectDir:"",resolvedPagePath:"[project]/app/api/bank-schemes/route.ts",nextConfigOutput:"",userland:E}),{workAsyncStorage:k,workUnitAsyncStorage:A,serverHooks:N}=b;function S(){return(0,a.patchFetch)({workAsyncStorage:k,workUnitAsyncStorage:A})}async function C(e,t,a){b.isDev&&(0,r.addRequestMeta)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let x="/api/bank-schemes/route";x=x.replace(/\/index$/,"")||"/";let y=await b.prepare(e,t,{srcPage:x,multiZoneDraftMode:!1});if(!y)return t.statusCode=400,t.end("Bad Request"),null==a.waitUntil||a.waitUntil.call(a,Promise.resolve()),null;let{buildId:R,params:w,nextConfig:E,parsedUrl:k,isDraftMode:A,prerenderManifest:N,routerServerContext:S,isOnDemandRevalidate:C,revalidateOnlyGenerated:P,resolvedPathname:I,clientReferenceManifest:T,serverActionsManifest:O}=y,$=(0,o.normalizeAppPath)(x),j=!!(N.dynamicRoutes[$]||N.routes[I]),q=async()=>((null==S?void 0:S.render404)?await S.render404(e,t,k,!1):t.end("This page could not be found"),null);if(j&&!A){let e=!!N.routes[I],t=N.dynamicRoutes[$];if(t&&!1===t.fallback&&!e){if(E.experimental.adapterPath)return await q();throw new f.NoFallbackError}}let _=null;!j||b.isDev||A||(_="/index"===(_=I)?"/":_);let D=!0===b.isDev||!j,M=j&&!D;O&&T&&(0,s.setManifestsSingleton)({page:x,clientReferenceManifest:T,serverActionsManifest:O});let F=e.method||"GET",H=(0,i.getTracer)(),U=H.getActiveScopeSpan(),B={params:w,prerenderManifest:N,renderOpts:{experimental:{authInterrupts:!!E.experimental.authInterrupts},cacheComponents:!!E.cacheComponents,supportsDynamicResponse:D,incrementalCache:(0,r.getRequestMeta)(e,"incrementalCache"),cacheLifeProfiles:E.cacheLife,waitUntil:a.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0,onInstrumentationRequestError:(t,n,a,r)=>b.onRequestError(e,t,a,r,S)},sharedContext:{buildId:R}},G=new l.NodeNextRequest(e),L=new l.NodeNextResponse(t),K=d.NextRequestAdapter.fromNodeNextRequest(G,(0,d.signalFromNodeResponse)(t));try{let s=async e=>b.handle(K,B).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":t.statusCode,"next.rsc":!1});let n=H.getRootSpanAttributes();if(!n)return;if(n.get("next.span_type")!==c.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${n.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let a=n.get("next.route");if(a){let t=`${F} ${a}`;e.setAttributes({"next.route":a,"http.route":a,"next.span_name":t}),e.updateName(t)}else e.updateName(`${F} ${x}`)}),o=!!(0,r.getRequestMeta)(e,"minimalMode"),l=async r=>{var i,l;let d=async({previousCacheEntry:n})=>{try{if(!o&&C&&P&&!n)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let i=await s(r);e.fetchMetrics=B.renderOpts.fetchMetrics;let l=B.renderOpts.pendingWaitUntil;l&&a.waitUntil&&(a.waitUntil(l),l=void 0);let d=B.renderOpts.collectedTags;if(!j)return await (0,p.sendResponse)(G,L,i,B.renderOpts.pendingWaitUntil),null;{let e=await i.blob(),t=(0,m.toNodeOutgoingHttpHeaders)(i.headers);d&&(t[g.NEXT_CACHE_TAGS_HEADER]=d),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let n=void 0!==B.renderOpts.collectedRevalidate&&!(B.renderOpts.collectedRevalidate>=g.INFINITE_CACHE)&&B.renderOpts.collectedRevalidate,a=void 0===B.renderOpts.collectedExpire||B.renderOpts.collectedExpire>=g.INFINITE_CACHE?void 0:B.renderOpts.collectedExpire;return{value:{kind:v.CachedRouteKind.APP_ROUTE,status:i.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:n,expire:a}}}}catch(t){throw(null==n?void 0:n.isStale)&&await b.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:M,isOnDemandRevalidate:C})},!1,S),t}},c=await b.handleResponse({req:e,nextConfig:E,cacheKey:_,routeKind:n.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:N,isRoutePPREnabled:!1,isOnDemandRevalidate:C,revalidateOnlyGenerated:P,responseGenerator:d,waitUntil:a.waitUntil,isMinimalMode:o});if(!j)return null;if((null==c||null==(i=c.value)?void 0:i.kind)!==v.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==c||null==(l=c.value)?void 0:l.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});o||t.setHeader("x-nextjs-cache",C?"REVALIDATED":c.isMiss?"MISS":c.isStale?"STALE":"HIT"),A&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let f=(0,m.fromNodeOutgoingHttpHeaders)(c.value.headers);return o&&j||f.delete(g.NEXT_CACHE_TAGS_HEADER),!c.cacheControl||t.getHeader("Cache-Control")||f.get("Cache-Control")||f.set("Cache-Control",(0,h.getCacheControlHeader)(c.cacheControl)),await (0,p.sendResponse)(G,L,new Response(c.value.body,{headers:f,status:c.value.status||200})),null};U?await l(U):await H.withPropagatedContext(e.headers,()=>H.trace(c.BaseServerSpan.handleRequest,{spanName:`${F} ${x}`,kind:i.SpanKind.SERVER,attributes:{"http.method":F,"http.target":e.url}},l))}catch(t){if(t instanceof f.NoFallbackError||await b.onRequestError(e,t,{routerKind:"App Router",routePath:$,routeType:"route",revalidateReason:(0,u.getRevalidateReason)({isStaticGeneration:M,isOnDemandRevalidate:C})},!1,S),j)throw t;return await (0,p.sendResponse)(G,L,new Response(null,{status:500})),null}}e.s(["handler",()=>C,"patchFetch",()=>S,"routeModule",()=>b,"serverHooks",()=>N,"workAsyncStorage",()=>k,"workUnitAsyncStorage",()=>A],88129)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__c701a4b8._.js.map