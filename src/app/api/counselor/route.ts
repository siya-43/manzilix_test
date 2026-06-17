import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

export async function POST(req: Request) {
  try {
    const { question, careerType } = await req.json();

    console.log("Career Type:", careerType);
    console.log("Question:", question);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const prompt = `
You are Manzilix AI Career Counselor.

About Manzilix:
- A student career guidance platform.
- Help students choose careers, branches, colleges, skills and roadmaps.
- Be encouraging and practical.
- Focus on Indian students after class 10th, 12th and graduation.

Student Assessment Result:
${careerType}

Student Question:
${question}

Give:
1. Direct answer
2. Career guidance
3. Actionable next steps
`;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    return NextResponse.json({
      answer: response,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        answer:
          "Sorry, something went wrong.",
      },
      { status: 500 }
    );
  }
}