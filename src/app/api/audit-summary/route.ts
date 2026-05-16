import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { auditData } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ summary: "AI Summary is currently unavailable (API Key missing)." });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `
      You are a senior fintech analyst specializing in AI infrastructure costs. 
      Analyze the following audit results for a startup's AI tool stack:
      
      Total Monthly Savings: $${auditData.totalMonthlySavings}
      Total Annual Savings: $${auditData.totalAnnualSavings}
      Recommendations: ${JSON.stringify(auditData.recommendations)}
      
      Write a ~100-word summary that:
      1. Acknowledges their current efficiency (or lack thereof).
      2. Highlights the single biggest opportunity for savings.
      3. Explains WHY the recommendation makes sense (e.g., usage vs. seat limits).
      4. Maintains a professional, "finance-literate" tone. Avoid fluff.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ summary: text });
  } catch (error: unknown) {
    console.error('Gemini API Error:', error);
    
    const err = error as { status?: number; message?: string };
    
    // If it's a rate limit (429) error, show a specific message
    if (err.status === 429 || (err.message && err.message.includes('429'))) {
      return NextResponse.json({ 
        summary: "The AI analyst is currently busy (Rate Limit). Please check the detailed breakdown below for your savings opportunities." 
      });
    }

    return NextResponse.json({ 
      summary: "AI Summary is currently unavailable. Review the breakdown below for specific recommendations." 
    });
  }
}
